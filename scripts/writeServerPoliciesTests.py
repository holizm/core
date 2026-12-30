import base64
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time
import unittest

writer = Path(__file__).with_name('writeServerPolicies.py')
generated = '# Generated policies\n'
scopes = ('agent', 'home', 'instance', 'platform', 'process')

class WriteServerPoliciesTests(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.home = Path(temporary.name)
        self.agent = self.home / '.codex' / 'AGENTS.md'
        self.agent.parent.mkdir()

    def refresh(self, scope='account', content=generated):
        payload = base64.b64encode(json.dumps(dict.fromkeys(scopes, content)).encode())
        return subprocess.run(
            [sys.executable, writer, payload.decode(), 'example.test', scope],
            capture_output=True,
            text=True,
            env={**os.environ, 'HOME': str(self.home)},
        )

    def testRefreshIdenticalOldPolicyAndRepeat(self):
        self.agent.write_text(generated)
        old = time.time() - 3 * 86400
        os.utime(self.agent, (old, old))
        first = self.refresh()
        self.assertEqual(first.returncode, 0, first.stderr)
        self.assertIn('unchanged (freshness renewed)', first.stdout)
        self.assertGreater(self.agent.stat().st_mtime, time.time() - 2 * 86400)
        timestamp = self.agent.stat().st_mtime_ns
        second = self.refresh()
        self.assertEqual(second.returncode, 0, second.stderr)
        self.assertNotIn('renewed', second.stdout)
        self.assertEqual(self.agent.stat().st_mtime_ns, timestamp)

    def testUpdateOnlySelectedProcessAndAncestors(self):
        process = self.home / 'jzp' / 'adminApi'
        process.mkdir(parents=True)
        sibling = process.with_name('site')
        sibling.mkdir()
        self.agent.write_text(generated)
        content = generated + 'Updated\n'
        result = self.refresh('jzp/adminApi', content)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn(f'changed {self.agent}', result.stdout)
        processPolicy = process / 'AGENTS.md'
        self.assertIn(f'created {processPolicy}', result.stdout)
        self.assertEqual(self.agent.read_text(), content)
        self.assertFalse((sibling / 'AGENTS.md').exists())

    def testCustomFileStopsBeforeWrites(self):
        custom = self.home / 'AGENTS.md'
        custom.write_text('Custom')
        result = self.refresh()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('custom policies', result.stderr)
        self.assertEqual(custom.read_text(), 'Custom')
        self.assertFalse(self.agent.exists())

    def testCannotFollowAnotherAccountDirectory(self):
        with tempfile.TemporaryDirectory() as other:
            otherHome = Path(other)
            (self.home / 'jzp').symlink_to(otherHome, target_is_directory=True)
            result = self.refresh('jzp')
            self.assertNotEqual(result.returncode, 0)
            self.assertFalse((otherHome / 'AGENTS.md').exists())

    @unittest.skipIf(os.geteuid() == 0, 'Requires an unprivileged account')
    def testPermissionFailureReportsPath(self):
        self.agent.write_text(generated)
        self.agent.chmod(0o400)
        result = self.refresh(content=generated + 'Updated\n')
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('Permission denied', result.stderr)
        self.assertIn(str(self.agent), result.stderr)
        self.assertEqual(self.agent.read_text(), generated)

if __name__ == '__main__':
    unittest.main()
