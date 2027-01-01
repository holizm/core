import base64
from hashlib import sha256
import json
import os
import pwd
from pathlib import Path
import sys
import time

encodedPayload, domain, scope = sys.argv[1:]
rawPayload = base64.b64decode(encodedPayload)
payload = json.loads(rawPayload)
home = Path.home().resolve()
platform = Path('/holism')
targets = {
    home / '.codex' / 'AGENTS.md': payload['agent'],
    home / 'AGENTS.md': payload['home'],
}

try:
    if scope == 'platform':
        targets[platform / 'AGENTS.md'] = payload['platform']
    elif scope != 'account':
        segments = scope.split('/')
        directory = home.joinpath(*segments)
        if len(segments) > 2 or not all(
            segment.isascii() and segment.isalnum() for segment in segments
        ) or not directory.is_dir() or directory.resolve() != directory:
            raise ValueError(f'Invalid deployment scope: {scope}')
        if (home / segments[0] / '.git').exists():
            raise ValueError(f'Deployment scope is a repository: {scope}')
        targetType = 'instance'
        if len(segments) == 2:
            targetType = 'process'
            if not (
                directory.name.endswith(('Api', 'Panel', 'Site', 'App'))
                or directory.name in ('api', 'panel', 'site')
                or (directory / 'site').is_file()
            ):
                raise ValueError(f'Invalid process: {scope}')
            targets[directory.parent / 'AGENTS.md'] = payload['instance']
        targets[directory / 'AGENTS.md'] = payload[targetType]

    print(f'Domain={domain} account={pwd.getpwuid(os.geteuid()).pw_name} home={home} scope={scope} payloadSha256={sha256(rawPayload).hexdigest()}', flush=True)
    currentContents = {}
    for file in targets:
        if file.resolve() != file or (file.exists() and not file.is_file()):
            raise ValueError(f'Unsafe policy path: {file}')
        try:
            currentContents[file] = file.read_bytes().decode('utf-8')
        except FileNotFoundError:
            currentContents[file] = None
        current = currentContents[file]
        if current is not None and not current.startswith('# Generated policies\n'):
            raise ValueError(f'Refusing to replace custom policies: {file}')

    oldest = time.time() - 2 * 86400
    for file, content in targets.items():
        current = currentContents[file]
        if current != content:
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_text(content, encoding='utf-8')
            status = 'changed'
            if current is None:
                status = 'created'
        elif file.stat().st_mtime <= oldest:
            file.touch(exist_ok=True)
            status = 'unchanged (freshness renewed)'
        else:
            status = 'unchanged'
        print(f'{status} {file}', flush=True)
except (OSError, ValueError) as e:
    sys.exit(f'Policy refresh failed: {e}')
