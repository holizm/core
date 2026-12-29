# Double quotes in shell scripts

2322 quote-bearing lines across 219 shell scripts in Git repositories under `/home/dev`.

| File path | Line number | isSafe | Target action | Code |
| --- | ---: | --- | --- | --- |
| `/home/dev/core/commands/addPublicKey` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/addPublicKey` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/addPublicKey` | 8 | true | Replacing with single quotes | `errorAndExit "Usage: copyId domain"` |
| `/home/dev/core/commands/addPublicKey` | 13 | true | Removing double quotes | `read -r sshPort sshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/addPublicKey` | 15 | true | Removing double quotes | `if [[ -z "$sshPort" \\|\\| -z "$sshUser" \\|\\| -z "$sshIp" ]]; then` |
| `/home/dev/core/commands/addPublicKey` | 16 | true | Removing double quotes | `errorAndExit "Failed to extract SSH parameters for $domain"` |
| `/home/dev/core/commands/addPublicKey` | 19 | true | Removing double quotes | `ssh-copy-id -p "$sshPort" "$sshUser@$sshIp"` |
| `/home/dev/core/commands/ai` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/ai` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/ai` | 5 | true | Removing double quotes | `latestVersion=$(npm view @openai/codex version) \\|\\| exit "$?"` |
| `/home/dev/core/commands/ai` | 6 | true | Removing double quotes | `[[ -n "$latestVersion" ]] \\|\\| exit 1` |
| `/home/dev/core/commands/ai` | 9 | true | Removing double quotes | `if [[ "$installedVersion" != "codex-cli $latestVersion" ]]; then` |
| `/home/dev/core/commands/ai` | 10 | true | Removing double quotes | `sudo -i npm install -g @openai/codex@latest \\|\\| exit "$?"` |
| `/home/dev/core/commands/ai` | 12 | true | Removing double quotes | `installedVersion=$(codex --version) \\|\\| exit "$?"` |
| `/home/dev/core/commands/ai` | 13 | true | Removing double quotes | `[[ "$installedVersion" == "codex-cli $latestVersion" ]] \\|\\| exit 1` |
| `/home/dev/core/commands/ai` | 16 | true | Removing double quotes | `if [[ "$1" =~ ^[0-9]+$ ]]; then` |
| `/home/dev/core/commands/ai` | 17 | true | Removing double quotes | `export CODEX_HOME="$HOME/.codex-account$1"` |
| `/home/dev/core/commands/ai` | 18 | true | Removing double quotes | `mkdir -p "$CODEX_HOME"` |
| `/home/dev/core/commands/ai` | 23 | true | Replacing with single quotes | `-c 'mcp_servers.browser.command="npx"' \` |
| `/home/dev/core/commands/ai` | 24 | true | Replacing with single quotes | `-c 'mcp_servers.browser.args=["-y", "chrome-devtools-mcp@latest"]' \` |
| `/home/dev/core/commands/ai` | 26 | true | Removing double quotes | `"$@"` |
| `/home/dev/core/commands/api/barrels` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/barrels` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/etl` | 5 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/etl` | 6 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/etl` | 11 | true | Replacing with single quotes | `info "Extracting, transforming and loading ..."` |
| `/home/dev/core/commands/api/etl` | 14 | true | Removing double quotes | `node ~/toMongo/process.js "$@"` |
| `/home/dev/core/commands/api/initialize` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/initialize` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/install` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/install` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/install` | 9 | true | Replacing with single quotes | `# find node_modules -maxdepth 1 -type d -name ".*" -exec rm -rf {} +` |
| `/home/dev/core/commands/api/monitor` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/monitor` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/monitor` | 5 | true | Removing double quotes | `. "$home/core/scripts/apiBarrelDirectories.sh"` |
| `/home/dev/core/commands/api/monitor` | 6 | true | Removing double quotes | `cd "$nodeModules" \\|\\| exit $?` |
| `/home/dev/core/commands/api/monitor` | 13 | true | Replacing with single quotes | `--exclude "exports.js" \` |
| `/home/dev/core/commands/api/prepare` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/prepare` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/prepare` | 9 | true | Removing double quotes | `echo "Linking: $1"` |
| `/home/dev/core/commands/api/prepare` | 27 | true | Replacing with single quotes | `"privateCommon.json"` |
| `/home/dev/core/commands/api/prepare` | 28 | true | Replacing with single quotes | `"publicCommon.json"` |
| `/home/dev/core/commands/api/prepare` | 29 | true | Replacing with single quotes | `"connectionStrings.json"` |
| `/home/dev/core/commands/api/prepare` | 30 | true | Replacing with single quotes | `"instance.json"` |
| `/home/dev/core/commands/api/prepare` | 31 | true | Replacing with single quotes | `"privateSettings.json"` |
| `/home/dev/core/commands/api/prepare` | 32 | true | Replacing with single quotes | `"publicSettings.json"` |
| `/home/dev/core/commands/api/prepare` | 33 | true | Replacing with single quotes | `"repo.json"` |
| `/home/dev/core/commands/api/prepare` | 34 | true | Replacing with single quotes | `"settingsOverride.json"` |
| `/home/dev/core/commands/api/prepare` | 37 | true | Removing double quotes | `for file in "${files[@]}"; do` |
| `/home/dev/core/commands/api/prepare` | 44 | true | Removing double quotes | `sed -i "s/$apiRepo//g" $targetPath/.vscode/launch.json` |
| `/home/dev/core/commands/api/prepare` | 45 | true | Removing double quotes | `sed -i "s/$apiProcess/$targetProject/g" $targetPath/.vscode/launch.json` |
| `/home/dev/core/commands/change` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/change` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/change` | 10 | true | Replacing with single quotes | `if [[ $from == "" ]]; then` |
| `/home/dev/core/commands/change` | 11 | true | Replacing with single quotes | `error "From is not provided."` |
| `/home/dev/core/commands/change` | 12 | true | Replacing with single quotes | `info "changeFromTo <from> <to>"` |
| `/home/dev/core/commands/change` | 16 | true | Replacing with single quotes | `if [[ $to == "" ]]; then` |
| `/home/dev/core/commands/change` | 17 | true | Replacing with single quotes | `error "To is not provided."` |
| `/home/dev/core/commands/change` | 18 | true | Replacing with single quotes | `info "changeFromTo <from> <to>"` |
| `/home/dev/core/commands/change` | 23 | true | Replacing with single quotes | `info "Changing file contents (sed)"` |
| `/home/dev/core/commands/change` | 25 | true | Removing double quotes | `find "$PWD" -mindepth 1 -type f -not -path "*/.git/*" -not -name ".git" 2>/dev/null \\| while read -r filePath; do` |
| `/home/dev/core/commands/change` | 26 | true | Removing double quotes | `if rg -ql "$from" "$filePath" 2>/dev/null; then` |
| `/home/dev/core/commands/change` | 27 | true | Removing double quotes | `info "Changed content in: $filePath"` |
| `/home/dev/core/commands/change` | 28 | true | Removing double quotes | `sed -i "s/$from/$to/g" "$filePath"` |
| `/home/dev/core/commands/change` | 33 | true | Replacing with single quotes | `info "Changing file and directory paths (rename)"` |
| `/home/dev/core/commands/change` | 35 | true | Removing double quotes | `find "$PWD" -mindepth 1 -name "*$from*" -not -path "*/.git/*" -not -name ".git" 2>/dev/null \\| sort -r \\| while read -r itemPath; do` |
| `/home/dev/core/commands/change` | 36 | true | Removing double quotes | `info "Renamed path: $itemPath"` |
| `/home/dev/core/commands/change` | 37 | true | Removing double quotes | `rename "s/$from/$to/g" "$itemPath"` |
| `/home/dev/core/commands/change` | 41 | true | Replacing with single quotes | `info "Changing symbolic links"` |
| `/home/dev/core/commands/change` | 43 | true | Removing double quotes | `find "$PWD" -type l -not -path "*/.git/*" -not -name ".git" 2>/dev/null \\| while read -r linkPath; do` |
| `/home/dev/core/commands/change` | 44 | true | Removing double quotes | `targetPath=$(readlink "$linkPath")` |
| `/home/dev/core/commands/change` | 45 | true | Removing double quotes | `if [[ $targetPath == *"$from"* ]]; then` |
| `/home/dev/core/commands/change` | 46 | true | Removing double quotes | `newTargetPath="${targetPath/$from/$to}"` |
| `/home/dev/core/commands/change` | 47 | true | Removing double quotes | `info "Updated link: $linkPath -> $newTargetPath"` |
| `/home/dev/core/commands/change` | 48 | true | Removing double quotes | `if [ -d "$targetPath" ]; then` |
| `/home/dev/core/commands/change` | 49 | true | Removing double quotes | `ln -s -f "$newTargetPath" "$(dirname "$linkPath")"` |
| `/home/dev/core/commands/change` | 51 | true | Removing double quotes | `ln -s -f "$newTargetPath" "$linkPath"` |
| `/home/dev/core/commands/check` | 9 | true | Removing double quotes | `targets+=("$argument")` |
| `/home/dev/core/commands/check` | 14 | true | Removing double quotes | `. "$HOME/core/scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/check` | 15 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}" "${targets[@]}"` |
| `/home/dev/core/commands/check` | 20 | true | Removing double quotes | `targets+=("$PWD")` |
| `/home/dev/core/commands/check` | 37 | true | Removing double quotes | `if ! policy=$(node "$HOME/policies/resolveCheckPolicy.js" "$policyCandidate"); then` |
| `/home/dev/core/commands/check` | 42 | true | Removing double quotes | `targets=("$policyDirectory")` |
| `/home/dev/core/commands/check` | 43 | true | Removing double quotes | `policyArgs=("--policy=$policy")` |
| `/home/dev/core/commands/check` | 48 | true | Removing double quotes | `for target in "${targets[@]}"; do` |
| `/home/dev/core/commands/check` | 55 | true | Removing double quotes | `resolvedTargets+=("$target")` |
| `/home/dev/core/commands/check` | 59 | true | Removing double quotes | `mapfile -d '' -t matches < <(rg --files --null --glob "**/${target#./}" \` |
| `/home/dev/core/commands/check` | 63 | true | Removing double quotes | `info "No files matched $target"` |
| `/home/dev/core/commands/check` | 65 | true | Removing double quotes | `resolvedTargets+=("${matches[@]}")` |
| `/home/dev/core/commands/check` | 67 | true | Removing double quotes | `targets=("${resolvedTargets[@]}")` |
| `/home/dev/core/commands/check` | 74 | true | Removing double quotes | `info "Checking ${targets[0]}${policyName:+ for $policyName} ..."` |
| `/home/dev/core/commands/check` | 76 | true | Removing double quotes | `info "Checking ${#targets[@]} paths ..."` |
| `/home/dev/core/commands/check` | 80 | true | Removing double quotes | `node "$HOME/core/scripts/checkFiles.js" "${targets[@]}" "${policyArgs[@]}"` |
| `/home/dev/core/commands/check` | 90 | true | Removing double quotes | `exit "$checkStatus"` |
| `/home/dev/core/commands/cleanup` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/logger.sh"` |
| `/home/dev/core/commands/cleanup` | 5 | true | Replacing with single quotes | `info "Cleaning unused Docker resources across the current daemon ..."` |
| `/home/dev/core/commands/close` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/close` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/commits` | 4 | true | Removing double quotes | `scriptDirectory=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)` |
| `/home/dev/core/commands/commits` | 5 | true | Removing double quotes | `source "$scriptDirectory/locales/commits.en.sh"` |
| `/home/dev/core/commands/commits` | 8 | true | Removing double quotes | `printf '%s\n' "${messages[help]}"` |
| `/home/dev/core/commands/commits` | 12 | true | Removing double quotes | `printf '%s\n' "${messages[usage]}" >&2` |
| `/home/dev/core/commands/commits` | 16 | true | Removing double quotes | `printf '%s\n' "${messages[repository]}" >&2` |
| `/home/dev/core/commands/commits` | 20 | true | Removing double quotes | `printf '%s\n' "${messages[empty]}"` |
| `/home/dev/core/commands/commits` | 25 | true | Removing double quotes | `arguments+=("--max-count=$1")` |
| `/home/dev/core/commands/commits` | 27 | true | Removing double quotes | `export LESS="${LESS:-R}"` |
| `/home/dev/core/commands/commits` | 28 | true | Removing double quotes | `exec git --paginate log "${arguments[@]}" --date=short --format=medium \` |
| `/home/dev/core/commands/commitsTests.sh` | 4 | true | Removing double quotes | `commandPath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/commits` |
| `/home/dev/core/commands/commitsTests.sh` | 6 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/commands/commitsTests.sh` | 13 | true | Removing double quotes | `cd "$testDirectory"` |
| `/home/dev/core/commands/commitsTests.sh` | 14 | true | Removing double quotes | `bash "$commandPath" --help \\| rg -q 'Usage: commits'` |
| `/home/dev/core/commands/commitsTests.sh` | 15 | true | Removing double quotes | `if bash "$commandPath" 2>/dev/null; then exit 1; fi` |
| `/home/dev/core/commands/commitsTests.sh` | 18 | true | Removing double quotes | `bash "$commandPath" \\| rg -q 'No commits yet'` |
| `/home/dev/core/commands/commitsTests.sh` | 24 | true | Removing double quotes | `output=$(bash "$commandPath" 1)` |
| `/home/dev/core/commands/commitsTests.sh` | 28 | true | Removing double quotes | `output=$(bash "$commandPath")` |
| `/home/dev/core/commands/commitsTests.sh` | 32 | true | Removing double quotes | `output=$(bash "$commandPath" 1)` |
| `/home/dev/core/commands/commitsTests.sh` | 35 | true | Removing double quotes | `if bash "$commandPath" "$count" 2>/dev/null; then exit 1; fi` |
| `/home/dev/core/commands/commitsTests.sh` | 37 | true | Removing double quotes | `if bash "$commandPath" 1 extra 2>/dev/null; then exit 1; fi` |
| `/home/dev/core/commands/commitsTests.sh` | 40 | true | Removing double quotes | `printf '%s\n' "$number" > item` |
| `/home/dev/core/commands/commitsTests.sh` | 41 | true | Removing double quotes | `git commit --quiet -am "Update $number"` |
| `/home/dev/core/commands/commitsTests.sh` | 43 | true | Removing double quotes | `output=$(bash "$commandPath")` |
| `/home/dev/core/commands/commitsTests.sh` | 44 | true | Removing double quotes | `[[ $(printf '%s\n' "$output" \\| rg -c '^commit ') == 6 ]]` |
| `/home/dev/core/commands/commitsTests.sh` | 45 | true | Removing double quotes | `[[ $(printf '%s\n' "$output" \\| rg '^    ' \\| head -1) == '    Update 6' ]]` |
| `/home/dev/core/commands/commitsTests.sh` | 46 | true | Removing double quotes | `export COMMITS_COMMAND="$commandPath"` |
| `/home/dev/core/commands/commitsTests.sh` | 47 | true | Removing double quotes | `export PAGER_MARKER="$testDirectory/pager"` |
| `/home/dev/core/commands/commitsTests.sh` | 48 | false | — | `export GIT_PAGER='printf "%s" "$LESS" > "$PAGER_MARKER"; cat'` |
| `/home/dev/core/commands/commitsTests.sh` | 50 | true | Removing double quotes | `script --quiet --return --command 'bash "$COMMITS_COMMAND"' /dev/null >/dev/null` |
| `/home/dev/core/commands/commitsTests.sh` | 51 | true | Removing double quotes | `[[ $(cat "$PAGER_MARKER") == R ]]` |
| `/home/dev/core/commands/compress` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/compress` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/compress` | 7 | true | Removing double quotes | `cd "${1:-$PWD}" &&` |
| `/home/dev/core/commands/compress` | 8 | true | Removing double quotes | `zip -yr "$(basename "$PWD").zip" ./*` |
| `/home/dev/core/commands/compressWithPassword` | 15 | true | Removing double quotes | `sourcePath=$(realpath -e -- "${1:-$PWD}")` |
| `/home/dev/core/commands/compressWithPassword` | 16 | true | Removing double quotes | `sourceDirectory=$(dirname -- "$sourcePath")` |
| `/home/dev/core/commands/compressWithPassword` | 17 | true | Removing double quotes | `sourceName=$(basename -- "$sourcePath")` |
| `/home/dev/core/commands/compressWithPassword` | 18 | true | Removing double quotes | `archivePath="$PWD/$sourceName.7z"` |
| `/home/dev/core/commands/compressWithPassword` | 19 | true | Removing double quotes | `if [[ -e "$archivePath" \\|\\| -L "$archivePath" ]]; then` |
| `/home/dev/core/commands/compressWithPassword` | 20 | true | Removing double quotes | `printf 'Archive already exists: %s\n' "$archivePath" >&2` |
| `/home/dev/core/commands/compressWithPassword` | 23 | true | Removing double quotes | `if [[ ! -f "$sourcePath" && ! -d "$sourcePath" \\|\\| "$sourcePath" == / ]]; then` |
| `/home/dev/core/commands/compressWithPassword` | 27 | true | Removing double quotes | `sourceEntry="./$sourceName"` |
| `/home/dev/core/commands/compressWithPassword` | 28 | true | Removing double quotes | `if [[ -d "$sourcePath" ]]; then` |
| `/home/dev/core/commands/compressWithPassword` | 29 | true | Removing double quotes | `sourceDirectory="$sourcePath"` |
| `/home/dev/core/commands/compressWithPassword` | 32 | true | Removing double quotes | `archiveRelativePath=$(realpath -m --relative-to="$sourceDirectory" -- "$archivePath")` |
| `/home/dev/core/commands/compressWithPassword` | 38 | true | Removing double quotes | `if [[ -z "$password" \\|\\| "$password" != "$confirmation" ]]; then` |
| `/home/dev/core/commands/compressWithPassword` | 43 | true | Removing double quotes | `cd -- "$sourceDirectory"` |
| `/home/dev/core/commands/compressWithPassword` | 44 | true | Removing double quotes | `printf '%s\n%s\n' "$password" "$password" \\| 7z a -t7z -mhe=on -mx=9 -mmt="$(nproc)" -p "-x!$archiveRelativePath" -- "$archivePath" "$sourceEntry"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 4 | true | Removing double quotes | `commandPath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/compressWithPassword` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 6 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 7 | true | Removing double quotes | `mkdir "$testDirectory/source folder"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 8 | true | Removing double quotes | `mkdir "$testDirectory/source folder/nested"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 9 | true | Removing double quotes | `printf 'Nested content\n' > "$testDirectory/source folder/nested/item"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 10 | true | Removing double quotes | `printf 'Secret test content\n' > "$testDirectory/source folder/hidden name"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 11 | true | Removing double quotes | `printf 'Hidden dotfile\n' > "$testDirectory/source folder/.hidden"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 13 | true | Removing double quotes | `cd "$testDirectory"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 14 | true | Removing double quotes | `printf 'TestPasswordOnly9!\nTestPasswordOnly9!\n' \\| "$commandPath" "$testDirectory/source folder" > "$testDirectory/createLog" 2>&1` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 15 | true | Removing double quotes | `archivePath="$testDirectory/source folder.7z"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 16 | true | Removing double quotes | `[[ -f "$archivePath" ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 17 | true | Removing double quotes | `[[ $(stat -c '%a' "$archivePath") == 600 ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 18 | true | Removing double quotes | `7z l -pTestPasswordOnly9! -slt "$archivePath" > "$testDirectory/listLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 19 | true | Removing double quotes | `rg -q '7zAES' "$testDirectory/listLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 20 | true | Removing double quotes | `rg -q 'Encrypted = \+' "$testDirectory/listLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 21 | true | Removing double quotes | `if 7z l -pWrongPassword "$archivePath" > "$testDirectory/wrongLog" 2>&1; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 24 | true | Removing double quotes | `if rg -q 'hidden name\\|\.hidden' "$testDirectory/wrongLog"; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 27 | true | Removing double quotes | `7z x -pTestPasswordOnly9! "-o$testDirectory/restored" "$archivePath" > "$testDirectory/extractLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 28 | true | Removing double quotes | `cmp "$testDirectory/source folder/hidden name" "$testDirectory/restored/hidden name"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 29 | true | Removing double quotes | `cmp "$testDirectory/source folder/.hidden" "$testDirectory/restored/.hidden"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 30 | true | Removing double quotes | `cmp "$testDirectory/source folder/nested/item" "$testDirectory/restored/nested/item"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 31 | true | Removing double quotes | `[[ ! -e "$testDirectory/restored/source folder" ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 32 | true | Removing double quotes | `originalHash=$(sha256sum "$archivePath")` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 33 | true | Removing double quotes | `if "$commandPath" "$testDirectory/source folder" > "$testDirectory/existingLog" 2>&1; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 36 | true | Removing double quotes | `[[ $(sha256sum "$archivePath") == "$originalHash" ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 37 | true | Removing double quotes | `if "$commandPath" "$testDirectory/missing" > "$testDirectory/missingLog" 2>&1; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 40 | true | Removing double quotes | `cd "$testDirectory/source folder"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 41 | true | Removing double quotes | `printf 'TestPasswordOnly9!\nTestPasswordOnly9!\n' \\| "$commandPath" '.hidden' > "$testDirectory/fileLog" 2>&1` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 42 | true | Removing double quotes | `7z t -pTestPasswordOnly9! '.hidden.7z' > "$testDirectory/testLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 44 | true | Removing double quotes | `if printf '%s' "$passwords" \\| "$commandPath" 'hidden name' > "$testDirectory/rejectedLog" 2>&1; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 49 | true | Removing double quotes | `printf 'TestPasswordOnly9!\nTestPasswordOnly9!\n' \\| "$commandPath" > "$testDirectory/defaultLog" 2>&1` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 50 | true | Removing double quotes | `[[ -f "$PWD/source folder.7z" ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 51 | true | Removing double quotes | `7z l -pTestPasswordOnly9! -slt -ba 'source folder.7z' > "$testDirectory/defaultList"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 52 | true | Removing double quotes | `if rg -q '^Path = (source folder/\\|source folder\.7z$)' "$testDirectory/defaultList"; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 55 | true | Removing double quotes | `7z x -pTestPasswordOnly9! "-o$testDirectory/defaultRestored" 'source folder.7z' > "$testDirectory/defaultExtractLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 56 | true | Removing double quotes | `cmp 'hidden name' "$testDirectory/defaultRestored/hidden name"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 57 | true | Removing double quotes | `cmp nested/item "$testDirectory/defaultRestored/nested/item"` |
| `/home/dev/core/commands/connect` | 4 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/connect` | 5 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/connect` | 12 | true | Removing double quotes | `if [[ "${1:-}" == --transport ]]; then` |
| `/home/dev/core/commands/connect` | 18 | true | Removing double quotes | `read -r sshPort extractedSshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/connect` | 24 | true | Removing double quotes | `if [[ -z "$sshPort" \\|\\| -z "$sshUser" \\|\\| -z "$sshIp" ]]; then` |
| `/home/dev/core/commands/connect` | 25 | true | Removing double quotes | `error "Failed to extract SSH parameters for $domain"` |
| `/home/dev/core/commands/connect` | 30 | true | Removing double quotes | `ssh -A -o "ConnectionAttempts=$connectionAttempts" -o "ConnectTimeout=$connectionTimeoutSeconds" -o ServerAliveInterval=15 -o "ServerAliveCountMax=$serverAliveCountMax" -p "$sshPort" "$sshUser@$sshIp" "$@"` |
| `/home/dev/core/commands/connect` | 32 | true | Removing double quotes | `ssh -A -t -o "ConnectionAttempts=$connectionAttempts" -o "ConnectTimeout=$connectionTimeoutSeconds" -o ServerAliveInterval=15 -o "ServerAliveCountMax=$serverAliveCountMax" -p "$sshPort" "$sshUser@$sshIp"` |
| `/home/dev/core/commands/connectTests` | 5 | true | Removing double quotes | `trap 'rm -r -- "$directory"' EXIT` |
| `/home/dev/core/commands/connectTests` | 6 | true | Removing double quotes | `export connectionTestLog="$directory/arguments"` |
| `/home/dev/core/commands/connectTests` | 7 | true | Removing double quotes | `mkdir "$directory/bin"` |
| `/home/dev/core/commands/connectTests` | 8 | true | Removing double quotes | `cat > "$directory/bin/node" <<'script'` |
| `/home/dev/core/commands/connectTests` | 12 | true | Removing double quotes | `cat > "$directory/bin/ssh" <<'script'` |
| `/home/dev/core/commands/connectTests` | 14 | true | Removing double quotes | `printf '%s\n' "$@" > "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 16 | true | Removing double quotes | `chmod +x "$directory/bin/node" "$directory/bin/ssh"` |
| `/home/dev/core/commands/connectTests` | 17 | true | Removing double quotes | `export PATH="$directory/bin:$PATH"` |
| `/home/dev/core/commands/connectTests` | 18 | true | Removing double quotes | `env -u connectionAttempts -u connectionTimeoutSeconds "$HOME/core/commands/connect" fixture true` |
| `/home/dev/core/commands/connectTests` | 19 | true | Removing double quotes | `rg -q '^ConnectionAttempts=3$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 20 | true | Removing double quotes | `rg -q '^ConnectTimeout=15$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 21 | true | Removing double quotes | `connectionAttempts=5 connectionTimeoutSeconds=30 "$HOME/core/commands/connect" fixture true` |
| `/home/dev/core/commands/connectTests` | 22 | true | Removing double quotes | `rg -q '^ConnectionAttempts=5$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 23 | true | Removing double quotes | `rg -q '^ConnectTimeout=30$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 24 | true | Removing double quotes | `connectionAttempts=3 connectionTimeoutSeconds=15 "$HOME/core/commands/connect" fixture` |
| `/home/dev/core/commands/connectTests` | 25 | true | Removing double quotes | `rg -q '^-t$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 26 | true | Removing double quotes | `rg -q '^ConnectionAttempts=3$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 27 | true | Removing double quotes | `rg -q '^ConnectTimeout=15$' "$connectionTestLog"` |
| `/home/dev/core/commands/containers` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/containers` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/containers` | 5 | true | Replacing with single quotes | `docker container ls -a --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}\t{{.RunningFor}}"` |
| `/home/dev/core/commands/db` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/db` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/db` | 12 | true | Removing double quotes | `if [[ "$name" == *Databases* && "$name" != *SearchDatabases* ]]; then` |
| `/home/dev/core/commands/db` | 19 | true | Removing double quotes | `echo "$name"` |
| `/home/dev/core/commands/db` | 20 | true | Removing double quotes | `echo "port: $port"` |
| `/home/dev/core/commands/decompress` | 22 | true | Removing double quotes | `[[ -f "$archivePath" ]] \\|\\| continue` |
| `/home/dev/core/commands/decompress` | 24 | true | Removing double quotes | `if ! 7z x -o. -mmt="$(nproc)" -- "$archivePath"; then` |
| `/home/dev/core/commands/decompress` | 28 | true | Removing double quotes | `if [[ "$found" == false ]]; then` |
| `/home/dev/core/commands/decompress` | 32 | true | Removing double quotes | `[[ "$failed" == false ]]` |
| `/home/dev/core/commands/decompressTests` | 4 | true | Removing double quotes | `commandPath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/decompress` |
| `/home/dev/core/commands/decompressTests` | 6 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/commands/decompressTests` | 7 | true | Removing double quotes | `mkdir "$testDirectory/source" "$testDirectory/plain" "$testDirectory/protected" "$testDirectory/empty"` |
| `/home/dev/core/commands/decompressTests` | 8 | true | Removing double quotes | `printf 'Archive test content\n' > "$testDirectory/source/item"` |
| `/home/dev/core/commands/decompressTests` | 9 | true | Removing double quotes | `cd "$testDirectory/empty"` |
| `/home/dev/core/commands/decompressTests` | 10 | true | Removing double quotes | `"$commandPath" --help \\| rg -q 'Usage: decompress'` |
| `/home/dev/core/commands/decompressTests` | 11 | true | Removing double quotes | `if "$commandPath" > "$testDirectory/emptyLog" 2>&1; then exit 1; fi` |
| `/home/dev/core/commands/decompressTests` | 12 | true | Removing double quotes | `rg -q 'No ZIP or 7z files found' "$testDirectory/emptyLog"` |
| `/home/dev/core/commands/decompressTests` | 13 | true | Removing double quotes | `if "$commandPath" unexpected > "$testDirectory/usageLog" 2>&1; then exit 1; fi` |
| `/home/dev/core/commands/decompressTests` | 14 | true | Removing double quotes | `cd "$testDirectory/source"` |
| `/home/dev/core/commands/decompressTests` | 15 | true | Removing double quotes | `7z a -tzip "$testDirectory/plain/file with spaces.ZIP" item > "$testDirectory/createLog"` |
| `/home/dev/core/commands/decompressTests` | 16 | true | Removing double quotes | `7z a -t7z "$testDirectory/plain/.hidden.7Z" item >> "$testDirectory/createLog"` |
| `/home/dev/core/commands/decompressTests` | 18 | true | Removing double quotes | `7z a -tzip "$testDirectory/plain/-leading.zip" otherItem >> "$testDirectory/createLog"` |
| `/home/dev/core/commands/decompressTests` | 19 | true | Removing double quotes | `mkdir "$testDirectory/plain/directory.zip" "$testDirectory/plain/nested"` |
| `/home/dev/core/commands/decompressTests` | 20 | true | Removing double quotes | `printf 'Invalid archive\n' > "$testDirectory/plain/nested/ignored.zip"` |
| `/home/dev/core/commands/decompressTests` | 21 | true | Removing double quotes | `cd "$testDirectory/plain"` |
| `/home/dev/core/commands/decompressTests` | 22 | true | Removing double quotes | `printf 'n\n' \\| "$commandPath" > "$testDirectory/plainLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 23 | true | Removing double quotes | `cmp item "$testDirectory/source/otherItem"` |
| `/home/dev/core/commands/decompressTests` | 24 | true | Removing double quotes | `cmp otherItem "$testDirectory/source/otherItem"` |
| `/home/dev/core/commands/decompressTests` | 25 | true | Removing double quotes | `mv -- .hidden.7Z ./-leading.zip "$testDirectory/source/"` |
| `/home/dev/core/commands/decompressTests` | 27 | true | Removing double quotes | `printf 'n\n' \\| "$commandPath" > "$testDirectory/repeatLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 31 | true | Removing double quotes | `directory="$testDirectory/protected/$format$encryption"` |
| `/home/dev/core/commands/decompressTests` | 32 | true | Removing double quotes | `mkdir "$directory"` |
| `/home/dev/core/commands/decompressTests` | 33 | true | Removing double quotes | `cd "$testDirectory/source"` |
| `/home/dev/core/commands/decompressTests` | 34 | true | Removing double quotes | `arguments=(-t"$format" -pTestPasswordOnly9!)` |
| `/home/dev/core/commands/decompressTests` | 35 | true | Removing double quotes | `if [[ "$format" == 7z && "$encryption" == encrypted ]]; then arguments+=(-mhe=on); fi` |
| `/home/dev/core/commands/decompressTests` | 36 | true | Removing double quotes | `if [[ "$format" == zip && "$encryption" == encrypted ]]; then arguments+=(-mem=AES256); fi` |
| `/home/dev/core/commands/decompressTests` | 37 | true | Removing double quotes | `7z a "${arguments[@]}" "$directory/archive.$format" otherItem >> "$testDirectory/createLog"` |
| `/home/dev/core/commands/decompressTests` | 38 | true | Removing double quotes | `cd "$directory"` |
| `/home/dev/core/commands/decompressTests` | 39 | true | Removing double quotes | `if printf 'IncorrectPassword\nIncorrectPassword\n' \\| "$commandPath" > "$testDirectory/wrongLog" 2>&1; then exit 1; fi` |
| `/home/dev/core/commands/decompressTests` | 41 | true | Removing double quotes | `printf 'TestPasswordOnly9!\n' \\| "$commandPath" > "$testDirectory/protectedLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 42 | true | Removing double quotes | `cmp otherItem "$testDirectory/source/otherItem"` |
| `/home/dev/core/commands/decompressTests` | 45 | true | Removing double quotes | `cd "$testDirectory/empty"` |
| `/home/dev/core/commands/decompressTests` | 47 | true | Removing double quotes | `cp "$testDirectory/source/-leading.zip" working.zip` |
| `/home/dev/core/commands/decompressTests` | 48 | true | Removing double quotes | `if "$commandPath" > "$testDirectory/failureLog" 2>&1; then exit 1; fi` |
| `/home/dev/core/commands/decompressTests` | 49 | true | Removing double quotes | `cmp otherItem "$testDirectory/source/otherItem"` |
| `/home/dev/core/commands/decompressTests` | 50 | true | Removing double quotes | `mkdir -p "$testDirectory/roundTrip/source folder/nested" "$testDirectory/roundTrip/restored"` |
| `/home/dev/core/commands/decompressTests` | 51 | true | Removing double quotes | `printf 'Top-level content\n' > "$testDirectory/roundTrip/source folder/item"` |
| `/home/dev/core/commands/decompressTests` | 52 | true | Removing double quotes | `printf 'Hidden content\n' > "$testDirectory/roundTrip/source folder/.hidden"` |
| `/home/dev/core/commands/decompressTests` | 53 | true | Removing double quotes | `printf 'Nested content\n' > "$testDirectory/roundTrip/source folder/nested/item"` |
| `/home/dev/core/commands/decompressTests` | 54 | true | Removing double quotes | `cd "$testDirectory/roundTrip/restored"` |
| `/home/dev/core/commands/decompressTests` | 55 | true | Removing double quotes | `printf 'TestPasswordOnly9!\nTestPasswordOnly9!\n' \\| "${commandPath%/*}/compressWithPassword" \` |
| `/home/dev/core/commands/decompressTests` | 56 | true | Removing double quotes | `"$testDirectory/roundTrip/source folder" > "$testDirectory/roundTripCreateLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 57 | true | Removing double quotes | `printf 'TestPasswordOnly9!\n' \\| "$commandPath" > "$testDirectory/roundTripExtractLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 58 | true | Removing double quotes | `cmp item "$testDirectory/roundTrip/source folder/item"` |
| `/home/dev/core/commands/decompressTests` | 59 | true | Removing double quotes | `cmp .hidden "$testDirectory/roundTrip/source folder/.hidden"` |
| `/home/dev/core/commands/decompressTests` | 60 | true | Removing double quotes | `cmp nested/item "$testDirectory/roundTrip/source folder/nested/item"` |
| `/home/dev/core/commands/findMine` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/findMine` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/findMine` | 5 | true | Removing double quotes | `find "$@" -type f \` |
| `/home/dev/core/commands/fixNode` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/fixNode` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/fixNode` | 5 | true | Replacing with single quotes | `dir="/var/tmp/api/nodeModules"` |
| `/home/dev/core/commands/fixNode` | 7 | true | Removing double quotes | `find "$dir" -mindepth 1 -maxdepth 1 -type d -name '.*' -exec rm -rf {} +` |
| `/home/dev/core/commands/fixPackage` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/fixPackage` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/fixPackage` | 13 | true | Removing double quotes | `version=$(node -p "require('./package-lock.json').packages['node_modules/' + process.argv[1]]?.version \\|\\| ''" "$library")` |
| `/home/dev/core/commands/fixPackage` | 15 | true | Removing double quotes | `echo "Library not found in package-lock.json: $library"` |
| `/home/dev/core/commands/fixPackage` | 19 | true | Removing double quotes | `specification="${library}@${version}"` |
| `/home/dev/core/commands/fixPackage` | 20 | true | Removing double quotes | `npm cache ls "$specification" \\|` |
| `/home/dev/core/commands/fixPackage` | 23 | true | Removing double quotes | `npm cache clean "$cacheKey" --force` |
| `/home/dev/core/commands/fixPackage` | 27 | true | Removing double quotes | `npm cache add "$specification" --registry="$registry"` |
| `/home/dev/core/commands/fixPackage` | 30 | true | Removing double quotes | `packageDirectory="node_modules/$library"` |
| `/home/dev/core/commands/fixPackage` | 31 | true | Removing double quotes | `packageParent=$(dirname "$packageDirectory")` |
| `/home/dev/core/commands/fixPackage` | 32 | true | Removing double quotes | `packageName=$(basename "$library")` |
| `/home/dev/core/commands/fixPackage` | 34 | true | Removing double quotes | `rm -rf "$packageDirectory"` |
| `/home/dev/core/commands/fixPackage` | 35 | true | Removing double quotes | `find "$packageParent" \` |
| `/home/dev/core/commands/fixPackage` | 39 | true | Removing double quotes | `-name ".${packageName}-*" \` |
| `/home/dev/core/commands/fixPackage` | 42 | true | Removing double quotes | `npm install "$specification" \` |
| `/home/dev/core/commands/fixPackage` | 45 | true | Removing double quotes | `--registry="$registry"` |
| `/home/dev/core/commands/imageSize` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/imageSize` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/imageSize` | 6 | false | — | `\\| jq -r '"Size: " + (([.layers[].size] \\| add / 1024 / 1024 \\| round)\\|tostring) + " MB"'` |
| `/home/dev/core/commands/images` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/images` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/images` | 6 | true | Replacing with single quotes | `docker images --format "table {{.Repository}}\t{{.Tag}}\t{{.ID}}\t{{.CreatedSince}}\t{{.Size}}"` |
| `/home/dev/core/commands/import` | 8 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/import` | 9 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/import` | 12 | true | Replacing with single quotes | `info "Holism import"` |
| `/home/dev/core/commands/import` | 16 | true | Replacing with single quotes | `search=${2:-""}` |
| `/home/dev/core/commands/import` | 18 | true | Removing double quotes | `if [[ -z "$domain" ]]; then` |
| `/home/dev/core/commands/import` | 19 | true | Replacing with single quotes | `error "domain is not provided"` |
| `/home/dev/core/commands/import` | 24 | true | Replacing with single quotes | `secretFile=""` |
| `/home/dev/core/commands/import` | 26 | true | Removing double quotes | `case "${file##*/}" in` |
| `/home/dev/core/commands/import` | 29 | true | Removing double quotes | `if jq -e --arg domain "$domain" '((.ssh.domains // []) \\| index($domain)) != null and any(.deployment.instances[]?; .domain == $domain)' "$file" >/dev/null; then` |
| `/home/dev/core/commands/import` | 30 | true | Removing double quotes | `secretFile="$file"` |
| `/home/dev/core/commands/import` | 35 | true | Removing double quotes | `if [[ -z "$secretFile" ]]; then` |
| `/home/dev/core/commands/import` | 36 | true | Removing double quotes | `error "No matching secrets file found for $domain in $HOME/secrets"` |
| `/home/dev/core/commands/import` | 41 | true | Removing double quotes | `vcsRepo=$(jq -r --arg domain "$domain" '.deployment \\| select(.instances[].domain == $domain) \\| .vcsRepo' "$secretFile")` |
| `/home/dev/core/commands/import` | 42 | true | Removing double quotes | `serverDirectory=$(jq -r --arg domain "$domain" '.deployment.instances[] \\| select(.domain == $domain) \\| .serverDirectory' "$secretFile")` |
| `/home/dev/core/commands/import` | 44 | true | Removing double quotes | `if [[ -z "$vcsRepo" \\|\\| "$vcsRepo" == "null" ]]; then` |
| `/home/dev/core/commands/import` | 45 | true | Removing double quotes | `error "vcsRepo not found for $domain"` |
| `/home/dev/core/commands/import` | 49 | true | Removing double quotes | `if [[ -z "$serverDirectory" \\|\\| "$serverDirectory" == "null" ]]; then` |
| `/home/dev/core/commands/import` | 50 | true | Removing double quotes | `error "serverDirectory not found for $domain"` |
| `/home/dev/core/commands/import` | 55 | true | Removing double quotes | `targetContainer="${vcsRepo}Databases"` |
| `/home/dev/core/commands/import` | 57 | true | Removing double quotes | `read -r sshPort sshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/import` | 59 | true | Removing double quotes | `tempDir=$(mktemp -d "/tmp/${domain}.databasesBackup.XXXXXX")` |
| `/home/dev/core/commands/import` | 60 | true | Removing double quotes | `trap 'rm -rf "$tempDir"' EXIT` |
| `/home/dev/core/commands/import` | 62 | true | Removing double quotes | `remoteDirectory="/home/$sshUser/$serverDirectory/backupDirectory/databases"` |
| `/home/dev/core/commands/import` | 65 | true | Removing double quotes | `downloadSemaphore="$tempDir/downloadSemaphore"` |
| `/home/dev/core/commands/import` | 66 | true | Removing double quotes | `mkfifo "$downloadSemaphore"` |
| `/home/dev/core/commands/import` | 67 | true | Removing double quotes | `exec {downloadSemaphoreDescriptor}<>"$downloadSemaphore"` |
| `/home/dev/core/commands/import` | 68 | true | Removing double quotes | `rm "$downloadSemaphore"` |
| `/home/dev/core/commands/import` | 74 | true | Removing double quotes | `if [[ -z "$search" ]]; then` |
| `/home/dev/core/commands/import` | 77 | true | Removing double quotes | `remotePattern="*$search*.archive"` |
| `/home/dev/core/commands/import` | 80 | true | Removing double quotes | `if ! archiveListing=$(ssh -o BatchMode=yes -o ConnectTimeout=10 -p "$sshPort" "$sshUser@$sshIp" \` |
| `/home/dev/core/commands/import` | 81 | false | — | `"find '$remoteDirectory' -maxdepth 1 -type f -name '$remotePattern' -printf '%f\n'"); then` |
| `/home/dev/core/commands/import` | 82 | true | Removing double quotes | `error "Could not list database archives in $remoteDirectory for $domain"` |
| `/home/dev/core/commands/import` | 88 | true | Removing double quotes | `if [[ -n "$archiveListing" ]]; then` |
| `/home/dev/core/commands/import` | 89 | true | Removing double quotes | `mapfile -t archiveNames < <(printf '%s\n' "$archiveListing" \\| LC_ALL=C sort)` |
| `/home/dev/core/commands/import` | 93 | true | Removing double quotes | `error "No database archives found for $domain"` |
| `/home/dev/core/commands/import` | 99 | true | Removing double quotes | `for archiveName in "${archiveNames[@]}"; do` |
| `/home/dev/core/commands/import` | 100 | true | Removing double quotes | `archiveDatabases["${archiveName%.archive}"]=true` |
| `/home/dev/core/commands/import` | 106 | true | Removing double quotes | `docker exec "$targetContainer" mongosh --quiet \` |
| `/home/dev/core/commands/import` | 110 | true | Removing double quotes | `--eval "void db.getSiblingDB('$databaseName').dropDatabase()"` |
| `/home/dev/core/commands/import` | 111 | true | Removing double quotes | `success "$databaseName dropped"` |
| `/home/dev/core/commands/import` | 123 | true | Removing double quotes | `if serverCopy "$domain:$remoteDirectory/$archiveName" "$archivePath"; then` |
| `/home/dev/core/commands/import` | 128 | true | Removing double quotes | `rm -f "$archivePath"` |
| `/home/dev/core/commands/import` | 129 | true | Removing double quotes | `warning "$archiveName download attempt $downloadAttempt failed"` |
| `/home/dev/core/commands/import` | 136 | true | Removing double quotes | `return "$downloadStatus"` |
| `/home/dev/core/commands/import` | 141 | true | Removing double quotes | `local archivePath="$tempDir/$archiveName"` |
| `/home/dev/core/commands/import` | 144 | true | Removing double quotes | `downloadArchive "$archiveName" "$archivePath" \\|\\| return 1` |
| `/home/dev/core/commands/import` | 145 | true | Removing double quotes | `success "$databaseName downloaded"` |
| `/home/dev/core/commands/import` | 147 | true | Removing double quotes | `dropDatabase "$databaseName" \\|\\| return 1` |
| `/home/dev/core/commands/import` | 149 | true | Removing double quotes | `docker exec -i "$targetContainer" mongorestore \` |
| `/home/dev/core/commands/import` | 156 | true | Removing double quotes | `--gzip < "$archivePath" \\|\\| return 1` |
| `/home/dev/core/commands/import` | 158 | true | Removing double quotes | `success "$databaseName imported"` |
| `/home/dev/core/commands/import` | 161 | true | Replacing with single quotes | `info "Importing parts ..."` |
| `/home/dev/core/commands/import` | 165 | true | Removing double quotes | `docker exec "$targetContainer" mongosh \` |
| `/home/dev/core/commands/import` | 170 | true | Replacing with single quotes | `--eval "db.adminCommand({ listDatabases: 1 }).databases.map(d => d.name).join('\n')"` |
| `/home/dev/core/commands/import` | 176 | true | Removing double quotes | `for archiveName in "${archiveNames[@]}"; do` |
| `/home/dev/core/commands/import` | 177 | true | Removing double quotes | `importDatabase "$archiveName" &` |
| `/home/dev/core/commands/import` | 178 | true | Removing double quotes | `pids+=("$!")` |
| `/home/dev/core/commands/import` | 179 | true | Removing double quotes | `jobNames+=("${archiveName%.archive}")` |
| `/home/dev/core/commands/import` | 182 | true | Removing double quotes | `for databaseName in "${existingDatabases[@]}"; do` |
| `/home/dev/core/commands/import` | 183 | true | Removing double quotes | `if [[ "$databaseName" == "admin" \\|\\| "$databaseName" == "local" \\|\\| "$databaseName" == "config" ]]; then` |
| `/home/dev/core/commands/import` | 186 | true | Removing double quotes | `if [[ -n "$search" && "$databaseName" != *"$search"* ]]; then` |
| `/home/dev/core/commands/import` | 189 | true | Removing double quotes | `if [[ -n "${archiveDatabases[$databaseName]:-}" ]]; then` |
| `/home/dev/core/commands/import` | 193 | true | Removing double quotes | `dropDatabase "$databaseName" &` |
| `/home/dev/core/commands/import` | 194 | true | Removing double quotes | `pids+=("$!")` |
| `/home/dev/core/commands/import` | 195 | true | Removing double quotes | `jobNames+=("$databaseName")` |
| `/home/dev/core/commands/import` | 199 | true | Removing double quotes | `for jobIndex in "${!pids[@]}"; do` |
| `/home/dev/core/commands/import` | 200 | true | Removing double quotes | `if ! wait "${pids[$jobIndex]}"; then` |
| `/home/dev/core/commands/import` | 201 | true | Removing double quotes | `error "${jobNames[$jobIndex]} import failed"` |
| `/home/dev/core/commands/import` | 206 | true | Removing double quotes | `if [[ "$hasFailures" == true ]]; then` |
| `/home/dev/core/commands/import` | 208 | true | Removing double quotes | `error "Import failed for $domain"` |
| `/home/dev/core/commands/import` | 214 | true | Removing double quotes | `success "Import finished for $domain"` |
| `/home/dev/core/commands/installPackages` | 4 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/installPackages` | 5 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/installPackages` | 9 | true | Removing double quotes | `processName=$(basename "$PWD")` |
| `/home/dev/core/commands/installPackages` | 10 | true | Removing double quotes | `if [[ ( "$processName" == *Api \\|\\| "$processName" == api ) && -n "${apiRepo:-}" ]]; then` |
| `/home/dev/core/commands/installPackages` | 11 | true | Removing double quotes | `cd "$home/$apiRepo"` |
| `/home/dev/core/commands/installPackages` | 14 | true | Removing double quotes | `lockName=$(printf '%s' "$PWD" \\| sha256sum \\| cut -d' ' -f1)` |
| `/home/dev/core/commands/installPackages` | 15 | true | Removing double quotes | `exec 9>"${TMPDIR:-/tmp}/packageInstall${lockName}"` |
| `/home/dev/core/commands/installPackages` | 18 | true | Removing double quotes | `if [[ "${1:-}" == --if-needed ]]; then` |
| `/home/dev/core/commands/installPackages` | 21 | true | Removing double quotes | `[[ "$(sha256sum package-lock.json \\| cut -d' ' -f1)" == "$(cat node_modules/.installedLockHash 2>/dev/null)" ]] &&` |
| `/home/dev/core/commands/installPackages` | 22 | true | Removing double quotes | `[[ "$(sha256sum package.json \\| cut -d' ' -f1)" == "$(cat node_modules/.installedPackageHash 2>/dev/null)" ]]; then` |
| `/home/dev/core/commands/installPackages` | 27 | true | Removing double quotes | `if ! npm install --legacy-peer-deps --no-audit --no-fund "$@"; then` |
| `/home/dev/core/commands/installPackages` | 37 | true | Removing double quotes | `if [[ ( "$processName" == *Panel \\|\\| "$processName" == panel ) && -f /tmp/panelInitializationFailed ]]; then` |
| `/home/dev/core/commands/manage` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/manage` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/manage` | 5 | true | Removing double quotes | `sshUserOverride=root connect "$@"` |
| `/home/dev/core/commands/newSite/barrels` | 4 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/barrels` | 5 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/barrels` | 9 | true | Removing double quotes | `[ -d "$dir" ] \\|\\| continue` |
| `/home/dev/core/commands/newSite/barrels` | 10 | true | Removing double quotes | `topLevelDir=$(basename "$dir")` |
| `/home/dev/core/commands/newSite/barrels` | 11 | true | Removing double quotes | `node $home/core/commands/newSite/generateExports.js "$topLevelDir" parts` |
| `/home/dev/core/commands/newSite/barrels` | 12 | true | Removing double quotes | `node $home/core/commands/site/createPartItemBarrels.js "$topLevelDir"` |
| `/home/dev/core/commands/newSite/barrels` | 15 | true | Removing double quotes | `[ -d "$dir" ] \\|\\| continue` |
| `/home/dev/core/commands/newSite/barrels` | 16 | true | Removing double quotes | `topLevelDir=$(basename "$dir")` |
| `/home/dev/core/commands/newSite/barrels` | 17 | true | Removing double quotes | `[ "$topLevelDir" = "sharedFallbacks" ] && continue` |
| `/home/dev/core/commands/newSite/barrels` | 18 | true | Removing double quotes | `node $home/core/commands/newSite/generateExports.js "$topLevelDir" pageParts` |
| `/home/dev/core/commands/newSite/initialize` | 4 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/initialize` | 5 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/install` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/install` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/watchForAst` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/watchForAst` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/watchForAst` | 23 | true | Replacing with single quotes | `--exclude "exports.jsx" \\|` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 13 | true | Removing double quotes | `case "$directory" in` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 14 | true | Removing double quotes | `"$pagePartsBase"/*)` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 16 | true | Removing double quotes | `relativeDirectory=${directory#"$pagePartsBase"/}` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 18 | true | Removing double quotes | `"$partsBase"/*)` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 20 | true | Removing double quotes | `relativeDirectory=${directory#"$partsBase"/}` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 27 | true | Removing double quotes | `if [ -n "$relativeDirectory" ]; then` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 33 | true | Removing double quotes | `case "$topLevelDirectory" in` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 39 | true | Removing double quotes | `node "$home/core/commands/newSite/generateExports.js" "$topLevelDirectory" "$target"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 40 | true | Removing double quotes | `if [ "$target" = parts ]; then` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 41 | true | Removing double quotes | `node "$home/core/commands/site/createPartItemBarrels.js" "$topLevelDirectory"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 43 | true | Removing double quotes | `node "$home/core/commands/newSite/initializeSiteBarrels.js"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 56 | true | Removing double quotes | `"$partsBase" \` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 57 | true | Removing double quotes | `"$pagePartsBase" \\|` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 59 | true | Removing double quotes | `echo "$directory$file $event"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 60 | true | Removing double quotes | `regenerateExports "$directory" "$file"` |
| `/home/dev/core/commands/open` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/open` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/open` | 7 | true | Removing double quotes | `find "$HOME" -maxdepth 1 -mindepth 1 -type d -exec test -d "{}/.git" \; -print \` |
| `/home/dev/core/commands/open` | 9 | true | Removing double quotes | `\\| jq --raw-input --slurp '{ folders: split("\n") \\| map(select(length > 0) \\| { path: . }) }' > "$workspacePath"` |
| `/home/dev/core/commands/open` | 11 | true | Removing double quotes | `"$HOME/core/commands/close"` |
| `/home/dev/core/commands/open` | 12 | true | Removing double quotes | `code --new-window "$workspacePath"` |
| `/home/dev/core/commands/panel/initialize` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/panel/initialize` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/panel/initialize` | 7 | true | Removing double quotes | `mkdir -p "$base/public"` |
| `/home/dev/core/commands/panel/initialize` | 8 | true | Removing double quotes | `if [[ ! -s "$path" ]]; then` |
| `/home/dev/core/commands/panel/initialize` | 9 | true | Removing double quotes | `printf '{}\n' > "$path"` |
| `/home/dev/core/commands/panel/install` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/panel/install` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/panel/install` | 7 | true | Removing double quotes | `cd "$home/$repo/$process"` |
| `/home/dev/core/commands/panel/watch` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/panel/watch` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/panel/watch` | 16 | true | Removing double quotes | `"$base/src" \\|` |
| `/home/dev/core/commands/panel/watch` | 18 | true | Removing double quotes | `case "$file" in` |
| `/home/dev/core/commands/panel/watch` | 20 | true | Removing double quotes | `echo "$directory$file $event"` |
| `/home/dev/core/commands/panel/watch` | 21 | true | Removing double quotes | `node "$home/core/commands/panel/generateExports.js"` |
| `/home/dev/core/commands/passless` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/passless` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/passless` | 5 | true | Removing double quotes | `if sudo rg -q "^$(whoami)" /etc/sudoers; then` |
| `/home/dev/core/commands/passless` | 6 | true | Removing double quotes | `echo "User $(whoami) is already in the sudoers file."` |
| `/home/dev/core/commands/passless` | 8 | true | Removing double quotes | `echo "$(whoami) ALL=(ALL:ALL) NOPASSWD: ALL" \\| sudo tee -a /etc/sudoers > /dev/null` |
| `/home/dev/core/commands/passless` | 9 | true | Removing double quotes | `echo "User $(whoami) has been added to the sudoers file with all privileges."` |
| `/home/dev/core/commands/publishWithoutBuild` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/publishWithoutBuild` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/publishWithoutBuild` | 5 | true | Removing double quotes | `publishWithoutBuild=true publish "$@"` |
| `/home/dev/core/commands/pushAll` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/pushAll` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/pushAll` | 8 | true | Replacing with single quotes | `repo=$(dirname "{}")` |
| `/home/dev/core/commands/pushAll` | 10 | true | Removing double quotes | `output=$(git -C "$repo" push 2>&1)` |
| `/home/dev/core/commands/pushAll` | 14 | true | Removing double quotes | `echo "==== ERROR: $repo ===="` |
| `/home/dev/core/commands/pushAll` | 15 | true | Removing double quotes | `echo "$output"` |
| `/home/dev/core/commands/pushAll` | 18 | true | Removing double quotes | `echo "✔ pushed: $repo"` |
| `/home/dev/core/commands/reclone` | 7 | true | Removing double quotes | `if [[ "$repoRoot" != "$repoDirectory" \\|\\| ! -d .git \\|\\| -L .git ]]; then` |
| `/home/dev/core/commands/reclone` | 14 | true | Removing double quotes | `if [[ ! "$origin" =~ $githubRemote ]]; then` |
| `/home/dev/core/commands/reclone` | 20 | true | Removing double quotes | `if [[ ! "$repo" =~ ^[[:alnum:]_][[:alnum:]_.-]*$ ]]; then` |
| `/home/dev/core/commands/reclone` | 26 | true | Removing double quotes | `cloneCommand=$(realpath -- "$cloneCommand") \\|\\| return` |
| `/home/dev/core/commands/reclone` | 27 | true | Removing double quotes | `if [[ "$cloneCommand" == "$repoDirectory/"* ]]; then` |
| `/home/dev/core/commands/reclone` | 33 | true | Removing double quotes | `rm -rf -- "$repoDirectory" \\|\\| return` |
| `/home/dev/core/commands/reclone` | 34 | true | Removing double quotes | `cloneDestination=$repoDirectory "$cloneCommand" "$org" "$repo" \\|\\| return` |
| `/home/dev/core/commands/reclone` | 35 | true | Removing double quotes | `[[ -d "$repoDirectory/.git" ]] \\|\\| return 1` |
| `/home/dev/core/commands/reclone` | 36 | true | Removing double quotes | `git -C "$repoDirectory" remote get-url origin >/dev/null \\|\\| return` |
| `/home/dev/core/commands/reclone` | 37 | true | Removing double quotes | `cd -P -- "$repoDirectory" \\|\\| return` |
| `/home/dev/core/commands/reclone` | 40 | true | Removing double quotes | `if [[ "${BASH_SOURCE[0]}" != "$0" ]]; then` |
| `/home/dev/core/commands/resetAgenticAi` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetAgenticAi` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetAgenticAi` | 6 | true | Removing double quotes | `pkill -u "$USER" -x codex 2>/dev/null` |
| `/home/dev/core/commands/resetContainerEngine` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetContainerEngine` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetContainerEngine` | 7 | true | Removing double quotes | `for connection in $(nmcli -t -f NAME,TYPE connection show \\| awk -F: '$2 == "bridge" && $1 ~ /^br-/ {print $1}'); do sudo nmcli connection delete "$connection"; done; \` |
| `/home/dev/core/commands/resetContainerEngine` | 8 | true | Removing double quotes | `for bridge in $(ip -o link show type bridge \\| awk -F': ' '$2 ~ /^br-/ {print $2}'); do sudo ip link delete "$bridge" 2>/dev/null; done; \` |
| `/home/dev/core/commands/resetProcessType` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetProcessType` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetProcessType` | 7 | true | Removing double quotes | `. "$HOME/core/scripts/logger.sh"` |
| `/home/dev/core/commands/resetProcessType` | 9 | true | Removing double quotes | `if [ -z "$processType" ]; then` |
| `/home/dev/core/commands/resetProcessType` | 10 | true | Replacing with single quotes | `errorAndExit "Process type is not provided"` |
| `/home/dev/core/commands/resetProcessType` | 13 | true | Removing double quotes | `sudo rm -rf "/var/tmp/$processType"` |
| `/home/dev/core/commands/resetProcessType` | 15 | true | Removing double quotes | `processType=$(echo "$processType" \\| tr '[:upper:]' '[:lower:]')` |
| `/home/dev/core/commands/resetProcessType` | 17 | true | Removing double quotes | `pascalCase="$(tr '[:lower:]' '[:upper:]' <<< "${processType:0:1}")${processType:1}"` |
| `/home/dev/core/commands/resetProcessType` | 20 | true | Removing double quotes | `-name "*$processType" \` |
| `/home/dev/core/commands/resetProcessType` | 21 | true | Removing double quotes | `-o -name "*$pascalCase" \` |
| `/home/dev/core/commands/resetRunnable` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetRunnable` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetRunnable` | 9 | true | Removing double quotes | `if [ -z "$runnable" ]; then` |
| `/home/dev/core/commands/resetRunnable` | 10 | true | Replacing with single quotes | `errorAndExit "Runnable is not provided"` |
| `/home/dev/core/commands/resetRunnable` | 17 | true | Removing double quotes | `tenantsPath="$HOME/$runnable/common/tenants"` |
| `/home/dev/core/commands/resetRunnable` | 19 | true | Removing double quotes | `if [ ! -f "$tenantsPath" ]; then` |
| `/home/dev/core/commands/resetRunnable` | 25 | true | Removing double quotes | `find $HOME/webServer -type f -iname "*$domain*" -delete 2>/dev/null` |
| `/home/dev/core/commands/resetRunnable` | 26 | true | Removing double quotes | `done < "$tenantsPath"` |
| `/home/dev/core/commands/resetWebServer` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetWebServer` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetWebServer` | 19 | true | Replacing with single quotes | `echo "Nginx test failed"` |
| `/home/dev/core/commands/runOnServer` | 4 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/runOnServer` | 5 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/runOnServer` | 17 | true | Removing double quotes | `read -r sshPort sshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/runOnServer` | 18 | true | Removing double quotes | `if [[ -z "$sshPort" \\|\\| -z "$sshUser" \\|\\| -z "$sshIp" ]]; then` |
| `/home/dev/core/commands/runOnServer` | 19 | true | Removing double quotes | `error "Failed to extract SSH parameters for $domain"` |
| `/home/dev/core/commands/runOnServer` | 26 | true | Removing double quotes | `-p "$sshPort" \` |
| `/home/dev/core/commands/runOnServer` | 27 | true | Removing double quotes | `"$sshUser@$sshIp" \` |
| `/home/dev/core/commands/runOnServer` | 28 | true | Removing double quotes | `"$@"` |
| `/home/dev/core/commands/runnables` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/runnables` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/runnables` | 9 | true | Removing double quotes | `find "$HOME" -mindepth 2 -maxdepth 2 -type d -name ".git" \\| while read gitDir; do` |
| `/home/dev/core/commands/runnables` | 10 | true | Removing double quotes | `repoDir=$(dirname "$gitDir")` |
| `/home/dev/core/commands/runnables` | 11 | true | Removing double quotes | `if [ -f "$repoDir/common/tenants" ]; then` |
| `/home/dev/core/commands/runnables` | 12 | true | Removing double quotes | `name=$(basename "$repoDir")` |
| `/home/dev/core/commands/runnables` | 13 | true | Removing double quotes | `info "$name"` |
| `/home/dev/core/commands/scanPorts` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/scanPorts` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/scanPorts` | 5 | true | Removing double quotes | `. "$HOME/core/scripts/logger.sh"` |
| `/home/dev/core/commands/scanPorts` | 7 | true | Removing double quotes | `if [ -z "$1" ]; then` |
| `/home/dev/core/commands/scanPorts` | 8 | true | Replacing with single quotes | `info "Usage: scanPorts <domainOrIp>"` |
| `/home/dev/core/commands/scanPorts` | 12 | true | Removing double quotes | `target="$1"` |
| `/home/dev/core/commands/scanPorts` | 13 | true | Replacing with single quotes | `outputDir="/tmp/scannedPorts"` |
| `/home/dev/core/commands/scanPorts` | 14 | true | Removing double quotes | `outputPath="${outputDir}/${target}"` |
| `/home/dev/core/commands/scanPorts` | 16 | true | Removing double quotes | `mkdir -p "$outputDir"` |
| `/home/dev/core/commands/scanPorts` | 18 | true | Removing double quotes | `echo "Scanning $target..."` |
| `/home/dev/core/commands/scanPorts` | 19 | true | Removing double quotes | `sudo nmap -sS -sV -p- "$target" -oA "$outputPath"` |
| `/home/dev/core/commands/scanPorts` | 21 | true | Removing double quotes | `info "Scan complete. Results saved to $outputDir"` |
| `/home/dev/core/commands/serverCopy` | 9 | true | Removing double quotes | `if [[ -z "$sourcePath" \\|\\| -z "$destinationPath" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 14 | true | Removing double quotes | `if [[ "$sourcePath" == *:* ]]; then` |
| `/home/dev/core/commands/serverCopy` | 15 | true | Removing double quotes | `remote="$sourcePath"` |
| `/home/dev/core/commands/serverCopy` | 16 | true | Removing double quotes | `localPath="$destinationPath"` |
| `/home/dev/core/commands/serverCopy` | 18 | true | Removing double quotes | `elif [[ "$destinationPath" == *:* ]]; then` |
| `/home/dev/core/commands/serverCopy` | 19 | true | Removing double quotes | `remote="$destinationPath"` |
| `/home/dev/core/commands/serverCopy` | 20 | true | Removing double quotes | `localPath="$sourcePath"` |
| `/home/dev/core/commands/serverCopy` | 23 | true | Replacing with single quotes | `error "Either source or destination must be remote."` |
| `/home/dev/core/commands/serverCopy` | 27 | true | Removing double quotes | `domain="${remote%%:*}"` |
| `/home/dev/core/commands/serverCopy` | 28 | true | Removing double quotes | `remotePath="${remote#*:}"` |
| `/home/dev/core/commands/serverCopy` | 30 | true | Removing double quotes | `if [[ -z "$remotePath" \\|\\| "$remotePath" == "$remote" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 31 | true | Replacing with single quotes | `error "Invalid remote path. Use the format domain:/path/to/file"` |
| `/home/dev/core/commands/serverCopy` | 35 | true | Removing double quotes | `read -r sshPort sshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/serverCopy` | 36 | true | Removing double quotes | `copyOptions=(-o "ConnectionAttempts=${connectionAttempts:-3}" -o "ConnectTimeout=${connectionTimeoutSeconds:-15}" -o ServerAliveInterval=15 -o "ServerAliveCountMax=${serverAliveCountMax:-12}")` |
| `/home/dev/core/commands/serverCopy` | 38 | true | Removing double quotes | `if [[ -z "$sshPort" \\|\\| -z "$sshUser" \\|\\| -z "$sshIp" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 39 | true | Removing double quotes | `error "Failed to extract SSH parameters for $domain"` |
| `/home/dev/core/commands/serverCopy` | 43 | true | Removing double quotes | `if [[ "$remoteIsSource" == false && "${transferMode:-changes}" == chunks && -f "$localPath" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 44 | true | Removing double quotes | `bash "$HOME/core/scripts/transferFileChunks.sh" "$localPath" "$domain" "$remotePath"` |
| `/home/dev/core/commands/serverCopy` | 48 | true | Removing double quotes | `if [[ "$remoteIsSource" == true ]]; then` |
| `/home/dev/core/commands/serverCopy` | 50 | true | Removing double quotes | `if [[ "$remotePath" == *'*'* \\|\\| "$remotePath" == *'?'* \\|\\| "$remotePath" == *'['* ]]; then` |
| `/home/dev/core/commands/serverCopy` | 52 | true | Removing double quotes | `remoteDirectory="${remotePath%/*}"` |
| `/home/dev/core/commands/serverCopy` | 53 | true | Removing double quotes | `remotePattern="${remotePath##*/}"` |
| `/home/dev/core/commands/serverCopy` | 55 | false | — | `mapfile -t remoteFiles < <(ssh "${copyOptions[@]}" -p "$sshPort" "$sshUser@$sshIp" "find '$remoteDirectory' -maxdepth 1 -type f -name '$remotePattern' -printf '%f\n' \\| LC_ALL=C sort")` |
| `/home/dev/core/commands/serverCopy` | 58 | true | Removing double quotes | `error "No files found matching $remotePath"` |
| `/home/dev/core/commands/serverCopy` | 62 | true | Removing double quotes | `for remoteFile in "${remoteFiles[@]}"; do` |
| `/home/dev/core/commands/serverCopy` | 63 | true | Removing double quotes | `scp "${copyOptions[@]}" -P "$sshPort" "$sshUser@$sshIp:$remoteDirectory/$remoteFile" "$localPath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 66 | true | Removing double quotes | `elif ssh "${copyOptions[@]}" -p "$sshPort" "$sshUser@$sshIp" \` |
| `/home/dev/core/commands/serverCopy` | 67 | false | — | `"test -d '$remotePath'" >/dev/null 2>&1; then` |
| `/home/dev/core/commands/serverCopy` | 69 | true | Removing double quotes | `directoryName="${remotePath##*/}"` |
| `/home/dev/core/commands/serverCopy` | 70 | true | Removing double quotes | `localDirectory="$localPath/$directoryName"` |
| `/home/dev/core/commands/serverCopy` | 72 | true | Removing double quotes | `mkdir -p "$localDirectory"` |
| `/home/dev/core/commands/serverCopy` | 74 | false | — | `mapfile -t remoteFiles < <(ssh "${copyOptions[@]}" -p "$sshPort" "$sshUser@$sshIp" "find '$remotePath' -maxdepth 1 -type f -printf '%f\n' \\| LC_ALL=C sort")` |
| `/home/dev/core/commands/serverCopy` | 77 | true | Removing double quotes | `error "No files found in $remotePath"` |
| `/home/dev/core/commands/serverCopy` | 81 | true | Removing double quotes | `for remoteFile in "${remoteFiles[@]}"; do` |
| `/home/dev/core/commands/serverCopy` | 82 | true | Removing double quotes | `scp "${copyOptions[@]}" -P "$sshPort" "$sshUser@$sshIp:$remotePath/$remoteFile" "$localDirectory" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 87 | true | Removing double quotes | `scp "${copyOptions[@]}" -P "$sshPort" "$sshUser@$sshIp:$remotePath" "$localPath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 93 | true | Removing double quotes | `if [[ "$localPath" == *'*'* \\|\\| "$localPath" == *'?'* \\|\\| "$localPath" == *'['* ]]; then` |
| `/home/dev/core/commands/serverCopy` | 95 | true | Removing double quotes | `localDirectory="${localPath%/*}"` |
| `/home/dev/core/commands/serverCopy` | 96 | true | Removing double quotes | `localPattern="${localPath##*/}"` |
| `/home/dev/core/commands/serverCopy` | 98 | true | Removing double quotes | `mapfile -t localFiles < <(find "$localDirectory" -maxdepth 1 -type f -name "$localPattern" -printf '%f\n' \\| LC_ALL=C sort)` |
| `/home/dev/core/commands/serverCopy` | 101 | true | Removing double quotes | `error "No files found matching $localPath"` |
| `/home/dev/core/commands/serverCopy` | 105 | true | Removing double quotes | `for localFile in "${localFiles[@]}"; do` |
| `/home/dev/core/commands/serverCopy` | 106 | true | Removing double quotes | `scp "${copyOptions[@]}" -P "$sshPort" "$localDirectory/$localFile" "$sshUser@$sshIp:$remotePath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 109 | true | Removing double quotes | `elif [[ -d "$localPath" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 111 | true | Removing double quotes | `directoryName="${localPath##*/}"` |
| `/home/dev/core/commands/serverCopy` | 112 | true | Removing double quotes | `remoteDirectory="$remotePath/$directoryName"` |
| `/home/dev/core/commands/serverCopy` | 114 | true | Removing double quotes | `ssh "${copyOptions[@]}" -p "$sshPort" "$sshUser@$sshIp" \` |
| `/home/dev/core/commands/serverCopy` | 115 | false | — | `"mkdir -p '$remoteDirectory'" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 117 | true | Removing double quotes | `mapfile -t localFiles < <(find "$localPath" -maxdepth 1 -type f -printf '%f\n' \\| LC_ALL=C sort)` |
| `/home/dev/core/commands/serverCopy` | 120 | true | Removing double quotes | `error "No files found in $localPath"` |
| `/home/dev/core/commands/serverCopy` | 124 | true | Removing double quotes | `for localFile in "${localFiles[@]}"; do` |
| `/home/dev/core/commands/serverCopy` | 125 | true | Removing double quotes | `scp "${copyOptions[@]}" -P "$sshPort" "$localPath/$localFile" "$sshUser@$sshIp:$remoteDirectory" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 130 | true | Removing double quotes | `if [[ "$3" == changes && "${transferMode:-changes}" == changes ]] && command -v rsync >/dev/null 2>&1 && "$HOME/core/commands/connect" "$domain" 'command -v rsync' >/dev/null 2>&1; then` |
| `/home/dev/core/commands/serverCopy` | 131 | true | Removing double quotes | `rsync --checksum --protect-args --stats --partial-dir=transferCache -e "$HOME/core/commands/connect $domain --transport" "$localPath" "$domain:$remotePath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 133 | true | Removing double quotes | `scp "${copyOptions[@]}" -P "$sshPort" "$localPath" "$sshUser@$sshIp:$remotePath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopyTests` | 5 | true | Removing double quotes | `trap 'rm -r -- "$directory"' EXIT` |
| `/home/dev/core/commands/serverCopyTests` | 6 | true | Removing double quotes | `export transferTestLog="$directory/transfers"` |
| `/home/dev/core/commands/serverCopyTests` | 7 | true | Removing double quotes | `mkdir "$directory/bin"` |
| `/home/dev/core/commands/serverCopyTests` | 8 | true | Removing double quotes | `printf '%s' payload > "$directory/payload"` |
| `/home/dev/core/commands/serverCopyTests` | 9 | true | Removing double quotes | `cat > "$directory/bin/node" <<'script'` |
| `/home/dev/core/commands/serverCopyTests` | 13 | true | Removing double quotes | `cat > "$directory/bin/ssh" <<'script'` |
| `/home/dev/core/commands/serverCopyTests` | 15 | true | Removing double quotes | `if [[ -n "${transferProbeLog:-}" ]]; then` |
| `/home/dev/core/commands/serverCopyTests` | 16 | false | — | `printf '%s\n' "$*" >> "$transferProbeLog"` |
| `/home/dev/core/commands/serverCopyTests` | 21 | true | Removing double quotes | `cat > "$directory/bin/scp" <<'script'` |
| `/home/dev/core/commands/serverCopyTests` | 23 | true | Removing double quotes | `printf '%s\n' scp >> "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 25 | true | Removing double quotes | `cat > "$directory/bin/rsync" <<'script'` |
| `/home/dev/core/commands/serverCopyTests` | 27 | true | Removing double quotes | `printf '%s\n' rsync >> "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 29 | true | Removing double quotes | `chmod +x "$directory/bin/node" "$directory/bin/ssh" "$directory/bin/scp" "$directory/bin/rsync"` |
| `/home/dev/core/commands/serverCopyTests` | 30 | true | Removing double quotes | `export PATH="$directory/bin:$PATH"` |
| `/home/dev/core/commands/serverCopyTests` | 32 | true | Removing double quotes | `transferMode=complete "$HOME/core/commands/serverCopy" "$directory/payload" 'fixture:/tmp/payload' changes` |
| `/home/dev/core/commands/serverCopyTests` | 33 | true | Removing double quotes | `rg -q '^scp$' "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 34 | true | Removing double quotes | `if rg -q '^rsync$' "$transferTestLog"; then exit 1; fi` |
| `/home/dev/core/commands/serverCopyTests` | 35 | true | Removing double quotes | `: > "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 36 | true | Removing double quotes | `env -u transferMode "$HOME/core/commands/serverCopy" "$directory/payload" 'fixture:/tmp/payload' changes` |
| `/home/dev/core/commands/serverCopyTests` | 37 | true | Removing double quotes | `rg -q '^rsync$' "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 38 | true | Removing double quotes | `if rg -q '^scp$' "$transferTestLog"; then exit 1; fi` |
| `/home/dev/core/commands/serverCopyTests` | 39 | true | Removing double quotes | `: > "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 40 | true | Removing double quotes | `transferMode=chunks "$HOME/core/commands/serverCopy" "$directory/payload" 'fixture:/tmp/payload' changes` |
| `/home/dev/core/commands/serverCopyTests` | 41 | true | Removing double quotes | `rg -q '^scp$' "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 42 | true | Removing double quotes | `if rg -q '^rsync$' "$transferTestLog"; then exit 1; fi` |
| `/home/dev/core/commands/serverCopyTests` | 43 | true | Removing double quotes | `export transferProbeLog="$directory/probes"` |
| `/home/dev/core/commands/serverCopyTests` | 44 | true | Removing double quotes | `"$HOME/core/commands/serverCopy" 'fixture:/tmp/payload' "$directory/download"` |
| `/home/dev/core/commands/serverCopyTests` | 45 | true | Removing double quotes | `rg -q -- 'ConnectionAttempts=3.*ConnectTimeout=15.*ServerAliveInterval=15.*test -d' "$transferProbeLog"` |
| `/home/dev/core/commands/setup` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/setup` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/setup` | 10 | true | Removing double quotes | `homeDir=$(getent passwd "${SUDO_USER:-$USER}" \\| cut -d: -f6)` |
| `/home/dev/core/commands/setup` | 11 | true | Removing double quotes | `setupDev="$homeDir/core/setupDev"` |
| `/home/dev/core/commands/setup` | 12 | true | Removing double quotes | `scripts="$homeDir/core/scripts"` |
| `/home/dev/core/commands/setup` | 18 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/commands/setup` | 23 | true | Removing double quotes | `if [[ -z "$gitEmail" ]]; then` |
| `/home/dev/core/commands/setup` | 30 | true | Removing double quotes | `if [[ -z "$gitName" ]]; then` |
| `/home/dev/core/commands/setup` | 40 | true | Replacing with single quotes | `info "running setup ..."` |
| `/home/dev/core/commands/setup` | 42 | true | Removing double quotes | `runSetupStep developmentSetup "$setupDev/setup"` |
| `/home/dev/core/commands/setup` | 44 | true | Removing double quotes | `runSetupStep installHooks node "$homeDir/core/hooks/installHooks.js"` |
| `/home/dev/core/commands/setup` | 45 | true | Removing double quotes | `runSetupStep installCommands node "$homeDir/core/commands/installCommands.js"` |
| `/home/dev/core/commands/setup` | 46 | true | Removing double quotes | `runSetupStep setVcsIgnores node "$homeDir/core/scripts/setVcsIgnores.js"` |
| `/home/dev/core/commands/setup` | 47 | true | Removing double quotes | `runSetupStep configGit node "$homeDir/core/commands/configGit"` |
| `/home/dev/core/commands/setup` | 49 | true | Removing double quotes | `runSetupStep configureHosts bash "$scripts/configureHosts.sh"` |
| `/home/dev/core/commands/setup` | 51 | true | Removing double quotes | `runSetupStep policyDependencies "$setupDev/policyDependencies"` |
| `/home/dev/core/commands/setup` | 53 | true | Removing double quotes | `runSetupStep configIde node "$homeDir/core/commands/configIde"` |
| `/home/dev/core/commands/setup` | 54 | true | Removing double quotes | `runSetupStep configBrowser node "$homeDir/core/commands/configBrowser"` |
| `/home/dev/core/commands/setup` | 55 | true | Removing double quotes | `runSetupStep configAi node "$homeDir/core/commands/configAi"` |
| `/home/dev/core/commands/setup` | 56 | true | Removing double quotes | `runSetupStep configAgent node "$homeDir/core/commands/configAgent"` |
| `/home/dev/core/commands/setup` | 57 | true | Removing double quotes | `runSetupStep enforce node "$homeDir/core/commands/enforce"` |
| `/home/dev/core/commands/site/barrels` | 4 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/barrels` | 5 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/barrels` | 11 | true | Removing double quotes | `[ -d "$dir" ] \\|\\| continue` |
| `/home/dev/core/commands/site/barrels` | 12 | true | Removing double quotes | `topLevelDir=$(basename "$dir")` |
| `/home/dev/core/commands/site/barrels` | 13 | true | Removing double quotes | `node $home/core/commands/site/generateExports.js "$topLevelDir" parts` |
| `/home/dev/core/commands/site/barrels` | 14 | true | Removing double quotes | `node $home/core/commands/site/createPartItemBarrels.js "$topLevelDir"` |
| `/home/dev/core/commands/site/barrels` | 17 | true | Removing double quotes | `[ -d "$dir" ] \\|\\| continue` |
| `/home/dev/core/commands/site/barrels` | 18 | true | Removing double quotes | `topLevelDir=$(basename "$dir")` |
| `/home/dev/core/commands/site/barrels` | 19 | true | Removing double quotes | `[ "$topLevelDir" = "sharedFallbacks" ] && continue` |
| `/home/dev/core/commands/site/barrels` | 20 | true | Removing double quotes | `node $home/core/commands/site/generateExports.js "$topLevelDir" pageParts` |
| `/home/dev/core/commands/site/barrels` | 22 | true | Removing double quotes | `node "$base/loaderProvider.js"` |
| `/home/dev/core/commands/site/barrels` | 23 | false | — | `node --input-type=module -e "import('$base/emptyDashboardProvider.js').then(({ default: provide }) => provide([]))"` |
| `/home/dev/core/commands/site/initialize` | 4 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/initialize` | 5 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/install` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/install` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/install` | 7 | true | Removing double quotes | `cd "$home/$repo/$process"` |
| `/home/dev/core/commands/site/watchForAst` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/watchForAst` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/watchForAst` | 5 | true | Removing double quotes | `. "$home/core/scripts/logger.sh"` |
| `/home/dev/core/commands/site/watchForAst` | 25 | true | Replacing with single quotes | `--exclude "exports.jsx" \\|` |
| `/home/dev/core/commands/site/watchForAst` | 30 | true | Removing double quotes | `info "$file" "$event"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 13 | true | Removing double quotes | `case "$directory" in` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 14 | true | Removing double quotes | `"$pagePartsBase"/*)` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 16 | true | Removing double quotes | `relativeDirectory=${directory#"$pagePartsBase"/}` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 18 | true | Removing double quotes | `"$partsBase"/*)` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 20 | true | Removing double quotes | `relativeDirectory=${directory#"$partsBase"/}` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 27 | true | Removing double quotes | `if [ -n "$relativeDirectory" ]; then` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 33 | true | Removing double quotes | `case "$topLevelDirectory" in` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 39 | true | Removing double quotes | `node "$home/core/commands/site/generateExports.js" "$topLevelDirectory" "$target"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 40 | true | Removing double quotes | `if [ "$target" = parts ]; then` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 41 | true | Removing double quotes | `node "$home/core/commands/site/createPartItemBarrels.js" "$topLevelDirectory"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 43 | true | Removing double quotes | `node "$home/core/commands/site/initializeSiteBarrels.js"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 56 | true | Removing double quotes | `"$partsBase" \` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 57 | true | Removing double quotes | `"$pagePartsBase" \\|` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 59 | true | Removing double quotes | `echo "$directory$file $event"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 60 | true | Removing double quotes | `regenerateExports "$directory" "$file"` |
| `/home/dev/core/commands/size` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/size` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/speed` | 3 | true | Removing double quotes | `exec speedtest "$@"` |
| `/home/dev/core/commands/speedTests` | 5 | true | Removing double quotes | `commandDirectory="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"` |
| `/home/dev/core/commands/speedTests` | 6 | true | Removing double quotes | `testDirectory="$(mktemp -d /tmp/speedTests.XXXXXX)"` |
| `/home/dev/core/commands/speedTests` | 7 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/commands/speedTests` | 9 | true | Removing double quotes | `cat > "$testDirectory/speedtest" <<'EOF'` |
| `/home/dev/core/commands/speedTests` | 11 | true | Removing double quotes | `printf '%s\n' "$@"` |
| `/home/dev/core/commands/speedTests` | 14 | true | Removing double quotes | `chmod +x "$testDirectory/speedtest"` |
| `/home/dev/core/commands/speedTests` | 17 | true | Removing double quotes | `output="$(PATH="$testDirectory:$PATH" "$commandDirectory/speed" --server-id 'server value')" \\|\\| status=$?` |
| `/home/dev/core/commands/speedTests` | 18 | true | Removing double quotes | `[[ "$status" == 7 ]]` |
| `/home/dev/core/commands/speedTests` | 19 | true | Removing double quotes | `[[ "$output" == $'--server-id\nserver value' ]]` |
| `/home/dev/core/commands/tests` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/tests` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/tests` | 5 | true | Removing double quotes | `exec node "$(dirname "$(realpath "${BASH_SOURCE[0]}")")/../scripts/runProcessTests.js" "$@"` |
| `/home/dev/core/commands/transferCertificate` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/transferCertificate` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/transferCertificate` | 7 | true | Removing double quotes | `. "$HOME/core/scripts/logger.sh"` |
| `/home/dev/core/commands/transferCertificate` | 9 | true | Removing double quotes | `if [ "$#" -ne 5 ]; then` |
| `/home/dev/core/commands/transferCertificate` | 10 | true | Replacing with single quotes | `error "Usage: transferCertificate <domain> <sourceHost> <sourcePort> <destinationHost> <destinationPort>"` |
| `/home/dev/core/commands/transferCertificate` | 14 | true | Removing double quotes | `domain="$1"` |
| `/home/dev/core/commands/transferCertificate` | 15 | true | Removing double quotes | `sourceHost="$2"` |
| `/home/dev/core/commands/transferCertificate` | 16 | true | Removing double quotes | `sourcePort="$3"` |
| `/home/dev/core/commands/transferCertificate` | 17 | true | Removing double quotes | `destinationHost="$4"` |
| `/home/dev/core/commands/transferCertificate` | 18 | true | Removing double quotes | `destinationPort="$5"` |
| `/home/dev/core/commands/transferCertificate` | 20 | true | Removing double quotes | `sourceTarget="root@$sourceHost"` |
| `/home/dev/core/commands/transferCertificate` | 21 | true | Removing double quotes | `destinationTarget="root@$destinationHost"` |
| `/home/dev/core/commands/transferCertificate` | 22 | true | Removing double quotes | `sourceLivePath="/etc/letsencrypt/live/$domain"` |
| `/home/dev/core/commands/transferCertificate` | 23 | true | Removing double quotes | `destinationLivePath="/etc/letsencrypt/live/$domain"` |
| `/home/dev/core/commands/transferCertificate` | 24 | true | Removing double quotes | `destinationArchivePath="/etc/letsencrypt/archive/$domain"` |
| `/home/dev/core/commands/transferCertificate` | 25 | true | Removing double quotes | `localTempPath="$(mktemp -d)"` |
| `/home/dev/core/commands/transferCertificate` | 26 | true | Removing double quotes | `destinationTempPath="/tmp/transferCertificate-$domain-$$"` |
| `/home/dev/core/commands/transferCertificate` | 29 | true | Removing double quotes | `sourceSsh=(ssh -p "$sourcePort")` |
| `/home/dev/core/commands/transferCertificate` | 30 | true | Removing double quotes | `sourceScp=(scp -P "$sourcePort")` |
| `/home/dev/core/commands/transferCertificate` | 31 | true | Removing double quotes | `destinationSsh=(ssh -p "$destinationPort")` |
| `/home/dev/core/commands/transferCertificate` | 32 | true | Removing double quotes | `destinationScp=(scp -P "$destinationPort")` |
| `/home/dev/core/commands/transferCertificate` | 36 | true | Removing double quotes | `rm -rf "$localTempPath"` |
| `/home/dev/core/commands/transferCertificate` | 38 | true | Removing double quotes | `if [ "$destinationTempCreated" = true ]; then` |
| `/home/dev/core/commands/transferCertificate` | 39 | false | — | `"${destinationSsh[@]}" "$destinationTarget" "rm -rf '$destinationTempPath'" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/core/commands/transferCertificate` | 47 | true | Removing double quotes | `local file="$1"` |
| `/home/dev/core/commands/transferCertificate` | 48 | false | — | `"${sourceSsh[@]}" "$sourceTarget" "readlink -f '$sourceLivePath/$file'"` |
| `/home/dev/core/commands/transferCertificate` | 51 | true | Removing double quotes | `sourceCertFile="$(resolveSourceFile cert.pem)"` |
| `/home/dev/core/commands/transferCertificate` | 52 | true | Removing double quotes | `sourceChainFile="$(resolveSourceFile chain.pem)"` |
| `/home/dev/core/commands/transferCertificate` | 53 | true | Removing double quotes | `sourceFullchainFile="$(resolveSourceFile fullchain.pem)"` |
| `/home/dev/core/commands/transferCertificate` | 54 | true | Removing double quotes | `sourcePrivkeyFile="$(resolveSourceFile privkey.pem)"` |
| `/home/dev/core/commands/transferCertificate` | 56 | true | Replacing with single quotes | `info "Certificate transfer"` |
| `/home/dev/core/commands/transferCertificate` | 57 | true | Removing double quotes | `info "Domain: $domain"` |
| `/home/dev/core/commands/transferCertificate` | 58 | true | Removing double quotes | `info "Source: $sourceHost:$sourcePort"` |
| `/home/dev/core/commands/transferCertificate` | 59 | true | Removing double quotes | `info "Destination: $destinationHost:$destinationPort"` |
| `/home/dev/core/commands/transferCertificate` | 62 | true | Removing double quotes | `"${sourceSsh[@]}" "$sourceTarget" "` |
| `/home/dev/core/commands/transferCertificate` | 67 | true | Replacing with single quotes | `"` |
| `/home/dev/core/commands/transferCertificate` | 69 | true | Replacing with single quotes | `info "Downloading certificate from source server"` |
| `/home/dev/core/commands/transferCertificate` | 70 | true | Removing double quotes | `"${sourceScp[@]}" "$sourceTarget:$sourceCertFile" "$localTempPath/cert.pem"` |
| `/home/dev/core/commands/transferCertificate` | 71 | true | Removing double quotes | `"${sourceScp[@]}" "$sourceTarget:$sourceChainFile" "$localTempPath/chain.pem"` |
| `/home/dev/core/commands/transferCertificate` | 72 | true | Removing double quotes | `"${sourceScp[@]}" "$sourceTarget:$sourceFullchainFile" "$localTempPath/fullchain.pem"` |
| `/home/dev/core/commands/transferCertificate` | 73 | true | Removing double quotes | `"${sourceScp[@]}" "$sourceTarget:$sourcePrivkeyFile" "$localTempPath/privkey.pem"` |
| `/home/dev/core/commands/transferCertificate` | 74 | true | Replacing with single quotes | `success "Certificate downloaded"` |
| `/home/dev/core/commands/transferCertificate` | 77 | true | Replacing with single quotes | `info "Uploading certificate to destination server"` |
| `/home/dev/core/commands/transferCertificate` | 78 | false | — | `"${destinationSsh[@]}" "$destinationTarget" "mkdir -p '$destinationTempPath' && chmod 700 '$destinationTempPath'"` |
| `/home/dev/core/commands/transferCertificate` | 80 | true | Removing double quotes | `"${destinationScp[@]}" "$localTempPath/cert.pem" "$destinationTarget:$destinationTempPath/cert.pem"` |
| `/home/dev/core/commands/transferCertificate` | 81 | true | Removing double quotes | `"${destinationScp[@]}" "$localTempPath/chain.pem" "$destinationTarget:$destinationTempPath/chain.pem"` |
| `/home/dev/core/commands/transferCertificate` | 82 | true | Removing double quotes | `"${destinationScp[@]}" "$localTempPath/fullchain.pem" "$destinationTarget:$destinationTempPath/fullchain.pem"` |
| `/home/dev/core/commands/transferCertificate` | 83 | true | Removing double quotes | `"${destinationScp[@]}" "$localTempPath/privkey.pem" "$destinationTarget:$destinationTempPath/privkey.pem"` |
| `/home/dev/core/commands/transferCertificate` | 84 | true | Replacing with single quotes | `success "Certificate uploaded"` |
| `/home/dev/core/commands/transferCertificate` | 87 | true | Replacing with single quotes | `info "Installing certificate on destination server"` |
| `/home/dev/core/commands/transferCertificate` | 88 | true | Removing double quotes | `"${destinationSsh[@]}" "$destinationTarget" "` |
| `/home/dev/core/commands/transferCertificate` | 104 | true | Replacing with single quotes | `"` |
| `/home/dev/core/commands/transferCertificate` | 107 | true | Removing double quotes | `success "Certificate transferred for $domain"` |
| `/home/dev/core/commands/up` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/up` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/up` | 6 | true | Removing double quotes | `exec watch --interval 2 --no-title --no-wrap --exec "$(readlink -f "$0")" --once` |
| `/home/dev/core/commands/update` | 5 | true | Removing double quotes | `homeDir=$(getent passwd "${SUDO_USER:-$USER}" \\| cut -d: -f6)` |
| `/home/dev/core/commands/update` | 6 | true | Removing double quotes | `. "$homeDir/core/scripts/logger.sh"` |
| `/home/dev/core/commands/update` | 8 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/update` | 9 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/update` | 18 | true | Removing double quotes | `if ! scripts="$homeDir/core/scripts" "$homeDir/core/setupDev/compass" update; then` |
| `/home/dev/core/commands/updateDeps` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/updateDeps` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/updateDeps` | 7 | true | Removing double quotes | `basePath="$HOME"` |
| `/home/dev/core/commands/updateDeps` | 8 | true | Replacing with single quotes | `tempDir="/tmp/temp"` |
| `/home/dev/core/commands/updateDeps` | 9 | true | Replacing with single quotes | `repos=("api" "panel" "site" "newSite" "core" "policies")` |
| `/home/dev/core/commands/updateDeps` | 11 | true | Removing double quotes | `mkdir -p "$tempDir"` |
| `/home/dev/core/commands/updateDeps` | 12 | true | Removing double quotes | `cd "$tempDir"` |
| `/home/dev/core/commands/updateDeps` | 14 | true | Removing double quotes | `for repoName in "${repos[@]}"; do` |
| `/home/dev/core/commands/updateDeps` | 15 | true | Removing double quotes | `echo "---- Processing $repoName ----"` |
| `/home/dev/core/commands/updateDeps` | 17 | true | Removing double quotes | `if ! test -d "$basePath/$repoName"; then` |
| `/home/dev/core/commands/updateDeps` | 18 | true | Removing double quotes | `clone holizm "$repoName"` |
| `/home/dev/core/commands/updateDeps` | 21 | true | Removing double quotes | `if ! test -f "$basePath/$repoName/package.json"; then` |
| `/home/dev/core/commands/updateDeps` | 22 | true | Removing double quotes | `echo "Missing package.json in $basePath/$repoName" >&2` |
| `/home/dev/core/commands/updateDeps` | 28 | true | Removing double quotes | `cp "$basePath/$repoName/package.json" .` |
| `/home/dev/core/commands/updateDeps` | 32 | true | Removing double quotes | `cp package.json "$basePath/$repoName/package.json"` |
| `/home/dev/core/commands/updateDeps` | 34 | true | Removing double quotes | `cd "$basePath/$repoName"` |
| `/home/dev/core/commands/updateDeps` | 39 | true | Replacing with single quotes | `git commit -m "update dependencies"` |
| `/home/dev/core/commands/updateDeps` | 42 | true | Removing double quotes | `echo "No changes to commit for $repoName"` |
| `/home/dev/core/commands/updateDeps` | 45 | true | Removing double quotes | `cd "$tempDir"` |
| `/home/dev/core/commands/updateDeps` | 47 | true | Removing double quotes | `echo "---- Done $repoName ----"` |
| `/home/dev/core/commands/updateDeps` | 50 | true | Replacing with single quotes | `echo "All repos updated."` |
| `/home/dev/core/commands/updateTests` | 4 | true | Removing double quotes | `commandPath=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/update` |
| `/home/dev/core/commands/updateTests` | 6 | true | Removing double quotes | `trap 'rm -rf "$testDirectory"' EXIT` |
| `/home/dev/core/commands/updateTests` | 8 | true | Removing double quotes | `mkdir -p "$testDirectory/core/scripts" "$testDirectory/core/setupDev"` |
| `/home/dev/core/commands/updateTests` | 9 | true | Removing double quotes | `touch "$testDirectory/core/scripts/logger.sh"` |
| `/home/dev/core/commands/updateTests` | 10 | true | Removing double quotes | `printf '%s\n' '#!/usr/bin/env bash' 'echo compass >> "$testDirectory/calls"' 'exit "$compassStatus"' > "$testDirectory/core/setupDev/compass"` |
| `/home/dev/core/commands/updateTests` | 11 | true | Removing double quotes | `chmod +x "$testDirectory/core/setupDev/compass"` |
| `/home/dev/core/commands/updateTests` | 14 | true | Removing double quotes | `printf 'dev:x:1000:1000::%s:/bin/bash\n' "$testDirectory"` |
| `/home/dev/core/commands/updateTests` | 22 | false | — | `printf '%s\n' "$*" >> "$testDirectory/warnings"` |
| `/home/dev/core/commands/updateTests` | 26 | false | — | `printf '%s\n' "$*" >> "$testDirectory/calls"` |
| `/home/dev/core/commands/updateTests` | 27 | true | Removing double quotes | `if [[ "$*" == 'apt update -o APT::Update::Error-Mode=any' ]]; then` |
| `/home/dev/core/commands/updateTests` | 28 | true | Removing double quotes | `return "$refreshStatus"` |
| `/home/dev/core/commands/updateTests` | 30 | true | Removing double quotes | `if [[ "$*" == 'apt-get -y --no-remove --fix-broken install' ]]; then` |
| `/home/dev/core/commands/updateTests` | 31 | true | Removing double quotes | `return "$repairStatus"` |
| `/home/dev/core/commands/updateTests` | 33 | true | Removing double quotes | `if [[ "$*" == 'apt full-upgrade -y --fix-missing' ]]; then` |
| `/home/dev/core/commands/updateTests` | 34 | true | Removing double quotes | `return "$upgradeStatus"` |
| `/home/dev/core/commands/updateTests` | 43 | true | Removing double quotes | `: > "$testDirectory/calls"` |
| `/home/dev/core/commands/updateTests` | 44 | true | Removing double quotes | `: > "$testDirectory/warnings"` |
| `/home/dev/core/commands/updateTests` | 45 | true | Removing double quotes | `bash "$commandPath"` |
| `/home/dev/core/commands/updateTests` | 46 | true | Removing double quotes | `[[ "$(cat "$testDirectory/calls")" == "$expected" ]]` |
| `/home/dev/core/commands/updateTests` | 47 | true | Removing double quotes | `[[ "$(wc -l < "$testDirectory/warnings")" -eq "$1" ]]` |
| `/home/dev/core/pushHooks/pre-push` | 8 | true | Removing double quotes | `rm -f -- "$paths"` |
| `/home/dev/core/pushHooks/pre-push` | 13 | true | Removing double quotes | `if [[ -z "$localRef" \\|\\| "$localObject" =~ ^0+$ ]]; then` |
| `/home/dev/core/pushHooks/pre-push` | 17 | true | Removing double quotes | `range=("$localObject")` |
| `/home/dev/core/pushHooks/pre-push` | 18 | true | Removing double quotes | `if [[ ! "$remoteObject" =~ ^0+$ ]]; then` |
| `/home/dev/core/pushHooks/pre-push` | 19 | true | Removing double quotes | `if ! git cat-file -e "$remoteObject" 2>/dev/null; then` |
| `/home/dev/core/pushHooks/pre-push` | 20 | true | Removing double quotes | `git fetch --no-tags --no-write-fetch-head "$2" "$remoteObject"` |
| `/home/dev/core/pushHooks/pre-push` | 22 | true | Removing double quotes | `range+=("^$remoteObject")` |
| `/home/dev/core/pushHooks/pre-push` | 26 | true | Removing double quotes | `"${range[@]}" -- ':(glob)**/policies' > "$paths"` |
| `/home/dev/core/pushHooks/pre-push` | 28 | true | Removing double quotes | `if [[ "${file##*/}" == policies ]]; then` |
| `/home/dev/core/pushHooks/pre-push` | 29 | true | Removing double quotes | `printf 'Outgoing commits for %s contain a local policies file: %q\n' "$remoteRef" "$file" >&2` |
| `/home/dev/core/pushHooks/pre-push` | 32 | true | Removing double quotes | `done < "$paths"` |
| `/home/dev/core/pushHooks/pre-push` | 33 | true | Removing double quotes | `done <<< "$updates"` |
| `/home/dev/core/pushHooks/pre-push` | 35 | true | Removing double quotes | `if [[ -x "$platformOriginalPushHook" ]]; then` |
| `/home/dev/core/pushHooks/pre-push` | 36 | true | Removing double quotes | `printf '%s\n' "$updates" \\| "$platformOriginalPushHook" "$@"` |
| `/home/dev/core/scripts/apiBarrelDirectories.sh` | 1 | true | Removing double quotes | `nodeModules="$containerHome/$repo/$process/node_modules"` |
| `/home/dev/core/scripts/apiBarrelDirectories.sh` | 2 | true | Removing double quotes | `directories=$(find "$nodeModules" -mindepth 2 -maxdepth 2 -type f -name part -printf '%h\n' \\| sed "s\\|^$nodeModules/\\|\\|" \\| sort -u)` |
| `/home/dev/core/scripts/apiBarrelDirectories.sh` | 3 | true | Removing double quotes | `export directories=$(printf '%s\n' core "$directories" \\| sort -u)` |
| `/home/dev/core/scripts/clearKeepingLastCommand.sh` | 8 | true | Removing double quotes | `printf ' %q' "$@"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 3 | true | Removing double quotes | `export clearCommandScript="${BASH_SOURCE[0]%/*}/clearKeepingLastCommand.sh"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 4 | true | Removing double quotes | `. "$clearCommandScript"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 10 | true | Removing double quotes | `. "$clearCommandScript"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 11 | true | Removing double quotes | `clearKeepingLastCommand check "two words" "\$value"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 17 | true | Removing double quotes | `. "$clearCommandScript"` |
| `/home/dev/core/scripts/configurePackageRepository` | 4 | true | Removing double quotes | `repositoryName="$1"` |
| `/home/dev/core/scripts/configurePackageRepository` | 5 | true | Removing double quotes | `keyPath="$2"` |
| `/home/dev/core/scripts/configurePackageRepository` | 6 | true | Removing double quotes | `repositoryPath="$3"` |
| `/home/dev/core/scripts/configurePackageRepository` | 7 | true | Removing double quotes | `suite="$4"` |
| `/home/dev/core/scripts/configurePackageRepository` | 8 | true | Removing double quotes | `components="$5"` |
| `/home/dev/core/scripts/configurePackageRepository` | 11 | true | Removing double quotes | `trap 'rm -rf -- "$downloadDirectory"' EXIT` |
| `/home/dev/core/scripts/configurePackageRepository` | 14 | true | Removing double quotes | `sourcePath="/etc/apt/sources.list.d/$repositoryName.sources"` |
| `/home/dev/core/scripts/configurePackageRepository` | 15 | true | Removing double quotes | `keyringPath="/usr/share/keyrings/$repositoryName.gpg"` |
| `/home/dev/core/scripts/configurePackageRepository` | 17 | true | Removing double quotes | `for candidate in "$@" "$@" "$@"; do` |
| `/home/dev/core/scripts/configurePackageRepository` | 18 | true | Removing double quotes | `cat > "$downloadDirectory/source" <<SOURCE` |
| `/home/dev/core/scripts/configurePackageRepository` | 26 | true | Removing double quotes | `if cmp -s "$downloadDirectory/source" "$sourcePath" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 27 | true | Removing double quotes | `&& gpg --batch --show-keys "$keyringPath" >/dev/null 2>&1; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 28 | true | Removing double quotes | `repositoryBase="$candidate"` |
| `/home/dev/core/scripts/configurePackageRepository` | 32 | true | Removing double quotes | `if curl -fsSL --connect-timeout 10 --max-time 30 "$candidate/$keyPath" -o "$downloadDirectory/key.asc" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 33 | true | Removing double quotes | `&& gpg --batch --yes --dearmor --output "$downloadDirectory/key.gpg" "$downloadDirectory/key.asc" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 35 | true | Removing double quotes | `if curl -fsSL --connect-timeout 10 --max-time 30 "$candidate/$repositoryPath/dists/$suite/InRelease" -o "$downloadDirectory/InRelease"; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 36 | true | Removing double quotes | `gpgv --keyring "$downloadDirectory/key.gpg" "$downloadDirectory/InRelease"` |
| `/home/dev/core/scripts/configurePackageRepository` | 38 | true | Removing double quotes | `curl -fsSL --connect-timeout 10 --max-time 30 "$candidate/$repositoryPath/dists/$suite/Release" -o "$downloadDirectory/Release" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 39 | true | Removing double quotes | `&& curl -fsSL --connect-timeout 10 --max-time 30 "$candidate/$repositoryPath/dists/$suite/Release.gpg" -o "$downloadDirectory/Release.gpg" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 40 | true | Removing double quotes | `&& gpgv --keyring "$downloadDirectory/key.gpg" "$downloadDirectory/Release.gpg" "$downloadDirectory/Release"` |
| `/home/dev/core/scripts/configurePackageRepository` | 43 | true | Removing double quotes | `repositoryBase="$candidate"` |
| `/home/dev/core/scripts/configurePackageRepository` | 48 | true | Removing double quotes | `if [[ -z "$repositoryBase" ]]; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 49 | true | Removing double quotes | `printf 'Could not verify the %s signing key and repository index.\n' "$repositoryName" >&2` |
| `/home/dev/core/scripts/configurePackageRepository` | 52 | true | Removing double quotes | `if [[ "$repositoryReady" == false ]]; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 53 | true | Removing double quotes | `if ! cmp -s "$downloadDirectory/key.gpg" "$keyringPath"; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 54 | true | Removing double quotes | `sudo install -o root -g root -m 644 "$downloadDirectory/key.gpg" "$keyringPath"` |
| `/home/dev/core/scripts/configurePackageRepository` | 56 | true | Removing double quotes | `if ! cmp -s "$downloadDirectory/source" "$sourcePath"; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 57 | true | Removing double quotes | `sudo install -o root -g root -m 644 "$downloadDirectory/source" "$sourcePath"` |
| `/home/dev/core/scripts/configurePackageRepository` | 60 | true | Removing double quotes | `case "$repositoryName" in` |
| `/home/dev/core/scripts/configurePackageRepository` | 65 | true | Removing double quotes | `if [[ "$repositoryReady" == true ]]; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 68 | true | Removing double quotes | `sudo apt-get -o "Dir::Etc::sourcelist=$sourcePath" -o Dir::Etc::sourceparts=- \` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 4 | true | Removing double quotes | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/configurePackageRepository` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 6 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 7 | true | Removing double quotes | `mkdir "$testDirectory/bin" "$testDirectory/temp" "$testDirectory/sources" "$testDirectory/keyrings"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 8 | true | Removing double quotes | `sed -e "s\\|/etc/apt/sources.list.d\\|$testDirectory/sources\\|g" \` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 9 | true | Removing double quotes | `-e "s\\|/usr/share/keyrings\\|$testDirectory/keyrings\\|g" "$sourcePath" > "$testDirectory/configure"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 10 | true | Removing double quotes | `cat > "$testDirectory/bin/curl" <<'SCRIPT'` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 13 | true | Removing double quotes | `if [[ ${FAIL_FIRST:-} == true && ! -e "$INSTALL_LOG.firstFailure" ]]; then` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 14 | true | Removing double quotes | `touch "$INSTALL_LOG.firstFailure"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 19 | true | Removing double quotes | `printf '%s\n' "${6#https://*/}" > "$8"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 21 | true | Removing double quotes | `cat > "$testDirectory/bin/gpg" <<'SCRIPT'` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 28 | true | Removing double quotes | `cp "$6" "$5"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 30 | true | Removing double quotes | `cat > "$testDirectory/bin/gpgv" <<'SCRIPT'` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 34 | true | Removing double quotes | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 36 | false | — | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 40 | true | Removing double quotes | `install -m 644 "${@: -2}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 42 | true | Removing double quotes | `"$@"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 45 | true | Removing double quotes | `chmod +x "$testDirectory/bin/"*` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 46 | true | Removing double quotes | `export TMPDIR="$testDirectory/temp" INSTALL_LOG="$testDirectory/log"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 47 | true | Removing double quotes | `export PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 49 | true | Removing double quotes | `bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 50 | true | Removing double quotes | `rg -q '^URIs: https://pmc-geofence.trafficmanager.net/repos/code$' "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 51 | true | Removing double quotes | `rg -q 'APT::Update::Error-Mode=any update$' "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 52 | true | Removing double quotes | `rg -q 'Dir::Etc::sourceparts=-' "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 53 | true | Removing double quotes | `[[ -z $(ls -A "$TMPDIR") ]]` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 54 | true | Removing double quotes | `cp "$testDirectory/sources/vsCode.sources" "$testDirectory/expected"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 55 | true | Removing double quotes | `: > "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 56 | true | Removing double quotes | `FAIL_DOWNLOAD=true bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 57 | true | Removing double quotes | `if rg -q '^(install\\|apt-get) ' "$INSTALL_LOG"; then exit 1; fi` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 58 | true | Removing double quotes | `rm "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 59 | true | Removing double quotes | `FAIL_FIRST=true bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 60 | true | Removing double quotes | `[[ -f "$INSTALL_LOG.firstFailure" ]]` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 61 | true | Removing double quotes | `rm "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 62 | true | Removing double quotes | `FAIL_INLINE=true bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 63 | true | Removing double quotes | `rm "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 64 | true | Removing double quotes | `bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 65 | true | Removing double quotes | `cmp "$testDirectory/expected" "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 66 | true | Removing double quotes | `: > "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 67 | true | Removing double quotes | `bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 68 | true | Removing double quotes | `if rg -q '^install ' "$INSTALL_LOG"; then exit 1; fi` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 69 | true | Removing double quotes | `cmp "$testDirectory/expected" "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 70 | true | Removing double quotes | `sed -i 's/Suites: stable/Suites: outdated/' "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 71 | true | Removing double quotes | `cp "$testDirectory/sources/vsCode.sources" "$testDirectory/expected"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 73 | true | Removing double quotes | `: > "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 74 | true | Removing double quotes | `if env "$failure=true" bash "$testDirectory/configure" "${arguments[@]}"; then exit 1; fi` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 75 | true | Removing double quotes | `[[ ! -s "$INSTALL_LOG" && -z $(ls -A "$TMPDIR") ]]` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 76 | true | Removing double quotes | `cmp "$testDirectory/expected" "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 78 | true | Removing double quotes | `PRIMARY_AVAILABLE=true bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 79 | true | Removing double quotes | `rg -q '^URIs: https://packages.microsoft.com/repos/code$' "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 80 | true | Removing double quotes | `sed -i 's/Suites: stable/Suites: outdated/' "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 81 | true | Removing double quotes | `if FAIL_UPDATE=true bash "$testDirectory/configure" "${arguments[@]}"; then exit 1; fi` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 82 | true | Removing double quotes | `[[ -z $(ls -A "$TMPDIR") ]]` |
| `/home/dev/core/scripts/initializeApiBarrels.sh` | 1 | true | Removing double quotes | `. "$home/core/scripts/apiBarrelDirectories.sh"` |
| `/home/dev/core/scripts/initializeApiBarrels.sh` | 2 | true | Removing double quotes | `node "$home/core/commands/api/generateExports.js" $directories \\|\\| exit $?` |
| `/home/dev/core/scripts/initializeApiBarrels.sh` | 3 | true | Removing double quotes | `node "$home/core/commands/api/generatePackageJsonFiles.js" $directories \\|\\| exit $?` |
| `/home/dev/core/scripts/initializeApiBarrels.sh` | 4 | true | Removing double quotes | `node "$home/core/commands/api/generateBusinessExports.js" $directories \\|\\| exit $?` |
| `/home/dev/core/scripts/installer.sh` | 3 | true | Removing double quotes | `homeDir=$(getent passwd "${SUDO_USER:-$USER}" \\| cut -d: -f6)` |
| `/home/dev/core/scripts/installer.sh` | 5 | true | Removing double quotes | `. "$homeDir/core/scripts/logger.sh"` |
| `/home/dev/core/scripts/installer.sh` | 8 | true | Removing double quotes | `local commandName="$1"` |
| `/home/dev/core/scripts/installer.sh` | 9 | true | Removing double quotes | `local packageOrFunction="${2:-}"` |
| `/home/dev/core/scripts/installer.sh` | 11 | true | Removing double quotes | `if command -v "$commandName" &>/dev/null; then` |
| `/home/dev/core/scripts/installer.sh` | 12 | true | Removing double quotes | `success "$commandName $checkMark"` |
| `/home/dev/core/scripts/installer.sh` | 16 | true | Removing double quotes | `info "installing $commandName ..."` |
| `/home/dev/core/scripts/installer.sh` | 18 | true | Removing double quotes | `if [[ -n "$packageOrFunction" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 19 | true | Removing double quotes | `if declare -f "$packageOrFunction" &>/dev/null; then` |
| `/home/dev/core/scripts/installer.sh` | 20 | true | Removing double quotes | `"$packageOrFunction" \\|\\| return $?` |
| `/home/dev/core/scripts/installer.sh` | 22 | true | Removing double quotes | `if ! sudo apt-get install -y "$packageOrFunction"; then` |
| `/home/dev/core/scripts/installer.sh` | 23 | true | Removing double quotes | `error "failed to install $commandName"` |
| `/home/dev/core/scripts/installer.sh` | 28 | true | Removing double quotes | `if ! sudo apt-get install -y "$commandName"; then` |
| `/home/dev/core/scripts/installer.sh` | 29 | true | Removing double quotes | `error "failed to install $commandName"` |
| `/home/dev/core/scripts/installer.sh` | 34 | true | Removing double quotes | `if ! command -v "$commandName" &>/dev/null; then` |
| `/home/dev/core/scripts/installer.sh` | 35 | true | Removing double quotes | `error "$commandName is unavailable after installation"` |
| `/home/dev/core/scripts/installer.sh` | 39 | true | Removing double quotes | `success "installed $commandName"` |
| `/home/dev/core/scripts/installer.sh` | 45 | true | Removing double quotes | `local label="$1"` |
| `/home/dev/core/scripts/installer.sh` | 48 | true | Removing double quotes | `if [[ "$label" == developmentSetup \\|\\| "${1:-}" == --interactive ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 49 | true | Removing double quotes | `[[ "${1:-}" != --interactive ]] \\|\\| shift` |
| `/home/dev/core/scripts/installer.sh` | 50 | true | Removing double quotes | `"$@" \\|\\| setupFailures=$((setupFailures + 1))` |
| `/home/dev/core/scripts/installer.sh` | 55 | true | Removing double quotes | `if ( set -e; "$@" ) >"$output" 2>&1; then` |
| `/home/dev/core/scripts/installer.sh` | 57 | true | Removing double quotes | `rg '^Disabled ' "$output" \\|\\| true` |
| `/home/dev/core/scripts/installer.sh` | 59 | true | Removing double quotes | `rm -f "$output"` |
| `/home/dev/core/scripts/installer.sh` | 60 | true | Removing double quotes | `success "$label $checkMark"` |
| `/home/dev/core/scripts/installer.sh` | 65 | true | Removing double quotes | `cat "$output" >&2` |
| `/home/dev/core/scripts/installer.sh` | 66 | true | Removing double quotes | `rm -f "$output"` |
| `/home/dev/core/scripts/installer.sh` | 67 | true | Removing double quotes | `error "$label failed (exit $status); continuing setup."` |
| `/home/dev/core/scripts/installer.sh` | 73 | true | Removing double quotes | `local commandName="$1"` |
| `/home/dev/core/scripts/installer.sh` | 74 | true | Removing double quotes | `local installedVersionProvider="$2"` |
| `/home/dev/core/scripts/installer.sh` | 75 | true | Removing double quotes | `local latestVersionProvider="$3"` |
| `/home/dev/core/scripts/installer.sh` | 76 | true | Removing double quotes | `local installerName="$4"` |
| `/home/dev/core/scripts/installer.sh` | 81 | true | Removing double quotes | `installedVersion=$("$installedVersionProvider")` |
| `/home/dev/core/scripts/installer.sh` | 82 | true | Removing double quotes | `latestVersion=$("$latestVersionProvider")` |
| `/home/dev/core/scripts/installer.sh` | 84 | true | Removing double quotes | `if [[ -z "$latestVersion" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 85 | true | Removing double quotes | `errorAndExit "failed to resolve the latest $commandName LTS version"` |
| `/home/dev/core/scripts/installer.sh` | 88 | true | Removing double quotes | `if [[ "$installedVersion" == "$latestVersion" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 89 | true | Removing double quotes | `success "$commandName $installedVersion is the latest LTS $checkMark"` |
| `/home/dev/core/scripts/installer.sh` | 93 | true | Removing double quotes | `if [[ -n "$installedVersion" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 94 | true | Removing double quotes | `info "updating $commandName from $installedVersion to LTS $latestVersion ..."` |
| `/home/dev/core/scripts/installer.sh` | 96 | true | Removing double quotes | `info "installing $commandName LTS $latestVersion ..."` |
| `/home/dev/core/scripts/installer.sh` | 99 | true | Removing double quotes | `"$installerName" \\|\\| errorAndExit "failed to install $commandName LTS $latestVersion"` |
| `/home/dev/core/scripts/installer.sh` | 100 | true | Removing double quotes | `updatedVersion=$("$installedVersionProvider")` |
| `/home/dev/core/scripts/installer.sh` | 102 | true | Removing double quotes | `if [[ "$updatedVersion" != "$latestVersion" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 103 | true | Removing double quotes | `errorAndExit "$commandName LTS $latestVersion was requested, but $updatedVersion is installed"` |
| `/home/dev/core/scripts/installer.sh` | 106 | true | Removing double quotes | `success "installed $commandName LTS $updatedVersion"` |
| `/home/dev/core/scripts/logger.sh` | 4 | true | Removing double quotes | `if [[ -t 1 && -n "${TERM:-}" ]]; then` |
| `/home/dev/core/scripts/logger.sh` | 12 | true | Replacing with single quotes | `colorRed=""` |
| `/home/dev/core/scripts/logger.sh` | 13 | true | Replacing with single quotes | `colorGreen=""` |
| `/home/dev/core/scripts/logger.sh` | 14 | true | Replacing with single quotes | `colorCyan=""` |
| `/home/dev/core/scripts/logger.sh` | 15 | true | Replacing with single quotes | `colorYellow=""` |
| `/home/dev/core/scripts/logger.sh` | 16 | true | Replacing with single quotes | `colorMagenta=""` |
| `/home/dev/core/scripts/logger.sh` | 17 | true | Replacing with single quotes | `colorReset=""` |
| `/home/dev/core/scripts/logger.sh` | 22 | false | — | `success() { printf "${colorGreen}%s${colorReset}\n" "$*"; }` |
| `/home/dev/core/scripts/logger.sh` | 23 | false | — | `info() { printf "${colorCyan}%s${colorReset}\n" "$*"; }` |
| `/home/dev/core/scripts/logger.sh` | 24 | false | — | `warning() { printf "${colorYellow}%s${colorReset}\n" "$*"; }` |
| `/home/dev/core/scripts/logger.sh` | 25 | false | — | `error() { printf "${colorRed}%s${colorReset}\n" "$*" >&2; }` |
| `/home/dev/core/scripts/logger.sh` | 26 | true | Removing double quotes | `divide() { printf "\n${colorMagenta}----------${colorReset}\n\n"; }` |
| `/home/dev/core/scripts/logger.sh` | 27 | true | Removing double quotes | `dividedError() { divide; error "$@"; divide; }` |
| `/home/dev/core/scripts/logger.sh` | 28 | true | Removing double quotes | `errorAndExit() { dividedError "$@"; exit 1; }` |
| `/home/dev/core/scripts/logger.sh` | 30 | false | — | `printf "${colorGreen}%s;%s${colorReset}\n" "$*" "$checkMark" \\| column -t -s ';'` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 3 | true | Removing double quotes | `. "$HOME/core/scripts/logger.sh"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 11 | true | Removing double quotes | `[[ "$chunkBytes" =~ ^[1-9][0-9]{0,8}$ ]] \\|\\| exit 1` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 12 | true | Removing double quotes | `[[ "$attemptLimit" =~ ^[1-9][0-9]?$ && "$timeoutSeconds" =~ ^[1-9][0-9]{0,3}$ ]] \\|\\| exit 1` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 17 | true | Removing double quotes | `until timeout --kill-after=5 "$timeoutSeconds" bash -c '` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 18 | true | Replacing with single quotes | `transferProcess=""` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 19 | true | Removing double quotes | `trap '\''if [[ -n "$transferProcess" ]]; then kill -KILL -- "-$transferProcess" 2>/dev/null \\|\\| true; fi; exit 124'\'' TERM` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 20 | true | Removing double quotes | `setsid env transferMode=complete "$HOME/core/commands/serverCopy" "$1" "$2" &` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 22 | true | Removing double quotes | `wait "$transferProcess"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 23 | true | Removing double quotes | `' transfer "$copySourcePath" "$domain:$copyDestinationPath"; do` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 25 | true | Removing double quotes | `if [[ "$attempt" -ge "$attemptLimit" ]]; then return 1; fi` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 26 | true | Removing double quotes | `sleep "$attempt"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 29 | true | Removing double quotes | `if [[ "$(stat -c %s -- "$sourcePath")" -le "$chunkBytes" ]]; then` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 30 | true | Removing double quotes | `copyFile "$sourcePath" "$destinationPath"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 37 | true | Removing double quotes | `rm -r -- "$directory"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 38 | true | Removing double quotes | `if [[ -n "$quotedRemoteDirectory" ]]; then` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 39 | true | Removing double quotes | `if ! "$HOME/core/commands/connect" "$domain" "rm -r -- $quotedRemoteDirectory" >/dev/null 2>&1; then` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 40 | true | Removing double quotes | `warning "Could not remove transfer directory $remoteDirectory"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 45 | true | Removing double quotes | `split --bytes="$chunkBytes" --numeric-suffixes=0 --suffix-length=8 -- "$sourcePath" "$directory/chunk"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 46 | true | Removing double quotes | `archiveDigest=$(sha256sum < "$sourcePath")` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 48 | true | Removing double quotes | `remoteDirectory=$("$HOME/core/commands/connect" "$domain" 'mktemp -d /tmp/serverTransferXXXXXX')` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 49 | true | Removing double quotes | `[[ "$remoteDirectory" =~ ^/tmp/serverTransfer[a-zA-Z0-9]+$ ]] \\|\\| exit 1` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 50 | true | Removing double quotes | `printf -v quotedRemoteDirectory '%q' "$remoteDirectory"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 51 | true | Removing double quotes | `printf -v quotedPieces '%q' "$remoteDirectory"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 52 | true | Removing double quotes | `printf -v quotedArchive '%q' "$remoteDirectory/archive"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 53 | true | Removing double quotes | `printf -v quotedDestination '%q' "$destinationPath"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 54 | true | Replacing with single quotes | `parallelism=$(node -p 'require("os").availableParallelism()')` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 58 | true | Removing double quotes | `for transferProcess in "${processes[@]}"; do` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 59 | true | Removing double quotes | `if ! wait "$transferProcess"; then failed=true; fi` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 62 | true | Removing double quotes | `[[ "$failed" == false ]]` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 64 | true | Removing double quotes | `for chunk in "$directory"/chunk*; do` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 65 | true | Removing double quotes | `copyFile "$chunk" "$remoteDirectory/${chunk##*/}" &` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 66 | true | Removing double quotes | `processes+=("$!")` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 67 | true | Removing double quotes | `if [[ ${#processes[@]} -ge "$parallelism" ]]; then waitForCopies; fi` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 70 | true | Removing double quotes | `command="cat $quotedPieces/chunk* > $quotedArchive && printf '%s  %s\\n' '$archiveDigest' $quotedArchive \\| sha256sum --check --status && mv -- $quotedArchive $quotedDestination"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 71 | true | Removing double quotes | `"$HOME/core/commands/connect" "$domain" "$command"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 5 | true | Removing double quotes | `trap 'rm -r -- "$directory"' EXIT` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 6 | true | Removing double quotes | `export transferTestDirectories="$directory/directories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 8 | true | Removing double quotes | `mkdir "$directory/bin"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 9 | true | Removing double quotes | `cat > "$directory/bin/node" <<'script'` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 11 | true | Removing double quotes | `if [[ "${1:-}" == -p ]]; then exec "$transferTestNode" "$@"; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 14 | true | Removing double quotes | `cat > "$directory/bin/ssh" <<'script'` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 17 | true | Removing double quotes | `if [[ "$command" == 'mktemp -d /tmp/serverTransferXXXXXX' ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 18 | true | Removing double quotes | `path=$(bash -c "$command")` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 19 | true | Removing double quotes | `printf '%s\n' "$path" >> "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 20 | true | Removing double quotes | `printf '%s\n' "$path"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 22 | true | Removing double quotes | `bash -c "$command"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 25 | true | Removing double quotes | `cat > "$directory/bin/scp" <<'script'` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 29 | true | Removing double quotes | `if [[ -n "${transferParallelMarker:-}" ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 30 | true | Removing double quotes | `printf 'start\n' >> "$transferParallelMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 31 | true | Removing double quotes | `trap 'printf "end\n" >> "$transferParallelMarker"' EXIT` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 34 | true | Removing double quotes | `if [[ -n "${transferHangMarker:-}" ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 35 | true | Removing double quotes | `printf '%s\n' "$BASHPID" >> "$transferHangMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 40 | true | Removing double quotes | `if [[ -d "$targetPath" ]]; then targetPath="$targetPath/${sourcePath##*/}"; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 41 | true | Removing double quotes | `if [[ -n "${transferFailChunk:-}" && "${sourcePath##*/}" == "$transferFailChunk" ]]; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 42 | true | Removing double quotes | `if [[ -n "${transferRetryMarker:-}" && "${sourcePath##*/}" == chunk00000001 && ! -e "$transferRetryMarker" ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 43 | true | Removing double quotes | `: > "$transferRetryMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 46 | true | Removing double quotes | `if [[ -n "${transferCorruptChunk:-}" && "${sourcePath##*/}" == "$transferCorruptChunk" ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 47 | true | Removing double quotes | `printf '%s' corrupted > "$targetPath"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 49 | true | Removing double quotes | `cp -- "$sourcePath" "$targetPath"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 52 | true | Removing double quotes | `chmod +x "$directory/bin/node" "$directory/bin/ssh" "$directory/bin/scp"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 53 | true | Removing double quotes | `export PATH="$directory/bin:$PATH"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 55 | true | Removing double quotes | `printf '%s' ABCDEFGHIJ > "$directory/payload"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 56 | true | Removing double quotes | `export transferParallelMarker="$directory/parallelCopies"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 57 | true | Removing double quotes | `bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 58 | true | Removing double quotes | `maximum=$(awk '/start/{active++;if(active>maximum)maximum=active}/end/{active--}END{print maximum}' "$transferParallelMarker")` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 59 | true | Removing double quotes | `parallelism=$("$transferTestNode" -p 'require("os").availableParallelism()')` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 60 | true | Removing double quotes | `test "$maximum" -le "$parallelism"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 61 | true | Removing double quotes | `if [[ "$parallelism" -gt 1 ]]; then test "$maximum" -gt 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 63 | true | Removing double quotes | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 64 | true | Removing double quotes | `while read -r path; do test ! -e "$path"; done < "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 66 | true | Removing double quotes | `if bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 67 | true | Removing double quotes | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 68 | true | Removing double quotes | `while read -r path; do test ! -e "$path"; done < "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 71 | true | Removing double quotes | `if bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 72 | true | Removing double quotes | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 73 | true | Removing double quotes | `while read -r path; do test ! -e "$path"; done < "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 75 | true | Removing double quotes | `export transferRetryMarker="$directory/retried"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 76 | true | Removing double quotes | `printf '%s' 0123456789 > "$directory/payload"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 77 | true | Removing double quotes | `bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 78 | true | Removing double quotes | `test -f "$transferRetryMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 79 | true | Removing double quotes | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 80 | true | Removing double quotes | `while read -r path; do test ! -e "$path"; done < "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 81 | true | Removing double quotes | `if transferChunkBytes=0 bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 82 | true | Removing double quotes | `export transferHangMarker="$directory/stalledProcesses"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 83 | true | Removing double quotes | `if transferTimeoutSeconds=1 transferAttempts=1 bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 85 | true | Removing double quotes | `state=$(ps -o stat= -p "$pid" \\|\\| true)` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 86 | true | Removing double quotes | `if [[ -n "$state" && "$state" != Z* ]]; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 87 | true | Removing double quotes | `done < "$transferHangMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 88 | true | Removing double quotes | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 1 | true | Replacing with single quotes | `container=""` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 2 | true | Replacing with single quotes | `state=""` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 7 | true | Removing double quotes | `if [ -n "$container" ]; then` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 8 | true | Removing double quotes | `state=$(docker inspect -f '{{.State.Status}}' "$container")` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 10 | true | Removing double quotes | `if [ "$state" = "created" ]; then` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 11 | true | Replacing with single quotes | `echo "Container is created. Starting..."` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 12 | true | Removing double quotes | `docker start "$container"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 17 | true | Removing double quotes | `if [ "$state" = "running" ]; then` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 18 | true | Removing double quotes | `echo "Container found and running: $container"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 26 | true | Removing double quotes | `if [ -z "$container" ] \\|\\| [ "$state" != "running" ]; then` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 27 | true | Replacing with single quotes | `echo "No running container found after waiting."` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 32 | true | Removing double quotes | `echo "container=$container" >> $GITHUB_ENV` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 33 | true | Removing double quotes | `echo "state=$state" >> $GITHUB_ENV` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 35 | true | Replacing with single quotes | `echo "Showing last 200 log lines in CI/CD"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 38 | true | Removing double quotes | `echo "ls -lah /tmp/$repo"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 40 | true | Removing double quotes | `echo "ls -lah /tmp/$repo/$process"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 43 | true | Removing double quotes | `echo "ls -lah ${containerHome}/${repo}/${process} inside container"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 44 | true | Removing double quotes | `docker exec ${containerName} bash -c "ls -lah ${containerHome}/${repo}/${process}"` |
| `/home/dev/core/setupDev/addPersianInputSource` | 7 | true | Removing double quotes | `if rg -q "'ir'" <<< "$currentSources"; then` |
| `/home/dev/core/setupDev/addPersianInputSource` | 11 | true | Replacing with single quotes | `gsettings set org.gnome.desktop.input-sources sources "[('xkb', 'us'), ('xkb', 'ir')]"` |
| `/home/dev/core/setupDev/adsPower` | 5 | true | Removing double quotes | `cd "$tmpdir"` |
| `/home/dev/core/setupDev/adsPower` | 7 | true | Replacing with single quotes | `deburl=$(rg -o 'href="[^"]+AdsPower[^"]+\.deb"' download.html \\| sed -E 's/href="([^"]+)"/\1/' \\| head -n1)` |
| `/home/dev/core/setupDev/adsPower` | 8 | true | Removing double quotes | `if [[ -z "$deburl" ]]; then` |
| `/home/dev/core/setupDev/adsPower` | 9 | true | Replacing with single quotes | `echo "Could not find .deb link on AdsPower download page. Open https://www.adspower.com/download manually."` |
| `/home/dev/core/setupDev/adsPower` | 12 | true | Removing double quotes | `if [[ "$deburl" =~ ^/ ]]; then` |
| `/home/dev/core/setupDev/adsPower` | 13 | true | Removing double quotes | `deburl="https://www.adspower.com${deburl}"` |
| `/home/dev/core/setupDev/adsPower` | 15 | true | Removing double quotes | `wget -q -O adspower.deb "$deburl"` |
| `/home/dev/core/setupDev/adsPower` | 17 | true | Removing double quotes | `rm -rf "$tmpdir"` |
| `/home/dev/core/setupDev/adsPower` | 18 | true | Replacing with single quotes | `echo "AdsPower package installed."` |
| `/home/dev/core/setupDev/adsPower` | 23 | true | Replacing with single quotes | `release=""` |
| `/home/dev/core/setupDev/adsPower` | 26 | true | Removing double quotes | `if [[ "$release" == "24.04" \\|\\| "$release" == "24.04.1" ]]; then` |
| `/home/dev/core/setupDev/adsPower` | 27 | true | Replacing with single quotes | `sudo bash -c 'cat > /etc/apparmor.d/adspower <<'"'"'EOF` |
| `/home/dev/core/setupDev/adsPower` | 29 | true | Replacing with single quotes | `# application a name instead of having the label "unconfined"` |
| `/home/dev/core/setupDev/adsPower` | 33 | true | Replacing with single quotes | `profile adspower "/opt/AdsPower Global/adspower_global" flags=(default_allow) {` |
| `/home/dev/core/setupDev/adsPower` | 40 | true | Replacing with single quotes | `echo "AppArmor profile created and reloaded (or system will reboot)."` |
| `/home/dev/core/setupDev/adsPower` | 43 | true | Replacing with single quotes | `echo "You can try launching with: adspower_global --no-sandbox --disable-gpu"` |
| `/home/dev/core/setupDev/anyDesk` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/anyDesk` | 11 | true | Replacing with single quotes | `echo "deb [signed-by=/usr/share/keyrings/anydesk-archive-keyring.gpg] https://deb.anydesk.com/ all main" \\| sudo tee /etc/apt/sources.list.d/anydesk.list > /dev/null` |
| `/home/dev/core/setupDev/anyDesk` | 12 | true | Removing double quotes | `"$setupDev/removeProblematicSources"` |
| `/home/dev/core/setupDev/astCstWatcher` | 7 | true | Removing double quotes | `if [[ "$loadState" != 'not-found' ]]; then` |
| `/home/dev/core/setupDev/astrill` | 6 | true | Replacing with single quotes | `ASTRILL_DEB_URL="https://www.astrill.com/download/linux"  # This is the landing page; script will parse actual link` |
| `/home/dev/core/setupDev/astrill` | 8 | true | Replacing with single quotes | `# ASTRILL_DEB_URL="https://downloads.astrill.com/astrill-setup-linux64.deb"` |
| `/home/dev/core/setupDev/astrill` | 12 | true | Removing double quotes | `cd "$TMPDIR"` |
| `/home/dev/core/setupDev/astrill` | 15 | true | Removing double quotes | `curl -sL "$ASTRILL_DEB_URL" -o download.html` |
| `/home/dev/core/setupDev/astrill` | 18 | true | Replacing with single quotes | `deb_link=$(rg -o 'href="[^"]+astrill-setup-linux[^"]+\.deb"' download.html \\| sed -E 's/href="([^"]+)"/\1/' \\| head -n1)` |
| `/home/dev/core/setupDev/astrill` | 20 | true | Removing double quotes | `if [[ -z "$deb_link" ]]; then` |
| `/home/dev/core/setupDev/astrill` | 21 | true | Replacing with single quotes | `echo "ERROR: Could not find Astrill .deb link from download page."` |
| `/home/dev/core/setupDev/astrill` | 26 | true | Removing double quotes | `if [[ "$deb_link" =~ ^/ ]]; then` |
| `/home/dev/core/setupDev/astrill` | 27 | true | Removing double quotes | `deb_link="https://www.astrill.com${deb_link}"` |
| `/home/dev/core/setupDev/astrill` | 30 | true | Removing double quotes | `echo "Found .deb package: $deb_link"` |
| `/home/dev/core/setupDev/astrill` | 33 | true | Removing double quotes | `wget -q -O astrill.deb "$deb_link"` |
| `/home/dev/core/setupDev/astrill` | 38 | true | Replacing with single quotes | `echo "Astrill .deb installed (or dependencies fixed)."` |
| `/home/dev/core/setupDev/astrill` | 42 | true | Removing double quotes | `rm -rf "$TMPDIR"` |
| `/home/dev/core/setupDev/astrill` | 51 | true | Replacing with single quotes | `echo "Please login to your Astrill member area, generate OpenVPN config, and place the .ovpn file somewhere convenient."` |
| `/home/dev/core/setupDev/astrill` | 52 | true | Replacing with single quotes | `echo "Then you can run: sudo openvpn --config path/to/yourfile.ovpn"` |
| `/home/dev/core/setupDev/astrill` | 60 | true | Replacing with single quotes | `echo "Please login to Astrill → VPN Services → WireGuard, download the .conf file."` |
| `/home/dev/core/setupDev/astrill` | 61 | true | Replacing with single quotes | `echo "Then you can run: sudo wg-quick up /path/to/yourconf.conf"` |
| `/home/dev/core/setupDev/astrill` | 65 | true | Replacing with single quotes | `echo "Do you want to setup fallback OpenVPN or WireGuard mode (yes/no)?"` |
| `/home/dev/core/setupDev/astrill` | 67 | true | Removing double quotes | `if [[ "$choice" == "yes" ]]; then` |
| `/home/dev/core/setupDev/astrill` | 68 | true | Replacing with single quotes | `echo "Which mode? 1) openvpn  2) wireguard"` |
| `/home/dev/core/setupDev/astrill` | 70 | true | Removing double quotes | `if [[ "$mode" == "1" ]]; then` |
| `/home/dev/core/setupDev/astrill` | 72 | true | Removing double quotes | `elif [[ "$mode" == "2" ]]; then` |
| `/home/dev/core/setupDev/astrill` | 75 | true | Replacing with single quotes | `echo "Invalid choice, skipping fallback setup."` |
| `/home/dev/core/setupDev/astrill` | 78 | true | Replacing with single quotes | `echo "Skipping fallback OpenVPN / WireGuard setup."` |
| `/home/dev/core/setupDev/astrill` | 81 | true | Replacing with single quotes | `echo "Done. You can now run Astrill VPN from your applications menu or via CLI."` |
| `/home/dev/core/setupDev/azureCli` | 4 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/azureCli` | 7 | true | Removing double quotes | `bash "$scripts/configurePackageRepository" azureCli keys/microsoft.asc repos/azure-cli "$VERSION_CODENAME" main \` |
| `/home/dev/core/setupDev/azureCliTests` | 4 | true | Removing double quotes | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/azureCli` |
| `/home/dev/core/setupDev/azureCliTests` | 8 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/azureCliTests` | 9 | true | Removing double quotes | `mkdir "$testDirectory/bin" "$testDirectory/scripts"` |
| `/home/dev/core/setupDev/azureCliTests` | 10 | true | Removing double quotes | `printf 'source "%s"\n' "${sourcePath%/*}/../scripts/installer.sh" > "$testDirectory/scripts/installer.sh"` |
| `/home/dev/core/setupDev/azureCliTests` | 11 | true | Removing double quotes | `cat >> "$testDirectory/scripts/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/azureCliTests` | 13 | true | Removing double quotes | `if [[ $1 == -v && $2 == "$commandName" ]]; then` |
| `/home/dev/core/setupDev/azureCliTests` | 14 | true | Removing double quotes | `[[ -x "$testDirectory/bin/$commandName" ]]` |
| `/home/dev/core/setupDev/azureCliTests` | 16 | true | Removing double quotes | `builtin command "$@"` |
| `/home/dev/core/setupDev/azureCliTests` | 20 | true | Removing double quotes | `cat > "$testDirectory/scripts/configurePackageRepository" <<'SCRIPT'` |
| `/home/dev/core/setupDev/azureCliTests` | 22 | false | — | `printf '%s\n' "$*" >> "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/azureCliTests` | 25 | true | Removing double quotes | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/setupDev/azureCliTests` | 27 | true | Removing double quotes | `[[ $* == "apt-get install -y $packageName" ]] \\|\\| exit 1` |
| `/home/dev/core/setupDev/azureCliTests` | 28 | false | — | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/azureCliTests` | 29 | true | Removing double quotes | `printf '#!/usr/bin/env bash\nexit 0\n' > "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/azureCliTests` | 30 | true | Removing double quotes | `chmod +x "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/azureCliTests` | 32 | true | Removing double quotes | `chmod +x "$testDirectory/bin/sudo"` |
| `/home/dev/core/setupDev/azureCliTests` | 34 | true | Removing double quotes | `export scripts="$testDirectory/scripts" PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/setupDev/azureCliTests` | 35 | true | Removing double quotes | `export INSTALL_LOG="$testDirectory/installLog" REPOSITORY_LOG="$testDirectory/repositoryLog"` |
| `/home/dev/core/setupDev/azureCliTests` | 36 | true | Removing double quotes | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/azureCliTests` | 37 | true | Removing double quotes | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/azureCliTests` | 38 | true | Removing double quotes | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/azureCliTests` | 39 | true | Removing double quotes | `[[ $(wc -l < "$REPOSITORY_LOG") == 2 ]]` |
| `/home/dev/core/setupDev/azureCliTests` | 40 | true | Removing double quotes | `rg -q "^${sourcePath##*/} " "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/azureCliTests` | 41 | true | Removing double quotes | `if FAIL_REPOSITORY=true bash "$sourcePath"; then exit 1; fi` |
| `/home/dev/core/setupDev/azureCliTests` | 42 | true | Removing double quotes | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/bashCompletion` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/beyondCompare` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/chrome` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/chrome` | 7 | true | Replacing with single quotes | `echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/google-chrome.gpg] http://dl.google.com/linux/chrome/deb/ stable main" \\| sudo tee /etc/apt/sources.list.d/google-chrome.list > /dev/null` |
| `/home/dev/core/setupDev/compass` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/compass` | 9 | true | Removing double quotes | `packageName=$(printf '%s' "$release" \\| jq -er '[.assets[].name \\| select(test("^mongodb-compass_[0-9]+\\.[0-9]+\\.[0-9]+_amd64\\.deb$"))] \\| if length == 1 then .[0] else error("Expected one Compass package") end') \\|\\| return $?` |
| `/home/dev/core/setupDev/compass` | 10 | true | Removing double quotes | `printf 'https://downloads.mongodb.com/compass/%s\n' "$packageName"` |
| `/home/dev/core/setupDev/compass` | 14 | true | Removing double quotes | `local latestVersion="$1"` |
| `/home/dev/core/setupDev/compass` | 17 | true | Removing double quotes | `mapfile -d '' downloadedFiles < <(find "$homeDir/Downloads" -maxdepth 1 -type f -name "mongodb-compass_${latestVersion}_amd64*.deb" -print0 2>/dev/null)` |
| `/home/dev/core/setupDev/compass` | 18 | true | Removing double quotes | `printf '%s' "${downloadedFiles[0]:-}"` |
| `/home/dev/core/setupDev/compass` | 23 | true | Removing double quotes | `local latestUrl="${1:-}"` |
| `/home/dev/core/setupDev/compass` | 27 | true | Removing double quotes | `if [[ -z "$latestUrl" ]]; then` |
| `/home/dev/core/setupDev/compass` | 31 | true | Removing double quotes | `if [[ -z "$latestUrl" ]]; then` |
| `/home/dev/core/setupDev/compass` | 35 | true | Removing double quotes | `latestVersion=$(basename "$latestUrl" \\| sed -E 's/^mongodb-compass_(.+)_amd64\.deb$/\1/')` |
| `/home/dev/core/setupDev/compass` | 38 | true | Removing double quotes | `info "downloading MongoDB Compass from $latestUrl ..."` |
| `/home/dev/core/setupDev/compass` | 40 | true | Removing double quotes | `if curl -fL "$latestUrl" -o "$packagePath"; then` |
| `/home/dev/core/setupDev/compass` | 43 | true | Removing double quotes | `rm -f "$packagePath"` |
| `/home/dev/core/setupDev/compass` | 45 | true | Removing double quotes | `info "download the latest MongoDB Compass from $latestUrl"` |
| `/home/dev/core/setupDev/compass` | 51 | true | Removing double quotes | `packagePath=$(getDownloadedMongoCompassPath "$latestVersion")` |
| `/home/dev/core/setupDev/compass` | 53 | true | Removing double quotes | `if [[ -z "$packagePath" ]]; then` |
| `/home/dev/core/setupDev/compass` | 54 | true | Removing double quotes | `errorAndExit "MongoDB Compass $latestVersion was not found in $homeDir/Downloads"` |
| `/home/dev/core/setupDev/compass` | 58 | true | Removing double quotes | `sudo apt-get install -y "$packagePath" \\|\\| errorAndExit 'failed to install MongoDB Compass'` |
| `/home/dev/core/setupDev/compass` | 60 | true | Removing double quotes | `if [[ "$downloadedAutomatically" == true ]]; then` |
| `/home/dev/core/setupDev/compass` | 61 | true | Removing double quotes | `rm -f "$packagePath"` |
| `/home/dev/core/setupDev/compass` | 72 | true | Removing double quotes | `if [[ -z "$latestUrl" ]]; then` |
| `/home/dev/core/setupDev/compass` | 77 | true | Removing double quotes | `latestVersion=$(basename "$latestUrl" \\| sed -E 's/^mongodb-compass_(.+)_amd64\.deb$/\1/')` |
| `/home/dev/core/setupDev/compass` | 79 | true | Removing double quotes | `if [[ "$installedVersion" == "$latestVersion" ]]; then` |
| `/home/dev/core/setupDev/compass` | 80 | true | Removing double quotes | `success "MongoDB Compass $installedVersion is up to date $checkMark"` |
| `/home/dev/core/setupDev/compass` | 84 | true | Removing double quotes | `installMongoCompass "$latestUrl"` |
| `/home/dev/core/setupDev/compass` | 85 | true | Removing double quotes | `success "updated MongoDB Compass to $latestVersion"` |
| `/home/dev/core/setupDev/compass` | 88 | true | Removing double quotes | `if [[ "${1:-}" == 'update' ]]; then` |
| `/home/dev/core/setupDev/compassTests` | 4 | true | Removing double quotes | `sourcePath=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/compass` |
| `/home/dev/core/setupDev/compassTests` | 5 | true | Removing double quotes | `. <(sed -n '/^getLatestMongoCompassUrl() {/,/^}/p' "$sourcePath")` |
| `/home/dev/core/setupDev/compassTests` | 8 | true | Removing double quotes | `printf '%s' "$releaseResponse"` |
| `/home/dev/core/setupDev/compassTests` | 9 | true | Removing double quotes | `return "$requestStatus"` |
| `/home/dev/core/setupDev/compassTests` | 13 | true | Replacing with single quotes | `releaseResponse='{"assets":[{"name":"mongodb-compass_1.53.2_arm64.deb"},{"name":"mongodb-compass_1.53.2_amd64.deb"},{"name":"mongodb-compass-readonly_1.53.2_amd64.deb"}]}'` |
| `/home/dev/core/setupDev/compassTests` | 14 | true | Removing double quotes | `[[ "$(getLatestMongoCompassUrl)" == 'https://downloads.mongodb.com/compass/mongodb-compass_1.53.2_amd64.deb' ]]` |
| `/home/dev/core/setupDev/compassTests` | 16 | true | Replacing with single quotes | `releaseResponse='{"assets":[]}'` |
| `/home/dev/core/setupDev/compassTests` | 27 | true | Replacing with single quotes | `releaseResponse='{"assets":[{"name":"mongodb-compass_1.53.2_amd64.deb"}]}'` |
| `/home/dev/core/setupDev/configureApt` | 4 | true | Replacing with single quotes | `Acquire::http::Timeout "10";` |
| `/home/dev/core/setupDev/configureApt` | 5 | true | Replacing with single quotes | `Acquire::https::Timeout "10";` |
| `/home/dev/core/setupDev/configureApt` | 6 | true | Replacing with single quotes | `Acquire::Retries "0";` |
| `/home/dev/core/setupDev/configureApt` | 7 | true | Replacing with single quotes | `DPkg::Lock::Timeout "60";` |
| `/home/dev/core/setupDev/configureDockerForUser` | 5 | true | Removing double quotes | `sudo mkdir -p "$HOME/.docker"` |
| `/home/dev/core/setupDev/configureDockerForUser` | 6 | true | Removing double quotes | `sudo chown -R "$(id -un):$(id -gn)" "$HOME/.docker"` |
| `/home/dev/core/setupDev/configureDockerForUser` | 12 | true | Removing double quotes | `if ! id -nG "$USER" \\| rg -qw docker; then` |
| `/home/dev/core/setupDev/configureDockerForUser` | 13 | true | Removing double quotes | `sudo usermod -aG docker "$USER"` |
| `/home/dev/core/setupDev/configureGit` | 5 | true | Removing double quotes | `git config --global user.email "$gitEmail"` |
| `/home/dev/core/setupDev/configureGit` | 6 | true | Removing double quotes | `git config --global user.name "$gitName"` |
| `/home/dev/core/setupDev/configureGitHub` | 5 | true | Removing double quotes | `. "$scripts/logger.sh"` |
| `/home/dev/core/setupDev/configureGitHub` | 7 | true | Removing double quotes | `completionPath="$homeDir/githubConfigured"` |
| `/home/dev/core/setupDev/configureGitHub` | 9 | true | Removing double quotes | `if [[ -f "$completionPath" ]]; then` |
| `/home/dev/core/setupDev/configureGitHub` | 24 | true | Removing double quotes | `authenticationTitle="$chassis"` |
| `/home/dev/core/setupDev/configureGitHub` | 25 | true | Removing double quotes | `signingTitle="${chassis}Verification"` |
| `/home/dev/core/setupDev/configureGitHub` | 26 | true | Removing double quotes | `sshKeyPath="$homeDir/.ssh/id_ed25519.pub"` |
| `/home/dev/core/setupDev/configureGitHub` | 29 | true | Removing double quotes | `jq -r --arg title "$authenticationTitle" '.[] \\| select(.title == $title) \\| .id' \\|` |
| `/home/dev/core/setupDev/configureGitHub` | 31 | true | Removing double quotes | `gh api --method DELETE "user/keys/$keyId"` |
| `/home/dev/core/setupDev/configureGitHub` | 35 | true | Removing double quotes | `jq -r --arg title "$signingTitle" '.[] \\| select(.title == $title) \\| .id' \\|` |
| `/home/dev/core/setupDev/configureGitHub` | 37 | true | Removing double quotes | `gh api --method DELETE "user/ssh_signing_keys/$keyId"` |
| `/home/dev/core/setupDev/configureGitHub` | 40 | true | Removing double quotes | `gh ssh-key add "$sshKeyPath" --title "$authenticationTitle"` |
| `/home/dev/core/setupDev/configureGitHub` | 41 | true | Removing double quotes | `gh ssh-key add "$sshKeyPath" --title "$signingTitle" --type signing` |
| `/home/dev/core/setupDev/configureGitHub` | 45 | true | Removing double quotes | `if [[ "$sshResult" != *'successfully authenticated'* ]]; then` |
| `/home/dev/core/setupDev/configureGitHub` | 46 | true | Removing double quotes | `errorAndExit "$sshResult"` |
| `/home/dev/core/setupDev/configureGitHub` | 49 | true | Removing double quotes | `success "$sshResult"` |
| `/home/dev/core/setupDev/configureGitHub` | 50 | true | Removing double quotes | `touch "$completionPath"` |
| `/home/dev/core/setupDev/coreDependencies` | 4 | true | Removing double quotes | `. "$scripts/logger.sh"` |
| `/home/dev/core/setupDev/coreDependencies` | 8 | true | Removing double quotes | `if ! rm -rf "$homeDir/core/package-lock.json"; then` |
| `/home/dev/core/setupDev/coreDependencies` | 13 | true | Removing double quotes | `if ! npm install --legacy-peer-deps --package-lock=false --prefix "$homeDir/core"; then` |
| `/home/dev/core/setupDev/coreDependencies` | 18 | true | Removing double quotes | `exit "$failed"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 6 | true | Removing double quotes | `soundDirectory="${XDG_DATA_HOME:-$HOME/.local/share}/sounds"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 7 | true | Removing double quotes | `themeDirectory="$soundDirectory/$soundTheme"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 10 | true | Removing double quotes | `currentTheme=$(gsettings get "$soundSettings" theme-name)` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 14 | true | Removing double quotes | `mkdir -p -- "$themeDirectory/stereo"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 16 | true | Removing double quotes | `if [[ $currentTheme != "$soundTheme" ]]; then` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 17 | true | Removing double quotes | `cat > "$themeDirectory/index.theme" <<THEME` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 28 | true | Removing double quotes | `touch -- "$themeDirectory/stereo/screen-capture.disabled" "$soundDirectory"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 29 | true | Removing double quotes | `gsettings set "$soundSettings" theme-name "$soundTheme"` |
| `/home/dev/core/setupDev/disableWayland` | 16 | true | Removing double quotes | `&& sudo sed -i "s/^AutomaticLogin=.*/AutomaticLogin=$USER/" /etc/gdm3/custom.conf \` |
| `/home/dev/core/setupDev/disableWayland` | 17 | true | Removing double quotes | `\\|\\| echo "AutomaticLogin=$USER" \\| sudo tee -a /etc/gdm3/custom.conf > /dev/null` |
| `/home/dev/core/setupDev/dnsmasq` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/docker` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/docker` | 7 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/docker` | 16 | true | Removing double quotes | `echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" \` |
| `/home/dev/core/setupDev/generateSshKey` | 5 | true | Removing double quotes | `sshKeyPath="$homeDir/.ssh/id_ed25519"` |
| `/home/dev/core/setupDev/generateSshKey` | 7 | true | Removing double quotes | `if [[ -f "$sshKeyPath" ]]; then` |
| `/home/dev/core/setupDev/generateSshKey` | 11 | true | Removing double quotes | `mkdir -p "$homeDir/.ssh"` |
| `/home/dev/core/setupDev/generateSshKey` | 13 | true | Removing double quotes | `ssh-keygen -t ed25519 -C "$chassis $gitEmail" -f "$sshKeyPath" -N ''` |
| `/home/dev/core/setupDev/getChassis` | 7 | true | Removing double quotes | `if [[ -z "$chassis" ]]; then` |
| `/home/dev/core/setupDev/getChassis` | 11 | true | Removing double quotes | `printf '%s\n' "$chassis"` |
| `/home/dev/core/setupDev/gh` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/gh` | 9 | true | Removing double quotes | `echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" \\| sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null` |
| `/home/dev/core/setupDev/git` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 5 | true | Removing double quotes | `if [[ -f "$HOME/.ssh/id_ed25519" ]]; then` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 8 | true | Removing double quotes | `sudo ln -sf "$HOME/.ssh/id_ed25519" /root/.ssh/id_ed25519` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 9 | true | Removing double quotes | `sudo ln -sf "$HOME/.ssh/id_ed25519.pub" /root/.ssh/id_ed25519.pub` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 11 | true | Removing double quotes | `if [[ -f "$HOME/.ssh/known_hosts" ]]; then` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 12 | true | Removing double quotes | `sudo ln -sf "$HOME/.ssh/known_hosts" /root/.ssh/known_hosts` |
| `/home/dev/core/setupDev/increaseLimits` | 11 | true | Removing double quotes | `printf 'fs.inotify.max_user_watches = %s\n' "$watchLimit" \\| sudo tee "$watcherSettings" >/dev/null` |
| `/home/dev/core/setupDev/increaseLimits` | 12 | true | Removing double quotes | `sudo sysctl -p "$watcherSettings" >/dev/null` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 4 | true | Removing double quotes | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/increaseLimits` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 6 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 11 | true | Removing double quotes | `printf '%s\n' "$currentLimit"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 15 | true | Removing double quotes | `case "$1" in` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 18 | true | Removing double quotes | `tee "$testDirectory/watchSettings"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 22 | true | Removing double quotes | `[[ $3 == /etc/sysctl.d/90-development-watchers.conf && -s "$testDirectory/watchSettings" ]] \\|\\| return 1` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 23 | true | Removing double quotes | `cp "$testDirectory/watchSettings" "$testDirectory/appliedSettings"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 38 | true | Removing double quotes | `currentLimit=65536 bash "$sourcePath"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 39 | true | Removing double quotes | `[[ $(< "$testDirectory/appliedSettings") == 'fs.inotify.max_user_watches = 524288' ]]` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 40 | true | Removing double quotes | `currentLimit=1048576 bash "$sourcePath"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 41 | true | Removing double quotes | `[[ $(< "$testDirectory/appliedSettings") == 'fs.inotify.max_user_watches = 1048576' ]]` |
| `/home/dev/core/setupDev/micro` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/mkcert` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/mkcert` | 21 | true | Removing double quotes | `openssl verify -CAfile /etc/ssl/certs/ca-certificates.crt "$caRoot/rootCA.pem"` |
| `/home/dev/core/setupDev/mkcert` | 23 | true | Removing double quotes | `trustDirectories=("$HOME/.local/share/pki/nssdb")` |
| `/home/dev/core/setupDev/mkcert` | 24 | true | Removing double quotes | `if [[ -d "$HOME/.pki/nssdb" ]]; then` |
| `/home/dev/core/setupDev/mkcert` | 25 | true | Removing double quotes | `trustDirectories+=("$HOME/.pki/nssdb")` |
| `/home/dev/core/setupDev/mkcert` | 28 | true | Removing double quotes | `for directory in "${trustDirectories[@]}"; do` |
| `/home/dev/core/setupDev/mkcert` | 29 | true | Removing double quotes | `mkdir -p "$directory"` |
| `/home/dev/core/setupDev/mkcert` | 30 | true | Removing double quotes | `chmod 700 "$directory"` |
| `/home/dev/core/setupDev/mkcert` | 31 | true | Removing double quotes | `if [[ ! -f "$directory/cert9.db" && ! -f "$directory/cert8.db" ]]; then` |
| `/home/dev/core/setupDev/mkcert` | 32 | true | Removing double quotes | `certutil -N -d "sql:$directory" --empty-password` |
| `/home/dev/core/setupDev/mkcert` | 34 | true | Removing double quotes | `certutil -A -d "sql:$directory" -t 'C,,' -n 'mkcert development CA' -i "$caRoot/rootCA.pem"` |
| `/home/dev/core/setupDev/mkcert` | 35 | true | Removing double quotes | `certutil -V -d "sql:$directory" -u L -n 'mkcert development CA'` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 4 | true | Removing double quotes | `. "$scripts/logger.sh"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 6 | true | Removing double quotes | `cacheDirectory="$homeDir/.cache/mongodb-memory-server"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 7 | true | Removing double quotes | `archivePath="$cacheDirectory/mongodb.tgz"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 8 | true | Removing double quotes | `binaryPath="$cacheDirectory/mongod"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 9 | true | Removing double quotes | `downloadArchive="$homeDir/Downloads/mongodb-linux-x86_64-ubuntu2204-7.0.14.tgz"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 10 | true | Removing double quotes | `mkdir -p "$cacheDirectory"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 12 | true | Removing double quotes | `if [ ! -x "$binaryPath" ]; then` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 13 | true | Removing double quotes | `if [ -f "$downloadArchive" ]; then` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 14 | true | Removing double quotes | `cp "$downloadArchive" "$archivePath"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 17 | true | Removing double quotes | `-o "$archivePath" \` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 24 | true | Removing double quotes | `docker image inspect "$image" >/dev/null 2>&1 \\|\\| timeout 180 docker pull "$image"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 25 | true | Removing double quotes | `containerId=$(docker create "$image")` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 26 | true | Removing double quotes | `trap 'docker rm "$containerId" >/dev/null; rm -f "$archivePath"' EXIT` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 27 | true | Removing double quotes | `docker cp "$containerId:/usr/bin/mongod" "$binaryPath"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 28 | true | Removing double quotes | `chmod +x "$binaryPath"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 29 | true | Removing double quotes | `"$binaryPath" --version >/dev/null` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 33 | true | Removing double quotes | `temporaryDirectory=$(mktemp -d "$cacheDirectory/extract.XXXXXXXXXX")` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 34 | true | Removing double quotes | `trap 'rm -rf "$temporaryDirectory"; rm -f "$archivePath"' EXIT` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 35 | true | Removing double quotes | `if ! tar -xzf "$archivePath" -C "$temporaryDirectory" \` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 40 | true | Removing double quotes | `chmod +x "$temporaryDirectory/mongod"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 41 | true | Removing double quotes | `mv "$temporaryDirectory/mongod" "$binaryPath" \\|\\| {` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 47 | true | Removing double quotes | `"$binaryPath" --version >/dev/null` |
| `/home/dev/core/setupDev/node` | 2 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/node` | 10 | true | Removing double quotes | `if ! rg -qxF 'export NODE_OPTIONS="--trace-deprecation"' "$homeDir/.bashrc"; then` |
| `/home/dev/core/setupDev/node` | 11 | true | Removing double quotes | `echo 'export NODE_OPTIONS="--trace-deprecation"' >> "$homeDir/.bashrc"` |
| `/home/dev/core/setupDev/node` | 13 | true | Replacing with single quotes | `export NODE_OPTIONS="--trace-deprecation"` |
| `/home/dev/core/setupDev/node` | 39 | true | Removing double quotes | `success "npm $(npm --version) installed"` |
| `/home/dev/core/setupDev/npmPackages` | 6 | true | Removing double quotes | `for pkg in "${packages[@]}"; do` |
| `/home/dev/core/setupDev/npmPackages` | 7 | true | Removing double quotes | `if ! npm list -g --depth=0 "$pkg" >/dev/null 2>&1; then` |
| `/home/dev/core/setupDev/npmPackages` | 8 | true | Removing double quotes | `npm install -g "$pkg"` |
| `/home/dev/core/setupDev/pip` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/platformStartup` | 4 | true | Removing double quotes | `serviceSource="$(dirname "$(realpath "$0")")/platformStartup.service"` |
| `/home/dev/core/setupDev/platformStartup` | 5 | true | Removing double quotes | `sudo install -m 0644 "$serviceSource" /etc/systemd/system/platformStartup.service` |
| `/home/dev/core/setupDev/policyDependencies` | 3 | true | Removing double quotes | `if [[ ! -e "$homeDir/policies/node_modules" ]]; then` |
| `/home/dev/core/setupDev/policyDependencies` | 4 | true | Removing double quotes | `ln -s "$homeDir/core/node_modules" "$homeDir/policies/node_modules"` |
| `/home/dev/core/setupDev/policyDependencies` | 6 | true | Replacing with single quotes | `node --input-type=module -e 'await import(process.env.homeDir + "/policies/loadPolicies.js")'` |
| `/home/dev/core/setupDev/postgress` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/protectSecrets` | 4 | true | Removing double quotes | `secretsDirectory="$homeDir/secrets"` |
| `/home/dev/core/setupDev/protectSecrets` | 6 | true | Removing double quotes | `mkdir -p "$secretsDirectory"` |
| `/home/dev/core/setupDev/protectSecrets` | 7 | true | Removing double quotes | `chmod 700 "$secretsDirectory"` |
| `/home/dev/core/setupDev/protectSecrets` | 8 | true | Removing double quotes | `find "$secretsDirectory" -type f -exec chmod 600 {} +` |
| `/home/dev/core/setupDev/python` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/rclone` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/redis` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/remina` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/remoteContainers` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/remoteContainers` | 6 | true | Replacing with single quotes | `local ext="ms-vscode-remote.remote-containers"` |
| `/home/dev/core/setupDev/remoteContainers` | 11 | true | Removing double quotes | `\\| rg "$ext" \` |
| `/home/dev/core/setupDev/remoteContainers` | 15 | true | Replacing with single quotes | `-H "Content-Type: application/json" \` |
| `/home/dev/core/setupDev/remoteContainers` | 16 | true | Replacing with single quotes | `-H "Accept: application/json; api-version=7.1-preview.1" \` |
| `/home/dev/core/setupDev/remoteContainers` | 18 | false | — | `"filters":[` |
| `/home/dev/core/setupDev/remoteContainers` | 20 | false | — | `"criteria":[{"filterType":7,"value":"ms-vscode-remote.remote-containers"}]` |
| `/home/dev/core/setupDev/remoteContainers` | 23 | false | — | `"flags":914` |
| `/home/dev/core/setupDev/remoteContainers` | 25 | false | — | `"https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery?api-version=7.1-preview.1" \` |
| `/home/dev/core/setupDev/remoteContainers` | 26 | false | — | `\\| rg -oP '"version":"\K[^"]+' \` |
| `/home/dev/core/setupDev/remoteContainers` | 29 | true | Removing double quotes | `if [ -n "$installed" ] && [ "$installed" = "$latest" ]; then` |
| `/home/dev/core/setupDev/remoteContainers` | 33 | true | Removing double quotes | `code --uninstall-extension "$ext" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/core/setupDev/remoteContainers` | 34 | true | Removing double quotes | `timeout 50s code --install-extension "$ext" --force` |
| `/home/dev/core/setupDev/removeProblematicSources` | 4 | true | Removing double quotes | `backupDirectory="/var/backups/setupApt/$(date +%Y%m%dT%H%M%S)"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 6 | true | Removing double quotes | `trap 'rm -rf "$probeDirectory"' EXIT` |
| `/home/dev/core/setupDev/removeProblematicSources` | 7 | true | Removing double quotes | `chmod 755 "$probeDirectory"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 10 | true | Removing double quotes | `[[ -f "$source" ]] \\|\\| continue` |
| `/home/dev/core/setupDev/removeProblematicSources` | 11 | true | Removing double quotes | `case "$(basename "$source")" in` |
| `/home/dev/core/setupDev/removeProblematicSources` | 14 | true | Removing double quotes | `[[ "${1:-}" != --configured-only ]] \\|\\| continue` |
| `/home/dev/core/setupDev/removeProblematicSources` | 15 | true | Removing double quotes | `if rg -q 'ubuntu-archive-keyring.gpg' "$source"; then` |
| `/home/dev/core/setupDev/removeProblematicSources` | 18 | true | Removing double quotes | `probePath="$probeDirectory/$(basename "$source")"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 19 | true | Removing double quotes | `cp "$source" "$probePath"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 20 | true | Removing double quotes | `chmod 644 "$probePath"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 23 | true | Removing double quotes | `-o "Dir::Etc::sourcelist=$probePath" \` |
| `/home/dev/core/setupDev/removeProblematicSources` | 26 | true | Removing double quotes | `-o APT::Update::Error-Mode=any update >"$probeDirectory/output" 2>&1 \\|\\| status=$?` |
| `/home/dev/core/setupDev/removeProblematicSources` | 28 | true | Removing double quotes | `printf '%s ✔\n' "$(basename "$source")"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 31 | true | Removing double quotes | `if rg -q 'Could not get lock\\|Unable to acquire\\|Permission denied\\|Malformed\\|Conflicting values' "$probeDirectory/output"; then` |
| `/home/dev/core/setupDev/removeProblematicSources` | 32 | true | Removing double quotes | `cat "$probeDirectory/output" >&2` |
| `/home/dev/core/setupDev/removeProblematicSources` | 33 | true | Removing double quotes | `exit "$status"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 35 | true | Removing double quotes | `if rg -q 'Could not connect\\|Could not resolve\\|Temporary failure resolving\\|Network is unreachable\\|No route to host\\|timed out\\|(^\\|[[:space:]])(403\\|429\\|5[0-9]{2})([[:space:]]\\|$)' "$probeDirectory/output" \` |
| `/home/dev/core/setupDev/removeProblematicSources` | 36 | true | Removing double quotes | `\\|\\| ! rg -q 'does not have a Release file\\|404[[:space:]]+Not Found\\|is not signed\\|NO_PUBKEY\\|EXPKEYSIG\\|BADSIG' "$probeDirectory/output"; then` |
| `/home/dev/core/setupDev/removeProblematicSources` | 37 | true | Removing double quotes | `cat "$probeDirectory/output" >&2` |
| `/home/dev/core/setupDev/removeProblematicSources` | 38 | true | Removing double quotes | `printf 'Retained %s; repository check failed without proving it invalid.\n' "$source" >&2` |
| `/home/dev/core/setupDev/removeProblematicSources` | 41 | true | Removing double quotes | `cat "$probeDirectory/output"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 44 | true | Removing double quotes | `sudo mkdir -p "$backupDirectory"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 45 | true | Removing double quotes | `sudo mv "$source" "$backupDirectory/"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 46 | true | Removing double quotes | `printf 'Disabled %s; backup: %s\n' "$source" "$backupDirectory/$(basename "$source")"` |
| `/home/dev/core/setupDev/rustDesk` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/safeEyes` | 4 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/safeEyes` | 7 | true | Removing double quotes | `trap '"$setupDev/removeProblematicSources" --configured-only' EXIT` |
| `/home/dev/core/setupDev/safeEyesTests` | 4 | true | Removing double quotes | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/safeEyes` |
| `/home/dev/core/setupDev/safeEyesTests` | 6 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/safeEyesTests` | 7 | true | Removing double quotes | `mkdir "$testDirectory/bin"` |
| `/home/dev/core/setupDev/safeEyesTests` | 8 | true | Removing double quotes | `cat > "$testDirectory/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/safeEyesTests` | 10 | true | Removing double quotes | `[[ ${SKIP_INSTALL:-} == true ]] \\|\\| "$2"` |
| `/home/dev/core/setupDev/safeEyesTests` | 13 | true | Removing double quotes | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/setupDev/safeEyesTests` | 15 | false | — | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/safeEyesTests` | 18 | true | Removing double quotes | `cat > "$testDirectory/removeProblematicSources" <<'SCRIPT'` |
| `/home/dev/core/setupDev/safeEyesTests` | 21 | true | Removing double quotes | `printf '%s\n' removeProblematicSources >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/safeEyesTests` | 23 | true | Removing double quotes | `chmod +x "$testDirectory/bin/sudo" "$testDirectory/removeProblematicSources"` |
| `/home/dev/core/setupDev/safeEyesTests` | 24 | true | Removing double quotes | `export scripts="$testDirectory" setupDev="$testDirectory" INSTALL_LOG="$testDirectory/log"` |
| `/home/dev/core/setupDev/safeEyesTests` | 25 | true | Removing double quotes | `export PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/setupDev/safeEyesTests` | 26 | true | Removing double quotes | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/safeEyesTests` | 27 | true | Removing double quotes | `mapfile -t steps < "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/safeEyesTests` | 33 | true | Removing double quotes | `rm "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/safeEyesTests` | 34 | true | Removing double quotes | `SKIP_INSTALL=true bash "$sourcePath"` |
| `/home/dev/core/setupDev/safeEyesTests` | 35 | true | Removing double quotes | `[[ ! -e "$INSTALL_LOG" ]]` |
| `/home/dev/core/setupDev/safeEyesTests` | 36 | true | Removing double quotes | `if FAIL_UPDATE=true bash "$sourcePath"; then exit 1; fi` |
| `/home/dev/core/setupDev/safeEyesTests` | 37 | true | Removing double quotes | `mapfile -t steps < "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 9 | true | Removing double quotes | `mkdir -p "$HOME/.config/devilspie2"` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 11 | true | Removing double quotes | `if [[ ! -s "$HOME/.config/devilspie2/maximize.lua" ]]; then` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 13 | true | Removing double quotes | `-o "$HOME/.config/devilspie2/maximize.lua"` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 16 | true | Removing double quotes | `mkdir -p "$HOME/.config/autostart"` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 18 | true | Removing double quotes | `if [[ ! -s "$HOME/.config/autostart/devilspie2.desktop" ]]; then` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 20 | true | Removing double quotes | `-o "$HOME/.config/autostart/devilspie2.desktop"` |
| `/home/dev/core/setupDev/setFavoriteApps` | 5 | true | Removing double quotes | `dataDirectories="${XDG_DATA_HOME:-$HOME/.local/share}:${XDG_DATA_DIRS:-/usr/local/share:/usr/share}"` |
| `/home/dev/core/setupDev/setFavoriteApps` | 6 | true | Removing double quotes | `IFS=: read -ra directories <<< "$dataDirectories"` |
| `/home/dev/core/setupDev/setFavoriteApps` | 13 | true | Removing double quotes | `for launcher in "$@"; do` |
| `/home/dev/core/setupDev/setFavoriteApps` | 14 | true | Removing double quotes | `for directory in "${directories[@]}"; do` |
| `/home/dev/core/setupDev/setFavoriteApps` | 15 | true | Removing double quotes | `if [[ -f "$directory/applications/$launcher" ]]; then` |
| `/home/dev/core/setupDev/setFavoriteApps` | 16 | true | Removing double quotes | `favorites+=("'$launcher'")` |
| `/home/dev/core/setupDev/setFavoriteApps` | 29 | true | Removing double quotes | `favoriteApps=$(IFS=,; echo "${favorites[*]}")` |
| `/home/dev/core/setupDev/setFavoriteApps` | 30 | true | Removing double quotes | `gsettings set org.gnome.shell favorite-apps "[$favoriteApps]"` |
| `/home/dev/core/setupDev/setLocaleToEnglishUs` | 8 | true | Removing double quotes | `if [[ "$currentLang" == "LANG=en_US.UTF-8" ]] &&` |
| `/home/dev/core/setupDev/setLocaleToEnglishUs` | 9 | true | Removing double quotes | `[[ "$currentRegion" == "'en_US.UTF-8'" ]]; then` |
| `/home/dev/core/setupDev/setLocaleToEnglishUs` | 21 | true | Removing double quotes | `"/org/freedesktop/Accounts/User$UID" \` |
| `/home/dev/core/setupDev/setTimeZone` | 5 | true | Replacing with single quotes | `if timedatectl \\| rg -q "Asia/Tehran"; then` |
| `/home/dev/core/setupDev/setup` | 4 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/setup` | 6 | true | Removing double quotes | `runSetupStep configureApt "$setupDev/configureApt"` |
| `/home/dev/core/setupDev/setup` | 10 | true | Removing double quotes | `runSetupStep removeProblematicSources "$setupDev/removeProblematicSources"` |
| `/home/dev/core/setupDev/setup` | 14 | true | Removing double quotes | `runSetupStep chrome "$setupDev/chrome"` |
| `/home/dev/core/setupDev/setup` | 15 | true | Removing double quotes | `runSetupStep git "$setupDev/git"` |
| `/home/dev/core/setupDev/setup` | 16 | true | Removing double quotes | `runSetupStep gh "$setupDev/gh"` |
| `/home/dev/core/setupDev/setup` | 17 | true | Removing double quotes | `runSetupStep tailscale "$setupDev/tailscale"` |
| `/home/dev/core/setupDev/setup` | 18 | true | Removing double quotes | `runSetupStep generateSshKey "$setupDev/generateSshKey"` |
| `/home/dev/core/setupDev/setup` | 19 | true | Removing double quotes | `runSetupStep configureGit "$setupDev/configureGit"` |
| `/home/dev/core/setupDev/setup` | 20 | true | Removing double quotes | `runSetupStep configureGitHub --interactive "$setupDev/configureGitHub"` |
| `/home/dev/core/setupDev/setup` | 22 | true | Removing double quotes | `runSetupStep astCstWatcher "$setupDev/astCstWatcher"` |
| `/home/dev/core/setupDev/setup` | 23 | true | Removing double quotes | `runSetupStep protectSecrets "$setupDev/protectSecrets"` |
| `/home/dev/core/setupDev/setup` | 42 | true | Removing double quotes | `runSetupStep vsCode "$setupDev/vsCode"` |
| `/home/dev/core/setupDev/setup` | 43 | true | Removing double quotes | `runSetupStep speedTest "$setupDev/speedTest"` |
| `/home/dev/core/setupDev/setup` | 45 | true | Removing double quotes | `runSetupStep docker "$setupDev/docker"` |
| `/home/dev/core/setupDev/setup` | 46 | true | Removing double quotes | `runSetupStep platformStartup "$setupDev/platformStartup"` |
| `/home/dev/core/setupDev/setup` | 47 | true | Removing double quotes | `runSetupStep node "$setupDev/node"` |
| `/home/dev/core/setupDev/setup` | 48 | true | Removing double quotes | `runSetupStep coreDependencies "$setupDev/coreDependencies"` |
| `/home/dev/core/setupDev/setup` | 49 | true | Removing double quotes | `runSetupStep mongodbMemoryServer "$setupDev/mongodbMemoryServer"` |
| `/home/dev/core/setupDev/setup` | 50 | true | Removing double quotes | `runSetupStep nginxConfiguration sudo homeDir="$homeDir" node "$setupDev/nginx"` |
| `/home/dev/core/setupDev/setup` | 52 | true | Removing double quotes | `runSetupStep micro "$setupDev/micro"` |
| `/home/dev/core/setupDev/setup` | 53 | true | Removing double quotes | `runSetupStep mkcert "$setupDev/mkcert"` |
| `/home/dev/core/setupDev/setup` | 54 | true | Removing double quotes | `runSetupStep rclone "$setupDev/rclone"` |
| `/home/dev/core/setupDev/setup` | 55 | true | Removing double quotes | `runSetupStep azureCli "$setupDev/azureCli"` |
| `/home/dev/core/setupDev/setup` | 57 | true | Removing double quotes | `runSetupStep anyDesk "$setupDev/anyDesk"` |
| `/home/dev/core/setupDev/setup` | 58 | true | Removing double quotes | `runSetupStep rustDesk "$setupDev/rustDesk"` |
| `/home/dev/core/setupDev/setup` | 59 | true | Removing double quotes | `runSetupStep compass --interactive "$setupDev/compass"` |
| `/home/dev/core/setupDev/setup` | 60 | true | Removing double quotes | `runSetupStep beyondCompare "$setupDev/beyondCompare"` |
| `/home/dev/core/setupDev/setup` | 61 | true | Removing double quotes | `runSetupStep safeEyes "$setupDev/safeEyes"` |
| `/home/dev/core/setupDev/setup` | 63 | true | Removing double quotes | `runSetupStep giveAccessToRoot "$setupDev/giveAccessToRoot"` |
| `/home/dev/core/setupDev/setup` | 64 | true | Removing double quotes | `runSetupStep addPersianInputSource "$setupDev/addPersianInputSource"` |
| `/home/dev/core/setupDev/setup` | 65 | true | Removing double quotes | `runSetupStep setLocaleToEnglishUs "$setupDev/setLocaleToEnglishUs"` |
| `/home/dev/core/setupDev/setup` | 66 | true | Removing double quotes | `runSetupStep configureKeyboard "$setupDev/configureKeyboard"` |
| `/home/dev/core/setupDev/setup` | 67 | true | Removing double quotes | `runSetupStep setFavoriteApps "$setupDev/setFavoriteApps"` |
| `/home/dev/core/setupDev/setup` | 68 | true | Removing double quotes | `runSetupStep setChromeAsDefaultBrowser "$setupDev/setChromeAsDefaultBrowser"` |
| `/home/dev/core/setupDev/setup` | 69 | true | Removing double quotes | `runSetupStep disableWayland "$setupDev/disableWayland"` |
| `/home/dev/core/setupDev/setup` | 70 | true | Removing double quotes | `runSetupStep setAppsToOpenMaximized "$setupDev/setAppsToOpenMaximized"` |
| `/home/dev/core/setupDev/setup` | 71 | true | Removing double quotes | `runSetupStep preventDockAutoHide "$setupDev/preventDockAutoHide"` |
| `/home/dev/core/setupDev/setup` | 72 | true | Removing double quotes | `runSetupStep increaseLimits "$setupDev/increaseLimits"` |
| `/home/dev/core/setupDev/setup` | 73 | true | Removing double quotes | `runSetupStep preventDimmingAndSleeping "$setupDev/preventDimmingAndSleeping"` |
| `/home/dev/core/setupDev/setup` | 74 | true | Removing double quotes | `runSetupStep preventMultipleWorkspaces "$setupDev/preventMultipleWorkspaces"` |
| `/home/dev/core/setupDev/setup` | 75 | true | Removing double quotes | `runSetupStep disableAutomaticScreenLock "$setupDev/disableAutomaticScreenLock"` |
| `/home/dev/core/setupDev/setup` | 76 | true | Removing double quotes | `runSetupStep setCalculatorThousandsSeparator "$setupDev/setCalculatorThousandsSeparator"` |
| `/home/dev/core/setupDev/setup` | 77 | true | Removing double quotes | `runSetupStep setTimeZone "$setupDev/setTimeZone"` |
| `/home/dev/core/setupDev/setup` | 78 | true | Removing double quotes | `runSetupStep enableDnd "$setupDev/enableDnd"` |
| `/home/dev/core/setupDev/setup` | 79 | true | Removing double quotes | `runSetupStep disableScreenshotSound "$setupDev/disableScreenshotSound"` |
| `/home/dev/core/setupDev/setup` | 80 | true | Removing double quotes | `runSetupStep configureDockerForUser "$setupDev/configureDockerForUser"` |
| `/home/dev/core/setupDev/setup` | 81 | true | Removing double quotes | `runSetupStep setInstallationDate "$setupDev/setInstallationDate"` |
| `/home/dev/core/setupDev/setup` | 82 | true | Removing double quotes | `runSetupStep recheckAptSources "$setupDev/removeProblematicSources"` |
| `/home/dev/core/setupDev/setup` | 84 | true | Removing double quotes | `runSetupStep disableInertialScrolling "$setupDev/disableInertialScrolling"` |
| `/home/dev/core/setupDev/setupTests` | 4 | true | Removing double quotes | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/setup` |
| `/home/dev/core/setupDev/setupTests` | 6 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/setupTests` | 7 | true | Removing double quotes | `cat > "$testDirectory/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/setupTests` | 17 | true | Removing double quotes | `[[ $2 == --interactive && $3 == "$setupDev/$1" ]] \\|\\| exit 1` |
| `/home/dev/core/setupDev/setupTests` | 21 | true | Removing double quotes | `printf '%s\n' "$1"` |
| `/home/dev/core/setupDev/setupTests` | 24 | true | Removing double quotes | `scripts="$testDirectory" setupDev="$testDirectory" homeDir="$testDirectory" \` |
| `/home/dev/core/setupDev/setupTests` | 25 | true | Removing double quotes | `bash "$sourcePath" > "$testDirectory/steps"` |
| `/home/dev/core/setupDev/setupTests` | 26 | true | Removing double quotes | `mapfile -t steps < "$testDirectory/steps"` |
| `/home/dev/core/setupDev/setupTests` | 29 | true | Removing double quotes | `[[ $(rg -c '^removeProblematicSources$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 30 | true | Removing double quotes | `[[ $(rg -c '^compass$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 31 | true | Removing double quotes | `[[ $(rg -c '^archive$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 32 | true | Removing double quotes | `[[ $(rg -c '^docker$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 33 | true | Removing double quotes | `[[ $(rg -c '^configureDockerForUser$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 34 | true | Removing double quotes | `if rg -q '^(createContainerEngineMirrors\\|configContainerEngine)$' "$testDirectory/steps"; then` |
| `/home/dev/core/setupDev/speedTest` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/spellChecker` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/spellChecker` | 4 | true | Removing double quotes | `. "$scripts/logger.sh"` |
| `/home/dev/core/setupDev/spellChecker` | 7 | true | Replacing with single quotes | `local ext="streetsidesoftware.code-spell-checker"` |
| `/home/dev/core/setupDev/spellChecker` | 12 | true | Removing double quotes | `\\| rg "$ext" \` |
| `/home/dev/core/setupDev/spellChecker` | 16 | true | Replacing with single quotes | `-H "Content-Type: application/json" \` |
| `/home/dev/core/setupDev/spellChecker` | 17 | true | Replacing with single quotes | `-H "Accept: application/json; api-version=7.1-preview.1" \` |
| `/home/dev/core/setupDev/spellChecker` | 19 | false | — | `"filters":[` |
| `/home/dev/core/setupDev/spellChecker` | 21 | false | — | `"criteria":[{"filterType":7,"value":"streetsidesoftware.code-spell-checker"}]` |
| `/home/dev/core/setupDev/spellChecker` | 24 | false | — | `"flags":914` |
| `/home/dev/core/setupDev/spellChecker` | 26 | false | — | `"https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery?api-version=7.1-preview.1" \` |
| `/home/dev/core/setupDev/spellChecker` | 27 | false | — | `\\| rg -oP '"version":"\K[^"]+' \` |
| `/home/dev/core/setupDev/spellChecker` | 30 | true | Removing double quotes | `if [ -n "$installed" ] && [ "$installed" = "$latest" ]; then` |
| `/home/dev/core/setupDev/spellChecker` | 34 | true | Removing double quotes | `info "installed: $installed"` |
| `/home/dev/core/setupDev/spellChecker` | 35 | true | Removing double quotes | `success "latest: $latest"` |
| `/home/dev/core/setupDev/spellChecker` | 37 | true | Removing double quotes | `code --uninstall-extension "$ext" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/core/setupDev/spellChecker` | 38 | true | Removing double quotes | `timeout 50s code --install-extension "$ext" --force` |
| `/home/dev/core/setupDev/stretchly` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/stretchly` | 6 | true | Replacing with single quotes | `wget -q --show-progress $(curl -s https://api.github.com/repos/hovancik/stretchly/releases/latest \\| rg "browser_download_url.*amd64.deb" \\| cut -d : -f 2,3 \\| tr -d \")` |
| `/home/dev/core/setupDev/tailscale` | 4 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/tailscale` | 7 | true | Removing double quotes | `bash "$scripts/configurePackageRepository" tailscale "stable/ubuntu/$VERSION_CODENAME.noarmor.gpg" stable/ubuntu "$VERSION_CODENAME" main \` |
| `/home/dev/core/setupDev/tailscaleTests` | 4 | true | Removing double quotes | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/tailscale` |
| `/home/dev/core/setupDev/tailscaleTests` | 8 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/tailscaleTests` | 9 | true | Removing double quotes | `mkdir "$testDirectory/bin" "$testDirectory/scripts"` |
| `/home/dev/core/setupDev/tailscaleTests` | 10 | true | Removing double quotes | `printf 'source "%s"\n' "${sourcePath%/*}/../scripts/installer.sh" > "$testDirectory/scripts/installer.sh"` |
| `/home/dev/core/setupDev/tailscaleTests` | 11 | true | Removing double quotes | `cat >> "$testDirectory/scripts/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/tailscaleTests` | 13 | true | Removing double quotes | `if [[ $1 == -v && $2 == "$commandName" ]]; then` |
| `/home/dev/core/setupDev/tailscaleTests` | 14 | true | Removing double quotes | `[[ -x "$testDirectory/bin/$commandName" ]]` |
| `/home/dev/core/setupDev/tailscaleTests` | 16 | true | Removing double quotes | `builtin command "$@"` |
| `/home/dev/core/setupDev/tailscaleTests` | 20 | true | Removing double quotes | `cat > "$testDirectory/scripts/configurePackageRepository" <<'SCRIPT'` |
| `/home/dev/core/setupDev/tailscaleTests` | 22 | false | — | `printf '%s\n' "$*" >> "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/tailscaleTests` | 25 | true | Removing double quotes | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/setupDev/tailscaleTests` | 27 | true | Removing double quotes | `[[ $* == "apt-get install -y $packageName" ]] \\|\\| exit 1` |
| `/home/dev/core/setupDev/tailscaleTests` | 28 | false | — | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/tailscaleTests` | 29 | true | Removing double quotes | `printf '#!/usr/bin/env bash\nexit 0\n' > "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/tailscaleTests` | 30 | true | Removing double quotes | `chmod +x "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/tailscaleTests` | 32 | true | Removing double quotes | `chmod +x "$testDirectory/bin/sudo"` |
| `/home/dev/core/setupDev/tailscaleTests` | 34 | true | Removing double quotes | `export scripts="$testDirectory/scripts" PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/setupDev/tailscaleTests` | 35 | true | Removing double quotes | `export INSTALL_LOG="$testDirectory/installLog" REPOSITORY_LOG="$testDirectory/repositoryLog"` |
| `/home/dev/core/setupDev/tailscaleTests` | 36 | true | Removing double quotes | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/tailscaleTests` | 37 | true | Removing double quotes | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/tailscaleTests` | 38 | true | Removing double quotes | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/tailscaleTests` | 39 | true | Removing double quotes | `[[ $(wc -l < "$REPOSITORY_LOG") == 2 ]]` |
| `/home/dev/core/setupDev/tailscaleTests` | 40 | true | Removing double quotes | `rg -q "^${sourcePath##*/} " "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/tailscaleTests` | 41 | true | Removing double quotes | `if FAIL_REPOSITORY=true bash "$sourcePath"; then exit 1; fi` |
| `/home/dev/core/setupDev/tailscaleTests` | 42 | true | Removing double quotes | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/vsCode` | 4 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/vsCode` | 6 | true | Removing double quotes | `bash "$scripts/configurePackageRepository" vsCode keys/microsoft.asc repos/code stable main \` |
| `/home/dev/core/setupDev/vsCodeTests` | 4 | true | Removing double quotes | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/vsCode` |
| `/home/dev/core/setupDev/vsCodeTests` | 8 | true | Removing double quotes | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/vsCodeTests` | 9 | true | Removing double quotes | `mkdir "$testDirectory/bin" "$testDirectory/scripts"` |
| `/home/dev/core/setupDev/vsCodeTests` | 10 | true | Removing double quotes | `printf 'source "%s"\n' "${sourcePath%/*}/../scripts/installer.sh" > "$testDirectory/scripts/installer.sh"` |
| `/home/dev/core/setupDev/vsCodeTests` | 11 | true | Removing double quotes | `cat >> "$testDirectory/scripts/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/vsCodeTests` | 13 | true | Removing double quotes | `if [[ $1 == -v && $2 == "$commandName" ]]; then` |
| `/home/dev/core/setupDev/vsCodeTests` | 14 | true | Removing double quotes | `[[ -x "$testDirectory/bin/$commandName" ]]` |
| `/home/dev/core/setupDev/vsCodeTests` | 16 | true | Removing double quotes | `builtin command "$@"` |
| `/home/dev/core/setupDev/vsCodeTests` | 20 | true | Removing double quotes | `cat > "$testDirectory/scripts/configurePackageRepository" <<'SCRIPT'` |
| `/home/dev/core/setupDev/vsCodeTests` | 22 | false | — | `printf '%s\n' "$*" >> "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/vsCodeTests` | 25 | true | Removing double quotes | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/setupDev/vsCodeTests` | 27 | true | Removing double quotes | `[[ $* == "apt-get install -y $packageName" ]] \\|\\| exit 1` |
| `/home/dev/core/setupDev/vsCodeTests` | 28 | false | — | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/vsCodeTests` | 29 | true | Removing double quotes | `printf '#!/usr/bin/env bash\nexit 0\n' > "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/vsCodeTests` | 30 | true | Removing double quotes | `chmod +x "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/vsCodeTests` | 32 | true | Removing double quotes | `chmod +x "$testDirectory/bin/sudo"` |
| `/home/dev/core/setupDev/vsCodeTests` | 34 | true | Removing double quotes | `export scripts="$testDirectory/scripts" PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/setupDev/vsCodeTests` | 35 | true | Removing double quotes | `export INSTALL_LOG="$testDirectory/installLog" REPOSITORY_LOG="$testDirectory/repositoryLog"` |
| `/home/dev/core/setupDev/vsCodeTests` | 36 | true | Removing double quotes | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/vsCodeTests` | 37 | true | Removing double quotes | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/vsCodeTests` | 38 | true | Removing double quotes | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/vsCodeTests` | 39 | true | Removing double quotes | `[[ $(wc -l < "$REPOSITORY_LOG") == 2 ]]` |
| `/home/dev/core/setupDev/vsCodeTests` | 40 | true | Removing double quotes | `rg -q "^${sourcePath##*/} " "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/vsCodeTests` | 41 | true | Removing double quotes | `if FAIL_REPOSITORY=true bash "$sourcePath"; then exit 1; fi` |
| `/home/dev/core/setupDev/vsCodeTests` | 42 | true | Removing double quotes | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/warpCli` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/warpCli` | 7 | true | Removing double quotes | `echo "deb [arch=amd64 signed-by=/usr/share/keyrings/cloudflare-warp-archive-keyring.gpg] https://pkg.cloudflareclient.com/ $(lsb_release -cs) main" \\| sudo tee /etc/apt/sources.list.d/cloudflare-client.list` |
| `/home/dev/imageRegistry/createWebServerConfig` | 3 | true | Removing double quotes | `domain="$1"` |
| `/home/dev/imageRegistry/createWebServerConfig` | 4 | true | Replacing with single quotes | `template="webServerTemplate"` |
| `/home/dev/imageRegistry/createWebServerConfig` | 5 | true | Replacing with single quotes | `out="webServer"` |
| `/home/dev/imageRegistry/createWebServerConfig` | 7 | true | Removing double quotes | `sed "s/domain/$domain/g" "$template" > "$out"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 4 | true | Replacing with single quotes | `keycloakUrl="https://accounts.pydr.ir"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 5 | true | Replacing with single quotes | `realm="MenuTime"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 6 | true | Replacing with single quotes | `clientId="admin-cli"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 7 | true | Replacing with single quotes | `username="username"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 8 | true | Replacing with single quotes | `password="password"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 9 | true | Replacing with single quotes | `roleName="Tenant"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 11 | true | Removing double quotes | `adminToken=$(curl -s -X POST "$keycloakUrl/realms/master/protocol/openid-connect/token" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 12 | true | Replacing with single quotes | `-H "Content-Type: application/x-www-form-urlencoded" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 13 | true | Removing double quotes | `-d "username=$username" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 14 | true | Removing double quotes | `-d "password=$password" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 15 | true | Replacing with single quotes | `-d "grant_type=password" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 16 | true | Removing double quotes | `-d "client_id=$clientId" \\| jq -r '.access_token')` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 20 | true | Removing double quotes | `roleId=$(curl -s -X GET "$keycloakUrl/admin/realms/$realm/roles/$roleName" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 21 | true | Removing double quotes | `-H "Authorization: Bearer $adminToken" \\| jq -r '.id')` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 23 | true | Removing double quotes | `userIds=$(curl -s -X GET "$keycloakUrl/admin/realms/$realm/users" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 24 | true | Removing double quotes | `-H "Authorization: Bearer $adminToken" \\| jq -r '.[].id')` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 27 | true | Removing double quotes | `curl -s -X POST "$keycloakUrl/admin/realms/$realm/users/$userId/role-mappings/realm" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 28 | true | Removing double quotes | `-H "Authorization: Bearer $adminToken" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 29 | true | Replacing with single quotes | `-H "Content-Type: application/json" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 30 | false | — | `-d '[{"id":"'$roleId'","name":"'$roleName'"}]'` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 33 | true | Removing double quotes | `echo "$roleName role added to all users in the $realm realm."` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 4 | true | Replacing with single quotes | `payloadUrl="https://api.holism.ir/push/save"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 5 | true | Replacing with single quotes | `contentType="json"  # for application/json` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 6 | true | Replacing with single quotes | `events='["push"]'  # Add any other events if needed` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 10 | true | Replacing with single quotes | `visibilities=("public" "private" "internal")` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 16 | true | Removing double quotes | `for visibility in "${visibilities[@]}"; do` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 21 | true | Replacing with single quotes | `repos=$(gh api "user/repos" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 23 | true | Removing double quotes | `-f visibility="$visibility" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 24 | true | Removing double quotes | `-f per_page="$perPage" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 25 | true | Removing double quotes | `-f page="$page" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 26 | true | Replacing with single quotes | `--jq '.[] \\| select(.permissions.admin == true) \\| "\(.owner.login)/\(.name)"')` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 29 | true | Removing double quotes | `if [ -z "$repos" ]; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 30 | true | Removing double quotes | `echo "All $visibility repositories processed."` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 36 | true | Replacing with single quotes | `echo ""` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 37 | true | Replacing with single quotes | `echo ""` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 38 | true | Removing double quotes | `echo "Processing repository: $repo"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 41 | true | Removing double quotes | `webhooks=$(gh api "/repos/$repo/hooks" -X GET --jq '.[] \\| select(.config.url == "'"$payloadUrl"'") \\| .id')` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 44 | true | Removing double quotes | `if [ -n "$webhooks" ]; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 46 | true | Removing double quotes | `echo "Deleting old webhook with ID: $webhook"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 47 | true | Removing double quotes | `gh api "/repos/$repo/hooks/$webhook" -X DELETE` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 48 | true | Removing double quotes | `echo "Deleted webhook with ID: $webhook"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 53 | true | Removing double quotes | `echo "Setting new webhook for repository: $repo"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 56 | true | Removing double quotes | `"/repos/$repo/hooks" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 59 | true | Replacing with single quotes | `"name": "web",` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 60 | true | Removing double quotes | `"active": $active,` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 61 | true | Removing double quotes | `"events": $events,` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 62 | true | Replacing with single quotes | `"config": {` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 63 | true | Removing double quotes | `"url": "$payloadUrl?domain=holism.ir",` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 64 | true | Removing double quotes | `"content_type": "$contentType"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 71 | true | Removing double quotes | `if echo "$response" \\| rg -q '"Not Found"'; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 72 | true | Removing double quotes | `echo "Failed to set webhook for $repo: Repository not found or insufficient permissions."` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 73 | true | Removing double quotes | `elif echo "$response" \\| rg -q '"Hook already exists on this repository"'; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 74 | true | Replacing with single quotes | `echo "Webhook already exists"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 75 | true | Removing double quotes | `elif echo "$response" \\| rg -q '"message":"'; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 76 | true | Removing double quotes | `echo "Failed to set webhook for $repo: $response"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 78 | true | Removing double quotes | `echo "Webhook set successfully for $repo"` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 9 | true | Removing double quotes | `echo "Removing $username from $org organization..."` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 10 | true | Removing double quotes | `repos=$(gh api "/orgs/$org/repos" --paginate \\| jq -r '.[].full_name')` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 12 | true | Removing double quotes | `echo "Removing $username from $repo repository..."` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 13 | true | Removing double quotes | `gh api -X DELETE "/repos/$repo/collaborators/$username"` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 17 | true | Removing double quotes | `echo "User $username removed from all organizations and repositories."` |
| `/home/dev/server/commands/addPublicKey` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/addPublicKey` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/addPublicKey` | 14 | true | Removing double quotes | `user="$1"` |
| `/home/dev/server/commands/addPublicKey` | 16 | true | Removing double quotes | `if [[ ${#user} -ne 20 ]] \\|\\| ! isValidUserPrefix "$user" \\|\\| ! id "$user" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/addPublicKey` | 23 | true | Removing double quotes | `if [[ ! "$publicKey" =~ ^(ssh-\\|ecdsa-\\|sk-ssh-\\|sk-ecdsa-) ]]; then` |
| `/home/dev/server/commands/addPublicKey` | 28 | true | Removing double quotes | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/commands/addPublicKey` | 29 | true | Removing double quotes | `authorizedKeys="$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/commands/addPublicKey` | 31 | true | Removing double quotes | `if ! rg -qxF -- "$publicKey" "$authorizedKeys"; then` |
| `/home/dev/server/commands/addPublicKey` | 32 | true | Removing double quotes | `printf '%s\n' "$publicKey" >> "$authorizedKeys"` |
| `/home/dev/server/commands/addPublicKey` | 35 | true | Removing double quotes | `chown "$user:$user" "$authorizedKeys"` |
| `/home/dev/server/commands/addPublicKey` | 36 | true | Removing double quotes | `chmod 600 "$authorizedKeys"` |
| `/home/dev/server/commands/certificate` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/certificate` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/certificate` | 7 | true | Removing double quotes | `if [[ -z "${1:-}" \\|\\| -z "${2:-}" ]]; then` |
| `/home/dev/server/commands/certificate` | 12 | true | Removing double quotes | `name="$1"` |
| `/home/dev/server/commands/certificate` | 13 | true | Removing double quotes | `sanCsv="$2"` |
| `/home/dev/server/commands/certificate` | 14 | true | Removing double quotes | `read -ra subjectAlternativeNames <<< "${sanCsv//,/ }"` |
| `/home/dev/server/commands/certificate` | 16 | true | Removing double quotes | `if [[ "${#subjectAlternativeNames[@]}" -eq 0 ]]; then` |
| `/home/dev/server/commands/certificate` | 21 | true | Removing double quotes | `args=(certbot certonly --cert-name "$name")` |
| `/home/dev/server/commands/certificate` | 22 | true | Removing double quotes | `for subjectAlternativeName in "${subjectAlternativeNames[@]}"; do` |
| `/home/dev/server/commands/certificate` | 23 | true | Removing double quotes | `args+=(-d "$subjectAlternativeName")` |
| `/home/dev/server/commands/certificate` | 26 | true | Removing double quotes | `"${args[@]}"` |
| `/home/dev/server/commands/certificates` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/certificates` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/certificates` | 5 | true | Replacing with single quotes | `. "/holism/server/scripts/logger.sh"` |
| `/home/dev/server/commands/certificates` | 6 | true | Replacing with single quotes | `. "/holism/server/scripts/certificateStatus.sh"` |
| `/home/dev/server/commands/certificates` | 9 | true | Removing double quotes | `local seconds="$1"` |
| `/home/dev/server/commands/certificates` | 16 | true | Removing double quotes | `((years)) && result+="$years years "` |
| `/home/dev/server/commands/certificates` | 17 | true | Removing double quotes | `((months)) && result+="$months months "` |
| `/home/dev/server/commands/certificates` | 18 | true | Removing double quotes | `((days)) && result+="$days days "` |
| `/home/dev/server/commands/certificates` | 19 | true | Removing double quotes | `((hours)) && result+="$hours hours"` |
| `/home/dev/server/commands/certificates` | 20 | true | Removing double quotes | `printf '%s' "${result:-less than 1 hour}"` |
| `/home/dev/server/commands/certificates` | 30 | true | Removing double quotes | `for domain in "${healthyCertificates[@]}"; do` |
| `/home/dev/server/commands/certificates` | 31 | true | Removing double quotes | `certificatePath="/etc/letsencrypt/live/$domain/fullchain.pem"` |
| `/home/dev/server/commands/certificates` | 32 | true | Removing double quotes | `expiration=$(openssl x509 -in "$certificatePath" -noout -enddate \\| sed 's/^notAfter=//')` |
| `/home/dev/server/commands/certificates` | 33 | true | Removing double quotes | `expirationTimestamp=$(date -d "$expiration" +%s)` |
| `/home/dev/server/commands/certificates` | 35 | true | Removing double quotes | `printf '%s\t%s\n' "$domain" "$(formatRemainingTime "$remainingSeconds")"` |
| `/home/dev/server/commands/certificates` | 42 | true | Removing double quotes | `for domain in "${expiredCertificates[@]}"; do` |
| `/home/dev/server/commands/certificates` | 43 | true | Removing double quotes | `error "$domain"` |
| `/home/dev/server/commands/certificates` | 49 | true | Removing double quotes | `for domain in "${brokenCertificates[@]}"; do` |
| `/home/dev/server/commands/certificates` | 50 | true | Removing double quotes | `error "$domain"` |
| `/home/dev/server/commands/changeCertificateName` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/changeCertificateName` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/changeCertificateName` | 5 | true | Removing double quotes | `domain="$1"` |
| `/home/dev/server/commands/changeCertificateName` | 8 | true | Removing double quotes | `sed -Ei "s#/live/[^/]+/#/live/${domain}/#g" {} +` |
| `/home/dev/server/commands/clean` | 10 | true | Removing double quotes | `if ! flock -n "$lockDescriptor"; then` |
| `/home/dev/server/commands/clean` | 15 | true | Removing double quotes | `scriptDirectory=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../scripts" && pwd)` |
| `/home/dev/server/commands/clean` | 16 | true | Removing double quotes | `. "$scriptDirectory/cleanDocker.sh"` |
| `/home/dev/server/commands/clean` | 21 | true | Removing double quotes | `printf '\n%s\n' "$label"` |
| `/home/dev/server/commands/clean` | 22 | true | Removing double quotes | `if ! "$@"; then` |
| `/home/dev/server/commands/clean` | 23 | true | Removing double quotes | `printf 'Cleanup failed: %s\n' "$label" >&2` |
| `/home/dev/server/commands/clean` | 42 | true | Removing double quotes | `[[ $(stat -c %u -- "$userHome") == "$userId" ]] \\|\\| continue` |
| `/home/dev/server/commands/clean` | 43 | true | Removing double quotes | `runCleanup "Clean caches and stale logs for $userName" \` |
| `/home/dev/server/commands/clean` | 44 | true | Removing double quotes | `runuser --user "$userName" -- bash "$scriptDirectory/cleanUserFiles.sh" "$userHome"` |
| `/home/dev/server/commands/clean` | 45 | true | Removing double quotes | `done <<< "$accounts"` |
| `/home/dev/server/commands/clean` | 49 | true | Removing double quotes | `exit "$status"` |
| `/home/dev/server/commands/clearCache` | 10 | true | Removing double quotes | `printf 'Error: %s\n' "$1" >&2` |
| `/home/dev/server/commands/clearCache` | 19 | true | Removing double quotes | `if [[ "$expectsPassword" == true ]]; then` |
| `/home/dev/server/commands/clearCache` | 20 | true | Removing double quotes | `cachePassword="$commandPart"` |
| `/home/dev/server/commands/clearCache` | 24 | true | Removing double quotes | `if [[ "$commandPart" == '--requirepass' ]]; then` |
| `/home/dev/server/commands/clearCache` | 27 | true | Removing double quotes | `done < <(docker inspect --format '{{range .Config.Cmd}}{{println .}}{{end}}' "$cacheContainer")` |
| `/home/dev/server/commands/clearCache` | 29 | true | Removing double quotes | `fail "Could not find the Redis password for $cacheContainer."` |
| `/home/dev/server/commands/clearCache` | 36 | true | Removing double quotes | `deletedInBatch=$(docker exec "$cacheContainer" redis-cli \` |
| `/home/dev/server/commands/clearCache` | 39 | true | Removing double quotes | `-a "$cachePassword" \` |
| `/home/dev/server/commands/clearCache` | 40 | true | Removing double quotes | `UNLINK "${cacheKeys[@]}")` |
| `/home/dev/server/commands/clearCache` | 50 | true | Removing double quotes | `if [[ "$1" == '--help' \\|\\| "$1" == '-h' ]]; then` |
| `/home/dev/server/commands/clearCache` | 55 | true | Removing double quotes | `for segment in "$@"; do` |
| `/home/dev/server/commands/clearCache` | 56 | true | Removing double quotes | `[[ "$segment" =~ ^[a-zA-Z0-9]+$ ]] \\|\\| fail "Invalid cache segment: $segment"` |
| `/home/dev/server/commands/clearCache` | 59 | false | — | `cachePrefix=$(IFS=-; printf '%s' "$*")` |
| `/home/dev/server/commands/clearCache` | 60 | true | Removing double quotes | `cacheRepo="$1"` |
| `/home/dev/server/commands/clearCache` | 62 | true | Removing double quotes | `if [[ "$cacheRepo" =~ ^(.+)theme[0-9]+$ ]]; then` |
| `/home/dev/server/commands/clearCache` | 63 | true | Removing double quotes | `cacheRepo="${BASH_REMATCH[1]}"` |
| `/home/dev/server/commands/clearCache` | 66 | true | Removing double quotes | `cacheContainer="${cacheRepo}Cache"` |
| `/home/dev/server/commands/clearCache` | 69 | true | Removing double quotes | `trap 'rm -f "$keysFile"' EXIT` |
| `/home/dev/server/commands/clearCache` | 71 | true | Removing double quotes | `if ! docker inspect "$cacheContainer" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/clearCache` | 72 | true | Removing double quotes | `printf 'Cache container not found; skipping: %s\n' "$cacheContainer"` |
| `/home/dev/server/commands/clearCache` | 75 | true | Removing double quotes | `[[ "$(docker inspect --format '{{.State.Running}}' "$cacheContainer")" == true ]] \\|\\| fail "Cache container is not running: $cacheContainer"` |
| `/home/dev/server/commands/clearCache` | 79 | true | Removing double quotes | `if ! docker exec "$cacheContainer" redis-cli \` |
| `/home/dev/server/commands/clearCache` | 82 | true | Removing double quotes | `-a "$cachePassword" \` |
| `/home/dev/server/commands/clearCache` | 84 | true | Removing double quotes | `--pattern "$cachePrefix-*" > "$keysFile"; then` |
| `/home/dev/server/commands/clearCache` | 85 | true | Removing double quotes | `fail "Could not scan $cacheContainer."` |
| `/home/dev/server/commands/clearCache` | 88 | true | Removing double quotes | `if [[ "$(docker exec "$cacheContainer" redis-cli \` |
| `/home/dev/server/commands/clearCache` | 91 | true | Removing double quotes | `-a "$cachePassword" \` |
| `/home/dev/server/commands/clearCache` | 92 | true | Removing double quotes | `EXISTS "$cachePrefix")" == 1 ]]; then` |
| `/home/dev/server/commands/clearCache` | 93 | true | Removing double quotes | `printf '%s\n' "$cachePrefix" >> "$keysFile"` |
| `/home/dev/server/commands/clearCache` | 96 | true | Removing double quotes | `matchCount=$(wc -l < "$keysFile")` |
| `/home/dev/server/commands/clearCache` | 98 | true | Removing double quotes | `printf 'No cache keys matched %s.\n' "$cachePrefix"` |
| `/home/dev/server/commands/clearCache` | 105 | true | Removing double quotes | `cacheKeys+=("$cacheKey")` |
| `/home/dev/server/commands/clearCache` | 109 | true | Removing double quotes | `done < "$keysFile"` |
| `/home/dev/server/commands/clearCache` | 112 | true | Removing double quotes | `printf 'Cleared %d cache keys matching %s.\n' "$deletedCount" "$cachePrefix"` |
| `/home/dev/server/commands/compress` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/compress` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/compress` | 6 | true | Removing double quotes | `zip -r "$(basename "$PWD")" ./*` |
| `/home/dev/server/commands/containers` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/containers` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/containers` | 8 | true | Removing double quotes | `docker container ls -a --format "$containerFormat"` |
| `/home/dev/server/commands/containers` | 10 | true | Removing double quotes | `docker container ls -a --format "$containerFormat" \\| rg "$1"` |
| `/home/dev/server/commands/createUser` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/createUser` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/createUser` | 14 | true | Removing double quotes | `if ! isValidUserPrefix "$1"; then` |
| `/home/dev/server/commands/createUser` | 19 | true | Removing double quotes | `userName=$(createUser "$1")` |
| `/home/dev/server/commands/createUser` | 20 | true | Removing double quotes | `/holism/server/commands/installUpdateSchedule "$userName"` |
| `/home/dev/server/commands/createUser` | 21 | true | Removing double quotes | `printf '%s\n' "$userName"` |
| `/home/dev/server/commands/deleteCertificates` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/deleteCertificates` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/deleteCertificates` | 5 | true | Replacing with single quotes | `. "/holism/server/scripts/logger.sh"` |
| `/home/dev/server/commands/deleteCertificates` | 6 | true | Replacing with single quotes | `. "/holism/server/scripts/certificateStatus.sh"` |
| `/home/dev/server/commands/deleteCertificates` | 9 | true | Removing double quotes | `local domain="$1"` |
| `/home/dev/server/commands/deleteCertificates` | 10 | true | Removing double quotes | `local certificateReference="/etc/letsencrypt/live/$domain/"` |
| `/home/dev/server/commands/deleteCertificates` | 13 | true | Removing double quotes | `if rg -Fq "$certificateReference" "$configPath" 2>/dev/null; then` |
| `/home/dev/server/commands/deleteCertificates` | 14 | true | Removing double quotes | `rm -f -- "$configPath"` |
| `/home/dev/server/commands/deleteCertificates` | 18 | true | Removing double quotes | `certbot delete --cert-name "$domain" --non-interactive >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/commands/deleteCertificates` | 20 | true | Removing double quotes | `"/etc/letsencrypt/live/$domain" \` |
| `/home/dev/server/commands/deleteCertificates` | 21 | true | Removing double quotes | `"/etc/letsencrypt/archive/$domain" \` |
| `/home/dev/server/commands/deleteCertificates` | 22 | true | Removing double quotes | `"/etc/letsencrypt/renewal/$domain.conf"` |
| `/home/dev/server/commands/deleteCertificates` | 23 | true | Removing double quotes | `success "Deleted certificate: $domain"` |
| `/home/dev/server/commands/deleteCertificates` | 28 | true | Removing double quotes | `if [[ -n "$1" ]]; then` |
| `/home/dev/server/commands/deleteCertificates` | 29 | true | Removing double quotes | `IFS=',' read -ra requestedCertificates <<< "$1"` |
| `/home/dev/server/commands/deleteCertificates` | 30 | true | Removing double quotes | `for domain in "${requestedCertificates[@]}"; do` |
| `/home/dev/server/commands/deleteCertificates` | 31 | true | Removing double quotes | `domain=$(printf '%s' "$domain" \\| sed -E 's/^[[:space:]]+//; s/[[:space:]]+$//')` |
| `/home/dev/server/commands/deleteCertificates` | 32 | true | Removing double quotes | `if [[ -n "$domain" ]]; then` |
| `/home/dev/server/commands/deleteCertificates` | 33 | true | Removing double quotes | `deleteCertificateFiles "$domain"` |
| `/home/dev/server/commands/deleteCertificates` | 37 | true | Removing double quotes | `for domain in "${expiredCertificates[@]}" "${brokenCertificates[@]}"; do` |
| `/home/dev/server/commands/deleteCertificates` | 38 | true | Removing double quotes | `deleteCertificateFiles "$domain"` |
| `/home/dev/server/commands/deleteUser` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/deleteUser` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/deleteUser` | 14 | true | Removing double quotes | `user="$1"` |
| `/home/dev/server/commands/deleteUser` | 16 | true | Removing double quotes | `if [[ ${#user} -ne 20 ]] \\|\\| ! isValidUserPrefix "$user" \\|\\| ! id "$user" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/deleteUser` | 21 | true | Removing double quotes | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/commands/deleteUser` | 22 | true | Removing double quotes | `userId=$(id -u "$user")` |
| `/home/dev/server/commands/deleteUser` | 24 | true | Removing double quotes | `if [[ "$homeDir" != "/home/$user" ]]; then` |
| `/home/dev/server/commands/deleteUser` | 25 | true | Removing double quotes | `printf 'Refusing to delete a user with an unexpected home directory: %s\n' "$homeDir" >&2` |
| `/home/dev/server/commands/deleteUser` | 32 | true | Removing double quotes | `-user "$user" \` |
| `/home/dev/server/commands/deleteUser` | 33 | true | Removing double quotes | `! -path "$homeDir" \` |
| `/home/dev/server/commands/deleteUser` | 34 | true | Removing double quotes | `! -path "$homeDir/*" \` |
| `/home/dev/server/commands/deleteUser` | 35 | true | Removing double quotes | `! -path "/run/user/$userId" \` |
| `/home/dev/server/commands/deleteUser` | 36 | true | Removing double quotes | `! -path "/run/user/$userId/*" \` |
| `/home/dev/server/commands/deleteUser` | 42 | true | Removing double quotes | `printf 'User %s owns resources outside %s:\n' "$user" "$homeDir" >&2` |
| `/home/dev/server/commands/deleteUser` | 43 | true | Removing double quotes | `printf '  %q\n' "${ownedResources[@]}" >&2` |
| `/home/dev/server/commands/deleteUser` | 48 | true | Removing double quotes | `printf 'Top-level directories in %s:\n' "$homeDir"` |
| `/home/dev/server/commands/deleteUser` | 50 | true | Removing double quotes | `find "$homeDir" \` |
| `/home/dev/server/commands/deleteUser` | 61 | true | Removing double quotes | `printf '  %q\n' "${homeDirectories[@]}"` |
| `/home/dev/server/commands/deleteUser` | 64 | true | Removing double quotes | `printf 'Delete user %s and all data in %s? [y/N] ' "$user" "$homeDir"` |
| `/home/dev/server/commands/deleteUser` | 67 | true | Removing double quotes | `if [[ "$confirmation" != 'y' && "$confirmation" != 'Y' ]]; then` |
| `/home/dev/server/commands/deleteUser` | 75 | true | Removing double quotes | `rm -f "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 79 | true | Removing double quotes | `if [[ -f "$usersFile" ]]; then` |
| `/home/dev/server/commands/deleteUser` | 80 | true | Removing double quotes | `while IFS= read -r listedUser \\|\\| [[ -n "$listedUser" ]]; do` |
| `/home/dev/server/commands/deleteUser` | 81 | true | Removing double quotes | `trimmedUser=$(printf '%s' "$listedUser" \\| xargs)` |
| `/home/dev/server/commands/deleteUser` | 82 | true | Removing double quotes | `[[ "$trimmedUser" == "$user" ]] \\|\\| printf '%s\n' "$listedUser" >> "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 83 | true | Removing double quotes | `done < "$usersFile"` |
| `/home/dev/server/commands/deleteUser` | 86 | true | Removing double quotes | `runForUser "$user" "$homeDir" "$userId" systemctl --user disable --now docker.service >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/commands/deleteUser` | 87 | true | Removing double quotes | `loginctl disable-linger "$user"` |
| `/home/dev/server/commands/deleteUser` | 88 | true | Removing double quotes | `pkill -KILL -u "$user" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/commands/deleteUser` | 89 | true | Removing double quotes | `userdel --remove "$user"` |
| `/home/dev/server/commands/deleteUser` | 91 | true | Removing double quotes | `if [[ -f "$usersFile" ]]; then` |
| `/home/dev/server/commands/deleteUser` | 92 | true | Removing double quotes | `chown --reference="$usersFile" "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 93 | true | Removing double quotes | `chmod --reference="$usersFile" "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 94 | true | Removing double quotes | `mv "$usersFileReplacement" "$usersFile"` |
| `/home/dev/server/commands/deleteUser` | 97 | true | Removing double quotes | `rm -f "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 101 | true | Removing double quotes | `printf 'Deleted user %s.\n' "$user"` |
| `/home/dev/server/commands/dockerStats` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/dockerStats` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/fixPackage` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/fixPackage` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/fixPackage` | 13 | true | Removing double quotes | `version=$(node -p "require('./package-lock.json').packages['node_modules/' + process.argv[1]]?.version \\|\\| ''" "$library")` |
| `/home/dev/server/commands/fixPackage` | 15 | true | Removing double quotes | `echo "Library not found in package-lock.json: $library"` |
| `/home/dev/server/commands/fixPackage` | 19 | true | Removing double quotes | `specification="${library}@${version}"` |
| `/home/dev/server/commands/fixPackage` | 20 | true | Removing double quotes | `npm cache ls "$specification" \\|` |
| `/home/dev/server/commands/fixPackage` | 23 | true | Removing double quotes | `npm cache clean "$cacheKey" --force` |
| `/home/dev/server/commands/fixPackage` | 27 | true | Removing double quotes | `npm cache add "$specification" --registry="$registry"` |
| `/home/dev/server/commands/fixPackage` | 30 | true | Removing double quotes | `packageDirectory="node_modules/$library"` |
| `/home/dev/server/commands/fixPackage` | 31 | true | Removing double quotes | `packageParent=$(dirname "$packageDirectory")` |
| `/home/dev/server/commands/fixPackage` | 32 | true | Removing double quotes | `packageName=$(basename "$library")` |
| `/home/dev/server/commands/fixPackage` | 34 | true | Removing double quotes | `rm -rf "$packageDirectory"` |
| `/home/dev/server/commands/fixPackage` | 35 | true | Removing double quotes | `find "$packageParent" \` |
| `/home/dev/server/commands/fixPackage` | 39 | true | Removing double quotes | `-name ".${packageName}-*" \` |
| `/home/dev/server/commands/fixPackage` | 42 | true | Removing double quotes | `npm install "$specification" \` |
| `/home/dev/server/commands/fixPackage` | 45 | true | Removing double quotes | `--registry="$registry"` |
| `/home/dev/server/commands/images` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/images` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/images` | 5 | true | Replacing with single quotes | `format="table {{.Repository}}\t{{.Tag}}\t{{.ID}}\t{{.CreatedSince}}\t{{.Size}}"` |
| `/home/dev/server/commands/images` | 8 | true | Removing double quotes | `docker images --format "$format"` |
| `/home/dev/server/commands/images` | 10 | true | Removing double quotes | `docker images --format "$format" \\| rg "$1"` |
| `/home/dev/server/commands/installBackupSchedule` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/installBackupSchedule` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/installBackupSchedule` | 9 | true | Removing double quotes | `instancePath="$HOME/$instanceName"` |
| `/home/dev/server/commands/installBackupSchedule` | 10 | true | Removing double quotes | `backupPath="$instancePath/backup"` |
| `/home/dev/server/commands/installBackupSchedule` | 17 | true | Removing double quotes | `trap 'rm -f "$scheduleFile"' EXIT` |
| `/home/dev/server/commands/installBackupSchedule` | 20 | true | Removing double quotes | `[[ $line == *"$backupPath"* ]] && continue` |
| `/home/dev/server/commands/installBackupSchedule` | 21 | true | Removing double quotes | `printf '%s\n' "$line" >> "$scheduleFile"` |
| `/home/dev/server/commands/installBackupSchedule` | 24 | true | Removing double quotes | `printf '0 %s * * * /usr/bin/flock -w 3600 /tmp/osBackup.lock %s >> %s/backupCron.log 2>&1\n' "$hour" "$backupPath" "$instancePath" >> "$scheduleFile"` |
| `/home/dev/server/commands/installBackupSchedule` | 25 | true | Removing double quotes | `crontab "$scheduleFile"` |
| `/home/dev/server/commands/installUpdateSchedule` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/installUpdateSchedule` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/installUpdateSchedule` | 30 | true | Removing double quotes | `userHome=$(getent passwd "$userName" \\| cut -d: -f6)` |
| `/home/dev/server/commands/installUpdateSchedule` | 31 | true | Removing double quotes | `[[ $userHome == "/home/$userName" && -d $userHome ]] \\|\\| return 1` |
| `/home/dev/server/commands/installUpdateSchedule` | 32 | true | Removing double quotes | `if [[ -e $backupLock && $(stat -c '%U' "$backupLock") != "$userName" ]]; then` |
| `/home/dev/server/commands/installUpdateSchedule` | 33 | true | Removing double quotes | `backupLock="/tmp/osBackup${userName}.lock"` |
| `/home/dev/server/commands/installUpdateSchedule` | 36 | true | Removing double quotes | `if systemctl cat "pm2-$userName.service" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/installUpdateSchedule` | 37 | true | Removing double quotes | `runtimeSchedule="0 0 * * 0 root /usr/bin/flock -n $backupLock /holism/server/commands/updateServerRuntime $userName >> $userHome/serverUpdates.log 2>&1"` |
| `/home/dev/server/commands/installUpdateSchedule` | 40 | true | Removing double quotes | `cat > "/etc/cron.d/holismUserUpdates${userName}" <<EOF` |
| `/home/dev/server/commands/installUpdateSchedule` | 47 | true | Removing double quotes | `chmod 0644 "/etc/cron.d/holismUserUpdates${userName}"` |
| `/home/dev/server/commands/installUpdateSchedule` | 51 | true | Removing double quotes | `installUserSchedule "$1"` |
| `/home/dev/server/commands/installUpdateSchedule` | 57 | true | Removing double quotes | `getent passwd "$userName" >/dev/null \\|\\| continue` |
| `/home/dev/server/commands/installUpdateSchedule` | 58 | true | Removing double quotes | `installUserSchedule "$userName"` |
| `/home/dev/server/commands/pullServer` | 7 | true | Removing double quotes | `local dir="$1"` |
| `/home/dev/server/commands/pullServer` | 10 | true | Removing double quotes | `echo "Pulling $dir..."` |
| `/home/dev/server/commands/pullServer` | 13 | true | Removing double quotes | `if timeout -s KILL 5s git -C "$dir" pull; then` |
| `/home/dev/server/commands/pullServer` | 18 | true | Removing double quotes | `echo "Attempt $retryCount failed for $dir. Retrying in 1 second..."` |
| `/home/dev/server/commands/pullServer` | 22 | true | Removing double quotes | `echo "Error: Failed to pull $dir after $maxRetries attempts." >&2` |
| `/home/dev/server/commands/pullServer` | 29 | true | Removing double quotes | `dir="${dir%/}"` |
| `/home/dev/server/commands/pullServer` | 31 | true | Removing double quotes | `if [ -e "$dir/.git" ]; then` |
| `/home/dev/server/commands/pullServer` | 32 | true | Removing double quotes | `pullRepo "$dir" &` |
| `/home/dev/server/commands/pullServer` | 33 | true | Removing double quotes | `pids+=("$!")` |
| `/home/dev/server/commands/pullServer` | 38 | true | Removing double quotes | `for pid in "${pids[@]}"; do` |
| `/home/dev/server/commands/pullServer` | 39 | true | Removing double quotes | `if ! wait "$pid"; then` |
| `/home/dev/server/commands/pullServer` | 45 | true | Replacing with single quotes | `echo "Completed with pull failures." >&2` |
| `/home/dev/server/commands/pullServer` | 49 | true | Replacing with single quotes | `echo "Done updating all repositories."` |
| `/home/dev/server/commands/ram` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/ram` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/ram` | 7 | true | Replacing with single quotes | `print "========================================"` |
| `/home/dev/server/commands/ram` | 8 | true | Removing double quotes | `printf "TOTAL: %-8s USED: %-8s FREE: %-8s\n", $2, $3, $4` |
| `/home/dev/server/commands/ram` | 9 | true | Replacing with single quotes | `print "========================================"` |
| `/home/dev/server/commands/ram` | 10 | true | Replacing with single quotes | `print ""` |
| `/home/dev/server/commands/ram` | 16 | true | Replacing with single quotes | `printf "%-8s %-8s %-12s %s\n", "PID", "%MEM", "RAM", "COMMAND"` |
| `/home/dev/server/commands/ram` | 22 | true | Replacing with single quotes | `ram = sprintf("%.2fG", ram_mb / 1024)` |
| `/home/dev/server/commands/ram` | 24 | true | Replacing with single quotes | `ram = sprintf("%.1fM", ram_mb)` |
| `/home/dev/server/commands/ram` | 26 | true | Replacing with single quotes | `printf "%-8s %-8s %-12s %s\n",` |
| `/home/dev/server/commands/renew` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/renew` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/renew` | 5 | true | Replacing with single quotes | `. "/holism/server/scripts/logger.sh"` |
| `/home/dev/server/commands/renew` | 7 | true | Removing double quotes | `if [[ -z "$1" ]]; then` |
| `/home/dev/server/commands/renew` | 8 | true | Replacing with single quotes | `error "Error - Please provide the certificate domain argument"` |
| `/home/dev/server/commands/renew` | 12 | true | Removing double quotes | `domain="$1"` |
| `/home/dev/server/commands/renew` | 14 | true | Removing double quotes | `if ! certbot certificates --cert-name "$domain" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/renew` | 15 | true | Removing double quotes | `error "Error - Certificate not found: $domain"` |
| `/home/dev/server/commands/renew` | 19 | true | Removing double quotes | `info "Renewing certificate: $domain"` |
| `/home/dev/server/commands/renew` | 21 | true | Removing double quotes | `if certbot renew --cert-name "$domain" --force-renewal; then` |
| `/home/dev/server/commands/renew` | 23 | true | Removing double quotes | `success "Renewed certificate: $domain"` |
| `/home/dev/server/commands/renew` | 25 | true | Removing double quotes | `error "Error - Failed to renew certificate: $domain"` |
| `/home/dev/server/commands/setup` | 4 | true | Removing double quotes | `homeDir=$(getent passwd "${SUDO_USER:-$USER}" \\| cut -d: -f6)` |
| `/home/dev/server/commands/setup` | 5 | true | Replacing with single quotes | `setupProd="/holism/server/setupProd"` |
| `/home/dev/server/commands/setup` | 6 | true | Replacing with single quotes | `scripts="/holism/server/scripts"` |
| `/home/dev/server/commands/setup` | 12 | true | Removing double quotes | `. "$scripts/logger.sh"` |
| `/home/dev/server/commands/setup` | 14 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/setup` | 15 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/setup` | 17 | true | Replacing with single quotes | `info "running setup ..."` |
| `/home/dev/server/commands/size` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/size` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/up` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/up` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/up` | 6 | true | Removing double quotes | `exec watch --interval 2 --no-title --no-wrap --exec "$(readlink -f "$0")" --once` |
| `/home/dev/server/commands/updateServerImages` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/updateServerImages` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/updateServerImages` | 7 | true | Removing double quotes | `for instancePath in "$HOME"/*; do` |
| `/home/dev/server/commands/updateServerImages` | 8 | true | Removing double quotes | `[[ -d "$instancePath" && -x "$instancePath/backup" ]] \\|\\| continue` |
| `/home/dev/server/commands/updateServerImages` | 11 | true | Removing double quotes | `for processPath in "$instancePath"/*; do` |
| `/home/dev/server/commands/updateServerImages` | 12 | true | Removing double quotes | `[[ -f "$processPath/compose.yaml" && ! -f "$processPath/package.json" ]] \\|\\| continue` |
| `/home/dev/server/commands/updateServerImages` | 16 | true | Removing double quotes | `projectName=$(printf '%s-%s' "$instanceName" "$processName" \\| tr '[:upper:]' '[:lower:]')` |
| `/home/dev/server/commands/updateServerImages` | 17 | true | Removing double quotes | `compose=(docker compose -p "$projectName" -f "$processPath/compose.yaml")` |
| `/home/dev/server/commands/updateServerImages` | 18 | true | Removing double quotes | `mapfile -t containers < <("${compose[@]}" ps -q)` |
| `/home/dev/server/commands/updateServerImages` | 22 | true | Removing double quotes | `"$instancePath/backup"` |
| `/home/dev/server/commands/updateServerImages` | 26 | true | Removing double quotes | `mapfile -t images < <("${compose[@]}" config --images)` |
| `/home/dev/server/commands/updateServerImages` | 28 | true | Removing double quotes | `for image in "${images[@]}"; do` |
| `/home/dev/server/commands/updateServerImages` | 29 | true | Removing double quotes | `previousImages["$image"]=$(docker image inspect "$image" --format '{{.Id}}')` |
| `/home/dev/server/commands/updateServerImages` | 32 | true | Removing double quotes | `"${compose[@]}" pull` |
| `/home/dev/server/commands/updateServerImages` | 34 | true | Removing double quotes | `for image in "${images[@]}"; do` |
| `/home/dev/server/commands/updateServerImages` | 35 | true | Removing double quotes | `currentImage=$(docker image inspect "$image" --format '{{.Id}}')` |
| `/home/dev/server/commands/updateServerImages` | 36 | true | Removing double quotes | `[[ $currentImage == "${previousImages[$image]}" ]] \\|\\| changed=true` |
| `/home/dev/server/commands/updateServerImages` | 43 | true | Removing double quotes | `if ! "${compose[@]}" up -d --remove-orphans; then` |
| `/home/dev/server/commands/updateServerImages` | 47 | true | Removing double quotes | `mapfile -t containers < <("${compose[@]}" ps -q)` |
| `/home/dev/server/commands/updateServerImages` | 48 | true | Removing double quotes | `for container in "${containers[@]}"; do` |
| `/home/dev/server/commands/updateServerImages` | 51 | true | Removing double quotes | `status=$(docker inspect "$container" --format '{{.State.Status}} {{if .State.Health}}{{.State.Health.Status}}{{end}}')` |
| `/home/dev/server/commands/updateServerImages` | 65 | true | Removing double quotes | `for image in "${images[@]}"; do` |
| `/home/dev/server/commands/updateServerImages` | 66 | true | Removing double quotes | `docker image tag "${previousImages[$image]}" "$image"` |
| `/home/dev/server/commands/updateServerImages` | 68 | true | Removing double quotes | `"${compose[@]}" up -d --remove-orphans` |
| `/home/dev/server/commands/updateServerImages` | 69 | true | Removing double quotes | `printf 'Image update failed for %s; previous images restored\n' "$processPath" >&2` |
| `/home/dev/server/commands/updateServerPackages` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/updateServerPackages` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/updateServerRuntime` | 14 | true | Removing double quotes | `userHome=$(getent passwd "$userName" \\| cut -d: -f6)` |
| `/home/dev/server/commands/updateServerRuntime` | 16 | true | Removing double quotes | `serviceName="pm2-$userName.service"` |
| `/home/dev/server/commands/updateServerRuntime` | 17 | true | Removing double quotes | `scriptDirectory=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../scripts" && pwd)` |
| `/home/dev/server/commands/updateServerRuntime` | 19 | true | Removing double quotes | `runuser --user "$userName" -- env HOME="$userHome" PM2_HOME="$userHome/.pm2" "$@"` |
| `/home/dev/server/commands/updateServerRuntime` | 21 | true | Removing double quotes | `systemctl cat "$serviceName" >/dev/null` |
| `/home/dev/server/commands/updateServerRuntime` | 22 | true | Removing double quotes | `snapshot="$userHome/.pm2/runtimeRecovery.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 23 | true | Removing double quotes | `expectedSnapshot="$userHome/.pm2/runtimeRecoveryExpectations.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 25 | true | Removing double quotes | `trap 'rm -rf -- "$directory"' EXIT` |
| `/home/dev/server/commands/updateServerRuntime` | 26 | true | Removing double quotes | `cd -- "$userHome"` |
| `/home/dev/server/commands/updateServerRuntime` | 30 | true | Removing double quotes | `cp -- "$expectedSnapshot" "$directory/expected.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 32 | true | Removing double quotes | `node "$scriptDirectory/getSavedRuntimeProcessExpectations.js" "$snapshot" > "$directory/expected.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 34 | true | Removing double quotes | `install -m 0600 -o "$userName" -g "$(id -gn "$userName")" "$snapshot" "$userHome/.pm2/dump.pm2"` |
| `/home/dev/server/commands/updateServerRuntime` | 37 | true | Removing double quotes | `printf 'ALERT: Resolve preserved PM2 recovery snapshot first: %s\n' "$snapshot" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 40 | true | Removing double quotes | `runAsUser timeout --foreground --kill-after=5s 30s pm2 jlist > "$directory/before.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 41 | true | Removing double quotes | `node "$scriptDirectory/getRuntimeProcessExpectations.js" "$directory/before.json" > "$directory/expected.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 42 | true | Removing double quotes | `node "$scriptDirectory/verifyRuntimeProcesses.js" "$directory/expected.json" "$directory/before.json" \\|\\| {` |
| `/home/dev/server/commands/updateServerRuntime` | 43 | true | Removing double quotes | `printf 'ALERT: Existing PM2 applications are not ready for maintenance: %s\n' "$userName" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 46 | true | Removing double quotes | `if [[ $(node -p 'JSON.parse(require("fs").readFileSync(process.argv[1])).length' "$directory/expected.json") == 0 ]]; then` |
| `/home/dev/server/commands/updateServerRuntime` | 47 | true | Removing double quotes | `printf 'No online PM2 applications for %s; saved state preserved\n' "$userName"` |
| `/home/dev/server/commands/updateServerRuntime` | 51 | true | Removing double quotes | `install -m 0600 -o "$userName" -g "$(id -gn "$userName")" "$userHome/.pm2/dump.pm2" "$snapshot"` |
| `/home/dev/server/commands/updateServerRuntime` | 52 | true | Removing double quotes | `install -m 0600 -o "$userName" -g "$(id -gn "$userName")" "$directory/expected.json" "$expectedSnapshot"` |
| `/home/dev/server/commands/updateServerRuntime` | 55 | true | Removing double quotes | `timeout --foreground --kill-after=10s 120s systemctl stop "$serviceName" \\|\\| return` |
| `/home/dev/server/commands/updateServerRuntime` | 59 | true | Removing double quotes | `timeout --foreground --kill-after=10s 120s systemctl start "$serviceName"` |
| `/home/dev/server/commands/updateServerRuntime` | 65 | true | Removing double quotes | `if runAsUser timeout --foreground --kill-after=5s 15s pm2 jlist > "$directory/after.json" &&` |
| `/home/dev/server/commands/updateServerRuntime` | 66 | true | Removing double quotes | `node "$scriptDirectory/verifyRuntimeProcesses.js" "$directory/expected.json" "$directory/after.json" &&` |
| `/home/dev/server/commands/updateServerRuntime` | 67 | true | Removing double quotes | `systemctl is-active --quiet "$serviceName"; then` |
| `/home/dev/server/commands/updateServerRuntime` | 78 | true | Removing double quotes | `printf 'Runtime update failed for %s; restoring preserved process list\n' "$userName" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 79 | true | Removing double quotes | `install -m 0600 -o "$userName" -g "$(id -gn "$userName")" "$snapshot" "$userHome/.pm2/dump.pm2"` |
| `/home/dev/server/commands/updateServerRuntime` | 81 | true | Removing double quotes | `rm -f -- "$snapshot" "$expectedSnapshot"` |
| `/home/dev/server/commands/updateServerRuntime` | 82 | true | Removing double quotes | `printf 'Recovery verified for %s\n' "$userName" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 84 | true | Removing double quotes | `printf 'ALERT: PM2 recovery failed for %s; snapshot retained at %s\n' "$userName" "$snapshot" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 90 | true | Removing double quotes | `rm -f -- "$snapshot" "$expectedSnapshot"` |
| `/home/dev/server/commands/updateServerRuntime` | 91 | true | Removing double quotes | `printf 'PM2 applications verified for %s\n' "$userName"` |
| `/home/dev/server/commands/user` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/user` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/user` | 5 | true | Removing double quotes | `user="$1"` |
| `/home/dev/server/commands/user` | 6 | true | Removing double quotes | `timestamp=$(last -F "$user" \\| awk '/still logged in\\| - / {print $4, $5, $6, $7, $8; exit}')` |
| `/home/dev/server/commands/user` | 8 | true | Removing double quotes | `if [ -z "$timestamp" ]; then` |
| `/home/dev/server/commands/user` | 9 | true | Removing double quotes | `echo "$user: never logged in"` |
| `/home/dev/server/commands/user` | 13 | true | Removing double quotes | `seconds=$(( $(date +%s) - $(date -d "$timestamp" +%s) ))` |
| `/home/dev/server/commands/user` | 16 | true | Removing double quotes | `echo "$user: $timestamp ($days days ago)"` |
| `/home/dev/server/commands/users` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/users` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/users` | 11 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/commands/users` | 13 | true | Removing double quotes | `line=$(LC_ALL=C last -F -w -n 1 "$user" 2>/dev/null \\| awk -v user="$user" '$1 == user { print; exit }')` |
| `/home/dev/server/commands/users` | 15 | true | Removing double quotes | `if [[ -z "$line" ]]; then` |
| `/home/dev/server/commands/users` | 21 | true | Removing double quotes | `timestamp=$(awk '{ print $4, $5, $6, $7, $8 }' <<< "$line")` |
| `/home/dev/server/commands/users` | 23 | true | Removing double quotes | `if ! epoch=$(date -d "$timestamp" +%s 2>/dev/null); then` |
| `/home/dev/server/commands/users` | 29 | true | Removing double quotes | `lastLogin=$(date -d "@$epoch" '+%Y-%m-%d %H:%M:%S %Z')` |
| `/home/dev/server/commands/users` | 39 | true | Removing double quotes | `relativeLogin="$daysAgo days ago"` |
| `/home/dev/server/commands/users` | 44 | true | Removing double quotes | `trap 'rm -f "$report"' EXIT` |
| `/home/dev/server/commands/users` | 46 | true | Removing double quotes | `printf 'User\tLast login\tRelative\tPrivileges\n' > "$report"` |
| `/home/dev/server/commands/users` | 49 | true | Removing double quotes | `[[ "$homeDir" == /home/* ]] \\|\\| continue` |
| `/home/dev/server/commands/users` | 50 | true | Removing double quotes | `[[ "$shell" != */nologin && "$shell" != */false ]] \\|\\| continue` |
| `/home/dev/server/commands/users` | 52 | true | Removing double quotes | `getLastLogin "$user"` |
| `/home/dev/server/commands/users` | 54 | true | Removing double quotes | `for privilege in $(id -nG "$user"); do` |
| `/home/dev/server/commands/users` | 55 | true | Removing double quotes | `[[ "$privilege" == "$user" ]] && continue` |
| `/home/dev/server/commands/users` | 56 | true | Removing double quotes | `[[ -z "$privileges" ]] \\|\\| privileges+=','` |
| `/home/dev/server/commands/users` | 57 | true | Removing double quotes | `privileges+="$privilege"` |
| `/home/dev/server/commands/users` | 59 | true | Removing double quotes | `[[ -n "$privileges" ]] \\|\\| privileges='None'` |
| `/home/dev/server/commands/users` | 60 | true | Removing double quotes | `printf '%s\t%s\t%s\t%s\n' "$user" "$lastLogin" "$relativeLogin" "$privileges" >> "$report"` |
| `/home/dev/server/commands/users` | 63 | true | Removing double quotes | `column -t -s $'\t' "$report"` |
| `/home/dev/server/commands/webServer` | 3 | true | Removing double quotes | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/webServer` | 4 | true | Removing double quotes | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/webServer` | 5 | true | Removing double quotes | `if [[ "$1" == "" ]]; then` |
| `/home/dev/server/commands/webServer` | 6 | true | Replacing with single quotes | `echo "Error - Please provide the domain argument"` |
| `/home/dev/server/commands/webServer` | 10 | true | Removing double quotes | `nginx -T \\| rg -A20 -B5 "$1"` |
| `/home/dev/server/instance/oldBackup` | 6 | true | Removing double quotes | `instancePath="${home}/${instance}"` |
| `/home/dev/server/instance/oldBackup` | 7 | true | Removing double quotes | `backupDirectory="$instancePath/backupDirectory"` |
| `/home/dev/server/instance/oldBackup` | 8 | true | Removing double quotes | `databasesContainer="${instance}Databases"` |
| `/home/dev/server/instance/oldBackup` | 9 | true | Removing double quotes | `storageProvider="${storageProvider}"` |
| `/home/dev/server/instance/oldBackup` | 12 | true | Removing double quotes | `echo "$(date '+%Y-%m-%d %H:%M:%S') $*"` |
| `/home/dev/server/instance/oldBackup` | 16 | true | Removing double quotes | `if ! command -v "$1" >/dev/null 2>&1; then` |
| `/home/dev/server/instance/oldBackup` | 17 | true | Removing double quotes | `echo "Required command not found: $1" >&2` |
| `/home/dev/server/instance/oldBackup` | 24 | true | Removing double quotes | `local destination="$backupDirectory/databases/$database.archive"` |
| `/home/dev/server/instance/oldBackup` | 26 | true | Removing double quotes | `log "Backing up MongoDB database: $database"` |
| `/home/dev/server/instance/oldBackup` | 27 | true | Removing double quotes | `docker exec "$databasesContainer" mongodump \` |
| `/home/dev/server/instance/oldBackup` | 28 | true | Removing double quotes | `--username="${databasesUser}" \` |
| `/home/dev/server/instance/oldBackup` | 29 | true | Removing double quotes | `--password="${databasesPassword}" \` |
| `/home/dev/server/instance/oldBackup` | 31 | true | Removing double quotes | `--db="$database" \` |
| `/home/dev/server/instance/oldBackup` | 34 | true | Removing double quotes | `--quiet > "$destination"` |
| `/home/dev/server/instance/oldBackup` | 39 | true | Removing double quotes | `local source="$instancePath/$relativePath"` |
| `/home/dev/server/instance/oldBackup` | 40 | true | Removing double quotes | `local destination="$backupDirectory/$relativePath"` |
| `/home/dev/server/instance/oldBackup` | 42 | true | Removing double quotes | `if [ ! -f "$source" ] \\|\\| [ -L "$source" ]; then` |
| `/home/dev/server/instance/oldBackup` | 43 | true | Removing double quotes | `log "Skipping unavailable backup file: $relativePath"` |
| `/home/dev/server/instance/oldBackup` | 47 | true | Removing double quotes | `mkdir -p "$(dirname "$destination")"` |
| `/home/dev/server/instance/oldBackup` | 48 | true | Removing double quotes | `cp -p "$source" "$destination"` |
| `/home/dev/server/instance/oldBackup` | 56 | true | Removing double quotes | `log "Preparing $backupDirectory"` |
| `/home/dev/server/instance/oldBackup` | 57 | true | Removing double quotes | `rm -rf "$backupDirectory"` |
| `/home/dev/server/instance/oldBackup` | 66 | true | Removing double quotes | `if [ -f "$instancePath/repo" ] && [ ! -L "$instancePath/repo" ]; then` |
| `/home/dev/server/instance/oldBackup` | 70 | true | Removing double quotes | `for processPath in "$instancePath"/*/; do` |
| `/home/dev/server/instance/oldBackup` | 71 | true | Removing double quotes | `settingsOverrideFile="${processPath%/}/settingsOverride.json"` |
| `/home/dev/server/instance/oldBackup` | 72 | true | Removing double quotes | `if [ -f "$settingsOverrideFile" ] && [ ! -L "$settingsOverrideFile" ]; then` |
| `/home/dev/server/instance/oldBackup` | 73 | true | Removing double quotes | `relativePath=${settingsOverrideFile#"$instancePath/"}` |
| `/home/dev/server/instance/oldBackup` | 74 | true | Removing double quotes | `copyBackupFile "$relativePath"` |
| `/home/dev/server/instance/oldBackup` | 78 | true | Removing double quotes | `mkdir -p "$backupDirectory/databases"` |
| `/home/dev/server/instance/oldBackup` | 85 | true | Removing double quotes | `if [ -n "$databaseToBackup" ]; then` |
| `/home/dev/server/instance/oldBackup` | 86 | true | Removing double quotes | `dumpDatabase "$databaseToBackup"` |
| `/home/dev/server/instance/oldBackup` | 90 | true | Removing double quotes | `databaseList=$(docker exec "$databasesContainer" mongosh \` |
| `/home/dev/server/instance/oldBackup` | 92 | true | Removing double quotes | `--username="${databasesUser}" \` |
| `/home/dev/server/instance/oldBackup` | 93 | true | Removing double quotes | `--password="${databasesPassword}" \` |
| `/home/dev/server/instance/oldBackup` | 95 | true | Replacing with single quotes | `--eval 'db.adminCommand({ listDatabases: 1 }).databases.map(database => database.name).join("\n")')` |
| `/home/dev/server/instance/oldBackup` | 98 | true | Removing double quotes | `if [ -z "$database" ] \\|\\| [ "$database" = admin ] \\|\\| [ "$database" = local ] \\|\\| [ "$database" = config ]; then` |
| `/home/dev/server/instance/oldBackup` | 101 | true | Removing double quotes | `dumpDatabase "$database"` |
| `/home/dev/server/instance/oldBackup` | 102 | true | Removing double quotes | `done <<< "$databaseList"` |
| `/home/dev/server/instance/oldBackup` | 106 | true | Removing double quotes | `awsRemote=":s3:${awsBucket}"` |
| `/home/dev/server/instance/oldBackup` | 109 | true | Removing double quotes | `--s3-endpoint "${awsEndpoint}"` |
| `/home/dev/server/instance/oldBackup` | 110 | true | Removing double quotes | `--s3-access-key-id "${awsAccessKey}"` |
| `/home/dev/server/instance/oldBackup` | 111 | true | Removing double quotes | `--s3-secret-access-key "${awsSecretKey}"` |
| `/home/dev/server/instance/oldBackup` | 117 | true | Removing double quotes | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 127 | true | Removing double quotes | `echo "Unsupported storageProvider: $storageProvider" >&2` |
| `/home/dev/server/instance/oldBackup` | 136 | true | Removing double quotes | `log "Uploading backup/$timestamp using $storageProvider"` |
| `/home/dev/server/instance/oldBackup` | 138 | true | Removing double quotes | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 140 | true | Removing double quotes | `destination="https://${azureStorage}.blob.core.windows.net/backup/$timestamp?${azureSas}"` |
| `/home/dev/server/instance/oldBackup` | 141 | true | Removing double quotes | `azcopy sync "$backupDirectory" "$destination" --recursive=true` |
| `/home/dev/server/instance/oldBackup` | 144 | true | Removing double quotes | `rclone copy "$backupDirectory" "$awsRemote/backup/$timestamp" "${awsOptions[@]}"` |
| `/home/dev/server/instance/oldBackup` | 147 | true | Removing double quotes | `echo "Unsupported storageProvider: $storageProvider" >&2` |
| `/home/dev/server/instance/oldBackup` | 155 | true | Removing double quotes | `local completedFile="$backupDirectory/completed"` |
| `/home/dev/server/instance/oldBackup` | 157 | true | Removing double quotes | `: > "$completedFile"` |
| `/home/dev/server/instance/oldBackup` | 159 | true | Removing double quotes | `log "Marking backup/$timestamp as completed"` |
| `/home/dev/server/instance/oldBackup` | 160 | true | Removing double quotes | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 162 | true | Removing double quotes | `destination="https://${azureStorage}.blob.core.windows.net/backup/$timestamp/completed?${azureSas}"` |
| `/home/dev/server/instance/oldBackup` | 163 | true | Removing double quotes | `azcopy copy "$completedFile" "$destination"` |
| `/home/dev/server/instance/oldBackup` | 166 | true | Removing double quotes | `rclone copyto "$completedFile" "$awsRemote/backup/$timestamp/completed" "${awsOptions[@]}"` |
| `/home/dev/server/instance/oldBackup` | 172 | true | Removing double quotes | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 175 | true | Removing double quotes | `--account-name="${azureStorage}" \` |
| `/home/dev/server/instance/oldBackup` | 177 | true | Removing double quotes | `--sas-token="${azureSas}" \` |
| `/home/dev/server/instance/oldBackup` | 184 | true | Removing double quotes | `rclone lsf "$awsRemote/backup" --dirs-only "${awsOptions[@]}" \\| sed 's:/$::'` |
| `/home/dev/server/instance/oldBackup` | 192 | true | Removing double quotes | `log "Deleting backup: $timestamp"` |
| `/home/dev/server/instance/oldBackup` | 194 | true | Removing double quotes | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 197 | true | Removing double quotes | `--account-name="${azureStorage}" \` |
| `/home/dev/server/instance/oldBackup` | 199 | true | Removing double quotes | `--sas-token="${azureSas}" \` |
| `/home/dev/server/instance/oldBackup` | 200 | true | Removing double quotes | `--prefix="$timestamp/" \` |
| `/home/dev/server/instance/oldBackup` | 204 | true | Removing double quotes | `[ -n "$blob" ] \\|\\| continue` |
| `/home/dev/server/instance/oldBackup` | 206 | true | Removing double quotes | `--account-name="${azureStorage}" \` |
| `/home/dev/server/instance/oldBackup` | 208 | true | Removing double quotes | `--sas-token="${azureSas}" \` |
| `/home/dev/server/instance/oldBackup` | 209 | true | Removing double quotes | `--name="$blob" \` |
| `/home/dev/server/instance/oldBackup` | 214 | true | Removing double quotes | `rclone purge "$awsRemote/backup/$timestamp" "${awsOptions[@]}"` |
| `/home/dev/server/instance/oldBackup` | 226 | true | Removing double quotes | `retainingDates="$retainingDates $(date -d "-$i days" +%Y-%m-%d)"` |
| `/home/dev/server/instance/oldBackup` | 230 | true | Removing double quotes | `day=$(date -d "-$i days" +%Y-%m-%d)` |
| `/home/dev/server/instance/oldBackup` | 231 | true | Removing double quotes | `if [ "$(date -d "$day" +%u)" -eq 6 ]; then` |
| `/home/dev/server/instance/oldBackup` | 232 | true | Removing double quotes | `retainingDates="$retainingDates $day"` |
| `/home/dev/server/instance/oldBackup` | 237 | true | Removing double quotes | `retainingDates="$retainingDates $(date -d "-$i days" +%Y-%m-01)"` |
| `/home/dev/server/instance/oldBackup` | 241 | true | Removing double quotes | `retainingDates="$retainingDates $(date -d "-$i months" +%Y-%m-01)"` |
| `/home/dev/server/instance/oldBackup` | 252 | true | Removing double quotes | `if [ "$snapshotDate" = "$retainingDate" ]; then` |
| `/home/dev/server/instance/oldBackup` | 269 | true | Removing double quotes | `[ -n "$snapshot" ] \\|\\| continue` |
| `/home/dev/server/instance/oldBackup` | 270 | true | Removing double quotes | `if ! [[ "$snapshot" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}_[0-9]{2}-[0-9]{2}-[0-9]{2}$ ]]; then` |
| `/home/dev/server/instance/oldBackup` | 271 | true | Removing double quotes | `log "Ignoring unrecognized backup path: $snapshot"` |
| `/home/dev/server/instance/oldBackup` | 276 | true | Removing double quotes | `if shouldKeepBackup "$snapshotDate"; then` |
| `/home/dev/server/instance/oldBackup` | 277 | true | Removing double quotes | `log "Keeping backup: $snapshot"` |
| `/home/dev/server/instance/oldBackup` | 279 | true | Removing double quotes | `deleteBackup "$snapshot"` |
| `/home/dev/server/instance/oldBackup` | 281 | true | Removing double quotes | `done <<< "$snapshots"` |
| `/home/dev/server/instance/oldBackup` | 288 | true | Removing double quotes | `if [ -z "$databaseToBackup" ]; then` |
| `/home/dev/server/instance/oldBackup` | 294 | true | Removing double quotes | `if [ -n "$databaseToBackup" ]; then` |
| `/home/dev/server/instance/oldBackup` | 295 | true | Removing double quotes | `log "Local backup completed for MongoDB database: $databaseToBackup"` |
| `/home/dev/server/instance/oldBackup` | 300 | true | Removing double quotes | `uploadBackup "$timestamp"` |
| `/home/dev/server/instance/oldBackup` | 301 | true | Removing double quotes | `uploadCompletedMarker "$timestamp"` |
| `/home/dev/server/instance/oldBackup` | 304 | true | Removing double quotes | `date --iso-8601=seconds >> "$instancePath/backupLog"` |
| `/home/dev/server/instance/oldBackup` | 308 | true | Removing double quotes | `main "$@"` |
| `/home/dev/server/scripts/certificateStatus.sh` | 11 | true | Removing double quotes | `certificatePath="/etc/letsencrypt/live/$domain/fullchain.pem"` |
| `/home/dev/server/scripts/certificateStatus.sh` | 12 | true | Removing double quotes | `if [[ ! -f "$certificatePath" ]] \\|\\| ! openssl x509 -in "$certificatePath" -noout >/dev/null 2>&1; then` |
| `/home/dev/server/scripts/certificateStatus.sh` | 13 | true | Removing double quotes | `brokenCertificates+=("$domain")` |
| `/home/dev/server/scripts/certificateStatus.sh` | 14 | true | Removing double quotes | `elif ! openssl x509 -in "$certificatePath" -noout -checkend 0 >/dev/null 2>&1; then` |
| `/home/dev/server/scripts/certificateStatus.sh` | 15 | true | Removing double quotes | `expiredCertificates+=("$domain")` |
| `/home/dev/server/scripts/certificateStatus.sh` | 17 | true | Removing double quotes | `healthyCertificates+=("$domain")` |
| `/home/dev/server/scripts/cleanDocker.sh` | 7 | true | Removing double quotes | `local containerEngine=(env -u DOCKER_CONTEXT -u DOCKER_HOST docker --host "unix://$socket")` |
| `/home/dev/server/scripts/cleanDocker.sh` | 9 | true | Removing double quotes | `"${containerEngine[@]}" image prune --force --filter until=168h \\|\\| status=1` |
| `/home/dev/server/scripts/cleanDocker.sh` | 10 | true | Removing double quotes | `"${containerEngine[@]}" builder prune --force --filter until=168h \\|\\| status=1` |
| `/home/dev/server/scripts/cleanDocker.sh` | 11 | true | Removing double quotes | `return "$status"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 4 | true | Removing double quotes | `scriptDirectory=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 5 | true | Removing double quotes | `. "$scriptDirectory/cleanDocker.sh"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 8 | true | Removing double quotes | `cd -- "$userHome"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 10 | true | Removing double quotes | `npmDirectory="$userHome/.npm"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 13 | true | Removing double quotes | `if pgrep -u "$(id -u)" -f '(^\\|/\\|[[:space:]])npm([[:space:]]\\|$)' >/dev/null; then` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 15 | true | Removing double quotes | `elif ! npm cache clean --force --cache "$npmDirectory"; then` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 20 | true | Removing double quotes | `find "$npmDirectory/_logs" -xdev -maxdepth 1 -type f -name '*.log' -mtime +14 -delete \\|\\| status=1` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 24 | true | Removing double quotes | `logsDirectory="$userHome/.pm2/logs"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 26 | true | Removing double quotes | `if rotatedLogs=$(find "$logsDirectory" -xdev -maxdepth 1 -type f \` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 28 | true | Removing double quotes | `printf 'Removed %s rotated PM2 log files.\n' "${#rotatedLogs}"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 32 | true | Removing double quotes | `if currentLogs=$(find "$logsDirectory" -xdev -maxdepth 1 -type f -name '*.log' -size +0c \` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 34 | true | Removing double quotes | `printf 'Flushed %s PM2 log files.\n' "${#currentLogs}"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 40 | true | Removing double quotes | `cleanDocker "/run/user/$(id -u)/docker.sock" \\|\\| status=1` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 42 | true | Removing double quotes | `exit "$status"` |
| `/home/dev/server/scripts/clearKeepingLastCommand.sh` | 8 | true | Removing double quotes | `printf ' %q' "$@"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 3 | true | Removing double quotes | `export clearCommandScript="${BASH_SOURCE[0]%/*}/clearKeepingLastCommand.sh"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 4 | true | Removing double quotes | `. "$clearCommandScript"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 10 | true | Removing double quotes | `. "$clearCommandScript"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 11 | true | Removing double quotes | `clearKeepingLastCommand check "two words" "\$value"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 17 | true | Removing double quotes | `. "$clearCommandScript"` |
| `/home/dev/server/scripts/configurePm2.sh` | 9 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/scripts/configurePm2.sh` | 11 | true | Removing double quotes | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/scripts/configurePm2.sh` | 12 | true | Removing double quotes | `serviceName="pm2-$user.service"` |
| `/home/dev/server/scripts/configurePm2.sh` | 13 | true | Removing double quotes | `if systemctl is-enabled --quiet "$serviceName"; then` |
| `/home/dev/server/scripts/configurePm2.sh` | 16 | true | Removing double quotes | `nodeDirectory=$(dirname "$(readlink -f "$(command -v node)")")` |
| `/home/dev/server/scripts/configurePm2.sh` | 18 | true | Removing double quotes | `if ! startupInstructions=$(runuser --user "$user" -- env HOME="$homeDir" LOGNAME="$user" USER="$user" PATH="$nodeDirectory:$PATH" "$pm2Executable" startup systemd 2>&1); then` |
| `/home/dev/server/scripts/configurePm2.sh` | 19 | true | Removing double quotes | `if [[ "$startupInstructions" != *'To setup the Startup Script'* ]]; then` |
| `/home/dev/server/scripts/configurePm2.sh` | 20 | true | Removing double quotes | `printf '%s\n' "$startupInstructions" >&2` |
| `/home/dev/server/scripts/configurePm2.sh` | 24 | true | Removing double quotes | `env PATH="$nodeDirectory:$PATH" "$pm2Executable" startup systemd -u "$user" --hp "$homeDir"` |
| `/home/dev/server/scripts/configurePm2.sh` | 25 | true | Removing double quotes | `systemctl is-enabled --quiet "$serviceName"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 6 | true | Removing double quotes | `local file="$2"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 7 | true | Removing double quotes | `local option="$3"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 9 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 11 | true | Removing double quotes | `if awk -F: -v user="$user" '$1 == user { found = 1 } END { exit !found }' "$file"; then` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 14 | true | Removing double quotes | `start=$(awk -F: 'BEGIN { end = 99999 } { candidate = $2 + $3 - 1; if (candidate > end) end = candidate } END { print end + 1 }' "$file")` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 16 | true | Removing double quotes | `usermod "$option" "$start-$end" "$user"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 20 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 22 | true | Removing double quotes | `ensureSubordinateIdRange "$user" /etc/subuid --add-subuids` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 23 | true | Removing double quotes | `ensureSubordinateIdRange "$user" /etc/subgid --add-subgids` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 27 | true | Removing double quotes | `local homeDir="$2"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 28 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 29 | true | Removing double quotes | `local userId="$3"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 31 | true | Removing double quotes | `runuser --user "$user" -- env \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 32 | true | Removing double quotes | `DBUS_SESSION_BUS_ADDRESS="unix:path=/run/user/$userId/bus" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 33 | true | Removing double quotes | `HOME="$homeDir" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 34 | true | Removing double quotes | `LOGNAME="$user" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 35 | true | Removing double quotes | `USER="$user" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 36 | true | Removing double quotes | `XDG_RUNTIME_DIR="/run/user/$userId" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 37 | true | Removing double quotes | `"$@"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 43 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 46 | true | Removing double quotes | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 47 | true | Removing double quotes | `userId=$(id -u "$user")` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 48 | true | Removing double quotes | `serviceFile="$homeDir/.config/systemd/user/docker.service"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 49 | true | Removing double quotes | `ensureSubordinateIds "$user"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 50 | true | Removing double quotes | `loginctl enable-linger "$user"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 51 | true | Removing double quotes | `systemctl start "user@$userId.service"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 52 | true | Removing double quotes | `if [[ ! -f "$serviceFile" ]]; then` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 53 | true | Removing double quotes | `runForUser "$user" "$homeDir" "$userId" dockerd-rootless-setuptool.sh install` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 55 | true | Removing double quotes | `runForUser "$user" "$homeDir" "$userId" systemctl --user daemon-reload >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 56 | true | Removing double quotes | `runForUser "$user" "$homeDir" "$userId" systemctl --user enable --now docker.service >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 57 | true | Removing double quotes | `if runForUser "$user" "$homeDir" "$userId" docker context inspect rootless >/dev/null 2>&1; then` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 58 | true | Removing double quotes | `runForUser "$user" "$homeDir" "$userId" docker context update rootless --docker "host=unix:///run/user/$userId/docker.sock" >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 60 | true | Removing double quotes | `runForUser "$user" "$homeDir" "$userId" docker context create rootless --docker "host=unix:///run/user/$userId/docker.sock" >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 62 | true | Removing double quotes | `runForUser "$user" "$homeDir" "$userId" docker context use rootless >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 63 | true | Removing double quotes | `if ! runForUser "$user" "$homeDir" "$userId" docker info --format '{{json .SecurityOptions}}' \\| rg -q rootless; then` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 64 | true | Removing double quotes | `printf 'Rootless Docker verification failed for %s.\n' "$user" >&2` |
| `/home/dev/server/scripts/createUser.sh` | 3 | true | Removing double quotes | `. "$(dirname "${BASH_SOURCE[0]}")/configureRootlessDocker.sh"` |
| `/home/dev/server/scripts/createUser.sh` | 4 | true | Removing double quotes | `. "$(dirname "${BASH_SOURCE[0]}")/configurePm2.sh"` |
| `/home/dev/server/scripts/createUser.sh` | 7 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/scripts/createUser.sh` | 9 | true | Removing double quotes | `[[ "$user" != 'root' ]] \\|\\| return 1` |
| `/home/dev/server/scripts/createUser.sh` | 11 | true | Removing double quotes | `[[ "$user" =~ ^[a-z]{3}[a-z0-9]*$ ]] \\|\\| return 1` |
| `/home/dev/server/scripts/createUser.sh` | 17 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/scripts/createUser.sh` | 19 | true | Removing double quotes | `isValidUserPrefix "$user" \\|\\| return 1` |
| `/home/dev/server/scripts/createUser.sh` | 23 | true | Removing double quotes | `user+="${characters:randomNumber%${#characters}:1}"` |
| `/home/dev/server/scripts/createUser.sh` | 26 | true | Removing double quotes | `printf '%s\n' "$user"` |
| `/home/dev/server/scripts/createUser.sh` | 33 | true | Removing double quotes | `user=$(completeUsername "$1") \\|\\| return 1` |
| `/home/dev/server/scripts/createUser.sh` | 37 | true | Removing double quotes | `if ! id "$user" >/dev/null 2>&1; then` |
| `/home/dev/server/scripts/createUser.sh` | 38 | true | Removing double quotes | `useradd -m -s /bin/bash "$user"` |
| `/home/dev/server/scripts/createUser.sh` | 41 | true | Removing double quotes | `usermod -aG shared,www-data "$user"` |
| `/home/dev/server/scripts/createUser.sh` | 42 | true | Removing double quotes | `passwd -d "$user" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/scripts/createUser.sh` | 44 | true | Removing double quotes | `[[ -f "/etc/sudoers.d/$user" ]] && rm -f "/etc/sudoers.d/$user"` |
| `/home/dev/server/scripts/createUser.sh` | 46 | true | Removing double quotes | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/scripts/createUser.sh` | 47 | true | Removing double quotes | `chmod o+x "$homeDir"` |
| `/home/dev/server/scripts/createUser.sh` | 48 | true | Removing double quotes | `mkdir -p "$homeDir/.ssh"` |
| `/home/dev/server/scripts/createUser.sh` | 49 | true | Removing double quotes | `touch "$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/scripts/createUser.sh` | 50 | true | Removing double quotes | `chown -R "$user:$user" "$homeDir/.ssh"` |
| `/home/dev/server/scripts/createUser.sh` | 51 | true | Removing double quotes | `chmod 700 "$homeDir/.ssh"` |
| `/home/dev/server/scripts/createUser.sh` | 52 | true | Removing double quotes | `chmod 600 "$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/scripts/createUser.sh` | 53 | true | Removing double quotes | `configureRootlessDocker "$user"` |
| `/home/dev/server/scripts/createUser.sh` | 54 | true | Removing double quotes | `configurePm2 "$user" >&2` |
| `/home/dev/server/scripts/createUser.sh` | 56 | true | Removing double quotes | `printf '%s\n' "$user"` |
| `/home/dev/server/scripts/forEachDeploymentUser.sh` | 4 | true | Removing double quotes | `local action="$1"` |
| `/home/dev/server/scripts/forEachDeploymentUser.sh` | 11 | true | Removing double quotes | `if [[ "$userId" -ge 1000 && "$homeDir" == /home/* && "$shell" != */nologin && "$shell" != */false ]]; then` |
| `/home/dev/server/scripts/forEachDeploymentUser.sh` | 12 | true | Removing double quotes | `"$action" "$user"` |
| `/home/dev/server/scripts/installer.sh` | 4 | true | Removing double quotes | `source "$(dirname "${BASH_SOURCE[0]}")/logger.sh"` |
| `/home/dev/server/scripts/installer.sh` | 7 | true | Removing double quotes | `local cmd_name="$1"` |
| `/home/dev/server/scripts/installer.sh` | 8 | true | Removing double quotes | `local pkg_or_func="${2:-}"` |
| `/home/dev/server/scripts/installer.sh` | 9 | true | Removing double quotes | `if command -v "$cmd_name" &>/dev/null; then` |
| `/home/dev/server/scripts/installer.sh` | 10 | true | Removing double quotes | `success "$cmd_name $checkMark"` |
| `/home/dev/server/scripts/installer.sh` | 13 | true | Removing double quotes | `info "installing $cmd_name ..."` |
| `/home/dev/server/scripts/installer.sh` | 14 | true | Removing double quotes | `if [[ -n "$pkg_or_func" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 15 | true | Removing double quotes | `if declare -f "$pkg_or_func" &>/dev/null; then` |
| `/home/dev/server/scripts/installer.sh` | 16 | true | Removing double quotes | `"$pkg_or_func" \\|\\| errorAndExit "failed to install $cmd_name"` |
| `/home/dev/server/scripts/installer.sh` | 18 | true | Removing double quotes | `apt-get install -y "$pkg_or_func" \\|\\| errorAndExit "failed to install $cmd_name"` |
| `/home/dev/server/scripts/installer.sh` | 21 | true | Removing double quotes | `apt-get install -y "$cmd_name" \\|\\| errorAndExit "failed to install $cmd_name"` |
| `/home/dev/server/scripts/installer.sh` | 23 | true | Removing double quotes | `success "installed $cmd_name"` |
| `/home/dev/server/scripts/installer.sh` | 27 | true | Removing double quotes | `local commandName="$1"` |
| `/home/dev/server/scripts/installer.sh` | 28 | true | Removing double quotes | `local installedVersionProvider="$2"` |
| `/home/dev/server/scripts/installer.sh` | 29 | true | Removing double quotes | `local latestVersionProvider="$3"` |
| `/home/dev/server/scripts/installer.sh` | 30 | true | Removing double quotes | `local installerName="$4"` |
| `/home/dev/server/scripts/installer.sh` | 35 | true | Removing double quotes | `installedVersion=$("$installedVersionProvider")` |
| `/home/dev/server/scripts/installer.sh` | 36 | true | Removing double quotes | `latestVersion=$("$latestVersionProvider")` |
| `/home/dev/server/scripts/installer.sh` | 38 | true | Removing double quotes | `if [[ -z "$latestVersion" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 39 | true | Removing double quotes | `errorAndExit "failed to resolve the latest $commandName LTS version"` |
| `/home/dev/server/scripts/installer.sh` | 42 | true | Removing double quotes | `if [[ "$installedVersion" == "$latestVersion" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 43 | true | Removing double quotes | `success "$commandName $installedVersion is the latest LTS $checkMark"` |
| `/home/dev/server/scripts/installer.sh` | 47 | true | Removing double quotes | `if [[ -n "$installedVersion" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 48 | true | Removing double quotes | `info "updating $commandName from $installedVersion to LTS $latestVersion ..."` |
| `/home/dev/server/scripts/installer.sh` | 50 | true | Removing double quotes | `info "installing $commandName LTS $latestVersion ..."` |
| `/home/dev/server/scripts/installer.sh` | 53 | true | Removing double quotes | `"$installerName" \\|\\| errorAndExit "failed to install $commandName LTS $latestVersion"` |
| `/home/dev/server/scripts/installer.sh` | 54 | true | Removing double quotes | `updatedVersion=$("$installedVersionProvider")` |
| `/home/dev/server/scripts/installer.sh` | 56 | true | Removing double quotes | `if [[ "$updatedVersion" != "$latestVersion" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 57 | true | Removing double quotes | `errorAndExit "$commandName LTS $latestVersion was requested, but $updatedVersion is installed"` |
| `/home/dev/server/scripts/installer.sh` | 60 | true | Removing double quotes | `success "installed $commandName LTS $updatedVersion"` |
| `/home/dev/server/scripts/logger.sh` | 12 | false | — | `success() { printf "${colorGreen}%s${colorReset}\n" "$*"; }` |
| `/home/dev/server/scripts/logger.sh` | 13 | false | — | `info() { printf "${colorCyan}%s${colorReset}\n" "$*"; }` |
| `/home/dev/server/scripts/logger.sh` | 14 | false | — | `warning() { printf "${colorYellow}%s${colorReset}\n" "$*"; }` |
| `/home/dev/server/scripts/logger.sh` | 15 | false | — | `error() { printf "${colorRed}%s${colorReset}\n" "$*" >&2; }` |
| `/home/dev/server/scripts/logger.sh` | 16 | true | Removing double quotes | `divide() { printf "\n${colorMagenta}----------${colorReset}\n\n"; }` |
| `/home/dev/server/scripts/logger.sh` | 17 | true | Removing double quotes | `dividedError() { divide; error "$@"; divide; }` |
| `/home/dev/server/scripts/logger.sh` | 18 | true | Removing double quotes | `errorAndExit() { dividedError "$@"; exit 1; }` |
| `/home/dev/server/scripts/logger.sh` | 20 | false | — | `printf "${colorGreen}%s;%s${colorReset}\n" "$*" "$checkMark" \\| column -t -s ';'` |
| `/home/dev/server/setupProd/az` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/az` | 6 | true | Replacing with single quotes | `curl -fsSL https://aka.ms/InstallAzureCLIDeb \\| bash \\|\\| error "Failed to install Azure CLI"` |
| `/home/dev/server/setupProd/az` | 7 | true | Replacing with single quotes | `success "Installed Azure CLI"` |
| `/home/dev/server/setupProd/azcopy` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/azcopy` | 10 | true | Replacing with single quotes | `apt-get install -y azcopy \\|\\| error "Failed to install AzCopy"` |
| `/home/dev/server/setupProd/azcopy` | 11 | true | Replacing with single quotes | `success "Installed AzCopy"` |
| `/home/dev/server/setupProd/caddy` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/certbot` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/certbot` | 6 | true | Replacing with single quotes | `apt-get install -y certbot python3-certbot-nginx \\|\\| error "Failed to install certbot"` |
| `/home/dev/server/setupProd/certbot` | 7 | true | Replacing with single quotes | `success "Installed certbot"` |
| `/home/dev/server/setupProd/configureNginxHash` | 4 | true | Removing double quotes | `. "$scripts/logger.sh"` |
| `/home/dev/server/setupProd/configureNginxHash` | 9 | true | Removing double quotes | `trap 'rm -f "$candidatePath" "$backupPath"' EXIT` |
| `/home/dev/server/setupProd/configureNginxHash` | 11 | true | Removing double quotes | `node "$setupProd/configureNginxHash.js" "$configPath" "$candidatePath"` |
| `/home/dev/server/setupProd/configureNginxHash` | 13 | true | Removing double quotes | `if cmp -s "$configPath" "$candidatePath"; then` |
| `/home/dev/server/setupProd/configureNginxHash` | 18 | true | Removing double quotes | `nginx -t -c "$candidatePath"` |
| `/home/dev/server/setupProd/configureNginxHash` | 20 | true | Removing double quotes | `cp -p "$configPath" "$backupPath"` |
| `/home/dev/server/setupProd/configureNginxHash` | 21 | true | Removing double quotes | `cat "$candidatePath" > "$configPath"` |
| `/home/dev/server/setupProd/configureNginxHash` | 24 | true | Removing double quotes | `cp -p "$backupPath" "$configPath"` |
| `/home/dev/server/setupProd/docker` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/docker` | 12 | true | Removing double quotes | `distribution="$ID"` |
| `/home/dev/server/setupProd/docker` | 13 | true | Removing double quotes | `versionCodename="$VERSION_CODENAME"` |
| `/home/dev/server/setupProd/docker` | 17 | true | Removing double quotes | `curl -fsSL "https://download.docker.com/linux/$distribution/gpg" \\| gpg --dearmor --yes -o /etc/apt/keyrings/docker.gpg` |
| `/home/dev/server/setupProd/docker` | 18 | true | Removing double quotes | `echo "deb [arch=$architecture signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/$distribution $versionCodename stable" \\| tee /etc/apt/sources.list.d/docker.list >/dev/null` |
| `/home/dev/server/setupProd/docker` | 33 | true | Removing double quotes | `for package in "${packages[@]}"; do` |
| `/home/dev/server/setupProd/docker` | 34 | true | Removing double quotes | `if ! dpkg-query -W -f='${Status}' "$package" 2>/dev/null \\| rg -q 'install ok installed'; then` |
| `/home/dev/server/setupProd/docker` | 35 | true | Removing double quotes | `apt-get install -y "${packages[@]}"` |
| `/home/dev/server/setupProd/docker` | 43 | true | Removing double quotes | `local unit="$1"` |
| `/home/dev/server/setupProd/docker` | 45 | true | Removing double quotes | `if systemctl is-active --quiet "$unit"; then` |
| `/home/dev/server/setupProd/docker` | 46 | true | Removing double quotes | `systemctl stop "$unit" >/dev/null` |
| `/home/dev/server/setupProd/docker` | 48 | true | Removing double quotes | `state=$(systemctl is-enabled "$unit" 2>/dev/null \\|\\| true)` |
| `/home/dev/server/setupProd/docker` | 49 | true | Removing double quotes | `if [[ "$state" != 'masked' ]]; then` |
| `/home/dev/server/setupProd/docker` | 50 | true | Removing double quotes | `systemctl disable "$unit" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/setupProd/docker` | 51 | true | Removing double quotes | `systemctl mask "$unit" >/dev/null` |
| `/home/dev/server/setupProd/docker` | 62 | true | Removing double quotes | `. "$scripts/configureRootlessDocker.sh"` |
| `/home/dev/server/setupProd/docker` | 63 | true | Removing double quotes | `. "$scripts/forEachDeploymentUser.sh"` |
| `/home/dev/server/setupProd/docker` | 66 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/setupProd/docker` | 69 | true | Removing double quotes | `gpasswd -d "$user" docker >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/setupProd/docker` | 71 | true | Removing double quotes | `configureRootlessDocker "$user"` |
| `/home/dev/server/setupProd/htpasswd` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/micro` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/micro` | 6 | true | Replacing with single quotes | `cd /usr/local/bin && curl -fsSL https://getmic.ro \\| bash \\|\\| error "Failed to install Micro"` |
| `/home/dev/server/setupProd/micro` | 7 | true | Replacing with single quotes | `success "Installed Micro"` |
| `/home/dev/server/setupProd/nginx` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/nginx` | 6 | true | Replacing with single quotes | `info "Installing NGINX from nginx.org ..."` |
| `/home/dev/server/setupProd/nginx` | 10 | true | Removing double quotes | `"$setupProd/nginxRepositoryKey" \\|\\| error "Failed to import NGINX signing key"` |
| `/home/dev/server/setupProd/nginx` | 12 | true | Replacing with single quotes | `echo "deb [signed-by=/usr/share/keyrings/nginxArchiveKeyring.gpg] \` |
| `/home/dev/server/setupProd/nginx` | 13 | true | Replacing with single quotes | `https://nginx.org/packages/debian $(lsb_release -cs) nginx" \\| tee /etc/apt/sources.list.d/nginx.list > /dev/null` |
| `/home/dev/server/setupProd/nginx` | 22 | true | Replacing with single quotes | `apt-get install -y nginx \\|\\| error "Failed to install NGINX"` |
| `/home/dev/server/setupProd/nginx` | 26 | true | Removing double quotes | `success "Installed NGINX $(nginx -v 2>&1 \\| cut -d/ -f2)"` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 6 | true | Removing double quotes | `trap 'rm -f "$keyFile" "$keyringFile"' EXIT` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 8 | true | Removing double quotes | `curl -fsSL https://nginx.org/keys/nginx_signing.key -o "$keyFile"` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 9 | true | Removing double quotes | `gpg --show-keys --with-colons "$keyFile" 2>/dev/null \\| rg -q '^fpr:::::::::8540A6F18833A80E9C1653A42FD21310B49F6B46:'` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 10 | true | Removing double quotes | `gpg --batch --yes --dearmor -o "$keyringFile" "$keyFile"` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 11 | true | Removing double quotes | `install -m 644 "$keyringFile" /usr/share/keyrings/nginxArchiveKeyring.gpg` |
| `/home/dev/server/setupProd/node` | 2 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/node` | 3 | true | Removing double quotes | `. "$scripts/logger.sh"` |
| `/home/dev/server/setupProd/node` | 9 | true | Removing double quotes | `if [[ -x "/usr/bin/$executable" ]] && [[ -L "/usr/local/bin/$executable" ]] && [[ "$(readlink "/usr/local/bin/$executable")" == "/usr/local/node/bin/$executable" ]]; then` |
| `/home/dev/server/setupProd/node` | 10 | true | Removing double quotes | `ln -sfn "/usr/bin/$executable" "/usr/local/bin/$executable"` |
| `/home/dev/server/setupProd/node` | 17 | true | Removing double quotes | `export PATH="$nodeBinDirectory:$PATH"` |
| `/home/dev/server/setupProd/node` | 29 | true | Replacing with single quotes | `if ! rg -qxF 'export NODE_OPTIONS="--trace-deprecation"' ~/.bashrc; then` |
| `/home/dev/server/setupProd/node` | 30 | true | Replacing with single quotes | `echo 'export NODE_OPTIONS="--trace-deprecation"' >> ~/.bashrc` |
| `/home/dev/server/setupProd/node` | 32 | true | Replacing with single quotes | `export NODE_OPTIONS="--trace-deprecation"` |
| `/home/dev/server/setupProd/node` | 39 | true | Removing double quotes | `if [[ -z "$nodeExecutable" ]] && [[ -x /usr/local/node/bin/node ]]; then` |
| `/home/dev/server/setupProd/node` | 42 | true | Removing double quotes | `if [[ -n "$nodeExecutable" ]]; then` |
| `/home/dev/server/setupProd/node` | 43 | true | Removing double quotes | `"$nodeExecutable" --version` |
| `/home/dev/server/setupProd/node` | 56 | true | Removing double quotes | `if [[ -z "$nodeExecutable" ]] && [[ -x /usr/local/node/bin/node ]]; then` |
| `/home/dev/server/setupProd/node` | 59 | true | Removing double quotes | `if [[ -z "$nodeExecutable" ]]; then` |
| `/home/dev/server/setupProd/node` | 62 | true | Removing double quotes | `nodeBinDirectory=$(dirname "$(readlink -f "$nodeExecutable")")` |
| `/home/dev/server/setupProd/node` | 64 | true | Removing double quotes | `export PATH="$nodeBinDirectory:$PATH"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 5 | true | Removing double quotes | `local group="$3"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 6 | true | Removing double quotes | `local homeDir="$1"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 7 | true | Removing double quotes | `local user="$2"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 11 | true | Replacing with single quotes | `"    PS1='\\u@\\h:\\w\\$ '" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 13 | true | Removing double quotes | `> "$homeDir/.bashrc"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 15 | false | — | `'if [ -n "$BASH_VERSION" ]; then' \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 16 | false | — | `'    . "$HOME/.bashrc"' \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 18 | true | Removing double quotes | `> "$homeDir/.profile"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 20 | false | — | `'if [ -f "$HOME/.profile" ]; then' \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 21 | false | — | `'    . "$HOME/.profile"' \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 23 | true | Removing double quotes | `> "$homeDir/.bash_profile"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 24 | true | Removing double quotes | `: > "$homeDir/.bash_logout"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 25 | true | Removing double quotes | `chown "$user:$group" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 26 | true | Removing double quotes | `"$homeDir/.bash_logout" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 27 | true | Removing double quotes | `"$homeDir/.bash_profile" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 28 | true | Removing double quotes | `"$homeDir/.bashrc" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 29 | true | Removing double quotes | `"$homeDir/.profile"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 31 | true | Removing double quotes | `"$homeDir/.bash_logout" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 32 | true | Removing double quotes | `"$homeDir/.bash_profile" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 33 | true | Removing double quotes | `"$homeDir/.bashrc" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 34 | true | Removing double quotes | `"$homeDir/.profile"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 41 | true | Removing double quotes | `if [[ "$homeDir" == /home/* ]] && [[ -d "$homeDir" ]]; then` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 42 | true | Removing double quotes | `group=$(getent group "$groupId" \\| cut -d: -f1)` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 43 | true | Removing double quotes | `normalizeShell "$homeDir" "$user" "$group"` |
| `/home/dev/server/setupProd/pm2` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/pm2` | 11 | true | Removing double quotes | `. "$scripts/configurePm2.sh"` |
| `/home/dev/server/setupProd/pm2` | 12 | true | Removing double quotes | `. "$scripts/forEachDeploymentUser.sh"` |
| `/home/dev/server/setupProd/rclone` | 3 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/rclone` | 7 | true | Replacing with single quotes | `success "Installed Rclone"` |
| `/home/dev/server/setupProd/rclone` | 12 | true | Removing double quotes | `[ -d "$homeDir" ] \\|\\| continue` |
| `/home/dev/server/setupProd/rclone` | 14 | true | Removing double quotes | `configDir="$homeDir/.config/rclone"` |
| `/home/dev/server/setupProd/rclone` | 15 | true | Removing double quotes | `configFile="$configDir/rclone.conf"` |
| `/home/dev/server/setupProd/rclone` | 17 | true | Removing double quotes | `if [ ! -f "$configFile" ]; then` |
| `/home/dev/server/setupProd/rclone` | 18 | true | Removing double quotes | `mkdir -p "$configDir"` |
| `/home/dev/server/setupProd/rclone` | 20 | true | Removing double quotes | `cat > "$configFile" << 'EOF'` |
| `/home/dev/server/setupProd/rclone` | 32 | true | Removing double quotes | `chown -R "$(stat -c '%U:%G' "$homeDir")" "$configDir"` |
| `/home/dev/server/setupProd/rclone` | 34 | true | Removing double quotes | `success "Created rclone config for $(basename "$homeDir")"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 4 | true | Removing double quotes | `. "$scripts/logger.sh"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 7 | true | Removing double quotes | `local homeDir="$2"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 8 | true | Removing double quotes | `local user="$1"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 10 | true | Removing double quotes | `usermod -aG shared,www-data "$user"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 11 | true | Removing double quotes | `passwd -d "$user" >/dev/null` |
| `/home/dev/server/setupProd/secureUsers.sh` | 12 | true | Removing double quotes | `rm -f "/etc/sudoers.d/$user"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 15 | true | Removing double quotes | `gpasswd -d "$user" sudo >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/setupProd/secureUsers.sh` | 18 | true | Removing double quotes | `gpasswd -d "$user" admin >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/setupProd/secureUsers.sh` | 21 | true | Removing double quotes | `chmod 0711 "$homeDir"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 22 | true | Removing double quotes | `mkdir -p "$homeDir/.ssh"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 23 | true | Removing double quotes | `touch "$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 24 | true | Removing double quotes | `chown -R "$user:$user" "$homeDir/.ssh"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 25 | true | Removing double quotes | `chmod 0700 "$homeDir/.ssh"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 26 | true | Removing double quotes | `chmod 0600 "$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 28 | true | Removing double quotes | `check "Secured $user"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 34 | true | Removing double quotes | `if [[ "$homeDir" == /home/* ]] && [[ -d "$homeDir" ]]; then` |
| `/home/dev/server/setupProd/secureUsers.sh` | 35 | true | Removing double quotes | `secureUser "$user" "$homeDir"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 4 | true | Replacing with single quotes | `base="/holism"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 5 | true | Replacing with single quotes | `group="shared"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 6 | true | Removing double quotes | `usersFile="$base/users"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 7 | true | Removing double quotes | `cmdsDir="$base/server/commands"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 9 | true | Removing double quotes | `for dir in "$base" "$base/users" "$base/server" "$base/fonts"; do` |
| `/home/dev/server/setupProd/setPermissions.sh` | 10 | true | Removing double quotes | `if [[ -d "$dir" ]]; then` |
| `/home/dev/server/setupProd/setPermissions.sh` | 11 | true | Removing double quotes | `chown root:$group "$dir"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 12 | true | Removing double quotes | `chmod 2775 "$dir"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 16 | true | Removing double quotes | `if [[ -f "$base/users" ]]; then` |
| `/home/dev/server/setupProd/setPermissions.sh` | 17 | true | Removing double quotes | `chown root:root "$base/users"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 18 | true | Removing double quotes | `chmod 0640 "$base/users"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 21 | true | Removing double quotes | `if [[ -d "$cmdsDir" ]]; then` |
| `/home/dev/server/setupProd/setPermissions.sh` | 22 | true | Removing double quotes | `mapfile -t files < <(find "$cmdsDir" -maxdepth 1 -type f)` |
| `/home/dev/server/setupProd/setPermissions.sh` | 24 | true | Removing double quotes | `chmod 0755 "${files[@]}"` |
| `/home/dev/server/setupProd/setup` | 4 | true | Removing double quotes | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/setup` | 7 | true | Replacing with single quotes | `info "Updating apt ..."` |
| `/home/dev/server/setupProd/setup` | 8 | true | Replacing with single quotes | `apt-get update \\|\\| error "Failed to update apt"` |
| `/home/dev/server/setupProd/setup` | 19 | true | Replacing with single quotes | `local source="/holism/server/webServer/default"` |
| `/home/dev/server/setupProd/setup` | 20 | true | Replacing with single quotes | `local target="/etc/nginx/conf.d/default.conf"` |
| `/home/dev/server/setupProd/setup` | 22 | true | Removing double quotes | `if [ -L "$target" ] && [ "$(readlink -f "$target")" = "$(readlink -f "$source")" ]; then` |
| `/home/dev/server/setupProd/setup` | 25 | true | Removing double quotes | `ln -sfn "$source" "$target"` |
| `/home/dev/server/setupProd/setup` | 32 | true | Removing double quotes | `local bashLine='export PATH="/holism/server/commands:$PATH"'` |
| `/home/dev/server/setupProd/setup` | 33 | true | Removing double quotes | `local environmentLine="PATH=\"/holism/server/commands:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:$nodeBinDirectory\""` |
| `/home/dev/server/setupProd/setup` | 36 | true | Removing double quotes | `sed -i "\\|/holism/server/commands\\|c\\$environmentLine" /etc/environment` |
| `/home/dev/server/setupProd/setup` | 39 | true | Removing double quotes | `printf '%s\n' "$environmentLine" \\| tee -a /etc/environment > /dev/null` |
| `/home/dev/server/setupProd/setup` | 42 | true | Removing double quotes | `sed -i "\\|/holism/server/commands\\|c\\$bashLine" /etc/bash.bashrc` |
| `/home/dev/server/setupProd/setup` | 45 | true | Removing double quotes | `printf '%s\n' "$bashLine" \\| tee -a /etc/bash.bashrc > /dev/null` |
| `/home/dev/server/setupProd/setup` | 51 | true | Replacing with single quotes | `if timedatectl \\| rg -q "Time zone: UTC"; then` |
| `/home/dev/server/setupProd/setup` | 55 | true | Replacing with single quotes | `info "Configuring Time Zone to UTC ..."` |
| `/home/dev/server/setupProd/setup` | 56 | true | Replacing with single quotes | `timedatectl set-timezone UTC \\|\\| error "Failed to set time zone"` |
| `/home/dev/server/setupProd/setup` | 61 | true | Replacing with single quotes | `local file="/etc/bash.bashrc"` |
| `/home/dev/server/setupProd/setup` | 64 | true | Removing double quotes | `if ! rg -Fxq "$line" "$file"; then` |
| `/home/dev/server/setupProd/setup` | 65 | true | Removing double quotes | `echo "$line" \\| tee -a "$file" > /dev/null` |
| `/home/dev/server/setupProd/setup` | 66 | true | Removing double quotes | `check "/usr/sbin added to PATH in $file"` |
| `/home/dev/server/setupProd/setup` | 73 | true | Removing double quotes | `"$setupProd/nginxRepositoryKey"` |
| `/home/dev/server/setupProd/setup` | 106 | true | Removing double quotes | `source "$setupProd/node"` |
| `/home/dev/server/setupProd/setup` | 107 | true | Removing double quotes | `"$setupProd/configureNginxHash"` |
| `/home/dev/server/setupProd/setup` | 113 | true | Removing double quotes | `source "$setupProd/normalizeShells.sh"` |
| `/home/dev/server/setupProd/setup` | 116 | true | Removing double quotes | `source "$setupProd/secureUsers.sh"` |
| `/home/dev/server/setupProd/setup` | 117 | true | Removing double quotes | `source "$setupProd/setPermissions.sh"` |
