# Double quotes in shell scripts

2322 quote-bearing lines across 219 shell scripts in Git repositories under `/home/dev`.

| File path | Line number | isSafe | Code |
| --- | ---: | --- | --- |
| `/home/dev/core/commands/addPublicKey` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/addPublicKey` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/addPublicKey` | 8 | false | `errorAndExit "Usage: copyId domain"` |
| `/home/dev/core/commands/addPublicKey` | 13 | false | `read -r sshPort sshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/addPublicKey` | 15 | false | `if [[ -z "$sshPort" \\|\\| -z "$sshUser" \\|\\| -z "$sshIp" ]]; then` |
| `/home/dev/core/commands/addPublicKey` | 16 | false | `errorAndExit "Failed to extract SSH parameters for $domain"` |
| `/home/dev/core/commands/addPublicKey` | 19 | false | `ssh-copy-id -p "$sshPort" "$sshUser@$sshIp"` |
| `/home/dev/core/commands/ai` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/ai` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/ai` | 5 | false | `latestVersion=$(npm view @openai/codex version) \\|\\| exit "$?"` |
| `/home/dev/core/commands/ai` | 6 | false | `[[ -n "$latestVersion" ]] \\|\\| exit 1` |
| `/home/dev/core/commands/ai` | 9 | false | `if [[ "$installedVersion" != "codex-cli $latestVersion" ]]; then` |
| `/home/dev/core/commands/ai` | 10 | false | `sudo -i npm install -g @openai/codex@latest \\|\\| exit "$?"` |
| `/home/dev/core/commands/ai` | 12 | false | `installedVersion=$(codex --version) \\|\\| exit "$?"` |
| `/home/dev/core/commands/ai` | 13 | false | `[[ "$installedVersion" == "codex-cli $latestVersion" ]] \\|\\| exit 1` |
| `/home/dev/core/commands/ai` | 16 | false | `if [[ "$1" =~ ^[0-9]+$ ]]; then` |
| `/home/dev/core/commands/ai` | 17 | false | `export CODEX_HOME="$HOME/.codex-account$1"` |
| `/home/dev/core/commands/ai` | 18 | false | `mkdir -p "$CODEX_HOME"` |
| `/home/dev/core/commands/ai` | 23 | false | `-c 'mcp_servers.browser.command="npx"' \` |
| `/home/dev/core/commands/ai` | 24 | false | `-c 'mcp_servers.browser.args=["-y", "chrome-devtools-mcp@latest"]' \` |
| `/home/dev/core/commands/ai` | 26 | true | `"$@"` |
| `/home/dev/core/commands/api/barrels` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/barrels` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/etl` | 5 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/etl` | 6 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/etl` | 11 | false | `info "Extracting, transforming and loading ..."` |
| `/home/dev/core/commands/api/etl` | 14 | true | `node ~/toMongo/process.js "$@"` |
| `/home/dev/core/commands/api/initialize` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/initialize` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/install` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/install` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/install` | 9 | false | `# find node_modules -maxdepth 1 -type d -name ".*" -exec rm -rf {} +` |
| `/home/dev/core/commands/api/monitor` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/monitor` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/monitor` | 5 | false | `. "$home/core/scripts/apiBarrelDirectories.sh"` |
| `/home/dev/core/commands/api/monitor` | 6 | false | `cd "$nodeModules" \\|\\| exit $?` |
| `/home/dev/core/commands/api/monitor` | 13 | false | `--exclude "exports.js" \` |
| `/home/dev/core/commands/api/prepare` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/api/prepare` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/api/prepare` | 9 | false | `echo "Linking: $1"` |
| `/home/dev/core/commands/api/prepare` | 27 | false | `"privateCommon.json"` |
| `/home/dev/core/commands/api/prepare` | 28 | false | `"publicCommon.json"` |
| `/home/dev/core/commands/api/prepare` | 29 | false | `"connectionStrings.json"` |
| `/home/dev/core/commands/api/prepare` | 30 | false | `"instance.json"` |
| `/home/dev/core/commands/api/prepare` | 31 | false | `"privateSettings.json"` |
| `/home/dev/core/commands/api/prepare` | 32 | false | `"publicSettings.json"` |
| `/home/dev/core/commands/api/prepare` | 33 | false | `"repo.json"` |
| `/home/dev/core/commands/api/prepare` | 34 | false | `"settingsOverride.json"` |
| `/home/dev/core/commands/api/prepare` | 37 | false | `for file in "${files[@]}"; do` |
| `/home/dev/core/commands/api/prepare` | 44 | false | `sed -i "s/$apiRepo//g" $targetPath/.vscode/launch.json` |
| `/home/dev/core/commands/api/prepare` | 45 | false | `sed -i "s/$apiProcess/$targetProject/g" $targetPath/.vscode/launch.json` |
| `/home/dev/core/commands/change` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/change` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/change` | 10 | false | `if [[ $from == "" ]]; then` |
| `/home/dev/core/commands/change` | 11 | false | `error "From is not provided."` |
| `/home/dev/core/commands/change` | 12 | false | `info "changeFromTo <from> <to>"` |
| `/home/dev/core/commands/change` | 16 | false | `if [[ $to == "" ]]; then` |
| `/home/dev/core/commands/change` | 17 | false | `error "To is not provided."` |
| `/home/dev/core/commands/change` | 18 | false | `info "changeFromTo <from> <to>"` |
| `/home/dev/core/commands/change` | 23 | false | `info "Changing file contents (sed)"` |
| `/home/dev/core/commands/change` | 25 | false | `find "$PWD" -mindepth 1 -type f -not -path "*/.git/*" -not -name ".git" 2>/dev/null \\| while read -r filePath; do` |
| `/home/dev/core/commands/change` | 26 | false | `if rg -ql "$from" "$filePath" 2>/dev/null; then` |
| `/home/dev/core/commands/change` | 27 | false | `info "Changed content in: $filePath"` |
| `/home/dev/core/commands/change` | 28 | false | `sed -i "s/$from/$to/g" "$filePath"` |
| `/home/dev/core/commands/change` | 33 | false | `info "Changing file and directory paths (rename)"` |
| `/home/dev/core/commands/change` | 35 | false | `find "$PWD" -mindepth 1 -name "*$from*" -not -path "*/.git/*" -not -name ".git" 2>/dev/null \\| sort -r \\| while read -r itemPath; do` |
| `/home/dev/core/commands/change` | 36 | false | `info "Renamed path: $itemPath"` |
| `/home/dev/core/commands/change` | 37 | false | `rename "s/$from/$to/g" "$itemPath"` |
| `/home/dev/core/commands/change` | 41 | false | `info "Changing symbolic links"` |
| `/home/dev/core/commands/change` | 43 | false | `find "$PWD" -type l -not -path "*/.git/*" -not -name ".git" 2>/dev/null \\| while read -r linkPath; do` |
| `/home/dev/core/commands/change` | 44 | false | `targetPath=$(readlink "$linkPath")` |
| `/home/dev/core/commands/change` | 45 | false | `if [[ $targetPath == *"$from"* ]]; then` |
| `/home/dev/core/commands/change` | 46 | false | `newTargetPath="${targetPath/$from/$to}"` |
| `/home/dev/core/commands/change` | 47 | false | `info "Updated link: $linkPath -> $newTargetPath"` |
| `/home/dev/core/commands/change` | 48 | false | `if [ -d "$targetPath" ]; then` |
| `/home/dev/core/commands/change` | 49 | false | `ln -s -f "$newTargetPath" "$(dirname "$linkPath")"` |
| `/home/dev/core/commands/change` | 51 | false | `ln -s -f "$newTargetPath" "$linkPath"` |
| `/home/dev/core/commands/check` | 9 | false | `targets+=("$argument")` |
| `/home/dev/core/commands/check` | 14 | false | `. "$HOME/core/scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/check` | 15 | false | `clearKeepingLastCommand "${0##*/}" "${targets[@]}"` |
| `/home/dev/core/commands/check` | 20 | false | `targets+=("$PWD")` |
| `/home/dev/core/commands/check` | 37 | false | `if ! policy=$(node "$HOME/policies/resolveCheckPolicy.js" "$policyCandidate"); then` |
| `/home/dev/core/commands/check` | 42 | false | `targets=("$policyDirectory")` |
| `/home/dev/core/commands/check` | 43 | false | `policyArgs=("--policy=$policy")` |
| `/home/dev/core/commands/check` | 48 | false | `for target in "${targets[@]}"; do` |
| `/home/dev/core/commands/check` | 55 | false | `resolvedTargets+=("$target")` |
| `/home/dev/core/commands/check` | 59 | false | `mapfile -d '' -t matches < <(rg --files --null --glob "**/${target#./}" \` |
| `/home/dev/core/commands/check` | 63 | false | `info "No files matched $target"` |
| `/home/dev/core/commands/check` | 65 | false | `resolvedTargets+=("${matches[@]}")` |
| `/home/dev/core/commands/check` | 67 | false | `targets=("${resolvedTargets[@]}")` |
| `/home/dev/core/commands/check` | 74 | false | `info "Checking ${targets[0]}${policyName:+ for $policyName} ..."` |
| `/home/dev/core/commands/check` | 76 | false | `info "Checking ${#targets[@]} paths ..."` |
| `/home/dev/core/commands/check` | 80 | false | `node "$HOME/core/scripts/checkFiles.js" "${targets[@]}" "${policyArgs[@]}"` |
| `/home/dev/core/commands/check` | 90 | false | `exit "$checkStatus"` |
| `/home/dev/core/commands/cleanup` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/logger.sh"` |
| `/home/dev/core/commands/cleanup` | 5 | false | `info "Cleaning unused Docker resources across the current daemon ..."` |
| `/home/dev/core/commands/close` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/close` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/commits` | 4 | false | `scriptDirectory=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)` |
| `/home/dev/core/commands/commits` | 5 | false | `source "$scriptDirectory/locales/commits.en.sh"` |
| `/home/dev/core/commands/commits` | 8 | true | `printf '%s\n' "${messages[help]}"` |
| `/home/dev/core/commands/commits` | 12 | true | `printf '%s\n' "${messages[usage]}" >&2` |
| `/home/dev/core/commands/commits` | 16 | true | `printf '%s\n' "${messages[repository]}" >&2` |
| `/home/dev/core/commands/commits` | 20 | true | `printf '%s\n' "${messages[empty]}"` |
| `/home/dev/core/commands/commits` | 25 | false | `arguments+=("--max-count=$1")` |
| `/home/dev/core/commands/commits` | 27 | false | `export LESS="${LESS:-R}"` |
| `/home/dev/core/commands/commits` | 28 | false | `exec git --paginate log "${arguments[@]}" --date=short --format=medium \` |
| `/home/dev/core/commands/commitsTests.sh` | 4 | false | `commandPath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/commits` |
| `/home/dev/core/commands/commitsTests.sh` | 6 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/commands/commitsTests.sh` | 13 | false | `cd "$testDirectory"` |
| `/home/dev/core/commands/commitsTests.sh` | 14 | false | `bash "$commandPath" --help \\| rg -q 'Usage: commits'` |
| `/home/dev/core/commands/commitsTests.sh` | 15 | false | `if bash "$commandPath" 2>/dev/null; then exit 1; fi` |
| `/home/dev/core/commands/commitsTests.sh` | 18 | false | `bash "$commandPath" \\| rg -q 'No commits yet'` |
| `/home/dev/core/commands/commitsTests.sh` | 24 | false | `output=$(bash "$commandPath" 1)` |
| `/home/dev/core/commands/commitsTests.sh` | 28 | false | `output=$(bash "$commandPath")` |
| `/home/dev/core/commands/commitsTests.sh` | 32 | false | `output=$(bash "$commandPath" 1)` |
| `/home/dev/core/commands/commitsTests.sh` | 35 | false | `if bash "$commandPath" "$count" 2>/dev/null; then exit 1; fi` |
| `/home/dev/core/commands/commitsTests.sh` | 37 | false | `if bash "$commandPath" 1 extra 2>/dev/null; then exit 1; fi` |
| `/home/dev/core/commands/commitsTests.sh` | 40 | false | `printf '%s\n' "$number" > item` |
| `/home/dev/core/commands/commitsTests.sh` | 41 | false | `git commit --quiet -am "Update $number"` |
| `/home/dev/core/commands/commitsTests.sh` | 43 | false | `output=$(bash "$commandPath")` |
| `/home/dev/core/commands/commitsTests.sh` | 44 | true | `[[ $(printf '%s\n' "$output" \\| rg -c '^commit ') == 6 ]]` |
| `/home/dev/core/commands/commitsTests.sh` | 45 | true | `[[ $(printf '%s\n' "$output" \\| rg '^    ' \\| head -1) == '    Update 6' ]]` |
| `/home/dev/core/commands/commitsTests.sh` | 46 | false | `export COMMITS_COMMAND="$commandPath"` |
| `/home/dev/core/commands/commitsTests.sh` | 47 | false | `export PAGER_MARKER="$testDirectory/pager"` |
| `/home/dev/core/commands/commitsTests.sh` | 48 | false | `export GIT_PAGER='printf "%s" "$LESS" > "$PAGER_MARKER"; cat'` |
| `/home/dev/core/commands/commitsTests.sh` | 50 | false | `script --quiet --return --command 'bash "$COMMITS_COMMAND"' /dev/null >/dev/null` |
| `/home/dev/core/commands/commitsTests.sh` | 51 | false | `[[ $(cat "$PAGER_MARKER") == R ]]` |
| `/home/dev/core/commands/compress` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/compress` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/compress` | 7 | false | `cd "${1:-$PWD}" &&` |
| `/home/dev/core/commands/compress` | 8 | false | `zip -yr "$(basename "$PWD").zip" ./*` |
| `/home/dev/core/commands/compressWithPassword` | 15 | false | `sourcePath=$(realpath -e -- "${1:-$PWD}")` |
| `/home/dev/core/commands/compressWithPassword` | 16 | false | `sourceDirectory=$(dirname -- "$sourcePath")` |
| `/home/dev/core/commands/compressWithPassword` | 17 | false | `sourceName=$(basename -- "$sourcePath")` |
| `/home/dev/core/commands/compressWithPassword` | 18 | false | `archivePath="$PWD/$sourceName.7z"` |
| `/home/dev/core/commands/compressWithPassword` | 19 | false | `if [[ -e "$archivePath" \\|\\| -L "$archivePath" ]]; then` |
| `/home/dev/core/commands/compressWithPassword` | 20 | false | `printf 'Archive already exists: %s\n' "$archivePath" >&2` |
| `/home/dev/core/commands/compressWithPassword` | 23 | false | `if [[ ! -f "$sourcePath" && ! -d "$sourcePath" \\|\\| "$sourcePath" == / ]]; then` |
| `/home/dev/core/commands/compressWithPassword` | 27 | false | `sourceEntry="./$sourceName"` |
| `/home/dev/core/commands/compressWithPassword` | 28 | false | `if [[ -d "$sourcePath" ]]; then` |
| `/home/dev/core/commands/compressWithPassword` | 29 | false | `sourceDirectory="$sourcePath"` |
| `/home/dev/core/commands/compressWithPassword` | 32 | false | `archiveRelativePath=$(realpath -m --relative-to="$sourceDirectory" -- "$archivePath")` |
| `/home/dev/core/commands/compressWithPassword` | 38 | false | `if [[ -z "$password" \\|\\| "$password" != "$confirmation" ]]; then` |
| `/home/dev/core/commands/compressWithPassword` | 43 | false | `cd -- "$sourceDirectory"` |
| `/home/dev/core/commands/compressWithPassword` | 44 | false | `printf '%s\n%s\n' "$password" "$password" \\| 7z a -t7z -mhe=on -mx=9 -mmt="$(nproc)" -p "-x!$archiveRelativePath" -- "$archivePath" "$sourceEntry"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 4 | false | `commandPath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/compressWithPassword` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 6 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 7 | true | `mkdir "$testDirectory/source folder"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 8 | true | `mkdir "$testDirectory/source folder/nested"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 9 | true | `printf 'Nested content\n' > "$testDirectory/source folder/nested/item"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 10 | true | `printf 'Secret test content\n' > "$testDirectory/source folder/hidden name"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 11 | true | `printf 'Hidden dotfile\n' > "$testDirectory/source folder/.hidden"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 13 | false | `cd "$testDirectory"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 14 | true | `printf 'TestPasswordOnly9!\nTestPasswordOnly9!\n' \\| "$commandPath" "$testDirectory/source folder" > "$testDirectory/createLog" 2>&1` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 15 | true | `archivePath="$testDirectory/source folder.7z"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 16 | false | `[[ -f "$archivePath" ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 17 | false | `[[ $(stat -c '%a' "$archivePath") == 600 ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 18 | false | `7z l -pTestPasswordOnly9! -slt "$archivePath" > "$testDirectory/listLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 19 | false | `rg -q '7zAES' "$testDirectory/listLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 20 | false | `rg -q 'Encrypted = \+' "$testDirectory/listLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 21 | false | `if 7z l -pWrongPassword "$archivePath" > "$testDirectory/wrongLog" 2>&1; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 24 | false | `if rg -q 'hidden name\\|\.hidden' "$testDirectory/wrongLog"; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 27 | false | `7z x -pTestPasswordOnly9! "-o$testDirectory/restored" "$archivePath" > "$testDirectory/extractLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 28 | true | `cmp "$testDirectory/source folder/hidden name" "$testDirectory/restored/hidden name"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 29 | true | `cmp "$testDirectory/source folder/.hidden" "$testDirectory/restored/.hidden"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 30 | true | `cmp "$testDirectory/source folder/nested/item" "$testDirectory/restored/nested/item"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 31 | true | `[[ ! -e "$testDirectory/restored/source folder" ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 32 | false | `originalHash=$(sha256sum "$archivePath")` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 33 | true | `if "$commandPath" "$testDirectory/source folder" > "$testDirectory/existingLog" 2>&1; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 36 | false | `[[ $(sha256sum "$archivePath") == "$originalHash" ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 37 | false | `if "$commandPath" "$testDirectory/missing" > "$testDirectory/missingLog" 2>&1; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 40 | true | `cd "$testDirectory/source folder"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 41 | false | `printf 'TestPasswordOnly9!\nTestPasswordOnly9!\n' \\| "$commandPath" '.hidden' > "$testDirectory/fileLog" 2>&1` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 42 | false | `7z t -pTestPasswordOnly9! '.hidden.7z' > "$testDirectory/testLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 44 | true | `if printf '%s' "$passwords" \\| "$commandPath" 'hidden name' > "$testDirectory/rejectedLog" 2>&1; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 49 | false | `printf 'TestPasswordOnly9!\nTestPasswordOnly9!\n' \\| "$commandPath" > "$testDirectory/defaultLog" 2>&1` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 50 | true | `[[ -f "$PWD/source folder.7z" ]]` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 51 | false | `7z l -pTestPasswordOnly9! -slt -ba 'source folder.7z' > "$testDirectory/defaultList"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 52 | false | `if rg -q '^Path = (source folder/\\|source folder\.7z$)' "$testDirectory/defaultList"; then` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 55 | true | `7z x -pTestPasswordOnly9! "-o$testDirectory/defaultRestored" 'source folder.7z' > "$testDirectory/defaultExtractLog"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 56 | true | `cmp 'hidden name' "$testDirectory/defaultRestored/hidden name"` |
| `/home/dev/core/commands/compressWithPasswordTests.sh` | 57 | false | `cmp nested/item "$testDirectory/defaultRestored/nested/item"` |
| `/home/dev/core/commands/connect` | 4 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/connect` | 5 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/connect` | 12 | false | `if [[ "${1:-}" == --transport ]]; then` |
| `/home/dev/core/commands/connect` | 18 | false | `read -r sshPort extractedSshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/connect` | 24 | false | `if [[ -z "$sshPort" \\|\\| -z "$sshUser" \\|\\| -z "$sshIp" ]]; then` |
| `/home/dev/core/commands/connect` | 25 | false | `error "Failed to extract SSH parameters for $domain"` |
| `/home/dev/core/commands/connect` | 30 | true | `ssh -A -o "ConnectionAttempts=$connectionAttempts" -o "ConnectTimeout=$connectionTimeoutSeconds" -o ServerAliveInterval=15 -o "ServerAliveCountMax=$serverAliveCountMax" -p "$sshPort" "$sshUser@$sshIp" "$@"` |
| `/home/dev/core/commands/connect` | 32 | false | `ssh -A -t -o "ConnectionAttempts=$connectionAttempts" -o "ConnectTimeout=$connectionTimeoutSeconds" -o ServerAliveInterval=15 -o "ServerAliveCountMax=$serverAliveCountMax" -p "$sshPort" "$sshUser@$sshIp"` |
| `/home/dev/core/commands/connectTests` | 5 | false | `trap 'rm -r -- "$directory"' EXIT` |
| `/home/dev/core/commands/connectTests` | 6 | false | `export connectionTestLog="$directory/arguments"` |
| `/home/dev/core/commands/connectTests` | 7 | false | `mkdir "$directory/bin"` |
| `/home/dev/core/commands/connectTests` | 8 | false | `cat > "$directory/bin/node" <<'script'` |
| `/home/dev/core/commands/connectTests` | 12 | false | `cat > "$directory/bin/ssh" <<'script'` |
| `/home/dev/core/commands/connectTests` | 14 | true | `printf '%s\n' "$@" > "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 16 | false | `chmod +x "$directory/bin/node" "$directory/bin/ssh"` |
| `/home/dev/core/commands/connectTests` | 17 | false | `export PATH="$directory/bin:$PATH"` |
| `/home/dev/core/commands/connectTests` | 18 | false | `env -u connectionAttempts -u connectionTimeoutSeconds "$HOME/core/commands/connect" fixture true` |
| `/home/dev/core/commands/connectTests` | 19 | false | `rg -q '^ConnectionAttempts=3$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 20 | false | `rg -q '^ConnectTimeout=15$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 21 | false | `connectionAttempts=5 connectionTimeoutSeconds=30 "$HOME/core/commands/connect" fixture true` |
| `/home/dev/core/commands/connectTests` | 22 | false | `rg -q '^ConnectionAttempts=5$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 23 | false | `rg -q '^ConnectTimeout=30$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 24 | false | `connectionAttempts=3 connectionTimeoutSeconds=15 "$HOME/core/commands/connect" fixture` |
| `/home/dev/core/commands/connectTests` | 25 | false | `rg -q '^-t$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 26 | false | `rg -q '^ConnectionAttempts=3$' "$connectionTestLog"` |
| `/home/dev/core/commands/connectTests` | 27 | false | `rg -q '^ConnectTimeout=15$' "$connectionTestLog"` |
| `/home/dev/core/commands/containers` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/containers` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/containers` | 5 | false | `docker container ls -a --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}\t{{.RunningFor}}"` |
| `/home/dev/core/commands/db` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/db` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/db` | 12 | false | `if [[ "$name" == *Databases* && "$name" != *SearchDatabases* ]]; then` |
| `/home/dev/core/commands/db` | 19 | false | `echo "$name"` |
| `/home/dev/core/commands/db` | 20 | false | `echo "port: $port"` |
| `/home/dev/core/commands/decompress` | 22 | false | `[[ -f "$archivePath" ]] \\|\\| continue` |
| `/home/dev/core/commands/decompress` | 24 | false | `if ! 7z x -o. -mmt="$(nproc)" -- "$archivePath"; then` |
| `/home/dev/core/commands/decompress` | 28 | false | `if [[ "$found" == false ]]; then` |
| `/home/dev/core/commands/decompress` | 32 | false | `[[ "$failed" == false ]]` |
| `/home/dev/core/commands/decompressTests` | 4 | false | `commandPath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/decompress` |
| `/home/dev/core/commands/decompressTests` | 6 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/commands/decompressTests` | 7 | false | `mkdir "$testDirectory/source" "$testDirectory/plain" "$testDirectory/protected" "$testDirectory/empty"` |
| `/home/dev/core/commands/decompressTests` | 8 | false | `printf 'Archive test content\n' > "$testDirectory/source/item"` |
| `/home/dev/core/commands/decompressTests` | 9 | false | `cd "$testDirectory/empty"` |
| `/home/dev/core/commands/decompressTests` | 10 | false | `"$commandPath" --help \\| rg -q 'Usage: decompress'` |
| `/home/dev/core/commands/decompressTests` | 11 | false | `if "$commandPath" > "$testDirectory/emptyLog" 2>&1; then exit 1; fi` |
| `/home/dev/core/commands/decompressTests` | 12 | false | `rg -q 'No ZIP or 7z files found' "$testDirectory/emptyLog"` |
| `/home/dev/core/commands/decompressTests` | 13 | false | `if "$commandPath" unexpected > "$testDirectory/usageLog" 2>&1; then exit 1; fi` |
| `/home/dev/core/commands/decompressTests` | 14 | false | `cd "$testDirectory/source"` |
| `/home/dev/core/commands/decompressTests` | 15 | true | `7z a -tzip "$testDirectory/plain/file with spaces.ZIP" item > "$testDirectory/createLog"` |
| `/home/dev/core/commands/decompressTests` | 16 | false | `7z a -t7z "$testDirectory/plain/.hidden.7Z" item >> "$testDirectory/createLog"` |
| `/home/dev/core/commands/decompressTests` | 18 | false | `7z a -tzip "$testDirectory/plain/-leading.zip" otherItem >> "$testDirectory/createLog"` |
| `/home/dev/core/commands/decompressTests` | 19 | false | `mkdir "$testDirectory/plain/directory.zip" "$testDirectory/plain/nested"` |
| `/home/dev/core/commands/decompressTests` | 20 | false | `printf 'Invalid archive\n' > "$testDirectory/plain/nested/ignored.zip"` |
| `/home/dev/core/commands/decompressTests` | 21 | false | `cd "$testDirectory/plain"` |
| `/home/dev/core/commands/decompressTests` | 22 | false | `printf 'n\n' \\| "$commandPath" > "$testDirectory/plainLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 23 | false | `cmp item "$testDirectory/source/otherItem"` |
| `/home/dev/core/commands/decompressTests` | 24 | false | `cmp otherItem "$testDirectory/source/otherItem"` |
| `/home/dev/core/commands/decompressTests` | 25 | false | `mv -- .hidden.7Z ./-leading.zip "$testDirectory/source/"` |
| `/home/dev/core/commands/decompressTests` | 27 | false | `printf 'n\n' \\| "$commandPath" > "$testDirectory/repeatLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 31 | false | `directory="$testDirectory/protected/$format$encryption"` |
| `/home/dev/core/commands/decompressTests` | 32 | false | `mkdir "$directory"` |
| `/home/dev/core/commands/decompressTests` | 33 | false | `cd "$testDirectory/source"` |
| `/home/dev/core/commands/decompressTests` | 34 | false | `arguments=(-t"$format" -pTestPasswordOnly9!)` |
| `/home/dev/core/commands/decompressTests` | 35 | false | `if [[ "$format" == 7z && "$encryption" == encrypted ]]; then arguments+=(-mhe=on); fi` |
| `/home/dev/core/commands/decompressTests` | 36 | false | `if [[ "$format" == zip && "$encryption" == encrypted ]]; then arguments+=(-mem=AES256); fi` |
| `/home/dev/core/commands/decompressTests` | 37 | false | `7z a "${arguments[@]}" "$directory/archive.$format" otherItem >> "$testDirectory/createLog"` |
| `/home/dev/core/commands/decompressTests` | 38 | false | `cd "$directory"` |
| `/home/dev/core/commands/decompressTests` | 39 | false | `if printf 'IncorrectPassword\nIncorrectPassword\n' \\| "$commandPath" > "$testDirectory/wrongLog" 2>&1; then exit 1; fi` |
| `/home/dev/core/commands/decompressTests` | 41 | false | `printf 'TestPasswordOnly9!\n' \\| "$commandPath" > "$testDirectory/protectedLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 42 | false | `cmp otherItem "$testDirectory/source/otherItem"` |
| `/home/dev/core/commands/decompressTests` | 45 | false | `cd "$testDirectory/empty"` |
| `/home/dev/core/commands/decompressTests` | 47 | false | `cp "$testDirectory/source/-leading.zip" working.zip` |
| `/home/dev/core/commands/decompressTests` | 48 | false | `if "$commandPath" > "$testDirectory/failureLog" 2>&1; then exit 1; fi` |
| `/home/dev/core/commands/decompressTests` | 49 | false | `cmp otherItem "$testDirectory/source/otherItem"` |
| `/home/dev/core/commands/decompressTests` | 50 | true | `mkdir -p "$testDirectory/roundTrip/source folder/nested" "$testDirectory/roundTrip/restored"` |
| `/home/dev/core/commands/decompressTests` | 51 | true | `printf 'Top-level content\n' > "$testDirectory/roundTrip/source folder/item"` |
| `/home/dev/core/commands/decompressTests` | 52 | true | `printf 'Hidden content\n' > "$testDirectory/roundTrip/source folder/.hidden"` |
| `/home/dev/core/commands/decompressTests` | 53 | true | `printf 'Nested content\n' > "$testDirectory/roundTrip/source folder/nested/item"` |
| `/home/dev/core/commands/decompressTests` | 54 | false | `cd "$testDirectory/roundTrip/restored"` |
| `/home/dev/core/commands/decompressTests` | 55 | false | `printf 'TestPasswordOnly9!\nTestPasswordOnly9!\n' \\| "${commandPath%/*}/compressWithPassword" \` |
| `/home/dev/core/commands/decompressTests` | 56 | true | `"$testDirectory/roundTrip/source folder" > "$testDirectory/roundTripCreateLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 57 | false | `printf 'TestPasswordOnly9!\n' \\| "$commandPath" > "$testDirectory/roundTripExtractLog" 2>&1` |
| `/home/dev/core/commands/decompressTests` | 58 | true | `cmp item "$testDirectory/roundTrip/source folder/item"` |
| `/home/dev/core/commands/decompressTests` | 59 | true | `cmp .hidden "$testDirectory/roundTrip/source folder/.hidden"` |
| `/home/dev/core/commands/decompressTests` | 60 | true | `cmp nested/item "$testDirectory/roundTrip/source folder/nested/item"` |
| `/home/dev/core/commands/findMine` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/findMine` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/findMine` | 5 | true | `find "$@" -type f \` |
| `/home/dev/core/commands/fixNode` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/fixNode` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/fixNode` | 5 | false | `dir="/var/tmp/api/nodeModules"` |
| `/home/dev/core/commands/fixNode` | 7 | false | `find "$dir" -mindepth 1 -maxdepth 1 -type d -name '.*' -exec rm -rf {} +` |
| `/home/dev/core/commands/fixPackage` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/fixPackage` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/fixPackage` | 13 | false | `version=$(node -p "require('./package-lock.json').packages['node_modules/' + process.argv[1]]?.version \\|\\| ''" "$library")` |
| `/home/dev/core/commands/fixPackage` | 15 | false | `echo "Library not found in package-lock.json: $library"` |
| `/home/dev/core/commands/fixPackage` | 19 | false | `specification="${library}@${version}"` |
| `/home/dev/core/commands/fixPackage` | 20 | false | `npm cache ls "$specification" \\|` |
| `/home/dev/core/commands/fixPackage` | 23 | false | `npm cache clean "$cacheKey" --force` |
| `/home/dev/core/commands/fixPackage` | 27 | false | `npm cache add "$specification" --registry="$registry"` |
| `/home/dev/core/commands/fixPackage` | 30 | false | `packageDirectory="node_modules/$library"` |
| `/home/dev/core/commands/fixPackage` | 31 | false | `packageParent=$(dirname "$packageDirectory")` |
| `/home/dev/core/commands/fixPackage` | 32 | false | `packageName=$(basename "$library")` |
| `/home/dev/core/commands/fixPackage` | 34 | false | `rm -rf "$packageDirectory"` |
| `/home/dev/core/commands/fixPackage` | 35 | false | `find "$packageParent" \` |
| `/home/dev/core/commands/fixPackage` | 39 | false | `-name ".${packageName}-*" \` |
| `/home/dev/core/commands/fixPackage` | 42 | false | `npm install "$specification" \` |
| `/home/dev/core/commands/fixPackage` | 45 | false | `--registry="$registry"` |
| `/home/dev/core/commands/imageSize` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/imageSize` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/imageSize` | 6 | false | `\\| jq -r '"Size: " + (([.layers[].size] \\| add / 1024 / 1024 \\| round)\\|tostring) + " MB"'` |
| `/home/dev/core/commands/images` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/images` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/images` | 6 | false | `docker images --format "table {{.Repository}}\t{{.Tag}}\t{{.ID}}\t{{.CreatedSince}}\t{{.Size}}"` |
| `/home/dev/core/commands/import` | 8 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/import` | 9 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/import` | 12 | false | `info "Holism import"` |
| `/home/dev/core/commands/import` | 16 | false | `search=${2:-""}` |
| `/home/dev/core/commands/import` | 18 | false | `if [[ -z "$domain" ]]; then` |
| `/home/dev/core/commands/import` | 19 | false | `error "domain is not provided"` |
| `/home/dev/core/commands/import` | 24 | false | `secretFile=""` |
| `/home/dev/core/commands/import` | 26 | false | `case "${file##*/}" in` |
| `/home/dev/core/commands/import` | 29 | true | `if jq -e --arg domain "$domain" '((.ssh.domains // []) \\| index($domain)) != null and any(.deployment.instances[]?; .domain == $domain)' "$file" >/dev/null; then` |
| `/home/dev/core/commands/import` | 30 | false | `secretFile="$file"` |
| `/home/dev/core/commands/import` | 35 | false | `if [[ -z "$secretFile" ]]; then` |
| `/home/dev/core/commands/import` | 36 | false | `error "No matching secrets file found for $domain in $HOME/secrets"` |
| `/home/dev/core/commands/import` | 41 | true | `vcsRepo=$(jq -r --arg domain "$domain" '.deployment \\| select(.instances[].domain == $domain) \\| .vcsRepo' "$secretFile")` |
| `/home/dev/core/commands/import` | 42 | true | `serverDirectory=$(jq -r --arg domain "$domain" '.deployment.instances[] \\| select(.domain == $domain) \\| .serverDirectory' "$secretFile")` |
| `/home/dev/core/commands/import` | 44 | false | `if [[ -z "$vcsRepo" \\|\\| "$vcsRepo" == "null" ]]; then` |
| `/home/dev/core/commands/import` | 45 | false | `error "vcsRepo not found for $domain"` |
| `/home/dev/core/commands/import` | 49 | false | `if [[ -z "$serverDirectory" \\|\\| "$serverDirectory" == "null" ]]; then` |
| `/home/dev/core/commands/import` | 50 | false | `error "serverDirectory not found for $domain"` |
| `/home/dev/core/commands/import` | 55 | false | `targetContainer="${vcsRepo}Databases"` |
| `/home/dev/core/commands/import` | 57 | false | `read -r sshPort sshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/import` | 59 | false | `tempDir=$(mktemp -d "/tmp/${domain}.databasesBackup.XXXXXX")` |
| `/home/dev/core/commands/import` | 60 | false | `trap 'rm -rf "$tempDir"' EXIT` |
| `/home/dev/core/commands/import` | 62 | false | `remoteDirectory="/home/$sshUser/$serverDirectory/backupDirectory/databases"` |
| `/home/dev/core/commands/import` | 65 | false | `downloadSemaphore="$tempDir/downloadSemaphore"` |
| `/home/dev/core/commands/import` | 66 | false | `mkfifo "$downloadSemaphore"` |
| `/home/dev/core/commands/import` | 67 | false | `exec {downloadSemaphoreDescriptor}<>"$downloadSemaphore"` |
| `/home/dev/core/commands/import` | 68 | false | `rm "$downloadSemaphore"` |
| `/home/dev/core/commands/import` | 74 | false | `if [[ -z "$search" ]]; then` |
| `/home/dev/core/commands/import` | 77 | false | `remotePattern="*$search*.archive"` |
| `/home/dev/core/commands/import` | 80 | false | `if ! archiveListing=$(ssh -o BatchMode=yes -o ConnectTimeout=10 -p "$sshPort" "$sshUser@$sshIp" \` |
| `/home/dev/core/commands/import` | 81 | true | `"find '$remoteDirectory' -maxdepth 1 -type f -name '$remotePattern' -printf '%f\n'"); then` |
| `/home/dev/core/commands/import` | 82 | false | `error "Could not list database archives in $remoteDirectory for $domain"` |
| `/home/dev/core/commands/import` | 88 | false | `if [[ -n "$archiveListing" ]]; then` |
| `/home/dev/core/commands/import` | 89 | false | `mapfile -t archiveNames < <(printf '%s\n' "$archiveListing" \\| LC_ALL=C sort)` |
| `/home/dev/core/commands/import` | 93 | false | `error "No database archives found for $domain"` |
| `/home/dev/core/commands/import` | 99 | false | `for archiveName in "${archiveNames[@]}"; do` |
| `/home/dev/core/commands/import` | 100 | false | `archiveDatabases["${archiveName%.archive}"]=true` |
| `/home/dev/core/commands/import` | 106 | false | `docker exec "$targetContainer" mongosh --quiet \` |
| `/home/dev/core/commands/import` | 110 | true | `--eval "void db.getSiblingDB('$databaseName').dropDatabase()"` |
| `/home/dev/core/commands/import` | 111 | false | `success "$databaseName dropped"` |
| `/home/dev/core/commands/import` | 123 | false | `if serverCopy "$domain:$remoteDirectory/$archiveName" "$archivePath"; then` |
| `/home/dev/core/commands/import` | 128 | false | `rm -f "$archivePath"` |
| `/home/dev/core/commands/import` | 129 | false | `warning "$archiveName download attempt $downloadAttempt failed"` |
| `/home/dev/core/commands/import` | 136 | false | `return "$downloadStatus"` |
| `/home/dev/core/commands/import` | 141 | false | `local archivePath="$tempDir/$archiveName"` |
| `/home/dev/core/commands/import` | 144 | false | `downloadArchive "$archiveName" "$archivePath" \\|\\| return 1` |
| `/home/dev/core/commands/import` | 145 | false | `success "$databaseName downloaded"` |
| `/home/dev/core/commands/import` | 147 | false | `dropDatabase "$databaseName" \\|\\| return 1` |
| `/home/dev/core/commands/import` | 149 | false | `docker exec -i "$targetContainer" mongorestore \` |
| `/home/dev/core/commands/import` | 156 | false | `--gzip < "$archivePath" \\|\\| return 1` |
| `/home/dev/core/commands/import` | 158 | false | `success "$databaseName imported"` |
| `/home/dev/core/commands/import` | 161 | false | `info "Importing parts ..."` |
| `/home/dev/core/commands/import` | 165 | false | `docker exec "$targetContainer" mongosh \` |
| `/home/dev/core/commands/import` | 170 | false | `--eval "db.adminCommand({ listDatabases: 1 }).databases.map(d => d.name).join('\n')"` |
| `/home/dev/core/commands/import` | 176 | false | `for archiveName in "${archiveNames[@]}"; do` |
| `/home/dev/core/commands/import` | 177 | false | `importDatabase "$archiveName" &` |
| `/home/dev/core/commands/import` | 178 | false | `pids+=("$!")` |
| `/home/dev/core/commands/import` | 179 | false | `jobNames+=("${archiveName%.archive}")` |
| `/home/dev/core/commands/import` | 182 | false | `for databaseName in "${existingDatabases[@]}"; do` |
| `/home/dev/core/commands/import` | 183 | false | `if [[ "$databaseName" == "admin" \\|\\| "$databaseName" == "local" \\|\\| "$databaseName" == "config" ]]; then` |
| `/home/dev/core/commands/import` | 186 | false | `if [[ -n "$search" && "$databaseName" != *"$search"* ]]; then` |
| `/home/dev/core/commands/import` | 189 | false | `if [[ -n "${archiveDatabases[$databaseName]:-}" ]]; then` |
| `/home/dev/core/commands/import` | 193 | false | `dropDatabase "$databaseName" &` |
| `/home/dev/core/commands/import` | 194 | false | `pids+=("$!")` |
| `/home/dev/core/commands/import` | 195 | false | `jobNames+=("$databaseName")` |
| `/home/dev/core/commands/import` | 199 | false | `for jobIndex in "${!pids[@]}"; do` |
| `/home/dev/core/commands/import` | 200 | false | `if ! wait "${pids[$jobIndex]}"; then` |
| `/home/dev/core/commands/import` | 201 | false | `error "${jobNames[$jobIndex]} import failed"` |
| `/home/dev/core/commands/import` | 206 | false | `if [[ "$hasFailures" == true ]]; then` |
| `/home/dev/core/commands/import` | 208 | false | `error "Import failed for $domain"` |
| `/home/dev/core/commands/import` | 214 | false | `success "Import finished for $domain"` |
| `/home/dev/core/commands/installPackages` | 4 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/installPackages` | 5 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/installPackages` | 9 | false | `processName=$(basename "$PWD")` |
| `/home/dev/core/commands/installPackages` | 10 | false | `if [[ ( "$processName" == *Api \\|\\| "$processName" == api ) && -n "${apiRepo:-}" ]]; then` |
| `/home/dev/core/commands/installPackages` | 11 | false | `cd "$home/$apiRepo"` |
| `/home/dev/core/commands/installPackages` | 14 | false | `lockName=$(printf '%s' "$PWD" \\| sha256sum \\| cut -d' ' -f1)` |
| `/home/dev/core/commands/installPackages` | 15 | false | `exec 9>"${TMPDIR:-/tmp}/packageInstall${lockName}"` |
| `/home/dev/core/commands/installPackages` | 18 | false | `if [[ "${1:-}" == --if-needed ]]; then` |
| `/home/dev/core/commands/installPackages` | 21 | false | `[[ "$(sha256sum package-lock.json \\| cut -d' ' -f1)" == "$(cat node_modules/.installedLockHash 2>/dev/null)" ]] &&` |
| `/home/dev/core/commands/installPackages` | 22 | false | `[[ "$(sha256sum package.json \\| cut -d' ' -f1)" == "$(cat node_modules/.installedPackageHash 2>/dev/null)" ]]; then` |
| `/home/dev/core/commands/installPackages` | 27 | true | `if ! npm install --legacy-peer-deps --no-audit --no-fund "$@"; then` |
| `/home/dev/core/commands/installPackages` | 37 | false | `if [[ ( "$processName" == *Panel \\|\\| "$processName" == panel ) && -f /tmp/panelInitializationFailed ]]; then` |
| `/home/dev/core/commands/manage` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/manage` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/manage` | 5 | true | `sshUserOverride=root connect "$@"` |
| `/home/dev/core/commands/newSite/barrels` | 4 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/barrels` | 5 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/barrels` | 9 | false | `[ -d "$dir" ] \\|\\| continue` |
| `/home/dev/core/commands/newSite/barrels` | 10 | false | `topLevelDir=$(basename "$dir")` |
| `/home/dev/core/commands/newSite/barrels` | 11 | false | `node $home/core/commands/newSite/generateExports.js "$topLevelDir" parts` |
| `/home/dev/core/commands/newSite/barrels` | 12 | false | `node $home/core/commands/site/createPartItemBarrels.js "$topLevelDir"` |
| `/home/dev/core/commands/newSite/barrels` | 15 | false | `[ -d "$dir" ] \\|\\| continue` |
| `/home/dev/core/commands/newSite/barrels` | 16 | false | `topLevelDir=$(basename "$dir")` |
| `/home/dev/core/commands/newSite/barrels` | 17 | false | `[ "$topLevelDir" = "sharedFallbacks" ] && continue` |
| `/home/dev/core/commands/newSite/barrels` | 18 | false | `node $home/core/commands/newSite/generateExports.js "$topLevelDir" pageParts` |
| `/home/dev/core/commands/newSite/initialize` | 4 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/initialize` | 5 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/install` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/install` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/watchForAst` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/watchForAst` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/watchForAst` | 23 | false | `--exclude "exports.jsx" \\|` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 13 | false | `case "$directory" in` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 14 | false | `"$pagePartsBase"/*)` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 16 | false | `relativeDirectory=${directory#"$pagePartsBase"/}` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 18 | false | `"$partsBase"/*)` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 20 | false | `relativeDirectory=${directory#"$partsBase"/}` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 27 | false | `if [ -n "$relativeDirectory" ]; then` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 33 | false | `case "$topLevelDirectory" in` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 39 | false | `node "$home/core/commands/newSite/generateExports.js" "$topLevelDirectory" "$target"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 40 | false | `if [ "$target" = parts ]; then` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 41 | false | `node "$home/core/commands/site/createPartItemBarrels.js" "$topLevelDirectory"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 43 | false | `node "$home/core/commands/newSite/initializeSiteBarrels.js"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 56 | false | `"$partsBase" \` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 57 | false | `"$pagePartsBase" \\|` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 59 | false | `echo "$directory$file $event"` |
| `/home/dev/core/commands/newSite/watchForDirectoryChanges` | 60 | false | `regenerateExports "$directory" "$file"` |
| `/home/dev/core/commands/open` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/open` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/open` | 7 | false | `find "$HOME" -maxdepth 1 -mindepth 1 -type d -exec test -d "{}/.git" \; -print \` |
| `/home/dev/core/commands/open` | 9 | false | `\\| jq --raw-input --slurp '{ folders: split("\n") \\| map(select(length > 0) \\| { path: . }) }' > "$workspacePath"` |
| `/home/dev/core/commands/open` | 11 | false | `"$HOME/core/commands/close"` |
| `/home/dev/core/commands/open` | 12 | false | `code --new-window "$workspacePath"` |
| `/home/dev/core/commands/panel/initialize` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/panel/initialize` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/panel/initialize` | 7 | false | `mkdir -p "$base/public"` |
| `/home/dev/core/commands/panel/initialize` | 8 | false | `if [[ ! -s "$path" ]]; then` |
| `/home/dev/core/commands/panel/initialize` | 9 | false | `printf '{}\n' > "$path"` |
| `/home/dev/core/commands/panel/install` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/panel/install` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/panel/install` | 7 | false | `cd "$home/$repo/$process"` |
| `/home/dev/core/commands/panel/watch` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/panel/watch` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/panel/watch` | 16 | false | `"$base/src" \\|` |
| `/home/dev/core/commands/panel/watch` | 18 | false | `case "$file" in` |
| `/home/dev/core/commands/panel/watch` | 20 | false | `echo "$directory$file $event"` |
| `/home/dev/core/commands/panel/watch` | 21 | false | `node "$home/core/commands/panel/generateExports.js"` |
| `/home/dev/core/commands/passless` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/passless` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/passless` | 5 | false | `if sudo rg -q "^$(whoami)" /etc/sudoers; then` |
| `/home/dev/core/commands/passless` | 6 | false | `echo "User $(whoami) is already in the sudoers file."` |
| `/home/dev/core/commands/passless` | 8 | false | `echo "$(whoami) ALL=(ALL:ALL) NOPASSWD: ALL" \\| sudo tee -a /etc/sudoers > /dev/null` |
| `/home/dev/core/commands/passless` | 9 | false | `echo "User $(whoami) has been added to the sudoers file with all privileges."` |
| `/home/dev/core/commands/publishWithoutBuild` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/publishWithoutBuild` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/publishWithoutBuild` | 5 | true | `publishWithoutBuild=true publish "$@"` |
| `/home/dev/core/commands/pushAll` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/pushAll` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/pushAll` | 8 | false | `repo=$(dirname "{}")` |
| `/home/dev/core/commands/pushAll` | 10 | false | `output=$(git -C "$repo" push 2>&1)` |
| `/home/dev/core/commands/pushAll` | 14 | false | `echo "==== ERROR: $repo ===="` |
| `/home/dev/core/commands/pushAll` | 15 | true | `echo "$output"` |
| `/home/dev/core/commands/pushAll` | 18 | false | `echo "✔ pushed: $repo"` |
| `/home/dev/core/commands/reclone` | 7 | false | `if [[ "$repoRoot" != "$repoDirectory" \\|\\| ! -d .git \\|\\| -L .git ]]; then` |
| `/home/dev/core/commands/reclone` | 14 | false | `if [[ ! "$origin" =~ $githubRemote ]]; then` |
| `/home/dev/core/commands/reclone` | 20 | false | `if [[ ! "$repo" =~ ^[[:alnum:]_][[:alnum:]_.-]*$ ]]; then` |
| `/home/dev/core/commands/reclone` | 26 | false | `cloneCommand=$(realpath -- "$cloneCommand") \\|\\| return` |
| `/home/dev/core/commands/reclone` | 27 | false | `if [[ "$cloneCommand" == "$repoDirectory/"* ]]; then` |
| `/home/dev/core/commands/reclone` | 33 | false | `rm -rf -- "$repoDirectory" \\|\\| return` |
| `/home/dev/core/commands/reclone` | 34 | false | `cloneDestination=$repoDirectory "$cloneCommand" "$org" "$repo" \\|\\| return` |
| `/home/dev/core/commands/reclone` | 35 | false | `[[ -d "$repoDirectory/.git" ]] \\|\\| return 1` |
| `/home/dev/core/commands/reclone` | 36 | false | `git -C "$repoDirectory" remote get-url origin >/dev/null \\|\\| return` |
| `/home/dev/core/commands/reclone` | 37 | false | `cd -P -- "$repoDirectory" \\|\\| return` |
| `/home/dev/core/commands/reclone` | 40 | false | `if [[ "${BASH_SOURCE[0]}" != "$0" ]]; then` |
| `/home/dev/core/commands/resetAgenticAi` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetAgenticAi` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetAgenticAi` | 6 | false | `pkill -u "$USER" -x codex 2>/dev/null` |
| `/home/dev/core/commands/resetContainerEngine` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetContainerEngine` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetContainerEngine` | 7 | false | `for connection in $(nmcli -t -f NAME,TYPE connection show \\| awk -F: '$2 == "bridge" && $1 ~ /^br-/ {print $1}'); do sudo nmcli connection delete "$connection"; done; \` |
| `/home/dev/core/commands/resetContainerEngine` | 8 | false | `for bridge in $(ip -o link show type bridge \\| awk -F': ' '$2 ~ /^br-/ {print $2}'); do sudo ip link delete "$bridge" 2>/dev/null; done; \` |
| `/home/dev/core/commands/resetProcessType` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetProcessType` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetProcessType` | 7 | false | `. "$HOME/core/scripts/logger.sh"` |
| `/home/dev/core/commands/resetProcessType` | 9 | false | `if [ -z "$processType" ]; then` |
| `/home/dev/core/commands/resetProcessType` | 10 | false | `errorAndExit "Process type is not provided"` |
| `/home/dev/core/commands/resetProcessType` | 13 | false | `sudo rm -rf "/var/tmp/$processType"` |
| `/home/dev/core/commands/resetProcessType` | 15 | false | `processType=$(echo "$processType" \\| tr '[:upper:]' '[:lower:]')` |
| `/home/dev/core/commands/resetProcessType` | 17 | false | `pascalCase="$(tr '[:lower:]' '[:upper:]' <<< "${processType:0:1}")${processType:1}"` |
| `/home/dev/core/commands/resetProcessType` | 20 | false | `-name "*$processType" \` |
| `/home/dev/core/commands/resetProcessType` | 21 | false | `-o -name "*$pascalCase" \` |
| `/home/dev/core/commands/resetRunnable` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetRunnable` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetRunnable` | 9 | false | `if [ -z "$runnable" ]; then` |
| `/home/dev/core/commands/resetRunnable` | 10 | false | `errorAndExit "Runnable is not provided"` |
| `/home/dev/core/commands/resetRunnable` | 17 | false | `tenantsPath="$HOME/$runnable/common/tenants"` |
| `/home/dev/core/commands/resetRunnable` | 19 | false | `if [ ! -f "$tenantsPath" ]; then` |
| `/home/dev/core/commands/resetRunnable` | 25 | false | `find $HOME/webServer -type f -iname "*$domain*" -delete 2>/dev/null` |
| `/home/dev/core/commands/resetRunnable` | 26 | false | `done < "$tenantsPath"` |
| `/home/dev/core/commands/resetWebServer` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/resetWebServer` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/resetWebServer` | 19 | false | `echo "Nginx test failed"` |
| `/home/dev/core/commands/runOnServer` | 4 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/runOnServer` | 5 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/runOnServer` | 17 | false | `read -r sshPort sshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/runOnServer` | 18 | false | `if [[ -z "$sshPort" \\|\\| -z "$sshUser" \\|\\| -z "$sshIp" ]]; then` |
| `/home/dev/core/commands/runOnServer` | 19 | false | `error "Failed to extract SSH parameters for $domain"` |
| `/home/dev/core/commands/runOnServer` | 26 | false | `-p "$sshPort" \` |
| `/home/dev/core/commands/runOnServer` | 27 | false | `"$sshUser@$sshIp" \` |
| `/home/dev/core/commands/runOnServer` | 28 | true | `"$@"` |
| `/home/dev/core/commands/runnables` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/runnables` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/runnables` | 9 | false | `find "$HOME" -mindepth 2 -maxdepth 2 -type d -name ".git" \\| while read gitDir; do` |
| `/home/dev/core/commands/runnables` | 10 | false | `repoDir=$(dirname "$gitDir")` |
| `/home/dev/core/commands/runnables` | 11 | false | `if [ -f "$repoDir/common/tenants" ]; then` |
| `/home/dev/core/commands/runnables` | 12 | false | `name=$(basename "$repoDir")` |
| `/home/dev/core/commands/runnables` | 13 | false | `info "$name"` |
| `/home/dev/core/commands/scanPorts` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/scanPorts` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/scanPorts` | 5 | false | `. "$HOME/core/scripts/logger.sh"` |
| `/home/dev/core/commands/scanPorts` | 7 | false | `if [ -z "$1" ]; then` |
| `/home/dev/core/commands/scanPorts` | 8 | false | `info "Usage: scanPorts <domainOrIp>"` |
| `/home/dev/core/commands/scanPorts` | 12 | false | `target="$1"` |
| `/home/dev/core/commands/scanPorts` | 13 | false | `outputDir="/tmp/scannedPorts"` |
| `/home/dev/core/commands/scanPorts` | 14 | false | `outputPath="${outputDir}/${target}"` |
| `/home/dev/core/commands/scanPorts` | 16 | false | `mkdir -p "$outputDir"` |
| `/home/dev/core/commands/scanPorts` | 18 | false | `echo "Scanning $target..."` |
| `/home/dev/core/commands/scanPorts` | 19 | false | `sudo nmap -sS -sV -p- "$target" -oA "$outputPath"` |
| `/home/dev/core/commands/scanPorts` | 21 | false | `info "Scan complete. Results saved to $outputDir"` |
| `/home/dev/core/commands/serverCopy` | 9 | false | `if [[ -z "$sourcePath" \\|\\| -z "$destinationPath" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 14 | false | `if [[ "$sourcePath" == *:* ]]; then` |
| `/home/dev/core/commands/serverCopy` | 15 | false | `remote="$sourcePath"` |
| `/home/dev/core/commands/serverCopy` | 16 | false | `localPath="$destinationPath"` |
| `/home/dev/core/commands/serverCopy` | 18 | false | `elif [[ "$destinationPath" == *:* ]]; then` |
| `/home/dev/core/commands/serverCopy` | 19 | false | `remote="$destinationPath"` |
| `/home/dev/core/commands/serverCopy` | 20 | false | `localPath="$sourcePath"` |
| `/home/dev/core/commands/serverCopy` | 23 | false | `error "Either source or destination must be remote."` |
| `/home/dev/core/commands/serverCopy` | 27 | false | `domain="${remote%%:*}"` |
| `/home/dev/core/commands/serverCopy` | 28 | false | `remotePath="${remote#*:}"` |
| `/home/dev/core/commands/serverCopy` | 30 | false | `if [[ -z "$remotePath" \\|\\| "$remotePath" == "$remote" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 31 | false | `error "Invalid remote path. Use the format domain:/path/to/file"` |
| `/home/dev/core/commands/serverCopy` | 35 | false | `read -r sshPort sshUser sshIp < <(node ~/core/scripts/extractSshParameters.js "$domain")` |
| `/home/dev/core/commands/serverCopy` | 36 | false | `copyOptions=(-o "ConnectionAttempts=${connectionAttempts:-3}" -o "ConnectTimeout=${connectionTimeoutSeconds:-15}" -o ServerAliveInterval=15 -o "ServerAliveCountMax=${serverAliveCountMax:-12}")` |
| `/home/dev/core/commands/serverCopy` | 38 | false | `if [[ -z "$sshPort" \\|\\| -z "$sshUser" \\|\\| -z "$sshIp" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 39 | false | `error "Failed to extract SSH parameters for $domain"` |
| `/home/dev/core/commands/serverCopy` | 43 | false | `if [[ "$remoteIsSource" == false && "${transferMode:-changes}" == chunks && -f "$localPath" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 44 | false | `bash "$HOME/core/scripts/transferFileChunks.sh" "$localPath" "$domain" "$remotePath"` |
| `/home/dev/core/commands/serverCopy` | 48 | false | `if [[ "$remoteIsSource" == true ]]; then` |
| `/home/dev/core/commands/serverCopy` | 50 | false | `if [[ "$remotePath" == *'*'* \\|\\| "$remotePath" == *'?'* \\|\\| "$remotePath" == *'['* ]]; then` |
| `/home/dev/core/commands/serverCopy` | 52 | false | `remoteDirectory="${remotePath%/*}"` |
| `/home/dev/core/commands/serverCopy` | 53 | false | `remotePattern="${remotePath##*/}"` |
| `/home/dev/core/commands/serverCopy` | 55 | true | `mapfile -t remoteFiles < <(ssh "${copyOptions[@]}" -p "$sshPort" "$sshUser@$sshIp" "find '$remoteDirectory' -maxdepth 1 -type f -name '$remotePattern' -printf '%f\n' \\| LC_ALL=C sort")` |
| `/home/dev/core/commands/serverCopy` | 58 | false | `error "No files found matching $remotePath"` |
| `/home/dev/core/commands/serverCopy` | 62 | false | `for remoteFile in "${remoteFiles[@]}"; do` |
| `/home/dev/core/commands/serverCopy` | 63 | false | `scp "${copyOptions[@]}" -P "$sshPort" "$sshUser@$sshIp:$remoteDirectory/$remoteFile" "$localPath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 66 | false | `elif ssh "${copyOptions[@]}" -p "$sshPort" "$sshUser@$sshIp" \` |
| `/home/dev/core/commands/serverCopy` | 67 | true | `"test -d '$remotePath'" >/dev/null 2>&1; then` |
| `/home/dev/core/commands/serverCopy` | 69 | false | `directoryName="${remotePath##*/}"` |
| `/home/dev/core/commands/serverCopy` | 70 | false | `localDirectory="$localPath/$directoryName"` |
| `/home/dev/core/commands/serverCopy` | 72 | false | `mkdir -p "$localDirectory"` |
| `/home/dev/core/commands/serverCopy` | 74 | true | `mapfile -t remoteFiles < <(ssh "${copyOptions[@]}" -p "$sshPort" "$sshUser@$sshIp" "find '$remotePath' -maxdepth 1 -type f -printf '%f\n' \\| LC_ALL=C sort")` |
| `/home/dev/core/commands/serverCopy` | 77 | false | `error "No files found in $remotePath"` |
| `/home/dev/core/commands/serverCopy` | 81 | false | `for remoteFile in "${remoteFiles[@]}"; do` |
| `/home/dev/core/commands/serverCopy` | 82 | false | `scp "${copyOptions[@]}" -P "$sshPort" "$sshUser@$sshIp:$remotePath/$remoteFile" "$localDirectory" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 87 | false | `scp "${copyOptions[@]}" -P "$sshPort" "$sshUser@$sshIp:$remotePath" "$localPath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 93 | false | `if [[ "$localPath" == *'*'* \\|\\| "$localPath" == *'?'* \\|\\| "$localPath" == *'['* ]]; then` |
| `/home/dev/core/commands/serverCopy` | 95 | false | `localDirectory="${localPath%/*}"` |
| `/home/dev/core/commands/serverCopy` | 96 | false | `localPattern="${localPath##*/}"` |
| `/home/dev/core/commands/serverCopy` | 98 | false | `mapfile -t localFiles < <(find "$localDirectory" -maxdepth 1 -type f -name "$localPattern" -printf '%f\n' \\| LC_ALL=C sort)` |
| `/home/dev/core/commands/serverCopy` | 101 | false | `error "No files found matching $localPath"` |
| `/home/dev/core/commands/serverCopy` | 105 | false | `for localFile in "${localFiles[@]}"; do` |
| `/home/dev/core/commands/serverCopy` | 106 | false | `scp "${copyOptions[@]}" -P "$sshPort" "$localDirectory/$localFile" "$sshUser@$sshIp:$remotePath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 109 | false | `elif [[ -d "$localPath" ]]; then` |
| `/home/dev/core/commands/serverCopy` | 111 | false | `directoryName="${localPath##*/}"` |
| `/home/dev/core/commands/serverCopy` | 112 | false | `remoteDirectory="$remotePath/$directoryName"` |
| `/home/dev/core/commands/serverCopy` | 114 | false | `ssh "${copyOptions[@]}" -p "$sshPort" "$sshUser@$sshIp" \` |
| `/home/dev/core/commands/serverCopy` | 115 | true | `"mkdir -p '$remoteDirectory'" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 117 | false | `mapfile -t localFiles < <(find "$localPath" -maxdepth 1 -type f -printf '%f\n' \\| LC_ALL=C sort)` |
| `/home/dev/core/commands/serverCopy` | 120 | false | `error "No files found in $localPath"` |
| `/home/dev/core/commands/serverCopy` | 124 | false | `for localFile in "${localFiles[@]}"; do` |
| `/home/dev/core/commands/serverCopy` | 125 | false | `scp "${copyOptions[@]}" -P "$sshPort" "$localPath/$localFile" "$sshUser@$sshIp:$remoteDirectory" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 130 | false | `if [[ "$3" == changes && "${transferMode:-changes}" == changes ]] && command -v rsync >/dev/null 2>&1 && "$HOME/core/commands/connect" "$domain" 'command -v rsync' >/dev/null 2>&1; then` |
| `/home/dev/core/commands/serverCopy` | 131 | false | `rsync --checksum --protect-args --stats --partial-dir=transferCache -e "$HOME/core/commands/connect $domain --transport" "$localPath" "$domain:$remotePath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopy` | 133 | false | `scp "${copyOptions[@]}" -P "$sshPort" "$localPath" "$sshUser@$sshIp:$remotePath" \\|\\| exit 1` |
| `/home/dev/core/commands/serverCopyTests` | 5 | false | `trap 'rm -r -- "$directory"' EXIT` |
| `/home/dev/core/commands/serverCopyTests` | 6 | false | `export transferTestLog="$directory/transfers"` |
| `/home/dev/core/commands/serverCopyTests` | 7 | false | `mkdir "$directory/bin"` |
| `/home/dev/core/commands/serverCopyTests` | 8 | false | `printf '%s' payload > "$directory/payload"` |
| `/home/dev/core/commands/serverCopyTests` | 9 | false | `cat > "$directory/bin/node" <<'script'` |
| `/home/dev/core/commands/serverCopyTests` | 13 | false | `cat > "$directory/bin/ssh" <<'script'` |
| `/home/dev/core/commands/serverCopyTests` | 15 | false | `if [[ -n "${transferProbeLog:-}" ]]; then` |
| `/home/dev/core/commands/serverCopyTests` | 16 | true | `printf '%s\n' "$*" >> "$transferProbeLog"` |
| `/home/dev/core/commands/serverCopyTests` | 21 | false | `cat > "$directory/bin/scp" <<'script'` |
| `/home/dev/core/commands/serverCopyTests` | 23 | false | `printf '%s\n' scp >> "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 25 | false | `cat > "$directory/bin/rsync" <<'script'` |
| `/home/dev/core/commands/serverCopyTests` | 27 | false | `printf '%s\n' rsync >> "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 29 | false | `chmod +x "$directory/bin/node" "$directory/bin/ssh" "$directory/bin/scp" "$directory/bin/rsync"` |
| `/home/dev/core/commands/serverCopyTests` | 30 | false | `export PATH="$directory/bin:$PATH"` |
| `/home/dev/core/commands/serverCopyTests` | 32 | false | `transferMode=complete "$HOME/core/commands/serverCopy" "$directory/payload" 'fixture:/tmp/payload' changes` |
| `/home/dev/core/commands/serverCopyTests` | 33 | false | `rg -q '^scp$' "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 34 | false | `if rg -q '^rsync$' "$transferTestLog"; then exit 1; fi` |
| `/home/dev/core/commands/serverCopyTests` | 35 | false | `: > "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 36 | false | `env -u transferMode "$HOME/core/commands/serverCopy" "$directory/payload" 'fixture:/tmp/payload' changes` |
| `/home/dev/core/commands/serverCopyTests` | 37 | false | `rg -q '^rsync$' "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 38 | false | `if rg -q '^scp$' "$transferTestLog"; then exit 1; fi` |
| `/home/dev/core/commands/serverCopyTests` | 39 | false | `: > "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 40 | false | `transferMode=chunks "$HOME/core/commands/serverCopy" "$directory/payload" 'fixture:/tmp/payload' changes` |
| `/home/dev/core/commands/serverCopyTests` | 41 | false | `rg -q '^scp$' "$transferTestLog"` |
| `/home/dev/core/commands/serverCopyTests` | 42 | false | `if rg -q '^rsync$' "$transferTestLog"; then exit 1; fi` |
| `/home/dev/core/commands/serverCopyTests` | 43 | false | `export transferProbeLog="$directory/probes"` |
| `/home/dev/core/commands/serverCopyTests` | 44 | false | `"$HOME/core/commands/serverCopy" 'fixture:/tmp/payload' "$directory/download"` |
| `/home/dev/core/commands/serverCopyTests` | 45 | false | `rg -q -- 'ConnectionAttempts=3.*ConnectTimeout=15.*ServerAliveInterval=15.*test -d' "$transferProbeLog"` |
| `/home/dev/core/commands/setup` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/setup` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/setup` | 10 | false | `homeDir=$(getent passwd "${SUDO_USER:-$USER}" \\| cut -d: -f6)` |
| `/home/dev/core/commands/setup` | 11 | false | `setupDev="$homeDir/core/setupDev"` |
| `/home/dev/core/commands/setup` | 12 | false | `scripts="$homeDir/core/scripts"` |
| `/home/dev/core/commands/setup` | 18 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/commands/setup` | 23 | false | `if [[ -z "$gitEmail" ]]; then` |
| `/home/dev/core/commands/setup` | 30 | false | `if [[ -z "$gitName" ]]; then` |
| `/home/dev/core/commands/setup` | 40 | false | `info "running setup ..."` |
| `/home/dev/core/commands/setup` | 42 | false | `runSetupStep developmentSetup "$setupDev/setup"` |
| `/home/dev/core/commands/setup` | 44 | false | `runSetupStep installHooks node "$homeDir/core/hooks/installHooks.js"` |
| `/home/dev/core/commands/setup` | 45 | false | `runSetupStep installCommands node "$homeDir/core/commands/installCommands.js"` |
| `/home/dev/core/commands/setup` | 46 | false | `runSetupStep setVcsIgnores node "$homeDir/core/scripts/setVcsIgnores.js"` |
| `/home/dev/core/commands/setup` | 47 | false | `runSetupStep configGit node "$homeDir/core/commands/configGit"` |
| `/home/dev/core/commands/setup` | 49 | false | `runSetupStep configureHosts bash "$scripts/configureHosts.sh"` |
| `/home/dev/core/commands/setup` | 51 | false | `runSetupStep policyDependencies "$setupDev/policyDependencies"` |
| `/home/dev/core/commands/setup` | 53 | false | `runSetupStep configIde node "$homeDir/core/commands/configIde"` |
| `/home/dev/core/commands/setup` | 54 | false | `runSetupStep configBrowser node "$homeDir/core/commands/configBrowser"` |
| `/home/dev/core/commands/setup` | 55 | false | `runSetupStep configAi node "$homeDir/core/commands/configAi"` |
| `/home/dev/core/commands/setup` | 56 | false | `runSetupStep configAgent node "$homeDir/core/commands/configAgent"` |
| `/home/dev/core/commands/setup` | 57 | false | `runSetupStep enforce node "$homeDir/core/commands/enforce"` |
| `/home/dev/core/commands/site/barrels` | 4 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/barrels` | 5 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/barrels` | 11 | false | `[ -d "$dir" ] \\|\\| continue` |
| `/home/dev/core/commands/site/barrels` | 12 | false | `topLevelDir=$(basename "$dir")` |
| `/home/dev/core/commands/site/barrels` | 13 | false | `node $home/core/commands/site/generateExports.js "$topLevelDir" parts` |
| `/home/dev/core/commands/site/barrels` | 14 | false | `node $home/core/commands/site/createPartItemBarrels.js "$topLevelDir"` |
| `/home/dev/core/commands/site/barrels` | 17 | false | `[ -d "$dir" ] \\|\\| continue` |
| `/home/dev/core/commands/site/barrels` | 18 | false | `topLevelDir=$(basename "$dir")` |
| `/home/dev/core/commands/site/barrels` | 19 | false | `[ "$topLevelDir" = "sharedFallbacks" ] && continue` |
| `/home/dev/core/commands/site/barrels` | 20 | false | `node $home/core/commands/site/generateExports.js "$topLevelDir" pageParts` |
| `/home/dev/core/commands/site/barrels` | 22 | false | `node "$base/loaderProvider.js"` |
| `/home/dev/core/commands/site/barrels` | 23 | false | `node --input-type=module -e "import('$base/emptyDashboardProvider.js').then(({ default: provide }) => provide([]))"` |
| `/home/dev/core/commands/site/initialize` | 4 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/initialize` | 5 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/install` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/install` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/install` | 7 | false | `cd "$home/$repo/$process"` |
| `/home/dev/core/commands/site/watchForAst` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/watchForAst` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/watchForAst` | 5 | false | `. "$home/core/scripts/logger.sh"` |
| `/home/dev/core/commands/site/watchForAst` | 25 | false | `--exclude "exports.jsx" \\|` |
| `/home/dev/core/commands/site/watchForAst` | 30 | false | `info "$file" "$event"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 13 | false | `case "$directory" in` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 14 | false | `"$pagePartsBase"/*)` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 16 | false | `relativeDirectory=${directory#"$pagePartsBase"/}` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 18 | false | `"$partsBase"/*)` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 20 | false | `relativeDirectory=${directory#"$partsBase"/}` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 27 | false | `if [ -n "$relativeDirectory" ]; then` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 33 | false | `case "$topLevelDirectory" in` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 39 | false | `node "$home/core/commands/site/generateExports.js" "$topLevelDirectory" "$target"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 40 | false | `if [ "$target" = parts ]; then` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 41 | false | `node "$home/core/commands/site/createPartItemBarrels.js" "$topLevelDirectory"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 43 | false | `node "$home/core/commands/site/initializeSiteBarrels.js"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 56 | false | `"$partsBase" \` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 57 | false | `"$pagePartsBase" \\|` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 59 | false | `echo "$directory$file $event"` |
| `/home/dev/core/commands/site/watchForDirectoryChanges` | 60 | false | `regenerateExports "$directory" "$file"` |
| `/home/dev/core/commands/size` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/size` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/speed` | 3 | true | `exec speedtest "$@"` |
| `/home/dev/core/commands/speedTests` | 5 | false | `commandDirectory="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"` |
| `/home/dev/core/commands/speedTests` | 6 | false | `testDirectory="$(mktemp -d /tmp/speedTests.XXXXXX)"` |
| `/home/dev/core/commands/speedTests` | 7 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/commands/speedTests` | 9 | false | `cat > "$testDirectory/speedtest" <<'EOF'` |
| `/home/dev/core/commands/speedTests` | 11 | true | `printf '%s\n' "$@"` |
| `/home/dev/core/commands/speedTests` | 14 | false | `chmod +x "$testDirectory/speedtest"` |
| `/home/dev/core/commands/speedTests` | 17 | true | `output="$(PATH="$testDirectory:$PATH" "$commandDirectory/speed" --server-id 'server value')" \\|\\| status=$?` |
| `/home/dev/core/commands/speedTests` | 18 | false | `[[ "$status" == 7 ]]` |
| `/home/dev/core/commands/speedTests` | 19 | true | `[[ "$output" == $'--server-id\nserver value' ]]` |
| `/home/dev/core/commands/tests` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/tests` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/tests` | 5 | true | `exec node "$(dirname "$(realpath "${BASH_SOURCE[0]}")")/../scripts/runProcessTests.js" "$@"` |
| `/home/dev/core/commands/transferCertificate` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/transferCertificate` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/transferCertificate` | 7 | false | `. "$HOME/core/scripts/logger.sh"` |
| `/home/dev/core/commands/transferCertificate` | 9 | false | `if [ "$#" -ne 5 ]; then` |
| `/home/dev/core/commands/transferCertificate` | 10 | false | `error "Usage: transferCertificate <domain> <sourceHost> <sourcePort> <destinationHost> <destinationPort>"` |
| `/home/dev/core/commands/transferCertificate` | 14 | false | `domain="$1"` |
| `/home/dev/core/commands/transferCertificate` | 15 | false | `sourceHost="$2"` |
| `/home/dev/core/commands/transferCertificate` | 16 | false | `sourcePort="$3"` |
| `/home/dev/core/commands/transferCertificate` | 17 | false | `destinationHost="$4"` |
| `/home/dev/core/commands/transferCertificate` | 18 | false | `destinationPort="$5"` |
| `/home/dev/core/commands/transferCertificate` | 20 | false | `sourceTarget="root@$sourceHost"` |
| `/home/dev/core/commands/transferCertificate` | 21 | false | `destinationTarget="root@$destinationHost"` |
| `/home/dev/core/commands/transferCertificate` | 22 | false | `sourceLivePath="/etc/letsencrypt/live/$domain"` |
| `/home/dev/core/commands/transferCertificate` | 23 | false | `destinationLivePath="/etc/letsencrypt/live/$domain"` |
| `/home/dev/core/commands/transferCertificate` | 24 | false | `destinationArchivePath="/etc/letsencrypt/archive/$domain"` |
| `/home/dev/core/commands/transferCertificate` | 25 | false | `localTempPath="$(mktemp -d)"` |
| `/home/dev/core/commands/transferCertificate` | 26 | false | `destinationTempPath="/tmp/transferCertificate-$domain-$$"` |
| `/home/dev/core/commands/transferCertificate` | 29 | false | `sourceSsh=(ssh -p "$sourcePort")` |
| `/home/dev/core/commands/transferCertificate` | 30 | false | `sourceScp=(scp -P "$sourcePort")` |
| `/home/dev/core/commands/transferCertificate` | 31 | false | `destinationSsh=(ssh -p "$destinationPort")` |
| `/home/dev/core/commands/transferCertificate` | 32 | false | `destinationScp=(scp -P "$destinationPort")` |
| `/home/dev/core/commands/transferCertificate` | 36 | false | `rm -rf "$localTempPath"` |
| `/home/dev/core/commands/transferCertificate` | 38 | false | `if [ "$destinationTempCreated" = true ]; then` |
| `/home/dev/core/commands/transferCertificate` | 39 | true | `"${destinationSsh[@]}" "$destinationTarget" "rm -rf '$destinationTempPath'" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/core/commands/transferCertificate` | 47 | false | `local file="$1"` |
| `/home/dev/core/commands/transferCertificate` | 48 | true | `"${sourceSsh[@]}" "$sourceTarget" "readlink -f '$sourceLivePath/$file'"` |
| `/home/dev/core/commands/transferCertificate` | 51 | false | `sourceCertFile="$(resolveSourceFile cert.pem)"` |
| `/home/dev/core/commands/transferCertificate` | 52 | false | `sourceChainFile="$(resolveSourceFile chain.pem)"` |
| `/home/dev/core/commands/transferCertificate` | 53 | false | `sourceFullchainFile="$(resolveSourceFile fullchain.pem)"` |
| `/home/dev/core/commands/transferCertificate` | 54 | false | `sourcePrivkeyFile="$(resolveSourceFile privkey.pem)"` |
| `/home/dev/core/commands/transferCertificate` | 56 | false | `info "Certificate transfer"` |
| `/home/dev/core/commands/transferCertificate` | 57 | false | `info "Domain: $domain"` |
| `/home/dev/core/commands/transferCertificate` | 58 | false | `info "Source: $sourceHost:$sourcePort"` |
| `/home/dev/core/commands/transferCertificate` | 59 | false | `info "Destination: $destinationHost:$destinationPort"` |
| `/home/dev/core/commands/transferCertificate` | 62 | false | `"${sourceSsh[@]}" "$sourceTarget" "` |
| `/home/dev/core/commands/transferCertificate` | 67 | false | `"` |
| `/home/dev/core/commands/transferCertificate` | 69 | false | `info "Downloading certificate from source server"` |
| `/home/dev/core/commands/transferCertificate` | 70 | false | `"${sourceScp[@]}" "$sourceTarget:$sourceCertFile" "$localTempPath/cert.pem"` |
| `/home/dev/core/commands/transferCertificate` | 71 | false | `"${sourceScp[@]}" "$sourceTarget:$sourceChainFile" "$localTempPath/chain.pem"` |
| `/home/dev/core/commands/transferCertificate` | 72 | false | `"${sourceScp[@]}" "$sourceTarget:$sourceFullchainFile" "$localTempPath/fullchain.pem"` |
| `/home/dev/core/commands/transferCertificate` | 73 | false | `"${sourceScp[@]}" "$sourceTarget:$sourcePrivkeyFile" "$localTempPath/privkey.pem"` |
| `/home/dev/core/commands/transferCertificate` | 74 | false | `success "Certificate downloaded"` |
| `/home/dev/core/commands/transferCertificate` | 77 | false | `info "Uploading certificate to destination server"` |
| `/home/dev/core/commands/transferCertificate` | 78 | true | `"${destinationSsh[@]}" "$destinationTarget" "mkdir -p '$destinationTempPath' && chmod 700 '$destinationTempPath'"` |
| `/home/dev/core/commands/transferCertificate` | 80 | false | `"${destinationScp[@]}" "$localTempPath/cert.pem" "$destinationTarget:$destinationTempPath/cert.pem"` |
| `/home/dev/core/commands/transferCertificate` | 81 | false | `"${destinationScp[@]}" "$localTempPath/chain.pem" "$destinationTarget:$destinationTempPath/chain.pem"` |
| `/home/dev/core/commands/transferCertificate` | 82 | false | `"${destinationScp[@]}" "$localTempPath/fullchain.pem" "$destinationTarget:$destinationTempPath/fullchain.pem"` |
| `/home/dev/core/commands/transferCertificate` | 83 | false | `"${destinationScp[@]}" "$localTempPath/privkey.pem" "$destinationTarget:$destinationTempPath/privkey.pem"` |
| `/home/dev/core/commands/transferCertificate` | 84 | false | `success "Certificate uploaded"` |
| `/home/dev/core/commands/transferCertificate` | 87 | false | `info "Installing certificate on destination server"` |
| `/home/dev/core/commands/transferCertificate` | 88 | false | `"${destinationSsh[@]}" "$destinationTarget" "` |
| `/home/dev/core/commands/transferCertificate` | 104 | false | `"` |
| `/home/dev/core/commands/transferCertificate` | 107 | false | `success "Certificate transferred for $domain"` |
| `/home/dev/core/commands/up` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/up` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/up` | 6 | false | `exec watch --interval 2 --no-title --no-wrap --exec "$(readlink -f "$0")" --once` |
| `/home/dev/core/commands/update` | 5 | false | `homeDir=$(getent passwd "${SUDO_USER:-$USER}" \\| cut -d: -f6)` |
| `/home/dev/core/commands/update` | 6 | false | `. "$homeDir/core/scripts/logger.sh"` |
| `/home/dev/core/commands/update` | 8 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/update` | 9 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/update` | 18 | false | `if ! scripts="$homeDir/core/scripts" "$homeDir/core/setupDev/compass" update; then` |
| `/home/dev/core/commands/updateDeps` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/core/commands/updateDeps` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/core/commands/updateDeps` | 7 | false | `basePath="$HOME"` |
| `/home/dev/core/commands/updateDeps` | 8 | false | `tempDir="/tmp/temp"` |
| `/home/dev/core/commands/updateDeps` | 9 | false | `repos=("api" "panel" "site" "newSite" "core" "policies")` |
| `/home/dev/core/commands/updateDeps` | 11 | false | `mkdir -p "$tempDir"` |
| `/home/dev/core/commands/updateDeps` | 12 | false | `cd "$tempDir"` |
| `/home/dev/core/commands/updateDeps` | 14 | false | `for repoName in "${repos[@]}"; do` |
| `/home/dev/core/commands/updateDeps` | 15 | false | `echo "---- Processing $repoName ----"` |
| `/home/dev/core/commands/updateDeps` | 17 | false | `if ! test -d "$basePath/$repoName"; then` |
| `/home/dev/core/commands/updateDeps` | 18 | false | `clone holizm "$repoName"` |
| `/home/dev/core/commands/updateDeps` | 21 | false | `if ! test -f "$basePath/$repoName/package.json"; then` |
| `/home/dev/core/commands/updateDeps` | 22 | false | `echo "Missing package.json in $basePath/$repoName" >&2` |
| `/home/dev/core/commands/updateDeps` | 28 | false | `cp "$basePath/$repoName/package.json" .` |
| `/home/dev/core/commands/updateDeps` | 32 | false | `cp package.json "$basePath/$repoName/package.json"` |
| `/home/dev/core/commands/updateDeps` | 34 | false | `cd "$basePath/$repoName"` |
| `/home/dev/core/commands/updateDeps` | 39 | false | `git commit -m "update dependencies"` |
| `/home/dev/core/commands/updateDeps` | 42 | false | `echo "No changes to commit for $repoName"` |
| `/home/dev/core/commands/updateDeps` | 45 | false | `cd "$tempDir"` |
| `/home/dev/core/commands/updateDeps` | 47 | false | `echo "---- Done $repoName ----"` |
| `/home/dev/core/commands/updateDeps` | 50 | false | `echo "All repos updated."` |
| `/home/dev/core/commands/updateTests` | 4 | false | `commandPath=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/update` |
| `/home/dev/core/commands/updateTests` | 6 | false | `trap 'rm -rf "$testDirectory"' EXIT` |
| `/home/dev/core/commands/updateTests` | 8 | false | `mkdir -p "$testDirectory/core/scripts" "$testDirectory/core/setupDev"` |
| `/home/dev/core/commands/updateTests` | 9 | false | `touch "$testDirectory/core/scripts/logger.sh"` |
| `/home/dev/core/commands/updateTests` | 10 | false | `printf '%s\n' '#!/usr/bin/env bash' 'echo compass >> "$testDirectory/calls"' 'exit "$compassStatus"' > "$testDirectory/core/setupDev/compass"` |
| `/home/dev/core/commands/updateTests` | 11 | false | `chmod +x "$testDirectory/core/setupDev/compass"` |
| `/home/dev/core/commands/updateTests` | 14 | false | `printf 'dev:x:1000:1000::%s:/bin/bash\n' "$testDirectory"` |
| `/home/dev/core/commands/updateTests` | 22 | true | `printf '%s\n' "$*" >> "$testDirectory/warnings"` |
| `/home/dev/core/commands/updateTests` | 26 | true | `printf '%s\n' "$*" >> "$testDirectory/calls"` |
| `/home/dev/core/commands/updateTests` | 27 | true | `if [[ "$*" == 'apt update -o APT::Update::Error-Mode=any' ]]; then` |
| `/home/dev/core/commands/updateTests` | 28 | false | `return "$refreshStatus"` |
| `/home/dev/core/commands/updateTests` | 30 | true | `if [[ "$*" == 'apt-get -y --no-remove --fix-broken install' ]]; then` |
| `/home/dev/core/commands/updateTests` | 31 | false | `return "$repairStatus"` |
| `/home/dev/core/commands/updateTests` | 33 | true | `if [[ "$*" == 'apt full-upgrade -y --fix-missing' ]]; then` |
| `/home/dev/core/commands/updateTests` | 34 | false | `return "$upgradeStatus"` |
| `/home/dev/core/commands/updateTests` | 43 | false | `: > "$testDirectory/calls"` |
| `/home/dev/core/commands/updateTests` | 44 | false | `: > "$testDirectory/warnings"` |
| `/home/dev/core/commands/updateTests` | 45 | false | `bash "$commandPath"` |
| `/home/dev/core/commands/updateTests` | 46 | false | `[[ "$(cat "$testDirectory/calls")" == "$expected" ]]` |
| `/home/dev/core/commands/updateTests` | 47 | false | `[[ "$(wc -l < "$testDirectory/warnings")" -eq "$1" ]]` |
| `/home/dev/core/pushHooks/pre-push` | 8 | false | `rm -f -- "$paths"` |
| `/home/dev/core/pushHooks/pre-push` | 13 | false | `if [[ -z "$localRef" \\|\\| "$localObject" =~ ^0+$ ]]; then` |
| `/home/dev/core/pushHooks/pre-push` | 17 | false | `range=("$localObject")` |
| `/home/dev/core/pushHooks/pre-push` | 18 | false | `if [[ ! "$remoteObject" =~ ^0+$ ]]; then` |
| `/home/dev/core/pushHooks/pre-push` | 19 | false | `if ! git cat-file -e "$remoteObject" 2>/dev/null; then` |
| `/home/dev/core/pushHooks/pre-push` | 20 | false | `git fetch --no-tags --no-write-fetch-head "$2" "$remoteObject"` |
| `/home/dev/core/pushHooks/pre-push` | 22 | false | `range+=("^$remoteObject")` |
| `/home/dev/core/pushHooks/pre-push` | 26 | false | `"${range[@]}" -- ':(glob)**/policies' > "$paths"` |
| `/home/dev/core/pushHooks/pre-push` | 28 | false | `if [[ "${file##*/}" == policies ]]; then` |
| `/home/dev/core/pushHooks/pre-push` | 29 | false | `printf 'Outgoing commits for %s contain a local policies file: %q\n' "$remoteRef" "$file" >&2` |
| `/home/dev/core/pushHooks/pre-push` | 32 | false | `done < "$paths"` |
| `/home/dev/core/pushHooks/pre-push` | 33 | false | `done <<< "$updates"` |
| `/home/dev/core/pushHooks/pre-push` | 35 | false | `if [[ -x "$platformOriginalPushHook" ]]; then` |
| `/home/dev/core/pushHooks/pre-push` | 36 | true | `printf '%s\n' "$updates" \\| "$platformOriginalPushHook" "$@"` |
| `/home/dev/core/scripts/apiBarrelDirectories.sh` | 1 | false | `nodeModules="$containerHome/$repo/$process/node_modules"` |
| `/home/dev/core/scripts/apiBarrelDirectories.sh` | 2 | false | `directories=$(find "$nodeModules" -mindepth 2 -maxdepth 2 -type f -name part -printf '%h\n' \\| sed "s\\|^$nodeModules/\\|\\|" \\| sort -u)` |
| `/home/dev/core/scripts/apiBarrelDirectories.sh` | 3 | false | `export directories=$(printf '%s\n' core "$directories" \\| sort -u)` |
| `/home/dev/core/scripts/clearKeepingLastCommand.sh` | 8 | true | `printf ' %q' "$@"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 3 | false | `export clearCommandScript="${BASH_SOURCE[0]%/*}/clearKeepingLastCommand.sh"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 4 | false | `. "$clearCommandScript"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 10 | false | `. "$clearCommandScript"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 11 | true | `clearKeepingLastCommand check "two words" "\$value"` |
| `/home/dev/core/scripts/clearKeepingLastCommandTests.sh` | 17 | false | `. "$clearCommandScript"` |
| `/home/dev/core/scripts/configurePackageRepository` | 4 | false | `repositoryName="$1"` |
| `/home/dev/core/scripts/configurePackageRepository` | 5 | false | `keyPath="$2"` |
| `/home/dev/core/scripts/configurePackageRepository` | 6 | false | `repositoryPath="$3"` |
| `/home/dev/core/scripts/configurePackageRepository` | 7 | false | `suite="$4"` |
| `/home/dev/core/scripts/configurePackageRepository` | 8 | false | `components="$5"` |
| `/home/dev/core/scripts/configurePackageRepository` | 11 | false | `trap 'rm -rf -- "$downloadDirectory"' EXIT` |
| `/home/dev/core/scripts/configurePackageRepository` | 14 | false | `sourcePath="/etc/apt/sources.list.d/$repositoryName.sources"` |
| `/home/dev/core/scripts/configurePackageRepository` | 15 | false | `keyringPath="/usr/share/keyrings/$repositoryName.gpg"` |
| `/home/dev/core/scripts/configurePackageRepository` | 17 | true | `for candidate in "$@" "$@" "$@"; do` |
| `/home/dev/core/scripts/configurePackageRepository` | 18 | false | `cat > "$downloadDirectory/source" <<SOURCE` |
| `/home/dev/core/scripts/configurePackageRepository` | 26 | false | `if cmp -s "$downloadDirectory/source" "$sourcePath" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 27 | false | `&& gpg --batch --show-keys "$keyringPath" >/dev/null 2>&1; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 28 | false | `repositoryBase="$candidate"` |
| `/home/dev/core/scripts/configurePackageRepository` | 32 | false | `if curl -fsSL --connect-timeout 10 --max-time 30 "$candidate/$keyPath" -o "$downloadDirectory/key.asc" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 33 | false | `&& gpg --batch --yes --dearmor --output "$downloadDirectory/key.gpg" "$downloadDirectory/key.asc" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 35 | false | `if curl -fsSL --connect-timeout 10 --max-time 30 "$candidate/$repositoryPath/dists/$suite/InRelease" -o "$downloadDirectory/InRelease"; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 36 | false | `gpgv --keyring "$downloadDirectory/key.gpg" "$downloadDirectory/InRelease"` |
| `/home/dev/core/scripts/configurePackageRepository` | 38 | false | `curl -fsSL --connect-timeout 10 --max-time 30 "$candidate/$repositoryPath/dists/$suite/Release" -o "$downloadDirectory/Release" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 39 | false | `&& curl -fsSL --connect-timeout 10 --max-time 30 "$candidate/$repositoryPath/dists/$suite/Release.gpg" -o "$downloadDirectory/Release.gpg" \` |
| `/home/dev/core/scripts/configurePackageRepository` | 40 | false | `&& gpgv --keyring "$downloadDirectory/key.gpg" "$downloadDirectory/Release.gpg" "$downloadDirectory/Release"` |
| `/home/dev/core/scripts/configurePackageRepository` | 43 | false | `repositoryBase="$candidate"` |
| `/home/dev/core/scripts/configurePackageRepository` | 48 | false | `if [[ -z "$repositoryBase" ]]; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 49 | false | `printf 'Could not verify the %s signing key and repository index.\n' "$repositoryName" >&2` |
| `/home/dev/core/scripts/configurePackageRepository` | 52 | false | `if [[ "$repositoryReady" == false ]]; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 53 | false | `if ! cmp -s "$downloadDirectory/key.gpg" "$keyringPath"; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 54 | false | `sudo install -o root -g root -m 644 "$downloadDirectory/key.gpg" "$keyringPath"` |
| `/home/dev/core/scripts/configurePackageRepository` | 56 | false | `if ! cmp -s "$downloadDirectory/source" "$sourcePath"; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 57 | false | `sudo install -o root -g root -m 644 "$downloadDirectory/source" "$sourcePath"` |
| `/home/dev/core/scripts/configurePackageRepository` | 60 | false | `case "$repositoryName" in` |
| `/home/dev/core/scripts/configurePackageRepository` | 65 | false | `if [[ "$repositoryReady" == true ]]; then` |
| `/home/dev/core/scripts/configurePackageRepository` | 68 | false | `sudo apt-get -o "Dir::Etc::sourcelist=$sourcePath" -o Dir::Etc::sourceparts=- \` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 4 | false | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/configurePackageRepository` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 6 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 7 | false | `mkdir "$testDirectory/bin" "$testDirectory/temp" "$testDirectory/sources" "$testDirectory/keyrings"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 8 | false | `sed -e "s\\|/etc/apt/sources.list.d\\|$testDirectory/sources\\|g" \` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 9 | false | `-e "s\\|/usr/share/keyrings\\|$testDirectory/keyrings\\|g" "$sourcePath" > "$testDirectory/configure"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 10 | false | `cat > "$testDirectory/bin/curl" <<'SCRIPT'` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 13 | false | `if [[ ${FAIL_FIRST:-} == true && ! -e "$INSTALL_LOG.firstFailure" ]]; then` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 14 | false | `touch "$INSTALL_LOG.firstFailure"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 19 | false | `printf '%s\n' "${6#https://*/}" > "$8"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 21 | false | `cat > "$testDirectory/bin/gpg" <<'SCRIPT'` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 28 | false | `cp "$6" "$5"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 30 | false | `cat > "$testDirectory/bin/gpgv" <<'SCRIPT'` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 34 | false | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 36 | true | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 40 | false | `install -m 644 "${@: -2}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 42 | true | `"$@"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 45 | false | `chmod +x "$testDirectory/bin/"*` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 46 | false | `export TMPDIR="$testDirectory/temp" INSTALL_LOG="$testDirectory/log"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 47 | false | `export PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 49 | false | `bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 50 | false | `rg -q '^URIs: https://pmc-geofence.trafficmanager.net/repos/code$' "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 51 | false | `rg -q 'APT::Update::Error-Mode=any update$' "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 52 | false | `rg -q 'Dir::Etc::sourceparts=-' "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 53 | false | `[[ -z $(ls -A "$TMPDIR") ]]` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 54 | false | `cp "$testDirectory/sources/vsCode.sources" "$testDirectory/expected"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 55 | false | `: > "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 56 | false | `FAIL_DOWNLOAD=true bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 57 | false | `if rg -q '^(install\\|apt-get) ' "$INSTALL_LOG"; then exit 1; fi` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 58 | false | `rm "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 59 | false | `FAIL_FIRST=true bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 60 | false | `[[ -f "$INSTALL_LOG.firstFailure" ]]` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 61 | false | `rm "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 62 | false | `FAIL_INLINE=true bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 63 | false | `rm "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 64 | false | `bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 65 | false | `cmp "$testDirectory/expected" "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 66 | false | `: > "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 67 | false | `bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 68 | false | `if rg -q '^install ' "$INSTALL_LOG"; then exit 1; fi` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 69 | false | `cmp "$testDirectory/expected" "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 70 | false | `sed -i 's/Suites: stable/Suites: outdated/' "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 71 | false | `cp "$testDirectory/sources/vsCode.sources" "$testDirectory/expected"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 73 | false | `: > "$INSTALL_LOG"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 74 | false | `if env "$failure=true" bash "$testDirectory/configure" "${arguments[@]}"; then exit 1; fi` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 75 | false | `[[ ! -s "$INSTALL_LOG" && -z $(ls -A "$TMPDIR") ]]` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 76 | false | `cmp "$testDirectory/expected" "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 78 | false | `PRIMARY_AVAILABLE=true bash "$testDirectory/configure" "${arguments[@]}"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 79 | false | `rg -q '^URIs: https://packages.microsoft.com/repos/code$' "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 80 | false | `sed -i 's/Suites: stable/Suites: outdated/' "$testDirectory/sources/vsCode.sources"` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 81 | false | `if FAIL_UPDATE=true bash "$testDirectory/configure" "${arguments[@]}"; then exit 1; fi` |
| `/home/dev/core/scripts/configurePackageRepositoryTests` | 82 | false | `[[ -z $(ls -A "$TMPDIR") ]]` |
| `/home/dev/core/scripts/initializeApiBarrels.sh` | 1 | false | `. "$home/core/scripts/apiBarrelDirectories.sh"` |
| `/home/dev/core/scripts/initializeApiBarrels.sh` | 2 | false | `node "$home/core/commands/api/generateExports.js" $directories \\|\\| exit $?` |
| `/home/dev/core/scripts/initializeApiBarrels.sh` | 3 | false | `node "$home/core/commands/api/generatePackageJsonFiles.js" $directories \\|\\| exit $?` |
| `/home/dev/core/scripts/initializeApiBarrels.sh` | 4 | false | `node "$home/core/commands/api/generateBusinessExports.js" $directories \\|\\| exit $?` |
| `/home/dev/core/scripts/installer.sh` | 3 | false | `homeDir=$(getent passwd "${SUDO_USER:-$USER}" \\| cut -d: -f6)` |
| `/home/dev/core/scripts/installer.sh` | 5 | false | `. "$homeDir/core/scripts/logger.sh"` |
| `/home/dev/core/scripts/installer.sh` | 8 | false | `local commandName="$1"` |
| `/home/dev/core/scripts/installer.sh` | 9 | false | `local packageOrFunction="${2:-}"` |
| `/home/dev/core/scripts/installer.sh` | 11 | false | `if command -v "$commandName" &>/dev/null; then` |
| `/home/dev/core/scripts/installer.sh` | 12 | false | `success "$commandName $checkMark"` |
| `/home/dev/core/scripts/installer.sh` | 16 | false | `info "installing $commandName ..."` |
| `/home/dev/core/scripts/installer.sh` | 18 | false | `if [[ -n "$packageOrFunction" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 19 | false | `if declare -f "$packageOrFunction" &>/dev/null; then` |
| `/home/dev/core/scripts/installer.sh` | 20 | false | `"$packageOrFunction" \\|\\| return $?` |
| `/home/dev/core/scripts/installer.sh` | 22 | false | `if ! sudo apt-get install -y "$packageOrFunction"; then` |
| `/home/dev/core/scripts/installer.sh` | 23 | false | `error "failed to install $commandName"` |
| `/home/dev/core/scripts/installer.sh` | 28 | false | `if ! sudo apt-get install -y "$commandName"; then` |
| `/home/dev/core/scripts/installer.sh` | 29 | false | `error "failed to install $commandName"` |
| `/home/dev/core/scripts/installer.sh` | 34 | false | `if ! command -v "$commandName" &>/dev/null; then` |
| `/home/dev/core/scripts/installer.sh` | 35 | false | `error "$commandName is unavailable after installation"` |
| `/home/dev/core/scripts/installer.sh` | 39 | false | `success "installed $commandName"` |
| `/home/dev/core/scripts/installer.sh` | 45 | false | `local label="$1"` |
| `/home/dev/core/scripts/installer.sh` | 48 | false | `if [[ "$label" == developmentSetup \\|\\| "${1:-}" == --interactive ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 49 | false | `[[ "${1:-}" != --interactive ]] \\|\\| shift` |
| `/home/dev/core/scripts/installer.sh` | 50 | true | `"$@" \\|\\| setupFailures=$((setupFailures + 1))` |
| `/home/dev/core/scripts/installer.sh` | 55 | true | `if ( set -e; "$@" ) >"$output" 2>&1; then` |
| `/home/dev/core/scripts/installer.sh` | 57 | true | `rg '^Disabled ' "$output" \\|\\| true` |
| `/home/dev/core/scripts/installer.sh` | 59 | true | `rm -f "$output"` |
| `/home/dev/core/scripts/installer.sh` | 60 | false | `success "$label $checkMark"` |
| `/home/dev/core/scripts/installer.sh` | 65 | true | `cat "$output" >&2` |
| `/home/dev/core/scripts/installer.sh` | 66 | true | `rm -f "$output"` |
| `/home/dev/core/scripts/installer.sh` | 67 | false | `error "$label failed (exit $status); continuing setup."` |
| `/home/dev/core/scripts/installer.sh` | 73 | false | `local commandName="$1"` |
| `/home/dev/core/scripts/installer.sh` | 74 | false | `local installedVersionProvider="$2"` |
| `/home/dev/core/scripts/installer.sh` | 75 | false | `local latestVersionProvider="$3"` |
| `/home/dev/core/scripts/installer.sh` | 76 | false | `local installerName="$4"` |
| `/home/dev/core/scripts/installer.sh` | 81 | false | `installedVersion=$("$installedVersionProvider")` |
| `/home/dev/core/scripts/installer.sh` | 82 | false | `latestVersion=$("$latestVersionProvider")` |
| `/home/dev/core/scripts/installer.sh` | 84 | false | `if [[ -z "$latestVersion" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 85 | false | `errorAndExit "failed to resolve the latest $commandName LTS version"` |
| `/home/dev/core/scripts/installer.sh` | 88 | false | `if [[ "$installedVersion" == "$latestVersion" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 89 | false | `success "$commandName $installedVersion is the latest LTS $checkMark"` |
| `/home/dev/core/scripts/installer.sh` | 93 | false | `if [[ -n "$installedVersion" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 94 | false | `info "updating $commandName from $installedVersion to LTS $latestVersion ..."` |
| `/home/dev/core/scripts/installer.sh` | 96 | false | `info "installing $commandName LTS $latestVersion ..."` |
| `/home/dev/core/scripts/installer.sh` | 99 | false | `"$installerName" \\|\\| errorAndExit "failed to install $commandName LTS $latestVersion"` |
| `/home/dev/core/scripts/installer.sh` | 100 | false | `updatedVersion=$("$installedVersionProvider")` |
| `/home/dev/core/scripts/installer.sh` | 102 | false | `if [[ "$updatedVersion" != "$latestVersion" ]]; then` |
| `/home/dev/core/scripts/installer.sh` | 103 | false | `errorAndExit "$commandName LTS $latestVersion was requested, but $updatedVersion is installed"` |
| `/home/dev/core/scripts/installer.sh` | 106 | false | `success "installed $commandName LTS $updatedVersion"` |
| `/home/dev/core/scripts/logger.sh` | 4 | false | `if [[ -t 1 && -n "${TERM:-}" ]]; then` |
| `/home/dev/core/scripts/logger.sh` | 12 | true | `colorRed=""` |
| `/home/dev/core/scripts/logger.sh` | 13 | true | `colorGreen=""` |
| `/home/dev/core/scripts/logger.sh` | 14 | true | `colorCyan=""` |
| `/home/dev/core/scripts/logger.sh` | 15 | true | `colorYellow=""` |
| `/home/dev/core/scripts/logger.sh` | 16 | false | `colorMagenta=""` |
| `/home/dev/core/scripts/logger.sh` | 17 | false | `colorReset=""` |
| `/home/dev/core/scripts/logger.sh` | 22 | true | `success() { printf "${colorGreen}%s${colorReset}\n" "$*"; }` |
| `/home/dev/core/scripts/logger.sh` | 23 | true | `info() { printf "${colorCyan}%s${colorReset}\n" "$*"; }` |
| `/home/dev/core/scripts/logger.sh` | 24 | true | `warning() { printf "${colorYellow}%s${colorReset}\n" "$*"; }` |
| `/home/dev/core/scripts/logger.sh` | 25 | true | `error() { printf "${colorRed}%s${colorReset}\n" "$*" >&2; }` |
| `/home/dev/core/scripts/logger.sh` | 26 | false | `divide() { printf "\n${colorMagenta}----------${colorReset}\n\n"; }` |
| `/home/dev/core/scripts/logger.sh` | 27 | true | `dividedError() { divide; error "$@"; divide; }` |
| `/home/dev/core/scripts/logger.sh` | 28 | true | `errorAndExit() { dividedError "$@"; exit 1; }` |
| `/home/dev/core/scripts/logger.sh` | 30 | true | `printf "${colorGreen}%s;%s${colorReset}\n" "$*" "$checkMark" \\| column -t -s ';'` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 3 | false | `. "$HOME/core/scripts/logger.sh"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 11 | false | `[[ "$chunkBytes" =~ ^[1-9][0-9]{0,8}$ ]] \\|\\| exit 1` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 12 | false | `[[ "$attemptLimit" =~ ^[1-9][0-9]?$ && "$timeoutSeconds" =~ ^[1-9][0-9]{0,3}$ ]] \\|\\| exit 1` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 17 | false | `until timeout --kill-after=5 "$timeoutSeconds" bash -c '` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 18 | false | `transferProcess=""` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 19 | false | `trap '\''if [[ -n "$transferProcess" ]]; then kill -KILL -- "-$transferProcess" 2>/dev/null \\|\\| true; fi; exit 124'\'' TERM` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 20 | false | `setsid env transferMode=complete "$HOME/core/commands/serverCopy" "$1" "$2" &` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 22 | false | `wait "$transferProcess"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 23 | false | `' transfer "$copySourcePath" "$domain:$copyDestinationPath"; do` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 25 | false | `if [[ "$attempt" -ge "$attemptLimit" ]]; then return 1; fi` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 26 | false | `sleep "$attempt"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 29 | false | `if [[ "$(stat -c %s -- "$sourcePath")" -le "$chunkBytes" ]]; then` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 30 | false | `copyFile "$sourcePath" "$destinationPath"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 37 | false | `rm -r -- "$directory"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 38 | false | `if [[ -n "$quotedRemoteDirectory" ]]; then` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 39 | false | `if ! "$HOME/core/commands/connect" "$domain" "rm -r -- $quotedRemoteDirectory" >/dev/null 2>&1; then` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 40 | false | `warning "Could not remove transfer directory $remoteDirectory"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 45 | false | `split --bytes="$chunkBytes" --numeric-suffixes=0 --suffix-length=8 -- "$sourcePath" "$directory/chunk"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 46 | false | `archiveDigest=$(sha256sum < "$sourcePath")` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 48 | false | `remoteDirectory=$("$HOME/core/commands/connect" "$domain" 'mktemp -d /tmp/serverTransferXXXXXX')` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 49 | false | `[[ "$remoteDirectory" =~ ^/tmp/serverTransfer[a-zA-Z0-9]+$ ]] \\|\\| exit 1` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 50 | false | `printf -v quotedRemoteDirectory '%q' "$remoteDirectory"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 51 | false | `printf -v quotedPieces '%q' "$remoteDirectory"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 52 | false | `printf -v quotedArchive '%q' "$remoteDirectory/archive"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 53 | false | `printf -v quotedDestination '%q' "$destinationPath"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 54 | false | `parallelism=$(node -p 'require("os").availableParallelism()')` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 58 | false | `for transferProcess in "${processes[@]}"; do` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 59 | false | `if ! wait "$transferProcess"; then failed=true; fi` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 62 | false | `[[ "$failed" == false ]]` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 64 | false | `for chunk in "$directory"/chunk*; do` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 65 | false | `copyFile "$chunk" "$remoteDirectory/${chunk##*/}" &` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 66 | false | `processes+=("$!")` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 67 | false | `if [[ ${#processes[@]} -ge "$parallelism" ]]; then waitForCopies; fi` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 70 | false | `command="cat $quotedPieces/chunk* > $quotedArchive && printf '%s  %s\\n' '$archiveDigest' $quotedArchive \\| sha256sum --check --status && mv -- $quotedArchive $quotedDestination"` |
| `/home/dev/core/scripts/transferFileChunks.sh` | 71 | false | `"$HOME/core/commands/connect" "$domain" "$command"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 5 | false | `trap 'rm -r -- "$directory"' EXIT` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 6 | false | `export transferTestDirectories="$directory/directories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 8 | false | `mkdir "$directory/bin"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 9 | false | `cat > "$directory/bin/node" <<'script'` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 11 | true | `if [[ "${1:-}" == -p ]]; then exec "$transferTestNode" "$@"; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 14 | false | `cat > "$directory/bin/ssh" <<'script'` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 17 | false | `if [[ "$command" == 'mktemp -d /tmp/serverTransferXXXXXX' ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 18 | false | `path=$(bash -c "$command")` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 19 | false | `printf '%s\n' "$path" >> "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 20 | false | `printf '%s\n' "$path"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 22 | false | `bash -c "$command"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 25 | false | `cat > "$directory/bin/scp" <<'script'` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 29 | false | `if [[ -n "${transferParallelMarker:-}" ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 30 | false | `printf 'start\n' >> "$transferParallelMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 31 | false | `trap 'printf "end\n" >> "$transferParallelMarker"' EXIT` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 34 | false | `if [[ -n "${transferHangMarker:-}" ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 35 | false | `printf '%s\n' "$BASHPID" >> "$transferHangMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 40 | false | `if [[ -d "$targetPath" ]]; then targetPath="$targetPath/${sourcePath##*/}"; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 41 | false | `if [[ -n "${transferFailChunk:-}" && "${sourcePath##*/}" == "$transferFailChunk" ]]; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 42 | false | `if [[ -n "${transferRetryMarker:-}" && "${sourcePath##*/}" == chunk00000001 && ! -e "$transferRetryMarker" ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 43 | false | `: > "$transferRetryMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 46 | false | `if [[ -n "${transferCorruptChunk:-}" && "${sourcePath##*/}" == "$transferCorruptChunk" ]]; then` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 47 | false | `printf '%s' corrupted > "$targetPath"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 49 | false | `cp -- "$sourcePath" "$targetPath"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 52 | false | `chmod +x "$directory/bin/node" "$directory/bin/ssh" "$directory/bin/scp"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 53 | false | `export PATH="$directory/bin:$PATH"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 55 | false | `printf '%s' ABCDEFGHIJ > "$directory/payload"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 56 | false | `export transferParallelMarker="$directory/parallelCopies"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 57 | false | `bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 58 | false | `maximum=$(awk '/start/{active++;if(active>maximum)maximum=active}/end/{active--}END{print maximum}' "$transferParallelMarker")` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 59 | false | `parallelism=$("$transferTestNode" -p 'require("os").availableParallelism()')` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 60 | false | `test "$maximum" -le "$parallelism"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 61 | false | `if [[ "$parallelism" -gt 1 ]]; then test "$maximum" -gt 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 63 | false | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 64 | false | `while read -r path; do test ! -e "$path"; done < "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 66 | false | `if bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 67 | false | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 68 | false | `while read -r path; do test ! -e "$path"; done < "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 71 | false | `if bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 72 | false | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 73 | false | `while read -r path; do test ! -e "$path"; done < "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 75 | false | `export transferRetryMarker="$directory/retried"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 76 | false | `printf '%s' 0123456789 > "$directory/payload"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 77 | false | `bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 78 | false | `test -f "$transferRetryMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 79 | false | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 80 | false | `while read -r path; do test ! -e "$path"; done < "$transferTestDirectories"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 81 | false | `if transferChunkBytes=0 bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 82 | false | `export transferHangMarker="$directory/stalledProcesses"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 83 | false | `if transferTimeoutSeconds=1 transferAttempts=1 bash "$HOME/core/scripts/transferFileChunks.sh" "$directory/payload" fixture "$directory/resultArchive"; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 85 | false | `state=$(ps -o stat= -p "$pid" \\|\\| true)` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 86 | false | `if [[ -n "$state" && "$state" != Z* ]]; then exit 1; fi` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 87 | false | `done < "$transferHangMarker"` |
| `/home/dev/core/scripts/transferFileChunksTests.sh` | 88 | false | `cmp -- "$directory/payload" "$directory/resultArchive"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 1 | false | `container=""` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 2 | false | `state=""` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 7 | false | `if [ -n "$container" ]; then` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 8 | false | `state=$(docker inspect -f '{{.State.Status}}' "$container")` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 10 | false | `if [ "$state" = "created" ]; then` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 11 | false | `echo "Container is created. Starting..."` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 12 | false | `docker start "$container"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 17 | false | `if [ "$state" = "running" ]; then` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 18 | false | `echo "Container found and running: $container"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 26 | false | `if [ -z "$container" ] \\|\\| [ "$state" != "running" ]; then` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 27 | false | `echo "No running container found after waiting."` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 32 | false | `echo "container=$container" >> $GITHUB_ENV` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 33 | false | `echo "state=$state" >> $GITHUB_ENV` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 35 | false | `echo "Showing last 200 log lines in CI/CD"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 38 | false | `echo "ls -lah /tmp/$repo"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 40 | false | `echo "ls -lah /tmp/$repo/$process"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 43 | false | `echo "ls -lah ${containerHome}/${repo}/${process} inside container"` |
| `/home/dev/core/scripts/waitForContainerToStart.sh` | 44 | false | `docker exec ${containerName} bash -c "ls -lah ${containerHome}/${repo}/${process}"` |
| `/home/dev/core/setupDev/addPersianInputSource` | 7 | false | `if rg -q "'ir'" <<< "$currentSources"; then` |
| `/home/dev/core/setupDev/addPersianInputSource` | 11 | false | `gsettings set org.gnome.desktop.input-sources sources "[('xkb', 'us'), ('xkb', 'ir')]"` |
| `/home/dev/core/setupDev/adsPower` | 5 | false | `cd "$tmpdir"` |
| `/home/dev/core/setupDev/adsPower` | 7 | false | `deburl=$(rg -o 'href="[^"]+AdsPower[^"]+\.deb"' download.html \\| sed -E 's/href="([^"]+)"/\1/' \\| head -n1)` |
| `/home/dev/core/setupDev/adsPower` | 8 | false | `if [[ -z "$deburl" ]]; then` |
| `/home/dev/core/setupDev/adsPower` | 9 | false | `echo "Could not find .deb link on AdsPower download page. Open https://www.adspower.com/download manually."` |
| `/home/dev/core/setupDev/adsPower` | 12 | false | `if [[ "$deburl" =~ ^/ ]]; then` |
| `/home/dev/core/setupDev/adsPower` | 13 | false | `deburl="https://www.adspower.com${deburl}"` |
| `/home/dev/core/setupDev/adsPower` | 15 | false | `wget -q -O adspower.deb "$deburl"` |
| `/home/dev/core/setupDev/adsPower` | 17 | false | `rm -rf "$tmpdir"` |
| `/home/dev/core/setupDev/adsPower` | 18 | false | `echo "AdsPower package installed."` |
| `/home/dev/core/setupDev/adsPower` | 23 | false | `release=""` |
| `/home/dev/core/setupDev/adsPower` | 26 | false | `if [[ "$release" == "24.04" \\|\\| "$release" == "24.04.1" ]]; then` |
| `/home/dev/core/setupDev/adsPower` | 27 | false | `sudo bash -c 'cat > /etc/apparmor.d/adspower <<'"'"'EOF` |
| `/home/dev/core/setupDev/adsPower` | 29 | false | `# application a name instead of having the label "unconfined"` |
| `/home/dev/core/setupDev/adsPower` | 33 | false | `profile adspower "/opt/AdsPower Global/adspower_global" flags=(default_allow) {` |
| `/home/dev/core/setupDev/adsPower` | 40 | false | `echo "AppArmor profile created and reloaded (or system will reboot)."` |
| `/home/dev/core/setupDev/adsPower` | 43 | false | `echo "You can try launching with: adspower_global --no-sandbox --disable-gpu"` |
| `/home/dev/core/setupDev/anyDesk` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/anyDesk` | 11 | false | `echo "deb [signed-by=/usr/share/keyrings/anydesk-archive-keyring.gpg] https://deb.anydesk.com/ all main" \\| sudo tee /etc/apt/sources.list.d/anydesk.list > /dev/null` |
| `/home/dev/core/setupDev/anyDesk` | 12 | false | `"$setupDev/removeProblematicSources"` |
| `/home/dev/core/setupDev/astCstWatcher` | 7 | false | `if [[ "$loadState" != 'not-found' ]]; then` |
| `/home/dev/core/setupDev/astrill` | 6 | false | `ASTRILL_DEB_URL="https://www.astrill.com/download/linux"  # This is the landing page; script will parse actual link` |
| `/home/dev/core/setupDev/astrill` | 8 | false | `# ASTRILL_DEB_URL="https://downloads.astrill.com/astrill-setup-linux64.deb"` |
| `/home/dev/core/setupDev/astrill` | 12 | false | `cd "$TMPDIR"` |
| `/home/dev/core/setupDev/astrill` | 15 | false | `curl -sL "$ASTRILL_DEB_URL" -o download.html` |
| `/home/dev/core/setupDev/astrill` | 18 | false | `deb_link=$(rg -o 'href="[^"]+astrill-setup-linux[^"]+\.deb"' download.html \\| sed -E 's/href="([^"]+)"/\1/' \\| head -n1)` |
| `/home/dev/core/setupDev/astrill` | 20 | false | `if [[ -z "$deb_link" ]]; then` |
| `/home/dev/core/setupDev/astrill` | 21 | false | `echo "ERROR: Could not find Astrill .deb link from download page."` |
| `/home/dev/core/setupDev/astrill` | 26 | false | `if [[ "$deb_link" =~ ^/ ]]; then` |
| `/home/dev/core/setupDev/astrill` | 27 | false | `deb_link="https://www.astrill.com${deb_link}"` |
| `/home/dev/core/setupDev/astrill` | 30 | false | `echo "Found .deb package: $deb_link"` |
| `/home/dev/core/setupDev/astrill` | 33 | false | `wget -q -O astrill.deb "$deb_link"` |
| `/home/dev/core/setupDev/astrill` | 38 | false | `echo "Astrill .deb installed (or dependencies fixed)."` |
| `/home/dev/core/setupDev/astrill` | 42 | false | `rm -rf "$TMPDIR"` |
| `/home/dev/core/setupDev/astrill` | 51 | false | `echo "Please login to your Astrill member area, generate OpenVPN config, and place the .ovpn file somewhere convenient."` |
| `/home/dev/core/setupDev/astrill` | 52 | false | `echo "Then you can run: sudo openvpn --config path/to/yourfile.ovpn"` |
| `/home/dev/core/setupDev/astrill` | 60 | false | `echo "Please login to Astrill → VPN Services → WireGuard, download the .conf file."` |
| `/home/dev/core/setupDev/astrill` | 61 | false | `echo "Then you can run: sudo wg-quick up /path/to/yourconf.conf"` |
| `/home/dev/core/setupDev/astrill` | 65 | false | `echo "Do you want to setup fallback OpenVPN or WireGuard mode (yes/no)?"` |
| `/home/dev/core/setupDev/astrill` | 67 | false | `if [[ "$choice" == "yes" ]]; then` |
| `/home/dev/core/setupDev/astrill` | 68 | false | `echo "Which mode? 1) openvpn  2) wireguard"` |
| `/home/dev/core/setupDev/astrill` | 70 | false | `if [[ "$mode" == "1" ]]; then` |
| `/home/dev/core/setupDev/astrill` | 72 | false | `elif [[ "$mode" == "2" ]]; then` |
| `/home/dev/core/setupDev/astrill` | 75 | false | `echo "Invalid choice, skipping fallback setup."` |
| `/home/dev/core/setupDev/astrill` | 78 | false | `echo "Skipping fallback OpenVPN / WireGuard setup."` |
| `/home/dev/core/setupDev/astrill` | 81 | false | `echo "Done. You can now run Astrill VPN from your applications menu or via CLI."` |
| `/home/dev/core/setupDev/azureCli` | 4 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/azureCli` | 7 | false | `bash "$scripts/configurePackageRepository" azureCli keys/microsoft.asc repos/azure-cli "$VERSION_CODENAME" main \` |
| `/home/dev/core/setupDev/azureCliTests` | 4 | false | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/azureCli` |
| `/home/dev/core/setupDev/azureCliTests` | 8 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/azureCliTests` | 9 | false | `mkdir "$testDirectory/bin" "$testDirectory/scripts"` |
| `/home/dev/core/setupDev/azureCliTests` | 10 | false | `printf 'source "%s"\n' "${sourcePath%/*}/../scripts/installer.sh" > "$testDirectory/scripts/installer.sh"` |
| `/home/dev/core/setupDev/azureCliTests` | 11 | false | `cat >> "$testDirectory/scripts/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/azureCliTests` | 13 | false | `if [[ $1 == -v && $2 == "$commandName" ]]; then` |
| `/home/dev/core/setupDev/azureCliTests` | 14 | false | `[[ -x "$testDirectory/bin/$commandName" ]]` |
| `/home/dev/core/setupDev/azureCliTests` | 16 | true | `builtin command "$@"` |
| `/home/dev/core/setupDev/azureCliTests` | 20 | false | `cat > "$testDirectory/scripts/configurePackageRepository" <<'SCRIPT'` |
| `/home/dev/core/setupDev/azureCliTests` | 22 | true | `printf '%s\n' "$*" >> "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/azureCliTests` | 25 | false | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/setupDev/azureCliTests` | 27 | false | `[[ $* == "apt-get install -y $packageName" ]] \\|\\| exit 1` |
| `/home/dev/core/setupDev/azureCliTests` | 28 | true | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/azureCliTests` | 29 | false | `printf '#!/usr/bin/env bash\nexit 0\n' > "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/azureCliTests` | 30 | false | `chmod +x "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/azureCliTests` | 32 | false | `chmod +x "$testDirectory/bin/sudo"` |
| `/home/dev/core/setupDev/azureCliTests` | 34 | false | `export scripts="$testDirectory/scripts" PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/setupDev/azureCliTests` | 35 | false | `export INSTALL_LOG="$testDirectory/installLog" REPOSITORY_LOG="$testDirectory/repositoryLog"` |
| `/home/dev/core/setupDev/azureCliTests` | 36 | false | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/azureCliTests` | 37 | false | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/azureCliTests` | 38 | false | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/azureCliTests` | 39 | false | `[[ $(wc -l < "$REPOSITORY_LOG") == 2 ]]` |
| `/home/dev/core/setupDev/azureCliTests` | 40 | false | `rg -q "^${sourcePath##*/} " "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/azureCliTests` | 41 | false | `if FAIL_REPOSITORY=true bash "$sourcePath"; then exit 1; fi` |
| `/home/dev/core/setupDev/azureCliTests` | 42 | false | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/bashCompletion` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/beyondCompare` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/chrome` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/chrome` | 7 | false | `echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/google-chrome.gpg] http://dl.google.com/linux/chrome/deb/ stable main" \\| sudo tee /etc/apt/sources.list.d/google-chrome.list > /dev/null` |
| `/home/dev/core/setupDev/compass` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/compass` | 9 | false | `packageName=$(printf '%s' "$release" \\| jq -er '[.assets[].name \\| select(test("^mongodb-compass_[0-9]+\\.[0-9]+\\.[0-9]+_amd64\\.deb$"))] \\| if length == 1 then .[0] else error("Expected one Compass package") end') \\|\\| return $?` |
| `/home/dev/core/setupDev/compass` | 10 | false | `printf 'https://downloads.mongodb.com/compass/%s\n' "$packageName"` |
| `/home/dev/core/setupDev/compass` | 14 | false | `local latestVersion="$1"` |
| `/home/dev/core/setupDev/compass` | 17 | false | `mapfile -d '' downloadedFiles < <(find "$homeDir/Downloads" -maxdepth 1 -type f -name "mongodb-compass_${latestVersion}_amd64*.deb" -print0 2>/dev/null)` |
| `/home/dev/core/setupDev/compass` | 18 | false | `printf '%s' "${downloadedFiles[0]:-}"` |
| `/home/dev/core/setupDev/compass` | 23 | false | `local latestUrl="${1:-}"` |
| `/home/dev/core/setupDev/compass` | 27 | false | `if [[ -z "$latestUrl" ]]; then` |
| `/home/dev/core/setupDev/compass` | 31 | false | `if [[ -z "$latestUrl" ]]; then` |
| `/home/dev/core/setupDev/compass` | 35 | false | `latestVersion=$(basename "$latestUrl" \\| sed -E 's/^mongodb-compass_(.+)_amd64\.deb$/\1/')` |
| `/home/dev/core/setupDev/compass` | 38 | false | `info "downloading MongoDB Compass from $latestUrl ..."` |
| `/home/dev/core/setupDev/compass` | 40 | false | `if curl -fL "$latestUrl" -o "$packagePath"; then` |
| `/home/dev/core/setupDev/compass` | 43 | false | `rm -f "$packagePath"` |
| `/home/dev/core/setupDev/compass` | 45 | false | `info "download the latest MongoDB Compass from $latestUrl"` |
| `/home/dev/core/setupDev/compass` | 51 | false | `packagePath=$(getDownloadedMongoCompassPath "$latestVersion")` |
| `/home/dev/core/setupDev/compass` | 53 | false | `if [[ -z "$packagePath" ]]; then` |
| `/home/dev/core/setupDev/compass` | 54 | false | `errorAndExit "MongoDB Compass $latestVersion was not found in $homeDir/Downloads"` |
| `/home/dev/core/setupDev/compass` | 58 | false | `sudo apt-get install -y "$packagePath" \\|\\| errorAndExit 'failed to install MongoDB Compass'` |
| `/home/dev/core/setupDev/compass` | 60 | false | `if [[ "$downloadedAutomatically" == true ]]; then` |
| `/home/dev/core/setupDev/compass` | 61 | false | `rm -f "$packagePath"` |
| `/home/dev/core/setupDev/compass` | 72 | false | `if [[ -z "$latestUrl" ]]; then` |
| `/home/dev/core/setupDev/compass` | 77 | false | `latestVersion=$(basename "$latestUrl" \\| sed -E 's/^mongodb-compass_(.+)_amd64\.deb$/\1/')` |
| `/home/dev/core/setupDev/compass` | 79 | false | `if [[ "$installedVersion" == "$latestVersion" ]]; then` |
| `/home/dev/core/setupDev/compass` | 80 | false | `success "MongoDB Compass $installedVersion is up to date $checkMark"` |
| `/home/dev/core/setupDev/compass` | 84 | false | `installMongoCompass "$latestUrl"` |
| `/home/dev/core/setupDev/compass` | 85 | false | `success "updated MongoDB Compass to $latestVersion"` |
| `/home/dev/core/setupDev/compass` | 88 | false | `if [[ "${1:-}" == 'update' ]]; then` |
| `/home/dev/core/setupDev/compassTests` | 4 | false | `sourcePath=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/compass` |
| `/home/dev/core/setupDev/compassTests` | 5 | false | `. <(sed -n '/^getLatestMongoCompassUrl() {/,/^}/p' "$sourcePath")` |
| `/home/dev/core/setupDev/compassTests` | 8 | false | `printf '%s' "$releaseResponse"` |
| `/home/dev/core/setupDev/compassTests` | 9 | false | `return "$requestStatus"` |
| `/home/dev/core/setupDev/compassTests` | 13 | false | `releaseResponse='{"assets":[{"name":"mongodb-compass_1.53.2_arm64.deb"},{"name":"mongodb-compass_1.53.2_amd64.deb"},{"name":"mongodb-compass-readonly_1.53.2_amd64.deb"}]}'` |
| `/home/dev/core/setupDev/compassTests` | 14 | false | `[[ "$(getLatestMongoCompassUrl)" == 'https://downloads.mongodb.com/compass/mongodb-compass_1.53.2_amd64.deb' ]]` |
| `/home/dev/core/setupDev/compassTests` | 16 | false | `releaseResponse='{"assets":[]}'` |
| `/home/dev/core/setupDev/compassTests` | 27 | false | `releaseResponse='{"assets":[{"name":"mongodb-compass_1.53.2_amd64.deb"}]}'` |
| `/home/dev/core/setupDev/configureApt` | 4 | false | `Acquire::http::Timeout "10";` |
| `/home/dev/core/setupDev/configureApt` | 5 | false | `Acquire::https::Timeout "10";` |
| `/home/dev/core/setupDev/configureApt` | 6 | false | `Acquire::Retries "0";` |
| `/home/dev/core/setupDev/configureApt` | 7 | false | `DPkg::Lock::Timeout "60";` |
| `/home/dev/core/setupDev/configureDockerForUser` | 5 | false | `sudo mkdir -p "$HOME/.docker"` |
| `/home/dev/core/setupDev/configureDockerForUser` | 6 | false | `sudo chown -R "$(id -un):$(id -gn)" "$HOME/.docker"` |
| `/home/dev/core/setupDev/configureDockerForUser` | 12 | false | `if ! id -nG "$USER" \\| rg -qw docker; then` |
| `/home/dev/core/setupDev/configureDockerForUser` | 13 | false | `sudo usermod -aG docker "$USER"` |
| `/home/dev/core/setupDev/configureGit` | 5 | false | `git config --global user.email "$gitEmail"` |
| `/home/dev/core/setupDev/configureGit` | 6 | false | `git config --global user.name "$gitName"` |
| `/home/dev/core/setupDev/configureGitHub` | 5 | false | `. "$scripts/logger.sh"` |
| `/home/dev/core/setupDev/configureGitHub` | 7 | false | `completionPath="$homeDir/githubConfigured"` |
| `/home/dev/core/setupDev/configureGitHub` | 9 | false | `if [[ -f "$completionPath" ]]; then` |
| `/home/dev/core/setupDev/configureGitHub` | 24 | false | `authenticationTitle="$chassis"` |
| `/home/dev/core/setupDev/configureGitHub` | 25 | false | `signingTitle="${chassis}Verification"` |
| `/home/dev/core/setupDev/configureGitHub` | 26 | false | `sshKeyPath="$homeDir/.ssh/id_ed25519.pub"` |
| `/home/dev/core/setupDev/configureGitHub` | 29 | false | `jq -r --arg title "$authenticationTitle" '.[] \\| select(.title == $title) \\| .id' \\|` |
| `/home/dev/core/setupDev/configureGitHub` | 31 | false | `gh api --method DELETE "user/keys/$keyId"` |
| `/home/dev/core/setupDev/configureGitHub` | 35 | false | `jq -r --arg title "$signingTitle" '.[] \\| select(.title == $title) \\| .id' \\|` |
| `/home/dev/core/setupDev/configureGitHub` | 37 | false | `gh api --method DELETE "user/ssh_signing_keys/$keyId"` |
| `/home/dev/core/setupDev/configureGitHub` | 40 | false | `gh ssh-key add "$sshKeyPath" --title "$authenticationTitle"` |
| `/home/dev/core/setupDev/configureGitHub` | 41 | false | `gh ssh-key add "$sshKeyPath" --title "$signingTitle" --type signing` |
| `/home/dev/core/setupDev/configureGitHub` | 45 | false | `if [[ "$sshResult" != *'successfully authenticated'* ]]; then` |
| `/home/dev/core/setupDev/configureGitHub` | 46 | false | `errorAndExit "$sshResult"` |
| `/home/dev/core/setupDev/configureGitHub` | 49 | false | `success "$sshResult"` |
| `/home/dev/core/setupDev/configureGitHub` | 50 | false | `touch "$completionPath"` |
| `/home/dev/core/setupDev/coreDependencies` | 4 | false | `. "$scripts/logger.sh"` |
| `/home/dev/core/setupDev/coreDependencies` | 8 | false | `if ! rm -rf "$homeDir/core/package-lock.json"; then` |
| `/home/dev/core/setupDev/coreDependencies` | 13 | false | `if ! npm install --legacy-peer-deps --package-lock=false --prefix "$homeDir/core"; then` |
| `/home/dev/core/setupDev/coreDependencies` | 18 | false | `exit "$failed"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 6 | false | `soundDirectory="${XDG_DATA_HOME:-$HOME/.local/share}/sounds"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 7 | false | `themeDirectory="$soundDirectory/$soundTheme"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 10 | false | `currentTheme=$(gsettings get "$soundSettings" theme-name)` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 14 | false | `mkdir -p -- "$themeDirectory/stereo"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 16 | false | `if [[ $currentTheme != "$soundTheme" ]]; then` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 17 | false | `cat > "$themeDirectory/index.theme" <<THEME` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 28 | false | `touch -- "$themeDirectory/stereo/screen-capture.disabled" "$soundDirectory"` |
| `/home/dev/core/setupDev/disableScreenshotSound` | 29 | false | `gsettings set "$soundSettings" theme-name "$soundTheme"` |
| `/home/dev/core/setupDev/disableWayland` | 16 | false | `&& sudo sed -i "s/^AutomaticLogin=.*/AutomaticLogin=$USER/" /etc/gdm3/custom.conf \` |
| `/home/dev/core/setupDev/disableWayland` | 17 | false | `\\|\\| echo "AutomaticLogin=$USER" \\| sudo tee -a /etc/gdm3/custom.conf > /dev/null` |
| `/home/dev/core/setupDev/dnsmasq` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/docker` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/docker` | 7 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/docker` | 16 | false | `echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" \` |
| `/home/dev/core/setupDev/generateSshKey` | 5 | false | `sshKeyPath="$homeDir/.ssh/id_ed25519"` |
| `/home/dev/core/setupDev/generateSshKey` | 7 | false | `if [[ -f "$sshKeyPath" ]]; then` |
| `/home/dev/core/setupDev/generateSshKey` | 11 | false | `mkdir -p "$homeDir/.ssh"` |
| `/home/dev/core/setupDev/generateSshKey` | 13 | false | `ssh-keygen -t ed25519 -C "$chassis $gitEmail" -f "$sshKeyPath" -N ''` |
| `/home/dev/core/setupDev/getChassis` | 7 | false | `if [[ -z "$chassis" ]]; then` |
| `/home/dev/core/setupDev/getChassis` | 11 | false | `printf '%s\n' "$chassis"` |
| `/home/dev/core/setupDev/gh` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/gh` | 9 | false | `echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" \\| sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null` |
| `/home/dev/core/setupDev/git` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 5 | false | `if [[ -f "$HOME/.ssh/id_ed25519" ]]; then` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 8 | false | `sudo ln -sf "$HOME/.ssh/id_ed25519" /root/.ssh/id_ed25519` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 9 | false | `sudo ln -sf "$HOME/.ssh/id_ed25519.pub" /root/.ssh/id_ed25519.pub` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 11 | false | `if [[ -f "$HOME/.ssh/known_hosts" ]]; then` |
| `/home/dev/core/setupDev/giveAccessToRoot` | 12 | false | `sudo ln -sf "$HOME/.ssh/known_hosts" /root/.ssh/known_hosts` |
| `/home/dev/core/setupDev/increaseLimits` | 11 | false | `printf 'fs.inotify.max_user_watches = %s\n' "$watchLimit" \\| sudo tee "$watcherSettings" >/dev/null` |
| `/home/dev/core/setupDev/increaseLimits` | 12 | false | `sudo sysctl -p "$watcherSettings" >/dev/null` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 4 | false | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/increaseLimits` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 6 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 11 | false | `printf '%s\n' "$currentLimit"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 15 | false | `case "$1" in` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 18 | false | `tee "$testDirectory/watchSettings"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 22 | false | `[[ $3 == /etc/sysctl.d/90-development-watchers.conf && -s "$testDirectory/watchSettings" ]] \\|\\| return 1` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 23 | false | `cp "$testDirectory/watchSettings" "$testDirectory/appliedSettings"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 38 | false | `currentLimit=65536 bash "$sourcePath"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 39 | false | `[[ $(< "$testDirectory/appliedSettings") == 'fs.inotify.max_user_watches = 524288' ]]` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 40 | false | `currentLimit=1048576 bash "$sourcePath"` |
| `/home/dev/core/setupDev/increaseLimitsTests` | 41 | false | `[[ $(< "$testDirectory/appliedSettings") == 'fs.inotify.max_user_watches = 1048576' ]]` |
| `/home/dev/core/setupDev/micro` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/mkcert` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/mkcert` | 21 | false | `openssl verify -CAfile /etc/ssl/certs/ca-certificates.crt "$caRoot/rootCA.pem"` |
| `/home/dev/core/setupDev/mkcert` | 23 | false | `trustDirectories=("$HOME/.local/share/pki/nssdb")` |
| `/home/dev/core/setupDev/mkcert` | 24 | false | `if [[ -d "$HOME/.pki/nssdb" ]]; then` |
| `/home/dev/core/setupDev/mkcert` | 25 | false | `trustDirectories+=("$HOME/.pki/nssdb")` |
| `/home/dev/core/setupDev/mkcert` | 28 | false | `for directory in "${trustDirectories[@]}"; do` |
| `/home/dev/core/setupDev/mkcert` | 29 | false | `mkdir -p "$directory"` |
| `/home/dev/core/setupDev/mkcert` | 30 | false | `chmod 700 "$directory"` |
| `/home/dev/core/setupDev/mkcert` | 31 | false | `if [[ ! -f "$directory/cert9.db" && ! -f "$directory/cert8.db" ]]; then` |
| `/home/dev/core/setupDev/mkcert` | 32 | false | `certutil -N -d "sql:$directory" --empty-password` |
| `/home/dev/core/setupDev/mkcert` | 34 | false | `certutil -A -d "sql:$directory" -t 'C,,' -n 'mkcert development CA' -i "$caRoot/rootCA.pem"` |
| `/home/dev/core/setupDev/mkcert` | 35 | false | `certutil -V -d "sql:$directory" -u L -n 'mkcert development CA'` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 4 | false | `. "$scripts/logger.sh"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 6 | false | `cacheDirectory="$homeDir/.cache/mongodb-memory-server"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 7 | false | `archivePath="$cacheDirectory/mongodb.tgz"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 8 | false | `binaryPath="$cacheDirectory/mongod"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 9 | false | `downloadArchive="$homeDir/Downloads/mongodb-linux-x86_64-ubuntu2204-7.0.14.tgz"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 10 | false | `mkdir -p "$cacheDirectory"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 12 | false | `if [ ! -x "$binaryPath" ]; then` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 13 | false | `if [ -f "$downloadArchive" ]; then` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 14 | false | `cp "$downloadArchive" "$archivePath"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 17 | false | `-o "$archivePath" \` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 24 | false | `docker image inspect "$image" >/dev/null 2>&1 \\|\\| timeout 180 docker pull "$image"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 25 | false | `containerId=$(docker create "$image")` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 26 | false | `trap 'docker rm "$containerId" >/dev/null; rm -f "$archivePath"' EXIT` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 27 | false | `docker cp "$containerId:/usr/bin/mongod" "$binaryPath"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 28 | false | `chmod +x "$binaryPath"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 29 | false | `"$binaryPath" --version >/dev/null` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 33 | false | `temporaryDirectory=$(mktemp -d "$cacheDirectory/extract.XXXXXXXXXX")` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 34 | false | `trap 'rm -rf "$temporaryDirectory"; rm -f "$archivePath"' EXIT` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 35 | false | `if ! tar -xzf "$archivePath" -C "$temporaryDirectory" \` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 40 | false | `chmod +x "$temporaryDirectory/mongod"` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 41 | false | `mv "$temporaryDirectory/mongod" "$binaryPath" \\|\\| {` |
| `/home/dev/core/setupDev/mongodbMemoryServer` | 47 | false | `"$binaryPath" --version >/dev/null` |
| `/home/dev/core/setupDev/node` | 2 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/node` | 10 | false | `if ! rg -qxF 'export NODE_OPTIONS="--trace-deprecation"' "$homeDir/.bashrc"; then` |
| `/home/dev/core/setupDev/node` | 11 | false | `echo 'export NODE_OPTIONS="--trace-deprecation"' >> "$homeDir/.bashrc"` |
| `/home/dev/core/setupDev/node` | 13 | false | `export NODE_OPTIONS="--trace-deprecation"` |
| `/home/dev/core/setupDev/node` | 39 | false | `success "npm $(npm --version) installed"` |
| `/home/dev/core/setupDev/npmPackages` | 6 | false | `for pkg in "${packages[@]}"; do` |
| `/home/dev/core/setupDev/npmPackages` | 7 | false | `if ! npm list -g --depth=0 "$pkg" >/dev/null 2>&1; then` |
| `/home/dev/core/setupDev/npmPackages` | 8 | false | `npm install -g "$pkg"` |
| `/home/dev/core/setupDev/pip` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/platformStartup` | 4 | false | `serviceSource="$(dirname "$(realpath "$0")")/platformStartup.service"` |
| `/home/dev/core/setupDev/platformStartup` | 5 | false | `sudo install -m 0644 "$serviceSource" /etc/systemd/system/platformStartup.service` |
| `/home/dev/core/setupDev/policyDependencies` | 3 | false | `if [[ ! -e "$homeDir/policies/node_modules" ]]; then` |
| `/home/dev/core/setupDev/policyDependencies` | 4 | false | `ln -s "$homeDir/core/node_modules" "$homeDir/policies/node_modules"` |
| `/home/dev/core/setupDev/policyDependencies` | 6 | false | `node --input-type=module -e 'await import(process.env.homeDir + "/policies/loadPolicies.js")'` |
| `/home/dev/core/setupDev/postgress` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/protectSecrets` | 4 | false | `secretsDirectory="$homeDir/secrets"` |
| `/home/dev/core/setupDev/protectSecrets` | 6 | false | `mkdir -p "$secretsDirectory"` |
| `/home/dev/core/setupDev/protectSecrets` | 7 | false | `chmod 700 "$secretsDirectory"` |
| `/home/dev/core/setupDev/protectSecrets` | 8 | false | `find "$secretsDirectory" -type f -exec chmod 600 {} +` |
| `/home/dev/core/setupDev/python` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/rclone` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/redis` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/remina` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/remoteContainers` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/remoteContainers` | 6 | false | `local ext="ms-vscode-remote.remote-containers"` |
| `/home/dev/core/setupDev/remoteContainers` | 11 | false | `\\| rg "$ext" \` |
| `/home/dev/core/setupDev/remoteContainers` | 15 | false | `-H "Content-Type: application/json" \` |
| `/home/dev/core/setupDev/remoteContainers` | 16 | false | `-H "Accept: application/json; api-version=7.1-preview.1" \` |
| `/home/dev/core/setupDev/remoteContainers` | 18 | false | `"filters":[` |
| `/home/dev/core/setupDev/remoteContainers` | 20 | false | `"criteria":[{"filterType":7,"value":"ms-vscode-remote.remote-containers"}]` |
| `/home/dev/core/setupDev/remoteContainers` | 23 | false | `"flags":914` |
| `/home/dev/core/setupDev/remoteContainers` | 25 | false | `"https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery?api-version=7.1-preview.1" \` |
| `/home/dev/core/setupDev/remoteContainers` | 26 | false | `\\| rg -oP '"version":"\K[^"]+' \` |
| `/home/dev/core/setupDev/remoteContainers` | 29 | false | `if [ -n "$installed" ] && [ "$installed" = "$latest" ]; then` |
| `/home/dev/core/setupDev/remoteContainers` | 33 | false | `code --uninstall-extension "$ext" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/core/setupDev/remoteContainers` | 34 | false | `timeout 50s code --install-extension "$ext" --force` |
| `/home/dev/core/setupDev/removeProblematicSources` | 4 | false | `backupDirectory="/var/backups/setupApt/$(date +%Y%m%dT%H%M%S)"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 6 | false | `trap 'rm -rf "$probeDirectory"' EXIT` |
| `/home/dev/core/setupDev/removeProblematicSources` | 7 | false | `chmod 755 "$probeDirectory"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 10 | false | `[[ -f "$source" ]] \\|\\| continue` |
| `/home/dev/core/setupDev/removeProblematicSources` | 11 | false | `case "$(basename "$source")" in` |
| `/home/dev/core/setupDev/removeProblematicSources` | 14 | false | `[[ "${1:-}" != --configured-only ]] \\|\\| continue` |
| `/home/dev/core/setupDev/removeProblematicSources` | 15 | false | `if rg -q 'ubuntu-archive-keyring.gpg' "$source"; then` |
| `/home/dev/core/setupDev/removeProblematicSources` | 18 | false | `probePath="$probeDirectory/$(basename "$source")"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 19 | false | `cp "$source" "$probePath"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 20 | false | `chmod 644 "$probePath"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 23 | false | `-o "Dir::Etc::sourcelist=$probePath" \` |
| `/home/dev/core/setupDev/removeProblematicSources` | 26 | false | `-o APT::Update::Error-Mode=any update >"$probeDirectory/output" 2>&1 \\|\\| status=$?` |
| `/home/dev/core/setupDev/removeProblematicSources` | 28 | false | `printf '%s ✔\n' "$(basename "$source")"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 31 | false | `if rg -q 'Could not get lock\\|Unable to acquire\\|Permission denied\\|Malformed\\|Conflicting values' "$probeDirectory/output"; then` |
| `/home/dev/core/setupDev/removeProblematicSources` | 32 | false | `cat "$probeDirectory/output" >&2` |
| `/home/dev/core/setupDev/removeProblematicSources` | 33 | false | `exit "$status"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 35 | false | `if rg -q 'Could not connect\\|Could not resolve\\|Temporary failure resolving\\|Network is unreachable\\|No route to host\\|timed out\\|(^\\|[[:space:]])(403\\|429\\|5[0-9]{2})([[:space:]]\\|$)' "$probeDirectory/output" \` |
| `/home/dev/core/setupDev/removeProblematicSources` | 36 | false | `\\|\\| ! rg -q 'does not have a Release file\\|404[[:space:]]+Not Found\\|is not signed\\|NO_PUBKEY\\|EXPKEYSIG\\|BADSIG' "$probeDirectory/output"; then` |
| `/home/dev/core/setupDev/removeProblematicSources` | 37 | false | `cat "$probeDirectory/output" >&2` |
| `/home/dev/core/setupDev/removeProblematicSources` | 38 | false | `printf 'Retained %s; repository check failed without proving it invalid.\n' "$source" >&2` |
| `/home/dev/core/setupDev/removeProblematicSources` | 41 | false | `cat "$probeDirectory/output"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 44 | false | `sudo mkdir -p "$backupDirectory"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 45 | false | `sudo mv "$source" "$backupDirectory/"` |
| `/home/dev/core/setupDev/removeProblematicSources` | 46 | false | `printf 'Disabled %s; backup: %s\n' "$source" "$backupDirectory/$(basename "$source")"` |
| `/home/dev/core/setupDev/rustDesk` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/safeEyes` | 4 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/safeEyes` | 7 | false | `trap '"$setupDev/removeProblematicSources" --configured-only' EXIT` |
| `/home/dev/core/setupDev/safeEyesTests` | 4 | false | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/safeEyes` |
| `/home/dev/core/setupDev/safeEyesTests` | 6 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/safeEyesTests` | 7 | false | `mkdir "$testDirectory/bin"` |
| `/home/dev/core/setupDev/safeEyesTests` | 8 | false | `cat > "$testDirectory/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/safeEyesTests` | 10 | false | `[[ ${SKIP_INSTALL:-} == true ]] \\|\\| "$2"` |
| `/home/dev/core/setupDev/safeEyesTests` | 13 | false | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/setupDev/safeEyesTests` | 15 | true | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/safeEyesTests` | 18 | false | `cat > "$testDirectory/removeProblematicSources" <<'SCRIPT'` |
| `/home/dev/core/setupDev/safeEyesTests` | 21 | false | `printf '%s\n' removeProblematicSources >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/safeEyesTests` | 23 | false | `chmod +x "$testDirectory/bin/sudo" "$testDirectory/removeProblematicSources"` |
| `/home/dev/core/setupDev/safeEyesTests` | 24 | false | `export scripts="$testDirectory" setupDev="$testDirectory" INSTALL_LOG="$testDirectory/log"` |
| `/home/dev/core/setupDev/safeEyesTests` | 25 | false | `export PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/setupDev/safeEyesTests` | 26 | false | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/safeEyesTests` | 27 | false | `mapfile -t steps < "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/safeEyesTests` | 33 | false | `rm "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/safeEyesTests` | 34 | false | `SKIP_INSTALL=true bash "$sourcePath"` |
| `/home/dev/core/setupDev/safeEyesTests` | 35 | false | `[[ ! -e "$INSTALL_LOG" ]]` |
| `/home/dev/core/setupDev/safeEyesTests` | 36 | false | `if FAIL_UPDATE=true bash "$sourcePath"; then exit 1; fi` |
| `/home/dev/core/setupDev/safeEyesTests` | 37 | false | `mapfile -t steps < "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 9 | false | `mkdir -p "$HOME/.config/devilspie2"` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 11 | false | `if [[ ! -s "$HOME/.config/devilspie2/maximize.lua" ]]; then` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 13 | false | `-o "$HOME/.config/devilspie2/maximize.lua"` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 16 | false | `mkdir -p "$HOME/.config/autostart"` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 18 | false | `if [[ ! -s "$HOME/.config/autostart/devilspie2.desktop" ]]; then` |
| `/home/dev/core/setupDev/setAppsToOpenMaximized` | 20 | false | `-o "$HOME/.config/autostart/devilspie2.desktop"` |
| `/home/dev/core/setupDev/setFavoriteApps` | 5 | false | `dataDirectories="${XDG_DATA_HOME:-$HOME/.local/share}:${XDG_DATA_DIRS:-/usr/local/share:/usr/share}"` |
| `/home/dev/core/setupDev/setFavoriteApps` | 6 | false | `IFS=: read -ra directories <<< "$dataDirectories"` |
| `/home/dev/core/setupDev/setFavoriteApps` | 13 | true | `for launcher in "$@"; do` |
| `/home/dev/core/setupDev/setFavoriteApps` | 14 | false | `for directory in "${directories[@]}"; do` |
| `/home/dev/core/setupDev/setFavoriteApps` | 15 | false | `if [[ -f "$directory/applications/$launcher" ]]; then` |
| `/home/dev/core/setupDev/setFavoriteApps` | 16 | false | `favorites+=("'$launcher'")` |
| `/home/dev/core/setupDev/setFavoriteApps` | 29 | false | `favoriteApps=$(IFS=,; echo "${favorites[*]}")` |
| `/home/dev/core/setupDev/setFavoriteApps` | 30 | false | `gsettings set org.gnome.shell favorite-apps "[$favoriteApps]"` |
| `/home/dev/core/setupDev/setLocaleToEnglishUs` | 8 | false | `if [[ "$currentLang" == "LANG=en_US.UTF-8" ]] &&` |
| `/home/dev/core/setupDev/setLocaleToEnglishUs` | 9 | false | `[[ "$currentRegion" == "'en_US.UTF-8'" ]]; then` |
| `/home/dev/core/setupDev/setLocaleToEnglishUs` | 21 | false | `"/org/freedesktop/Accounts/User$UID" \` |
| `/home/dev/core/setupDev/setTimeZone` | 5 | false | `if timedatectl \\| rg -q "Asia/Tehran"; then` |
| `/home/dev/core/setupDev/setup` | 4 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/setup` | 6 | false | `runSetupStep configureApt "$setupDev/configureApt"` |
| `/home/dev/core/setupDev/setup` | 10 | false | `runSetupStep removeProblematicSources "$setupDev/removeProblematicSources"` |
| `/home/dev/core/setupDev/setup` | 14 | false | `runSetupStep chrome "$setupDev/chrome"` |
| `/home/dev/core/setupDev/setup` | 15 | false | `runSetupStep git "$setupDev/git"` |
| `/home/dev/core/setupDev/setup` | 16 | false | `runSetupStep gh "$setupDev/gh"` |
| `/home/dev/core/setupDev/setup` | 17 | false | `runSetupStep tailscale "$setupDev/tailscale"` |
| `/home/dev/core/setupDev/setup` | 18 | false | `runSetupStep generateSshKey "$setupDev/generateSshKey"` |
| `/home/dev/core/setupDev/setup` | 19 | false | `runSetupStep configureGit "$setupDev/configureGit"` |
| `/home/dev/core/setupDev/setup` | 20 | false | `runSetupStep configureGitHub --interactive "$setupDev/configureGitHub"` |
| `/home/dev/core/setupDev/setup` | 22 | false | `runSetupStep astCstWatcher "$setupDev/astCstWatcher"` |
| `/home/dev/core/setupDev/setup` | 23 | false | `runSetupStep protectSecrets "$setupDev/protectSecrets"` |
| `/home/dev/core/setupDev/setup` | 42 | false | `runSetupStep vsCode "$setupDev/vsCode"` |
| `/home/dev/core/setupDev/setup` | 43 | false | `runSetupStep speedTest "$setupDev/speedTest"` |
| `/home/dev/core/setupDev/setup` | 45 | false | `runSetupStep docker "$setupDev/docker"` |
| `/home/dev/core/setupDev/setup` | 46 | false | `runSetupStep platformStartup "$setupDev/platformStartup"` |
| `/home/dev/core/setupDev/setup` | 47 | false | `runSetupStep node "$setupDev/node"` |
| `/home/dev/core/setupDev/setup` | 48 | false | `runSetupStep coreDependencies "$setupDev/coreDependencies"` |
| `/home/dev/core/setupDev/setup` | 49 | false | `runSetupStep mongodbMemoryServer "$setupDev/mongodbMemoryServer"` |
| `/home/dev/core/setupDev/setup` | 50 | false | `runSetupStep nginxConfiguration sudo homeDir="$homeDir" node "$setupDev/nginx"` |
| `/home/dev/core/setupDev/setup` | 52 | false | `runSetupStep micro "$setupDev/micro"` |
| `/home/dev/core/setupDev/setup` | 53 | false | `runSetupStep mkcert "$setupDev/mkcert"` |
| `/home/dev/core/setupDev/setup` | 54 | false | `runSetupStep rclone "$setupDev/rclone"` |
| `/home/dev/core/setupDev/setup` | 55 | false | `runSetupStep azureCli "$setupDev/azureCli"` |
| `/home/dev/core/setupDev/setup` | 57 | false | `runSetupStep anyDesk "$setupDev/anyDesk"` |
| `/home/dev/core/setupDev/setup` | 58 | false | `runSetupStep rustDesk "$setupDev/rustDesk"` |
| `/home/dev/core/setupDev/setup` | 59 | false | `runSetupStep compass --interactive "$setupDev/compass"` |
| `/home/dev/core/setupDev/setup` | 60 | false | `runSetupStep beyondCompare "$setupDev/beyondCompare"` |
| `/home/dev/core/setupDev/setup` | 61 | false | `runSetupStep safeEyes "$setupDev/safeEyes"` |
| `/home/dev/core/setupDev/setup` | 63 | false | `runSetupStep giveAccessToRoot "$setupDev/giveAccessToRoot"` |
| `/home/dev/core/setupDev/setup` | 64 | false | `runSetupStep addPersianInputSource "$setupDev/addPersianInputSource"` |
| `/home/dev/core/setupDev/setup` | 65 | false | `runSetupStep setLocaleToEnglishUs "$setupDev/setLocaleToEnglishUs"` |
| `/home/dev/core/setupDev/setup` | 66 | false | `runSetupStep configureKeyboard "$setupDev/configureKeyboard"` |
| `/home/dev/core/setupDev/setup` | 67 | false | `runSetupStep setFavoriteApps "$setupDev/setFavoriteApps"` |
| `/home/dev/core/setupDev/setup` | 68 | false | `runSetupStep setChromeAsDefaultBrowser "$setupDev/setChromeAsDefaultBrowser"` |
| `/home/dev/core/setupDev/setup` | 69 | false | `runSetupStep disableWayland "$setupDev/disableWayland"` |
| `/home/dev/core/setupDev/setup` | 70 | false | `runSetupStep setAppsToOpenMaximized "$setupDev/setAppsToOpenMaximized"` |
| `/home/dev/core/setupDev/setup` | 71 | false | `runSetupStep preventDockAutoHide "$setupDev/preventDockAutoHide"` |
| `/home/dev/core/setupDev/setup` | 72 | false | `runSetupStep increaseLimits "$setupDev/increaseLimits"` |
| `/home/dev/core/setupDev/setup` | 73 | false | `runSetupStep preventDimmingAndSleeping "$setupDev/preventDimmingAndSleeping"` |
| `/home/dev/core/setupDev/setup` | 74 | false | `runSetupStep preventMultipleWorkspaces "$setupDev/preventMultipleWorkspaces"` |
| `/home/dev/core/setupDev/setup` | 75 | false | `runSetupStep disableAutomaticScreenLock "$setupDev/disableAutomaticScreenLock"` |
| `/home/dev/core/setupDev/setup` | 76 | false | `runSetupStep setCalculatorThousandsSeparator "$setupDev/setCalculatorThousandsSeparator"` |
| `/home/dev/core/setupDev/setup` | 77 | false | `runSetupStep setTimeZone "$setupDev/setTimeZone"` |
| `/home/dev/core/setupDev/setup` | 78 | false | `runSetupStep enableDnd "$setupDev/enableDnd"` |
| `/home/dev/core/setupDev/setup` | 79 | false | `runSetupStep disableScreenshotSound "$setupDev/disableScreenshotSound"` |
| `/home/dev/core/setupDev/setup` | 80 | false | `runSetupStep configureDockerForUser "$setupDev/configureDockerForUser"` |
| `/home/dev/core/setupDev/setup` | 81 | false | `runSetupStep setInstallationDate "$setupDev/setInstallationDate"` |
| `/home/dev/core/setupDev/setup` | 82 | false | `runSetupStep recheckAptSources "$setupDev/removeProblematicSources"` |
| `/home/dev/core/setupDev/setup` | 84 | false | `runSetupStep disableInertialScrolling "$setupDev/disableInertialScrolling"` |
| `/home/dev/core/setupDev/setupTests` | 4 | false | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/setup` |
| `/home/dev/core/setupDev/setupTests` | 6 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/setupTests` | 7 | false | `cat > "$testDirectory/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/setupTests` | 17 | false | `[[ $2 == --interactive && $3 == "$setupDev/$1" ]] \\|\\| exit 1` |
| `/home/dev/core/setupDev/setupTests` | 21 | false | `printf '%s\n' "$1"` |
| `/home/dev/core/setupDev/setupTests` | 24 | false | `scripts="$testDirectory" setupDev="$testDirectory" homeDir="$testDirectory" \` |
| `/home/dev/core/setupDev/setupTests` | 25 | false | `bash "$sourcePath" > "$testDirectory/steps"` |
| `/home/dev/core/setupDev/setupTests` | 26 | false | `mapfile -t steps < "$testDirectory/steps"` |
| `/home/dev/core/setupDev/setupTests` | 29 | false | `[[ $(rg -c '^removeProblematicSources$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 30 | false | `[[ $(rg -c '^compass$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 31 | false | `[[ $(rg -c '^archive$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 32 | false | `[[ $(rg -c '^docker$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 33 | false | `[[ $(rg -c '^configureDockerForUser$' "$testDirectory/steps") == 1 ]]` |
| `/home/dev/core/setupDev/setupTests` | 34 | false | `if rg -q '^(createContainerEngineMirrors\\|configContainerEngine)$' "$testDirectory/steps"; then` |
| `/home/dev/core/setupDev/speedTest` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/spellChecker` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/spellChecker` | 4 | false | `. "$scripts/logger.sh"` |
| `/home/dev/core/setupDev/spellChecker` | 7 | false | `local ext="streetsidesoftware.code-spell-checker"` |
| `/home/dev/core/setupDev/spellChecker` | 12 | false | `\\| rg "$ext" \` |
| `/home/dev/core/setupDev/spellChecker` | 16 | false | `-H "Content-Type: application/json" \` |
| `/home/dev/core/setupDev/spellChecker` | 17 | false | `-H "Accept: application/json; api-version=7.1-preview.1" \` |
| `/home/dev/core/setupDev/spellChecker` | 19 | false | `"filters":[` |
| `/home/dev/core/setupDev/spellChecker` | 21 | false | `"criteria":[{"filterType":7,"value":"streetsidesoftware.code-spell-checker"}]` |
| `/home/dev/core/setupDev/spellChecker` | 24 | false | `"flags":914` |
| `/home/dev/core/setupDev/spellChecker` | 26 | false | `"https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery?api-version=7.1-preview.1" \` |
| `/home/dev/core/setupDev/spellChecker` | 27 | false | `\\| rg -oP '"version":"\K[^"]+' \` |
| `/home/dev/core/setupDev/spellChecker` | 30 | false | `if [ -n "$installed" ] && [ "$installed" = "$latest" ]; then` |
| `/home/dev/core/setupDev/spellChecker` | 34 | false | `info "installed: $installed"` |
| `/home/dev/core/setupDev/spellChecker` | 35 | false | `success "latest: $latest"` |
| `/home/dev/core/setupDev/spellChecker` | 37 | false | `code --uninstall-extension "$ext" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/core/setupDev/spellChecker` | 38 | false | `timeout 50s code --install-extension "$ext" --force` |
| `/home/dev/core/setupDev/stretchly` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/stretchly` | 6 | false | `wget -q --show-progress $(curl -s https://api.github.com/repos/hovancik/stretchly/releases/latest \\| rg "browser_download_url.*amd64.deb" \\| cut -d : -f 2,3 \\| tr -d \")` |
| `/home/dev/core/setupDev/tailscale` | 4 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/tailscale` | 7 | false | `bash "$scripts/configurePackageRepository" tailscale "stable/ubuntu/$VERSION_CODENAME.noarmor.gpg" stable/ubuntu "$VERSION_CODENAME" main \` |
| `/home/dev/core/setupDev/tailscaleTests` | 4 | false | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/tailscale` |
| `/home/dev/core/setupDev/tailscaleTests` | 8 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/tailscaleTests` | 9 | false | `mkdir "$testDirectory/bin" "$testDirectory/scripts"` |
| `/home/dev/core/setupDev/tailscaleTests` | 10 | false | `printf 'source "%s"\n' "${sourcePath%/*}/../scripts/installer.sh" > "$testDirectory/scripts/installer.sh"` |
| `/home/dev/core/setupDev/tailscaleTests` | 11 | false | `cat >> "$testDirectory/scripts/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/tailscaleTests` | 13 | false | `if [[ $1 == -v && $2 == "$commandName" ]]; then` |
| `/home/dev/core/setupDev/tailscaleTests` | 14 | false | `[[ -x "$testDirectory/bin/$commandName" ]]` |
| `/home/dev/core/setupDev/tailscaleTests` | 16 | true | `builtin command "$@"` |
| `/home/dev/core/setupDev/tailscaleTests` | 20 | false | `cat > "$testDirectory/scripts/configurePackageRepository" <<'SCRIPT'` |
| `/home/dev/core/setupDev/tailscaleTests` | 22 | true | `printf '%s\n' "$*" >> "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/tailscaleTests` | 25 | false | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/setupDev/tailscaleTests` | 27 | false | `[[ $* == "apt-get install -y $packageName" ]] \\|\\| exit 1` |
| `/home/dev/core/setupDev/tailscaleTests` | 28 | true | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/tailscaleTests` | 29 | false | `printf '#!/usr/bin/env bash\nexit 0\n' > "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/tailscaleTests` | 30 | false | `chmod +x "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/tailscaleTests` | 32 | false | `chmod +x "$testDirectory/bin/sudo"` |
| `/home/dev/core/setupDev/tailscaleTests` | 34 | false | `export scripts="$testDirectory/scripts" PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/setupDev/tailscaleTests` | 35 | false | `export INSTALL_LOG="$testDirectory/installLog" REPOSITORY_LOG="$testDirectory/repositoryLog"` |
| `/home/dev/core/setupDev/tailscaleTests` | 36 | false | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/tailscaleTests` | 37 | false | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/tailscaleTests` | 38 | false | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/tailscaleTests` | 39 | false | `[[ $(wc -l < "$REPOSITORY_LOG") == 2 ]]` |
| `/home/dev/core/setupDev/tailscaleTests` | 40 | false | `rg -q "^${sourcePath##*/} " "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/tailscaleTests` | 41 | false | `if FAIL_REPOSITORY=true bash "$sourcePath"; then exit 1; fi` |
| `/home/dev/core/setupDev/tailscaleTests` | 42 | false | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/vsCode` | 4 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/vsCode` | 6 | false | `bash "$scripts/configurePackageRepository" vsCode keys/microsoft.asc repos/code stable main \` |
| `/home/dev/core/setupDev/vsCodeTests` | 4 | false | `sourcePath=$(cd -- "${BASH_SOURCE[0]%/*}" && pwd)/vsCode` |
| `/home/dev/core/setupDev/vsCodeTests` | 8 | false | `trap 'rm -rf -- "$testDirectory"' EXIT` |
| `/home/dev/core/setupDev/vsCodeTests` | 9 | false | `mkdir "$testDirectory/bin" "$testDirectory/scripts"` |
| `/home/dev/core/setupDev/vsCodeTests` | 10 | false | `printf 'source "%s"\n' "${sourcePath%/*}/../scripts/installer.sh" > "$testDirectory/scripts/installer.sh"` |
| `/home/dev/core/setupDev/vsCodeTests` | 11 | false | `cat >> "$testDirectory/scripts/installer.sh" <<'SCRIPT'` |
| `/home/dev/core/setupDev/vsCodeTests` | 13 | false | `if [[ $1 == -v && $2 == "$commandName" ]]; then` |
| `/home/dev/core/setupDev/vsCodeTests` | 14 | false | `[[ -x "$testDirectory/bin/$commandName" ]]` |
| `/home/dev/core/setupDev/vsCodeTests` | 16 | true | `builtin command "$@"` |
| `/home/dev/core/setupDev/vsCodeTests` | 20 | false | `cat > "$testDirectory/scripts/configurePackageRepository" <<'SCRIPT'` |
| `/home/dev/core/setupDev/vsCodeTests` | 22 | true | `printf '%s\n' "$*" >> "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/vsCodeTests` | 25 | false | `cat > "$testDirectory/bin/sudo" <<'SCRIPT'` |
| `/home/dev/core/setupDev/vsCodeTests` | 27 | false | `[[ $* == "apt-get install -y $packageName" ]] \\|\\| exit 1` |
| `/home/dev/core/setupDev/vsCodeTests` | 28 | true | `printf '%s\n' "$*" >> "$INSTALL_LOG"` |
| `/home/dev/core/setupDev/vsCodeTests` | 29 | false | `printf '#!/usr/bin/env bash\nexit 0\n' > "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/vsCodeTests` | 30 | false | `chmod +x "$testDirectory/bin/$commandName"` |
| `/home/dev/core/setupDev/vsCodeTests` | 32 | false | `chmod +x "$testDirectory/bin/sudo"` |
| `/home/dev/core/setupDev/vsCodeTests` | 34 | false | `export scripts="$testDirectory/scripts" PATH="$testDirectory/bin:$PATH"` |
| `/home/dev/core/setupDev/vsCodeTests` | 35 | false | `export INSTALL_LOG="$testDirectory/installLog" REPOSITORY_LOG="$testDirectory/repositoryLog"` |
| `/home/dev/core/setupDev/vsCodeTests` | 36 | false | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/vsCodeTests` | 37 | false | `bash "$sourcePath"` |
| `/home/dev/core/setupDev/vsCodeTests` | 38 | false | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/vsCodeTests` | 39 | false | `[[ $(wc -l < "$REPOSITORY_LOG") == 2 ]]` |
| `/home/dev/core/setupDev/vsCodeTests` | 40 | false | `rg -q "^${sourcePath##*/} " "$REPOSITORY_LOG"` |
| `/home/dev/core/setupDev/vsCodeTests` | 41 | false | `if FAIL_REPOSITORY=true bash "$sourcePath"; then exit 1; fi` |
| `/home/dev/core/setupDev/vsCodeTests` | 42 | false | `[[ $(wc -l < "$INSTALL_LOG") == 1 ]]` |
| `/home/dev/core/setupDev/warpCli` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/core/setupDev/warpCli` | 7 | false | `echo "deb [arch=amd64 signed-by=/usr/share/keyrings/cloudflare-warp-archive-keyring.gpg] https://pkg.cloudflareclient.com/ $(lsb_release -cs) main" \\| sudo tee /etc/apt/sources.list.d/cloudflare-client.list` |
| `/home/dev/imageRegistry/createWebServerConfig` | 3 | false | `domain="$1"` |
| `/home/dev/imageRegistry/createWebServerConfig` | 4 | false | `template="webServerTemplate"` |
| `/home/dev/imageRegistry/createWebServerConfig` | 5 | false | `out="webServer"` |
| `/home/dev/imageRegistry/createWebServerConfig` | 7 | false | `sed "s/domain/$domain/g" "$template" > "$out"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 4 | false | `keycloakUrl="https://accounts.pydr.ir"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 5 | false | `realm="MenuTime"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 6 | false | `clientId="admin-cli"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 7 | false | `username="username"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 8 | false | `password="password"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 9 | false | `roleName="Tenant"` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 11 | false | `adminToken=$(curl -s -X POST "$keycloakUrl/realms/master/protocol/openid-connect/token" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 12 | false | `-H "Content-Type: application/x-www-form-urlencoded" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 13 | false | `-d "username=$username" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 14 | false | `-d "password=$password" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 15 | false | `-d "grant_type=password" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 16 | false | `-d "client_id=$clientId" \\| jq -r '.access_token')` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 20 | false | `roleId=$(curl -s -X GET "$keycloakUrl/admin/realms/$realm/roles/$roleName" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 21 | false | `-H "Authorization: Bearer $adminToken" \\| jq -r '.id')` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 23 | false | `userIds=$(curl -s -X GET "$keycloakUrl/admin/realms/$realm/users" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 24 | false | `-H "Authorization: Bearer $adminToken" \\| jq -r '.[].id')` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 27 | false | `curl -s -X POST "$keycloakUrl/admin/realms/$realm/users/$userId/role-mappings/realm" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 28 | false | `-H "Authorization: Bearer $adminToken" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 29 | false | `-H "Content-Type: application/json" \` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 30 | false | `-d '[{"id":"'$roleId'","name":"'$roleName'"}]'` |
| `/home/dev/private/addRoleToAllUsersInKeycloak` | 33 | false | `echo "$roleName role added to all users in the $realm realm."` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 4 | false | `payloadUrl="https://api.holism.ir/push/save"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 5 | false | `contentType="json"  # for application/json` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 6 | false | `events='["push"]'  # Add any other events if needed` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 10 | false | `visibilities=("public" "private" "internal")` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 16 | false | `for visibility in "${visibilities[@]}"; do` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 21 | false | `repos=$(gh api "user/repos" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 23 | false | `-f visibility="$visibility" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 24 | false | `-f per_page="$perPage" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 25 | false | `-f page="$page" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 26 | false | `--jq '.[] \\| select(.permissions.admin == true) \\| "\(.owner.login)/\(.name)"')` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 29 | false | `if [ -z "$repos" ]; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 30 | false | `echo "All $visibility repositories processed."` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 36 | false | `echo ""` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 37 | false | `echo ""` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 38 | false | `echo "Processing repository: $repo"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 41 | false | `webhooks=$(gh api "/repos/$repo/hooks" -X GET --jq '.[] \\| select(.config.url == "'"$payloadUrl"'") \\| .id')` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 44 | true | `if [ -n "$webhooks" ]; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 46 | false | `echo "Deleting old webhook with ID: $webhook"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 47 | false | `gh api "/repos/$repo/hooks/$webhook" -X DELETE` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 48 | false | `echo "Deleted webhook with ID: $webhook"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 53 | false | `echo "Setting new webhook for repository: $repo"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 56 | false | `"/repos/$repo/hooks" \` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 59 | false | `"name": "web",` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 60 | false | `"active": $active,` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 61 | false | `"events": $events,` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 62 | false | `"config": {` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 63 | false | `"url": "$payloadUrl?domain=holism.ir",` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 64 | false | `"content_type": "$contentType"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 71 | true | `if echo "$response" \\| rg -q '"Not Found"'; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 72 | false | `echo "Failed to set webhook for $repo: Repository not found or insufficient permissions."` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 73 | true | `elif echo "$response" \\| rg -q '"Hook already exists on this repository"'; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 74 | false | `echo "Webhook already exists"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 75 | true | `elif echo "$response" \\| rg -q '"message":"'; then` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 76 | true | `echo "Failed to set webhook for $repo: $response"` |
| `/home/dev/private/addWebhookToAllGitHubRepos` | 78 | false | `echo "Webhook set successfully for $repo"` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 9 | false | `echo "Removing $username from $org organization..."` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 10 | false | `repos=$(gh api "/orgs/$org/repos" --paginate \\| jq -r '.[].full_name')` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 12 | false | `echo "Removing $username from $repo repository..."` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 13 | false | `gh api -X DELETE "/repos/$repo/collaborators/$username"` |
| `/home/dev/private/removeGitHubUserFromAllGitHubOrgsAndRepos` | 17 | false | `echo "User $username removed from all organizations and repositories."` |
| `/home/dev/server/commands/addPublicKey` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/addPublicKey` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/addPublicKey` | 14 | false | `user="$1"` |
| `/home/dev/server/commands/addPublicKey` | 16 | false | `if [[ ${#user} -ne 20 ]] \\|\\| ! isValidUserPrefix "$user" \\|\\| ! id "$user" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/addPublicKey` | 23 | false | `if [[ ! "$publicKey" =~ ^(ssh-\\|ecdsa-\\|sk-ssh-\\|sk-ecdsa-) ]]; then` |
| `/home/dev/server/commands/addPublicKey` | 28 | false | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/commands/addPublicKey` | 29 | false | `authorizedKeys="$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/commands/addPublicKey` | 31 | false | `if ! rg -qxF -- "$publicKey" "$authorizedKeys"; then` |
| `/home/dev/server/commands/addPublicKey` | 32 | false | `printf '%s\n' "$publicKey" >> "$authorizedKeys"` |
| `/home/dev/server/commands/addPublicKey` | 35 | false | `chown "$user:$user" "$authorizedKeys"` |
| `/home/dev/server/commands/addPublicKey` | 36 | false | `chmod 600 "$authorizedKeys"` |
| `/home/dev/server/commands/certificate` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/certificate` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/certificate` | 7 | false | `if [[ -z "${1:-}" \\|\\| -z "${2:-}" ]]; then` |
| `/home/dev/server/commands/certificate` | 12 | false | `name="$1"` |
| `/home/dev/server/commands/certificate` | 13 | false | `sanCsv="$2"` |
| `/home/dev/server/commands/certificate` | 14 | false | `read -ra subjectAlternativeNames <<< "${sanCsv//,/ }"` |
| `/home/dev/server/commands/certificate` | 16 | false | `if [[ "${#subjectAlternativeNames[@]}" -eq 0 ]]; then` |
| `/home/dev/server/commands/certificate` | 21 | false | `args=(certbot certonly --cert-name "$name")` |
| `/home/dev/server/commands/certificate` | 22 | false | `for subjectAlternativeName in "${subjectAlternativeNames[@]}"; do` |
| `/home/dev/server/commands/certificate` | 23 | false | `args+=(-d "$subjectAlternativeName")` |
| `/home/dev/server/commands/certificate` | 26 | false | `"${args[@]}"` |
| `/home/dev/server/commands/certificates` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/certificates` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/certificates` | 5 | false | `. "/holism/server/scripts/logger.sh"` |
| `/home/dev/server/commands/certificates` | 6 | false | `. "/holism/server/scripts/certificateStatus.sh"` |
| `/home/dev/server/commands/certificates` | 9 | false | `local seconds="$1"` |
| `/home/dev/server/commands/certificates` | 16 | false | `((years)) && result+="$years years "` |
| `/home/dev/server/commands/certificates` | 17 | false | `((months)) && result+="$months months "` |
| `/home/dev/server/commands/certificates` | 18 | false | `((days)) && result+="$days days "` |
| `/home/dev/server/commands/certificates` | 19 | false | `((hours)) && result+="$hours hours"` |
| `/home/dev/server/commands/certificates` | 20 | false | `printf '%s' "${result:-less than 1 hour}"` |
| `/home/dev/server/commands/certificates` | 30 | false | `for domain in "${healthyCertificates[@]}"; do` |
| `/home/dev/server/commands/certificates` | 31 | false | `certificatePath="/etc/letsencrypt/live/$domain/fullchain.pem"` |
| `/home/dev/server/commands/certificates` | 32 | false | `expiration=$(openssl x509 -in "$certificatePath" -noout -enddate \\| sed 's/^notAfter=//')` |
| `/home/dev/server/commands/certificates` | 33 | true | `expirationTimestamp=$(date -d "$expiration" +%s)` |
| `/home/dev/server/commands/certificates` | 35 | true | `printf '%s\t%s\n' "$domain" "$(formatRemainingTime "$remainingSeconds")"` |
| `/home/dev/server/commands/certificates` | 42 | false | `for domain in "${expiredCertificates[@]}"; do` |
| `/home/dev/server/commands/certificates` | 43 | false | `error "$domain"` |
| `/home/dev/server/commands/certificates` | 49 | false | `for domain in "${brokenCertificates[@]}"; do` |
| `/home/dev/server/commands/certificates` | 50 | false | `error "$domain"` |
| `/home/dev/server/commands/changeCertificateName` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/changeCertificateName` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/changeCertificateName` | 5 | false | `domain="$1"` |
| `/home/dev/server/commands/changeCertificateName` | 8 | false | `sed -Ei "s#/live/[^/]+/#/live/${domain}/#g" {} +` |
| `/home/dev/server/commands/clean` | 10 | false | `if ! flock -n "$lockDescriptor"; then` |
| `/home/dev/server/commands/clean` | 15 | false | `scriptDirectory=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../scripts" && pwd)` |
| `/home/dev/server/commands/clean` | 16 | false | `. "$scriptDirectory/cleanDocker.sh"` |
| `/home/dev/server/commands/clean` | 21 | false | `printf '\n%s\n' "$label"` |
| `/home/dev/server/commands/clean` | 22 | true | `if ! "$@"; then` |
| `/home/dev/server/commands/clean` | 23 | false | `printf 'Cleanup failed: %s\n' "$label" >&2` |
| `/home/dev/server/commands/clean` | 42 | false | `[[ $(stat -c %u -- "$userHome") == "$userId" ]] \\|\\| continue` |
| `/home/dev/server/commands/clean` | 43 | false | `runCleanup "Clean caches and stale logs for $userName" \` |
| `/home/dev/server/commands/clean` | 44 | false | `runuser --user "$userName" -- bash "$scriptDirectory/cleanUserFiles.sh" "$userHome"` |
| `/home/dev/server/commands/clean` | 45 | false | `done <<< "$accounts"` |
| `/home/dev/server/commands/clean` | 49 | false | `exit "$status"` |
| `/home/dev/server/commands/clearCache` | 10 | false | `printf 'Error: %s\n' "$1" >&2` |
| `/home/dev/server/commands/clearCache` | 19 | false | `if [[ "$expectsPassword" == true ]]; then` |
| `/home/dev/server/commands/clearCache` | 20 | false | `cachePassword="$commandPart"` |
| `/home/dev/server/commands/clearCache` | 24 | false | `if [[ "$commandPart" == '--requirepass' ]]; then` |
| `/home/dev/server/commands/clearCache` | 27 | false | `done < <(docker inspect --format '{{range .Config.Cmd}}{{println .}}{{end}}' "$cacheContainer")` |
| `/home/dev/server/commands/clearCache` | 29 | false | `fail "Could not find the Redis password for $cacheContainer."` |
| `/home/dev/server/commands/clearCache` | 36 | false | `deletedInBatch=$(docker exec "$cacheContainer" redis-cli \` |
| `/home/dev/server/commands/clearCache` | 39 | false | `-a "$cachePassword" \` |
| `/home/dev/server/commands/clearCache` | 40 | false | `UNLINK "${cacheKeys[@]}")` |
| `/home/dev/server/commands/clearCache` | 50 | false | `if [[ "$1" == '--help' \\|\\| "$1" == '-h' ]]; then` |
| `/home/dev/server/commands/clearCache` | 55 | true | `for segment in "$@"; do` |
| `/home/dev/server/commands/clearCache` | 56 | false | `[[ "$segment" =~ ^[a-zA-Z0-9]+$ ]] \\|\\| fail "Invalid cache segment: $segment"` |
| `/home/dev/server/commands/clearCache` | 59 | true | `cachePrefix=$(IFS=-; printf '%s' "$*")` |
| `/home/dev/server/commands/clearCache` | 60 | false | `cacheRepo="$1"` |
| `/home/dev/server/commands/clearCache` | 62 | false | `if [[ "$cacheRepo" =~ ^(.+)theme[0-9]+$ ]]; then` |
| `/home/dev/server/commands/clearCache` | 63 | false | `cacheRepo="${BASH_REMATCH[1]}"` |
| `/home/dev/server/commands/clearCache` | 66 | false | `cacheContainer="${cacheRepo}Cache"` |
| `/home/dev/server/commands/clearCache` | 69 | false | `trap 'rm -f "$keysFile"' EXIT` |
| `/home/dev/server/commands/clearCache` | 71 | false | `if ! docker inspect "$cacheContainer" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/clearCache` | 72 | false | `printf 'Cache container not found; skipping: %s\n' "$cacheContainer"` |
| `/home/dev/server/commands/clearCache` | 75 | false | `[[ "$(docker inspect --format '{{.State.Running}}' "$cacheContainer")" == true ]] \\|\\| fail "Cache container is not running: $cacheContainer"` |
| `/home/dev/server/commands/clearCache` | 79 | false | `if ! docker exec "$cacheContainer" redis-cli \` |
| `/home/dev/server/commands/clearCache` | 82 | false | `-a "$cachePassword" \` |
| `/home/dev/server/commands/clearCache` | 84 | false | `--pattern "$cachePrefix-*" > "$keysFile"; then` |
| `/home/dev/server/commands/clearCache` | 85 | false | `fail "Could not scan $cacheContainer."` |
| `/home/dev/server/commands/clearCache` | 88 | false | `if [[ "$(docker exec "$cacheContainer" redis-cli \` |
| `/home/dev/server/commands/clearCache` | 91 | false | `-a "$cachePassword" \` |
| `/home/dev/server/commands/clearCache` | 92 | false | `EXISTS "$cachePrefix")" == 1 ]]; then` |
| `/home/dev/server/commands/clearCache` | 93 | false | `printf '%s\n' "$cachePrefix" >> "$keysFile"` |
| `/home/dev/server/commands/clearCache` | 96 | false | `matchCount=$(wc -l < "$keysFile")` |
| `/home/dev/server/commands/clearCache` | 98 | false | `printf 'No cache keys matched %s.\n' "$cachePrefix"` |
| `/home/dev/server/commands/clearCache` | 105 | false | `cacheKeys+=("$cacheKey")` |
| `/home/dev/server/commands/clearCache` | 109 | false | `done < "$keysFile"` |
| `/home/dev/server/commands/clearCache` | 112 | false | `printf 'Cleared %d cache keys matching %s.\n' "$deletedCount" "$cachePrefix"` |
| `/home/dev/server/commands/compress` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/compress` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/compress` | 6 | false | `zip -r "$(basename "$PWD")" ./*` |
| `/home/dev/server/commands/containers` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/containers` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/containers` | 8 | false | `docker container ls -a --format "$containerFormat"` |
| `/home/dev/server/commands/containers` | 10 | false | `docker container ls -a --format "$containerFormat" \\| rg "$1"` |
| `/home/dev/server/commands/createUser` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/createUser` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/createUser` | 14 | false | `if ! isValidUserPrefix "$1"; then` |
| `/home/dev/server/commands/createUser` | 19 | false | `userName=$(createUser "$1")` |
| `/home/dev/server/commands/createUser` | 20 | false | `/holism/server/commands/installUpdateSchedule "$userName"` |
| `/home/dev/server/commands/createUser` | 21 | false | `printf '%s\n' "$userName"` |
| `/home/dev/server/commands/deleteCertificates` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/deleteCertificates` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/deleteCertificates` | 5 | false | `. "/holism/server/scripts/logger.sh"` |
| `/home/dev/server/commands/deleteCertificates` | 6 | false | `. "/holism/server/scripts/certificateStatus.sh"` |
| `/home/dev/server/commands/deleteCertificates` | 9 | false | `local domain="$1"` |
| `/home/dev/server/commands/deleteCertificates` | 10 | false | `local certificateReference="/etc/letsencrypt/live/$domain/"` |
| `/home/dev/server/commands/deleteCertificates` | 13 | false | `if rg -Fq "$certificateReference" "$configPath" 2>/dev/null; then` |
| `/home/dev/server/commands/deleteCertificates` | 14 | false | `rm -f -- "$configPath"` |
| `/home/dev/server/commands/deleteCertificates` | 18 | false | `certbot delete --cert-name "$domain" --non-interactive >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/commands/deleteCertificates` | 20 | false | `"/etc/letsencrypt/live/$domain" \` |
| `/home/dev/server/commands/deleteCertificates` | 21 | false | `"/etc/letsencrypt/archive/$domain" \` |
| `/home/dev/server/commands/deleteCertificates` | 22 | false | `"/etc/letsencrypt/renewal/$domain.conf"` |
| `/home/dev/server/commands/deleteCertificates` | 23 | false | `success "Deleted certificate: $domain"` |
| `/home/dev/server/commands/deleteCertificates` | 28 | false | `if [[ -n "$1" ]]; then` |
| `/home/dev/server/commands/deleteCertificates` | 29 | false | `IFS=',' read -ra requestedCertificates <<< "$1"` |
| `/home/dev/server/commands/deleteCertificates` | 30 | false | `for domain in "${requestedCertificates[@]}"; do` |
| `/home/dev/server/commands/deleteCertificates` | 31 | false | `domain=$(printf '%s' "$domain" \\| sed -E 's/^[[:space:]]+//; s/[[:space:]]+$//')` |
| `/home/dev/server/commands/deleteCertificates` | 32 | false | `if [[ -n "$domain" ]]; then` |
| `/home/dev/server/commands/deleteCertificates` | 33 | false | `deleteCertificateFiles "$domain"` |
| `/home/dev/server/commands/deleteCertificates` | 37 | false | `for domain in "${expiredCertificates[@]}" "${brokenCertificates[@]}"; do` |
| `/home/dev/server/commands/deleteCertificates` | 38 | false | `deleteCertificateFiles "$domain"` |
| `/home/dev/server/commands/deleteUser` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/deleteUser` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/deleteUser` | 14 | false | `user="$1"` |
| `/home/dev/server/commands/deleteUser` | 16 | false | `if [[ ${#user} -ne 20 ]] \\|\\| ! isValidUserPrefix "$user" \\|\\| ! id "$user" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/deleteUser` | 21 | false | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/commands/deleteUser` | 22 | false | `userId=$(id -u "$user")` |
| `/home/dev/server/commands/deleteUser` | 24 | false | `if [[ "$homeDir" != "/home/$user" ]]; then` |
| `/home/dev/server/commands/deleteUser` | 25 | false | `printf 'Refusing to delete a user with an unexpected home directory: %s\n' "$homeDir" >&2` |
| `/home/dev/server/commands/deleteUser` | 32 | false | `-user "$user" \` |
| `/home/dev/server/commands/deleteUser` | 33 | false | `! -path "$homeDir" \` |
| `/home/dev/server/commands/deleteUser` | 34 | false | `! -path "$homeDir/*" \` |
| `/home/dev/server/commands/deleteUser` | 35 | false | `! -path "/run/user/$userId" \` |
| `/home/dev/server/commands/deleteUser` | 36 | false | `! -path "/run/user/$userId/*" \` |
| `/home/dev/server/commands/deleteUser` | 42 | false | `printf 'User %s owns resources outside %s:\n' "$user" "$homeDir" >&2` |
| `/home/dev/server/commands/deleteUser` | 43 | false | `printf '  %q\n' "${ownedResources[@]}" >&2` |
| `/home/dev/server/commands/deleteUser` | 48 | false | `printf 'Top-level directories in %s:\n' "$homeDir"` |
| `/home/dev/server/commands/deleteUser` | 50 | false | `find "$homeDir" \` |
| `/home/dev/server/commands/deleteUser` | 61 | false | `printf '  %q\n' "${homeDirectories[@]}"` |
| `/home/dev/server/commands/deleteUser` | 64 | false | `printf 'Delete user %s and all data in %s? [y/N] ' "$user" "$homeDir"` |
| `/home/dev/server/commands/deleteUser` | 67 | false | `if [[ "$confirmation" != 'y' && "$confirmation" != 'Y' ]]; then` |
| `/home/dev/server/commands/deleteUser` | 75 | false | `rm -f "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 79 | false | `if [[ -f "$usersFile" ]]; then` |
| `/home/dev/server/commands/deleteUser` | 80 | false | `while IFS= read -r listedUser \\|\\| [[ -n "$listedUser" ]]; do` |
| `/home/dev/server/commands/deleteUser` | 81 | false | `trimmedUser=$(printf '%s' "$listedUser" \\| xargs)` |
| `/home/dev/server/commands/deleteUser` | 82 | false | `[[ "$trimmedUser" == "$user" ]] \\|\\| printf '%s\n' "$listedUser" >> "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 83 | false | `done < "$usersFile"` |
| `/home/dev/server/commands/deleteUser` | 86 | false | `runForUser "$user" "$homeDir" "$userId" systemctl --user disable --now docker.service >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/commands/deleteUser` | 87 | false | `loginctl disable-linger "$user"` |
| `/home/dev/server/commands/deleteUser` | 88 | false | `pkill -KILL -u "$user" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/commands/deleteUser` | 89 | false | `userdel --remove "$user"` |
| `/home/dev/server/commands/deleteUser` | 91 | false | `if [[ -f "$usersFile" ]]; then` |
| `/home/dev/server/commands/deleteUser` | 92 | false | `chown --reference="$usersFile" "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 93 | false | `chmod --reference="$usersFile" "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 94 | false | `mv "$usersFileReplacement" "$usersFile"` |
| `/home/dev/server/commands/deleteUser` | 97 | false | `rm -f "$usersFileReplacement"` |
| `/home/dev/server/commands/deleteUser` | 101 | false | `printf 'Deleted user %s.\n' "$user"` |
| `/home/dev/server/commands/dockerStats` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/dockerStats` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/fixPackage` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/fixPackage` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/fixPackage` | 13 | false | `version=$(node -p "require('./package-lock.json').packages['node_modules/' + process.argv[1]]?.version \\|\\| ''" "$library")` |
| `/home/dev/server/commands/fixPackage` | 15 | false | `echo "Library not found in package-lock.json: $library"` |
| `/home/dev/server/commands/fixPackage` | 19 | false | `specification="${library}@${version}"` |
| `/home/dev/server/commands/fixPackage` | 20 | false | `npm cache ls "$specification" \\|` |
| `/home/dev/server/commands/fixPackage` | 23 | false | `npm cache clean "$cacheKey" --force` |
| `/home/dev/server/commands/fixPackage` | 27 | false | `npm cache add "$specification" --registry="$registry"` |
| `/home/dev/server/commands/fixPackage` | 30 | false | `packageDirectory="node_modules/$library"` |
| `/home/dev/server/commands/fixPackage` | 31 | false | `packageParent=$(dirname "$packageDirectory")` |
| `/home/dev/server/commands/fixPackage` | 32 | false | `packageName=$(basename "$library")` |
| `/home/dev/server/commands/fixPackage` | 34 | false | `rm -rf "$packageDirectory"` |
| `/home/dev/server/commands/fixPackage` | 35 | false | `find "$packageParent" \` |
| `/home/dev/server/commands/fixPackage` | 39 | false | `-name ".${packageName}-*" \` |
| `/home/dev/server/commands/fixPackage` | 42 | false | `npm install "$specification" \` |
| `/home/dev/server/commands/fixPackage` | 45 | false | `--registry="$registry"` |
| `/home/dev/server/commands/images` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/images` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/images` | 5 | false | `format="table {{.Repository}}\t{{.Tag}}\t{{.ID}}\t{{.CreatedSince}}\t{{.Size}}"` |
| `/home/dev/server/commands/images` | 8 | false | `docker images --format "$format"` |
| `/home/dev/server/commands/images` | 10 | false | `docker images --format "$format" \\| rg "$1"` |
| `/home/dev/server/commands/installBackupSchedule` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/installBackupSchedule` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/installBackupSchedule` | 9 | false | `instancePath="$HOME/$instanceName"` |
| `/home/dev/server/commands/installBackupSchedule` | 10 | false | `backupPath="$instancePath/backup"` |
| `/home/dev/server/commands/installBackupSchedule` | 17 | false | `trap 'rm -f "$scheduleFile"' EXIT` |
| `/home/dev/server/commands/installBackupSchedule` | 20 | true | `[[ $line == *"$backupPath"* ]] && continue` |
| `/home/dev/server/commands/installBackupSchedule` | 21 | true | `printf '%s\n' "$line" >> "$scheduleFile"` |
| `/home/dev/server/commands/installBackupSchedule` | 24 | false | `printf '0 %s * * * /usr/bin/flock -w 3600 /tmp/osBackup.lock %s >> %s/backupCron.log 2>&1\n' "$hour" "$backupPath" "$instancePath" >> "$scheduleFile"` |
| `/home/dev/server/commands/installBackupSchedule` | 25 | false | `crontab "$scheduleFile"` |
| `/home/dev/server/commands/installUpdateSchedule` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/installUpdateSchedule` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/installUpdateSchedule` | 30 | false | `userHome=$(getent passwd "$userName" \\| cut -d: -f6)` |
| `/home/dev/server/commands/installUpdateSchedule` | 31 | false | `[[ $userHome == "/home/$userName" && -d $userHome ]] \\|\\| return 1` |
| `/home/dev/server/commands/installUpdateSchedule` | 32 | false | `if [[ -e $backupLock && $(stat -c '%U' "$backupLock") != "$userName" ]]; then` |
| `/home/dev/server/commands/installUpdateSchedule` | 33 | false | `backupLock="/tmp/osBackup${userName}.lock"` |
| `/home/dev/server/commands/installUpdateSchedule` | 36 | false | `if systemctl cat "pm2-$userName.service" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/installUpdateSchedule` | 37 | false | `runtimeSchedule="0 0 * * 0 root /usr/bin/flock -n $backupLock /holism/server/commands/updateServerRuntime $userName >> $userHome/serverUpdates.log 2>&1"` |
| `/home/dev/server/commands/installUpdateSchedule` | 40 | false | `cat > "/etc/cron.d/holismUserUpdates${userName}" <<EOF` |
| `/home/dev/server/commands/installUpdateSchedule` | 47 | false | `chmod 0644 "/etc/cron.d/holismUserUpdates${userName}"` |
| `/home/dev/server/commands/installUpdateSchedule` | 51 | false | `installUserSchedule "$1"` |
| `/home/dev/server/commands/installUpdateSchedule` | 57 | false | `getent passwd "$userName" >/dev/null \\|\\| continue` |
| `/home/dev/server/commands/installUpdateSchedule` | 58 | false | `installUserSchedule "$userName"` |
| `/home/dev/server/commands/pullServer` | 7 | false | `local dir="$1"` |
| `/home/dev/server/commands/pullServer` | 10 | false | `echo "Pulling $dir..."` |
| `/home/dev/server/commands/pullServer` | 13 | false | `if timeout -s KILL 5s git -C "$dir" pull; then` |
| `/home/dev/server/commands/pullServer` | 18 | false | `echo "Attempt $retryCount failed for $dir. Retrying in 1 second..."` |
| `/home/dev/server/commands/pullServer` | 22 | false | `echo "Error: Failed to pull $dir after $maxRetries attempts." >&2` |
| `/home/dev/server/commands/pullServer` | 29 | false | `dir="${dir%/}"` |
| `/home/dev/server/commands/pullServer` | 31 | false | `if [ -e "$dir/.git" ]; then` |
| `/home/dev/server/commands/pullServer` | 32 | false | `pullRepo "$dir" &` |
| `/home/dev/server/commands/pullServer` | 33 | false | `pids+=("$!")` |
| `/home/dev/server/commands/pullServer` | 38 | false | `for pid in "${pids[@]}"; do` |
| `/home/dev/server/commands/pullServer` | 39 | false | `if ! wait "$pid"; then` |
| `/home/dev/server/commands/pullServer` | 45 | false | `echo "Completed with pull failures." >&2` |
| `/home/dev/server/commands/pullServer` | 49 | false | `echo "Done updating all repositories."` |
| `/home/dev/server/commands/ram` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/ram` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/ram` | 7 | false | `print "========================================"` |
| `/home/dev/server/commands/ram` | 8 | false | `printf "TOTAL: %-8s USED: %-8s FREE: %-8s\n", $2, $3, $4` |
| `/home/dev/server/commands/ram` | 9 | false | `print "========================================"` |
| `/home/dev/server/commands/ram` | 10 | false | `print ""` |
| `/home/dev/server/commands/ram` | 16 | false | `printf "%-8s %-8s %-12s %s\n", "PID", "%MEM", "RAM", "COMMAND"` |
| `/home/dev/server/commands/ram` | 22 | false | `ram = sprintf("%.2fG", ram_mb / 1024)` |
| `/home/dev/server/commands/ram` | 24 | false | `ram = sprintf("%.1fM", ram_mb)` |
| `/home/dev/server/commands/ram` | 26 | false | `printf "%-8s %-8s %-12s %s\n",` |
| `/home/dev/server/commands/renew` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/renew` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/renew` | 5 | false | `. "/holism/server/scripts/logger.sh"` |
| `/home/dev/server/commands/renew` | 7 | false | `if [[ -z "$1" ]]; then` |
| `/home/dev/server/commands/renew` | 8 | false | `error "Error - Please provide the certificate domain argument"` |
| `/home/dev/server/commands/renew` | 12 | false | `domain="$1"` |
| `/home/dev/server/commands/renew` | 14 | false | `if ! certbot certificates --cert-name "$domain" >/dev/null 2>&1; then` |
| `/home/dev/server/commands/renew` | 15 | false | `error "Error - Certificate not found: $domain"` |
| `/home/dev/server/commands/renew` | 19 | false | `info "Renewing certificate: $domain"` |
| `/home/dev/server/commands/renew` | 21 | false | `if certbot renew --cert-name "$domain" --force-renewal; then` |
| `/home/dev/server/commands/renew` | 23 | false | `success "Renewed certificate: $domain"` |
| `/home/dev/server/commands/renew` | 25 | false | `error "Error - Failed to renew certificate: $domain"` |
| `/home/dev/server/commands/setup` | 4 | false | `homeDir=$(getent passwd "${SUDO_USER:-$USER}" \\| cut -d: -f6)` |
| `/home/dev/server/commands/setup` | 5 | false | `setupProd="/holism/server/setupProd"` |
| `/home/dev/server/commands/setup` | 6 | false | `scripts="/holism/server/scripts"` |
| `/home/dev/server/commands/setup` | 12 | false | `. "$scripts/logger.sh"` |
| `/home/dev/server/commands/setup` | 14 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/setup` | 15 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/setup` | 17 | false | `info "running setup ..."` |
| `/home/dev/server/commands/size` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/size` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/up` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/up` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/up` | 6 | false | `exec watch --interval 2 --no-title --no-wrap --exec "$(readlink -f "$0")" --once` |
| `/home/dev/server/commands/updateServerImages` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/updateServerImages` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/updateServerImages` | 7 | false | `for instancePath in "$HOME"/*; do` |
| `/home/dev/server/commands/updateServerImages` | 8 | false | `[[ -d "$instancePath" && -x "$instancePath/backup" ]] \\|\\| continue` |
| `/home/dev/server/commands/updateServerImages` | 11 | false | `for processPath in "$instancePath"/*; do` |
| `/home/dev/server/commands/updateServerImages` | 12 | false | `[[ -f "$processPath/compose.yaml" && ! -f "$processPath/package.json" ]] \\|\\| continue` |
| `/home/dev/server/commands/updateServerImages` | 16 | false | `projectName=$(printf '%s-%s' "$instanceName" "$processName" \\| tr '[:upper:]' '[:lower:]')` |
| `/home/dev/server/commands/updateServerImages` | 17 | false | `compose=(docker compose -p "$projectName" -f "$processPath/compose.yaml")` |
| `/home/dev/server/commands/updateServerImages` | 18 | false | `mapfile -t containers < <("${compose[@]}" ps -q)` |
| `/home/dev/server/commands/updateServerImages` | 22 | false | `"$instancePath/backup"` |
| `/home/dev/server/commands/updateServerImages` | 26 | false | `mapfile -t images < <("${compose[@]}" config --images)` |
| `/home/dev/server/commands/updateServerImages` | 28 | false | `for image in "${images[@]}"; do` |
| `/home/dev/server/commands/updateServerImages` | 29 | false | `previousImages["$image"]=$(docker image inspect "$image" --format '{{.Id}}')` |
| `/home/dev/server/commands/updateServerImages` | 32 | false | `"${compose[@]}" pull` |
| `/home/dev/server/commands/updateServerImages` | 34 | false | `for image in "${images[@]}"; do` |
| `/home/dev/server/commands/updateServerImages` | 35 | false | `currentImage=$(docker image inspect "$image" --format '{{.Id}}')` |
| `/home/dev/server/commands/updateServerImages` | 36 | false | `[[ $currentImage == "${previousImages[$image]}" ]] \\|\\| changed=true` |
| `/home/dev/server/commands/updateServerImages` | 43 | false | `if ! "${compose[@]}" up -d --remove-orphans; then` |
| `/home/dev/server/commands/updateServerImages` | 47 | false | `mapfile -t containers < <("${compose[@]}" ps -q)` |
| `/home/dev/server/commands/updateServerImages` | 48 | false | `for container in "${containers[@]}"; do` |
| `/home/dev/server/commands/updateServerImages` | 51 | false | `status=$(docker inspect "$container" --format '{{.State.Status}} {{if .State.Health}}{{.State.Health.Status}}{{end}}')` |
| `/home/dev/server/commands/updateServerImages` | 65 | false | `for image in "${images[@]}"; do` |
| `/home/dev/server/commands/updateServerImages` | 66 | false | `docker image tag "${previousImages[$image]}" "$image"` |
| `/home/dev/server/commands/updateServerImages` | 68 | false | `"${compose[@]}" up -d --remove-orphans` |
| `/home/dev/server/commands/updateServerImages` | 69 | false | `printf 'Image update failed for %s; previous images restored\n' "$processPath" >&2` |
| `/home/dev/server/commands/updateServerPackages` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/updateServerPackages` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/updateServerRuntime` | 14 | false | `userHome=$(getent passwd "$userName" \\| cut -d: -f6)` |
| `/home/dev/server/commands/updateServerRuntime` | 16 | false | `serviceName="pm2-$userName.service"` |
| `/home/dev/server/commands/updateServerRuntime` | 17 | false | `scriptDirectory=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../scripts" && pwd)` |
| `/home/dev/server/commands/updateServerRuntime` | 19 | true | `runuser --user "$userName" -- env HOME="$userHome" PM2_HOME="$userHome/.pm2" "$@"` |
| `/home/dev/server/commands/updateServerRuntime` | 21 | false | `systemctl cat "$serviceName" >/dev/null` |
| `/home/dev/server/commands/updateServerRuntime` | 22 | false | `snapshot="$userHome/.pm2/runtimeRecovery.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 23 | false | `expectedSnapshot="$userHome/.pm2/runtimeRecoveryExpectations.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 25 | false | `trap 'rm -rf -- "$directory"' EXIT` |
| `/home/dev/server/commands/updateServerRuntime` | 26 | false | `cd -- "$userHome"` |
| `/home/dev/server/commands/updateServerRuntime` | 30 | false | `cp -- "$expectedSnapshot" "$directory/expected.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 32 | false | `node "$scriptDirectory/getSavedRuntimeProcessExpectations.js" "$snapshot" > "$directory/expected.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 34 | false | `install -m 0600 -o "$userName" -g "$(id -gn "$userName")" "$snapshot" "$userHome/.pm2/dump.pm2"` |
| `/home/dev/server/commands/updateServerRuntime` | 37 | false | `printf 'ALERT: Resolve preserved PM2 recovery snapshot first: %s\n' "$snapshot" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 40 | false | `runAsUser timeout --foreground --kill-after=5s 30s pm2 jlist > "$directory/before.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 41 | false | `node "$scriptDirectory/getRuntimeProcessExpectations.js" "$directory/before.json" > "$directory/expected.json"` |
| `/home/dev/server/commands/updateServerRuntime` | 42 | false | `node "$scriptDirectory/verifyRuntimeProcesses.js" "$directory/expected.json" "$directory/before.json" \\|\\| {` |
| `/home/dev/server/commands/updateServerRuntime` | 43 | false | `printf 'ALERT: Existing PM2 applications are not ready for maintenance: %s\n' "$userName" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 46 | false | `if [[ $(node -p 'JSON.parse(require("fs").readFileSync(process.argv[1])).length' "$directory/expected.json") == 0 ]]; then` |
| `/home/dev/server/commands/updateServerRuntime` | 47 | false | `printf 'No online PM2 applications for %s; saved state preserved\n' "$userName"` |
| `/home/dev/server/commands/updateServerRuntime` | 51 | false | `install -m 0600 -o "$userName" -g "$(id -gn "$userName")" "$userHome/.pm2/dump.pm2" "$snapshot"` |
| `/home/dev/server/commands/updateServerRuntime` | 52 | false | `install -m 0600 -o "$userName" -g "$(id -gn "$userName")" "$directory/expected.json" "$expectedSnapshot"` |
| `/home/dev/server/commands/updateServerRuntime` | 55 | false | `timeout --foreground --kill-after=10s 120s systemctl stop "$serviceName" \\|\\| return` |
| `/home/dev/server/commands/updateServerRuntime` | 59 | false | `timeout --foreground --kill-after=10s 120s systemctl start "$serviceName"` |
| `/home/dev/server/commands/updateServerRuntime` | 65 | false | `if runAsUser timeout --foreground --kill-after=5s 15s pm2 jlist > "$directory/after.json" &&` |
| `/home/dev/server/commands/updateServerRuntime` | 66 | false | `node "$scriptDirectory/verifyRuntimeProcesses.js" "$directory/expected.json" "$directory/after.json" &&` |
| `/home/dev/server/commands/updateServerRuntime` | 67 | false | `systemctl is-active --quiet "$serviceName"; then` |
| `/home/dev/server/commands/updateServerRuntime` | 78 | false | `printf 'Runtime update failed for %s; restoring preserved process list\n' "$userName" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 79 | false | `install -m 0600 -o "$userName" -g "$(id -gn "$userName")" "$snapshot" "$userHome/.pm2/dump.pm2"` |
| `/home/dev/server/commands/updateServerRuntime` | 81 | false | `rm -f -- "$snapshot" "$expectedSnapshot"` |
| `/home/dev/server/commands/updateServerRuntime` | 82 | false | `printf 'Recovery verified for %s\n' "$userName" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 84 | false | `printf 'ALERT: PM2 recovery failed for %s; snapshot retained at %s\n' "$userName" "$snapshot" >&2` |
| `/home/dev/server/commands/updateServerRuntime` | 90 | false | `rm -f -- "$snapshot" "$expectedSnapshot"` |
| `/home/dev/server/commands/updateServerRuntime` | 91 | false | `printf 'PM2 applications verified for %s\n' "$userName"` |
| `/home/dev/server/commands/user` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/user` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/user` | 5 | false | `user="$1"` |
| `/home/dev/server/commands/user` | 6 | false | `timestamp=$(last -F "$user" \\| awk '/still logged in\\| - / {print $4, $5, $6, $7, $8; exit}')` |
| `/home/dev/server/commands/user` | 8 | false | `if [ -z "$timestamp" ]; then` |
| `/home/dev/server/commands/user` | 9 | false | `echo "$user: never logged in"` |
| `/home/dev/server/commands/user` | 13 | false | `seconds=$(( $(date +%s) - $(date -d "$timestamp" +%s) ))` |
| `/home/dev/server/commands/user` | 16 | false | `echo "$user: $timestamp ($days days ago)"` |
| `/home/dev/server/commands/users` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/users` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/users` | 11 | false | `local user="$1"` |
| `/home/dev/server/commands/users` | 13 | false | `line=$(LC_ALL=C last -F -w -n 1 "$user" 2>/dev/null \\| awk -v user="$user" '$1 == user { print; exit }')` |
| `/home/dev/server/commands/users` | 15 | true | `if [[ -z "$line" ]]; then` |
| `/home/dev/server/commands/users` | 21 | true | `timestamp=$(awk '{ print $4, $5, $6, $7, $8 }' <<< "$line")` |
| `/home/dev/server/commands/users` | 23 | false | `if ! epoch=$(date -d "$timestamp" +%s 2>/dev/null); then` |
| `/home/dev/server/commands/users` | 29 | false | `lastLogin=$(date -d "@$epoch" '+%Y-%m-%d %H:%M:%S %Z')` |
| `/home/dev/server/commands/users` | 39 | false | `relativeLogin="$daysAgo days ago"` |
| `/home/dev/server/commands/users` | 44 | false | `trap 'rm -f "$report"' EXIT` |
| `/home/dev/server/commands/users` | 46 | false | `printf 'User\tLast login\tRelative\tPrivileges\n' > "$report"` |
| `/home/dev/server/commands/users` | 49 | false | `[[ "$homeDir" == /home/* ]] \\|\\| continue` |
| `/home/dev/server/commands/users` | 50 | false | `[[ "$shell" != */nologin && "$shell" != */false ]] \\|\\| continue` |
| `/home/dev/server/commands/users` | 52 | false | `getLastLogin "$user"` |
| `/home/dev/server/commands/users` | 54 | false | `for privilege in $(id -nG "$user"); do` |
| `/home/dev/server/commands/users` | 55 | false | `[[ "$privilege" == "$user" ]] && continue` |
| `/home/dev/server/commands/users` | 56 | false | `[[ -z "$privileges" ]] \\|\\| privileges+=','` |
| `/home/dev/server/commands/users` | 57 | false | `privileges+="$privilege"` |
| `/home/dev/server/commands/users` | 59 | false | `[[ -n "$privileges" ]] \\|\\| privileges='None'` |
| `/home/dev/server/commands/users` | 60 | true | `printf '%s\t%s\t%s\t%s\n' "$user" "$lastLogin" "$relativeLogin" "$privileges" >> "$report"` |
| `/home/dev/server/commands/users` | 63 | false | `column -t -s $'\t' "$report"` |
| `/home/dev/server/commands/webServer` | 3 | false | `. "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/../scripts/clearKeepingLastCommand.sh"` |
| `/home/dev/server/commands/webServer` | 4 | false | `clearKeepingLastCommand "${0##*/}"` |
| `/home/dev/server/commands/webServer` | 5 | false | `if [[ "$1" == "" ]]; then` |
| `/home/dev/server/commands/webServer` | 6 | false | `echo "Error - Please provide the domain argument"` |
| `/home/dev/server/commands/webServer` | 10 | false | `nginx -T \\| rg -A20 -B5 "$1"` |
| `/home/dev/server/instance/oldBackup` | 6 | false | `instancePath="${home}/${instance}"` |
| `/home/dev/server/instance/oldBackup` | 7 | false | `backupDirectory="$instancePath/backupDirectory"` |
| `/home/dev/server/instance/oldBackup` | 8 | false | `databasesContainer="${instance}Databases"` |
| `/home/dev/server/instance/oldBackup` | 9 | false | `storageProvider="${storageProvider}"` |
| `/home/dev/server/instance/oldBackup` | 12 | false | `echo "$(date '+%Y-%m-%d %H:%M:%S') $*"` |
| `/home/dev/server/instance/oldBackup` | 16 | false | `if ! command -v "$1" >/dev/null 2>&1; then` |
| `/home/dev/server/instance/oldBackup` | 17 | false | `echo "Required command not found: $1" >&2` |
| `/home/dev/server/instance/oldBackup` | 24 | false | `local destination="$backupDirectory/databases/$database.archive"` |
| `/home/dev/server/instance/oldBackup` | 26 | false | `log "Backing up MongoDB database: $database"` |
| `/home/dev/server/instance/oldBackup` | 27 | false | `docker exec "$databasesContainer" mongodump \` |
| `/home/dev/server/instance/oldBackup` | 28 | false | `--username="${databasesUser}" \` |
| `/home/dev/server/instance/oldBackup` | 29 | false | `--password="${databasesPassword}" \` |
| `/home/dev/server/instance/oldBackup` | 31 | false | `--db="$database" \` |
| `/home/dev/server/instance/oldBackup` | 34 | false | `--quiet > "$destination"` |
| `/home/dev/server/instance/oldBackup` | 39 | false | `local source="$instancePath/$relativePath"` |
| `/home/dev/server/instance/oldBackup` | 40 | false | `local destination="$backupDirectory/$relativePath"` |
| `/home/dev/server/instance/oldBackup` | 42 | false | `if [ ! -f "$source" ] \\|\\| [ -L "$source" ]; then` |
| `/home/dev/server/instance/oldBackup` | 43 | false | `log "Skipping unavailable backup file: $relativePath"` |
| `/home/dev/server/instance/oldBackup` | 47 | false | `mkdir -p "$(dirname "$destination")"` |
| `/home/dev/server/instance/oldBackup` | 48 | false | `cp -p "$source" "$destination"` |
| `/home/dev/server/instance/oldBackup` | 56 | false | `log "Preparing $backupDirectory"` |
| `/home/dev/server/instance/oldBackup` | 57 | false | `rm -rf "$backupDirectory"` |
| `/home/dev/server/instance/oldBackup` | 66 | false | `if [ -f "$instancePath/repo" ] && [ ! -L "$instancePath/repo" ]; then` |
| `/home/dev/server/instance/oldBackup` | 70 | false | `for processPath in "$instancePath"/*/; do` |
| `/home/dev/server/instance/oldBackup` | 71 | false | `settingsOverrideFile="${processPath%/}/settingsOverride.json"` |
| `/home/dev/server/instance/oldBackup` | 72 | false | `if [ -f "$settingsOverrideFile" ] && [ ! -L "$settingsOverrideFile" ]; then` |
| `/home/dev/server/instance/oldBackup` | 73 | false | `relativePath=${settingsOverrideFile#"$instancePath/"}` |
| `/home/dev/server/instance/oldBackup` | 74 | false | `copyBackupFile "$relativePath"` |
| `/home/dev/server/instance/oldBackup` | 78 | false | `mkdir -p "$backupDirectory/databases"` |
| `/home/dev/server/instance/oldBackup` | 85 | false | `if [ -n "$databaseToBackup" ]; then` |
| `/home/dev/server/instance/oldBackup` | 86 | false | `dumpDatabase "$databaseToBackup"` |
| `/home/dev/server/instance/oldBackup` | 90 | false | `databaseList=$(docker exec "$databasesContainer" mongosh \` |
| `/home/dev/server/instance/oldBackup` | 92 | false | `--username="${databasesUser}" \` |
| `/home/dev/server/instance/oldBackup` | 93 | false | `--password="${databasesPassword}" \` |
| `/home/dev/server/instance/oldBackup` | 95 | false | `--eval 'db.adminCommand({ listDatabases: 1 }).databases.map(database => database.name).join("\n")')` |
| `/home/dev/server/instance/oldBackup` | 98 | false | `if [ -z "$database" ] \\|\\| [ "$database" = admin ] \\|\\| [ "$database" = local ] \\|\\| [ "$database" = config ]; then` |
| `/home/dev/server/instance/oldBackup` | 101 | false | `dumpDatabase "$database"` |
| `/home/dev/server/instance/oldBackup` | 102 | false | `done <<< "$databaseList"` |
| `/home/dev/server/instance/oldBackup` | 106 | false | `awsRemote=":s3:${awsBucket}"` |
| `/home/dev/server/instance/oldBackup` | 109 | false | `--s3-endpoint "${awsEndpoint}"` |
| `/home/dev/server/instance/oldBackup` | 110 | false | `--s3-access-key-id "${awsAccessKey}"` |
| `/home/dev/server/instance/oldBackup` | 111 | false | `--s3-secret-access-key "${awsSecretKey}"` |
| `/home/dev/server/instance/oldBackup` | 117 | false | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 127 | false | `echo "Unsupported storageProvider: $storageProvider" >&2` |
| `/home/dev/server/instance/oldBackup` | 136 | false | `log "Uploading backup/$timestamp using $storageProvider"` |
| `/home/dev/server/instance/oldBackup` | 138 | false | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 140 | false | `destination="https://${azureStorage}.blob.core.windows.net/backup/$timestamp?${azureSas}"` |
| `/home/dev/server/instance/oldBackup` | 141 | false | `azcopy sync "$backupDirectory" "$destination" --recursive=true` |
| `/home/dev/server/instance/oldBackup` | 144 | false | `rclone copy "$backupDirectory" "$awsRemote/backup/$timestamp" "${awsOptions[@]}"` |
| `/home/dev/server/instance/oldBackup` | 147 | false | `echo "Unsupported storageProvider: $storageProvider" >&2` |
| `/home/dev/server/instance/oldBackup` | 155 | false | `local completedFile="$backupDirectory/completed"` |
| `/home/dev/server/instance/oldBackup` | 157 | false | `: > "$completedFile"` |
| `/home/dev/server/instance/oldBackup` | 159 | false | `log "Marking backup/$timestamp as completed"` |
| `/home/dev/server/instance/oldBackup` | 160 | false | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 162 | false | `destination="https://${azureStorage}.blob.core.windows.net/backup/$timestamp/completed?${azureSas}"` |
| `/home/dev/server/instance/oldBackup` | 163 | false | `azcopy copy "$completedFile" "$destination"` |
| `/home/dev/server/instance/oldBackup` | 166 | false | `rclone copyto "$completedFile" "$awsRemote/backup/$timestamp/completed" "${awsOptions[@]}"` |
| `/home/dev/server/instance/oldBackup` | 172 | false | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 175 | false | `--account-name="${azureStorage}" \` |
| `/home/dev/server/instance/oldBackup` | 177 | false | `--sas-token="${azureSas}" \` |
| `/home/dev/server/instance/oldBackup` | 184 | false | `rclone lsf "$awsRemote/backup" --dirs-only "${awsOptions[@]}" \\| sed 's:/$::'` |
| `/home/dev/server/instance/oldBackup` | 192 | false | `log "Deleting backup: $timestamp"` |
| `/home/dev/server/instance/oldBackup` | 194 | false | `case "$storageProvider" in` |
| `/home/dev/server/instance/oldBackup` | 197 | false | `--account-name="${azureStorage}" \` |
| `/home/dev/server/instance/oldBackup` | 199 | false | `--sas-token="${azureSas}" \` |
| `/home/dev/server/instance/oldBackup` | 200 | false | `--prefix="$timestamp/" \` |
| `/home/dev/server/instance/oldBackup` | 204 | false | `[ -n "$blob" ] \\|\\| continue` |
| `/home/dev/server/instance/oldBackup` | 206 | false | `--account-name="${azureStorage}" \` |
| `/home/dev/server/instance/oldBackup` | 208 | false | `--sas-token="${azureSas}" \` |
| `/home/dev/server/instance/oldBackup` | 209 | false | `--name="$blob" \` |
| `/home/dev/server/instance/oldBackup` | 214 | false | `rclone purge "$awsRemote/backup/$timestamp" "${awsOptions[@]}"` |
| `/home/dev/server/instance/oldBackup` | 226 | false | `retainingDates="$retainingDates $(date -d "-$i days" +%Y-%m-%d)"` |
| `/home/dev/server/instance/oldBackup` | 230 | false | `day=$(date -d "-$i days" +%Y-%m-%d)` |
| `/home/dev/server/instance/oldBackup` | 231 | false | `if [ "$(date -d "$day" +%u)" -eq 6 ]; then` |
| `/home/dev/server/instance/oldBackup` | 232 | false | `retainingDates="$retainingDates $day"` |
| `/home/dev/server/instance/oldBackup` | 237 | false | `retainingDates="$retainingDates $(date -d "-$i days" +%Y-%m-01)"` |
| `/home/dev/server/instance/oldBackup` | 241 | false | `retainingDates="$retainingDates $(date -d "-$i months" +%Y-%m-01)"` |
| `/home/dev/server/instance/oldBackup` | 252 | false | `if [ "$snapshotDate" = "$retainingDate" ]; then` |
| `/home/dev/server/instance/oldBackup` | 269 | false | `[ -n "$snapshot" ] \\|\\| continue` |
| `/home/dev/server/instance/oldBackup` | 270 | false | `if ! [[ "$snapshot" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}_[0-9]{2}-[0-9]{2}-[0-9]{2}$ ]]; then` |
| `/home/dev/server/instance/oldBackup` | 271 | false | `log "Ignoring unrecognized backup path: $snapshot"` |
| `/home/dev/server/instance/oldBackup` | 276 | false | `if shouldKeepBackup "$snapshotDate"; then` |
| `/home/dev/server/instance/oldBackup` | 277 | false | `log "Keeping backup: $snapshot"` |
| `/home/dev/server/instance/oldBackup` | 279 | false | `deleteBackup "$snapshot"` |
| `/home/dev/server/instance/oldBackup` | 281 | false | `done <<< "$snapshots"` |
| `/home/dev/server/instance/oldBackup` | 288 | false | `if [ -z "$databaseToBackup" ]; then` |
| `/home/dev/server/instance/oldBackup` | 294 | false | `if [ -n "$databaseToBackup" ]; then` |
| `/home/dev/server/instance/oldBackup` | 295 | false | `log "Local backup completed for MongoDB database: $databaseToBackup"` |
| `/home/dev/server/instance/oldBackup` | 300 | false | `uploadBackup "$timestamp"` |
| `/home/dev/server/instance/oldBackup` | 301 | false | `uploadCompletedMarker "$timestamp"` |
| `/home/dev/server/instance/oldBackup` | 304 | false | `date --iso-8601=seconds >> "$instancePath/backupLog"` |
| `/home/dev/server/instance/oldBackup` | 308 | true | `main "$@"` |
| `/home/dev/server/scripts/certificateStatus.sh` | 11 | false | `certificatePath="/etc/letsencrypt/live/$domain/fullchain.pem"` |
| `/home/dev/server/scripts/certificateStatus.sh` | 12 | false | `if [[ ! -f "$certificatePath" ]] \\|\\| ! openssl x509 -in "$certificatePath" -noout >/dev/null 2>&1; then` |
| `/home/dev/server/scripts/certificateStatus.sh` | 13 | false | `brokenCertificates+=("$domain")` |
| `/home/dev/server/scripts/certificateStatus.sh` | 14 | false | `elif ! openssl x509 -in "$certificatePath" -noout -checkend 0 >/dev/null 2>&1; then` |
| `/home/dev/server/scripts/certificateStatus.sh` | 15 | false | `expiredCertificates+=("$domain")` |
| `/home/dev/server/scripts/certificateStatus.sh` | 17 | false | `healthyCertificates+=("$domain")` |
| `/home/dev/server/scripts/cleanDocker.sh` | 7 | false | `local containerEngine=(env -u DOCKER_CONTEXT -u DOCKER_HOST docker --host "unix://$socket")` |
| `/home/dev/server/scripts/cleanDocker.sh` | 9 | false | `"${containerEngine[@]}" image prune --force --filter until=168h \\|\\| status=1` |
| `/home/dev/server/scripts/cleanDocker.sh` | 10 | false | `"${containerEngine[@]}" builder prune --force --filter until=168h \\|\\| status=1` |
| `/home/dev/server/scripts/cleanDocker.sh` | 11 | false | `return "$status"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 4 | false | `scriptDirectory=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 5 | false | `. "$scriptDirectory/cleanDocker.sh"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 8 | false | `cd -- "$userHome"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 10 | false | `npmDirectory="$userHome/.npm"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 13 | false | `if pgrep -u "$(id -u)" -f '(^\\|/\\|[[:space:]])npm([[:space:]]\\|$)' >/dev/null; then` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 15 | false | `elif ! npm cache clean --force --cache "$npmDirectory"; then` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 20 | false | `find "$npmDirectory/_logs" -xdev -maxdepth 1 -type f -name '*.log' -mtime +14 -delete \\|\\| status=1` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 24 | false | `logsDirectory="$userHome/.pm2/logs"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 26 | false | `if rotatedLogs=$(find "$logsDirectory" -xdev -maxdepth 1 -type f \` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 28 | false | `printf 'Removed %s rotated PM2 log files.\n' "${#rotatedLogs}"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 32 | false | `if currentLogs=$(find "$logsDirectory" -xdev -maxdepth 1 -type f -name '*.log' -size +0c \` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 34 | false | `printf 'Flushed %s PM2 log files.\n' "${#currentLogs}"` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 40 | false | `cleanDocker "/run/user/$(id -u)/docker.sock" \\|\\| status=1` |
| `/home/dev/server/scripts/cleanUserFiles.sh` | 42 | false | `exit "$status"` |
| `/home/dev/server/scripts/clearKeepingLastCommand.sh` | 8 | true | `printf ' %q' "$@"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 3 | false | `export clearCommandScript="${BASH_SOURCE[0]%/*}/clearKeepingLastCommand.sh"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 4 | false | `. "$clearCommandScript"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 10 | false | `. "$clearCommandScript"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 11 | true | `clearKeepingLastCommand check "two words" "\$value"` |
| `/home/dev/server/scripts/clearKeepingLastCommandTests.sh` | 17 | false | `. "$clearCommandScript"` |
| `/home/dev/server/scripts/configurePm2.sh` | 9 | false | `local user="$1"` |
| `/home/dev/server/scripts/configurePm2.sh` | 11 | false | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/scripts/configurePm2.sh` | 12 | false | `serviceName="pm2-$user.service"` |
| `/home/dev/server/scripts/configurePm2.sh` | 13 | false | `if systemctl is-enabled --quiet "$serviceName"; then` |
| `/home/dev/server/scripts/configurePm2.sh` | 16 | false | `nodeDirectory=$(dirname "$(readlink -f "$(command -v node)")")` |
| `/home/dev/server/scripts/configurePm2.sh` | 18 | false | `if ! startupInstructions=$(runuser --user "$user" -- env HOME="$homeDir" LOGNAME="$user" USER="$user" PATH="$nodeDirectory:$PATH" "$pm2Executable" startup systemd 2>&1); then` |
| `/home/dev/server/scripts/configurePm2.sh` | 19 | true | `if [[ "$startupInstructions" != *'To setup the Startup Script'* ]]; then` |
| `/home/dev/server/scripts/configurePm2.sh` | 20 | true | `printf '%s\n' "$startupInstructions" >&2` |
| `/home/dev/server/scripts/configurePm2.sh` | 24 | false | `env PATH="$nodeDirectory:$PATH" "$pm2Executable" startup systemd -u "$user" --hp "$homeDir"` |
| `/home/dev/server/scripts/configurePm2.sh` | 25 | false | `systemctl is-enabled --quiet "$serviceName"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 6 | false | `local file="$2"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 7 | false | `local option="$3"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 9 | false | `local user="$1"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 11 | false | `if awk -F: -v user="$user" '$1 == user { found = 1 } END { exit !found }' "$file"; then` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 14 | false | `start=$(awk -F: 'BEGIN { end = 99999 } { candidate = $2 + $3 - 1; if (candidate > end) end = candidate } END { print end + 1 }' "$file")` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 16 | false | `usermod "$option" "$start-$end" "$user"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 20 | false | `local user="$1"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 22 | false | `ensureSubordinateIdRange "$user" /etc/subuid --add-subuids` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 23 | false | `ensureSubordinateIdRange "$user" /etc/subgid --add-subgids` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 27 | false | `local homeDir="$2"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 28 | false | `local user="$1"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 29 | false | `local userId="$3"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 31 | false | `runuser --user "$user" -- env \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 32 | false | `DBUS_SESSION_BUS_ADDRESS="unix:path=/run/user/$userId/bus" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 33 | false | `HOME="$homeDir" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 34 | false | `LOGNAME="$user" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 35 | false | `USER="$user" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 36 | false | `XDG_RUNTIME_DIR="/run/user/$userId" \` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 37 | true | `"$@"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 43 | false | `local user="$1"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 46 | false | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 47 | false | `userId=$(id -u "$user")` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 48 | false | `serviceFile="$homeDir/.config/systemd/user/docker.service"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 49 | false | `ensureSubordinateIds "$user"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 50 | false | `loginctl enable-linger "$user"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 51 | false | `systemctl start "user@$userId.service"` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 52 | false | `if [[ ! -f "$serviceFile" ]]; then` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 53 | false | `runForUser "$user" "$homeDir" "$userId" dockerd-rootless-setuptool.sh install` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 55 | false | `runForUser "$user" "$homeDir" "$userId" systemctl --user daemon-reload >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 56 | false | `runForUser "$user" "$homeDir" "$userId" systemctl --user enable --now docker.service >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 57 | false | `if runForUser "$user" "$homeDir" "$userId" docker context inspect rootless >/dev/null 2>&1; then` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 58 | false | `runForUser "$user" "$homeDir" "$userId" docker context update rootless --docker "host=unix:///run/user/$userId/docker.sock" >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 60 | false | `runForUser "$user" "$homeDir" "$userId" docker context create rootless --docker "host=unix:///run/user/$userId/docker.sock" >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 62 | false | `runForUser "$user" "$homeDir" "$userId" docker context use rootless >/dev/null 2>&1` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 63 | false | `if ! runForUser "$user" "$homeDir" "$userId" docker info --format '{{json .SecurityOptions}}' \\| rg -q rootless; then` |
| `/home/dev/server/scripts/configureRootlessDocker.sh` | 64 | false | `printf 'Rootless Docker verification failed for %s.\n' "$user" >&2` |
| `/home/dev/server/scripts/createUser.sh` | 3 | false | `. "$(dirname "${BASH_SOURCE[0]}")/configureRootlessDocker.sh"` |
| `/home/dev/server/scripts/createUser.sh` | 4 | false | `. "$(dirname "${BASH_SOURCE[0]}")/configurePm2.sh"` |
| `/home/dev/server/scripts/createUser.sh` | 7 | false | `local user="$1"` |
| `/home/dev/server/scripts/createUser.sh` | 9 | false | `[[ "$user" != 'root' ]] \\|\\| return 1` |
| `/home/dev/server/scripts/createUser.sh` | 11 | false | `[[ "$user" =~ ^[a-z]{3}[a-z0-9]*$ ]] \\|\\| return 1` |
| `/home/dev/server/scripts/createUser.sh` | 17 | false | `local user="$1"` |
| `/home/dev/server/scripts/createUser.sh` | 19 | false | `isValidUserPrefix "$user" \\|\\| return 1` |
| `/home/dev/server/scripts/createUser.sh` | 23 | false | `user+="${characters:randomNumber%${#characters}:1}"` |
| `/home/dev/server/scripts/createUser.sh` | 26 | false | `printf '%s\n' "$user"` |
| `/home/dev/server/scripts/createUser.sh` | 33 | false | `user=$(completeUsername "$1") \\|\\| return 1` |
| `/home/dev/server/scripts/createUser.sh` | 37 | false | `if ! id "$user" >/dev/null 2>&1; then` |
| `/home/dev/server/scripts/createUser.sh` | 38 | false | `useradd -m -s /bin/bash "$user"` |
| `/home/dev/server/scripts/createUser.sh` | 41 | false | `usermod -aG shared,www-data "$user"` |
| `/home/dev/server/scripts/createUser.sh` | 42 | false | `passwd -d "$user" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/scripts/createUser.sh` | 44 | false | `[[ -f "/etc/sudoers.d/$user" ]] && rm -f "/etc/sudoers.d/$user"` |
| `/home/dev/server/scripts/createUser.sh` | 46 | false | `homeDir=$(getent passwd "$user" \\| cut -d: -f6)` |
| `/home/dev/server/scripts/createUser.sh` | 47 | false | `chmod o+x "$homeDir"` |
| `/home/dev/server/scripts/createUser.sh` | 48 | false | `mkdir -p "$homeDir/.ssh"` |
| `/home/dev/server/scripts/createUser.sh` | 49 | false | `touch "$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/scripts/createUser.sh` | 50 | false | `chown -R "$user:$user" "$homeDir/.ssh"` |
| `/home/dev/server/scripts/createUser.sh` | 51 | false | `chmod 700 "$homeDir/.ssh"` |
| `/home/dev/server/scripts/createUser.sh` | 52 | false | `chmod 600 "$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/scripts/createUser.sh` | 53 | false | `configureRootlessDocker "$user"` |
| `/home/dev/server/scripts/createUser.sh` | 54 | false | `configurePm2 "$user" >&2` |
| `/home/dev/server/scripts/createUser.sh` | 56 | false | `printf '%s\n' "$user"` |
| `/home/dev/server/scripts/forEachDeploymentUser.sh` | 4 | false | `local action="$1"` |
| `/home/dev/server/scripts/forEachDeploymentUser.sh` | 11 | false | `if [[ "$userId" -ge 1000 && "$homeDir" == /home/* && "$shell" != */nologin && "$shell" != */false ]]; then` |
| `/home/dev/server/scripts/forEachDeploymentUser.sh` | 12 | false | `"$action" "$user"` |
| `/home/dev/server/scripts/installer.sh` | 4 | false | `source "$(dirname "${BASH_SOURCE[0]}")/logger.sh"` |
| `/home/dev/server/scripts/installer.sh` | 7 | false | `local cmd_name="$1"` |
| `/home/dev/server/scripts/installer.sh` | 8 | false | `local pkg_or_func="${2:-}"` |
| `/home/dev/server/scripts/installer.sh` | 9 | false | `if command -v "$cmd_name" &>/dev/null; then` |
| `/home/dev/server/scripts/installer.sh` | 10 | false | `success "$cmd_name $checkMark"` |
| `/home/dev/server/scripts/installer.sh` | 13 | false | `info "installing $cmd_name ..."` |
| `/home/dev/server/scripts/installer.sh` | 14 | false | `if [[ -n "$pkg_or_func" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 15 | false | `if declare -f "$pkg_or_func" &>/dev/null; then` |
| `/home/dev/server/scripts/installer.sh` | 16 | false | `"$pkg_or_func" \\|\\| errorAndExit "failed to install $cmd_name"` |
| `/home/dev/server/scripts/installer.sh` | 18 | false | `apt-get install -y "$pkg_or_func" \\|\\| errorAndExit "failed to install $cmd_name"` |
| `/home/dev/server/scripts/installer.sh` | 21 | false | `apt-get install -y "$cmd_name" \\|\\| errorAndExit "failed to install $cmd_name"` |
| `/home/dev/server/scripts/installer.sh` | 23 | false | `success "installed $cmd_name"` |
| `/home/dev/server/scripts/installer.sh` | 27 | false | `local commandName="$1"` |
| `/home/dev/server/scripts/installer.sh` | 28 | false | `local installedVersionProvider="$2"` |
| `/home/dev/server/scripts/installer.sh` | 29 | false | `local latestVersionProvider="$3"` |
| `/home/dev/server/scripts/installer.sh` | 30 | false | `local installerName="$4"` |
| `/home/dev/server/scripts/installer.sh` | 35 | false | `installedVersion=$("$installedVersionProvider")` |
| `/home/dev/server/scripts/installer.sh` | 36 | false | `latestVersion=$("$latestVersionProvider")` |
| `/home/dev/server/scripts/installer.sh` | 38 | false | `if [[ -z "$latestVersion" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 39 | false | `errorAndExit "failed to resolve the latest $commandName LTS version"` |
| `/home/dev/server/scripts/installer.sh` | 42 | false | `if [[ "$installedVersion" == "$latestVersion" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 43 | false | `success "$commandName $installedVersion is the latest LTS $checkMark"` |
| `/home/dev/server/scripts/installer.sh` | 47 | false | `if [[ -n "$installedVersion" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 48 | false | `info "updating $commandName from $installedVersion to LTS $latestVersion ..."` |
| `/home/dev/server/scripts/installer.sh` | 50 | false | `info "installing $commandName LTS $latestVersion ..."` |
| `/home/dev/server/scripts/installer.sh` | 53 | false | `"$installerName" \\|\\| errorAndExit "failed to install $commandName LTS $latestVersion"` |
| `/home/dev/server/scripts/installer.sh` | 54 | false | `updatedVersion=$("$installedVersionProvider")` |
| `/home/dev/server/scripts/installer.sh` | 56 | false | `if [[ "$updatedVersion" != "$latestVersion" ]]; then` |
| `/home/dev/server/scripts/installer.sh` | 57 | false | `errorAndExit "$commandName LTS $latestVersion was requested, but $updatedVersion is installed"` |
| `/home/dev/server/scripts/installer.sh` | 60 | false | `success "installed $commandName LTS $updatedVersion"` |
| `/home/dev/server/scripts/logger.sh` | 12 | true | `success() { printf "${colorGreen}%s${colorReset}\n" "$*"; }` |
| `/home/dev/server/scripts/logger.sh` | 13 | true | `info() { printf "${colorCyan}%s${colorReset}\n" "$*"; }` |
| `/home/dev/server/scripts/logger.sh` | 14 | true | `warning() { printf "${colorYellow}%s${colorReset}\n" "$*"; }` |
| `/home/dev/server/scripts/logger.sh` | 15 | true | `error() { printf "${colorRed}%s${colorReset}\n" "$*" >&2; }` |
| `/home/dev/server/scripts/logger.sh` | 16 | false | `divide() { printf "\n${colorMagenta}----------${colorReset}\n\n"; }` |
| `/home/dev/server/scripts/logger.sh` | 17 | true | `dividedError() { divide; error "$@"; divide; }` |
| `/home/dev/server/scripts/logger.sh` | 18 | true | `errorAndExit() { dividedError "$@"; exit 1; }` |
| `/home/dev/server/scripts/logger.sh` | 20 | true | `printf "${colorGreen}%s;%s${colorReset}\n" "$*" "$checkMark" \\| column -t -s ';'` |
| `/home/dev/server/setupProd/az` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/az` | 6 | false | `curl -fsSL https://aka.ms/InstallAzureCLIDeb \\| bash \\|\\| error "Failed to install Azure CLI"` |
| `/home/dev/server/setupProd/az` | 7 | false | `success "Installed Azure CLI"` |
| `/home/dev/server/setupProd/azcopy` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/azcopy` | 10 | false | `apt-get install -y azcopy \\|\\| error "Failed to install AzCopy"` |
| `/home/dev/server/setupProd/azcopy` | 11 | false | `success "Installed AzCopy"` |
| `/home/dev/server/setupProd/caddy` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/certbot` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/certbot` | 6 | false | `apt-get install -y certbot python3-certbot-nginx \\|\\| error "Failed to install certbot"` |
| `/home/dev/server/setupProd/certbot` | 7 | false | `success "Installed certbot"` |
| `/home/dev/server/setupProd/configureNginxHash` | 4 | false | `. "$scripts/logger.sh"` |
| `/home/dev/server/setupProd/configureNginxHash` | 9 | false | `trap 'rm -f "$candidatePath" "$backupPath"' EXIT` |
| `/home/dev/server/setupProd/configureNginxHash` | 11 | false | `node "$setupProd/configureNginxHash.js" "$configPath" "$candidatePath"` |
| `/home/dev/server/setupProd/configureNginxHash` | 13 | false | `if cmp -s "$configPath" "$candidatePath"; then` |
| `/home/dev/server/setupProd/configureNginxHash` | 18 | false | `nginx -t -c "$candidatePath"` |
| `/home/dev/server/setupProd/configureNginxHash` | 20 | false | `cp -p "$configPath" "$backupPath"` |
| `/home/dev/server/setupProd/configureNginxHash` | 21 | false | `cat "$candidatePath" > "$configPath"` |
| `/home/dev/server/setupProd/configureNginxHash` | 24 | false | `cp -p "$backupPath" "$configPath"` |
| `/home/dev/server/setupProd/docker` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/docker` | 12 | false | `distribution="$ID"` |
| `/home/dev/server/setupProd/docker` | 13 | false | `versionCodename="$VERSION_CODENAME"` |
| `/home/dev/server/setupProd/docker` | 17 | false | `curl -fsSL "https://download.docker.com/linux/$distribution/gpg" \\| gpg --dearmor --yes -o /etc/apt/keyrings/docker.gpg` |
| `/home/dev/server/setupProd/docker` | 18 | false | `echo "deb [arch=$architecture signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/$distribution $versionCodename stable" \\| tee /etc/apt/sources.list.d/docker.list >/dev/null` |
| `/home/dev/server/setupProd/docker` | 33 | false | `for package in "${packages[@]}"; do` |
| `/home/dev/server/setupProd/docker` | 34 | false | `if ! dpkg-query -W -f='${Status}' "$package" 2>/dev/null \\| rg -q 'install ok installed'; then` |
| `/home/dev/server/setupProd/docker` | 35 | false | `apt-get install -y "${packages[@]}"` |
| `/home/dev/server/setupProd/docker` | 43 | false | `local unit="$1"` |
| `/home/dev/server/setupProd/docker` | 45 | false | `if systemctl is-active --quiet "$unit"; then` |
| `/home/dev/server/setupProd/docker` | 46 | false | `systemctl stop "$unit" >/dev/null` |
| `/home/dev/server/setupProd/docker` | 48 | false | `state=$(systemctl is-enabled "$unit" 2>/dev/null \\|\\| true)` |
| `/home/dev/server/setupProd/docker` | 49 | false | `if [[ "$state" != 'masked' ]]; then` |
| `/home/dev/server/setupProd/docker` | 50 | false | `systemctl disable "$unit" >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/setupProd/docker` | 51 | false | `systemctl mask "$unit" >/dev/null` |
| `/home/dev/server/setupProd/docker` | 62 | false | `. "$scripts/configureRootlessDocker.sh"` |
| `/home/dev/server/setupProd/docker` | 63 | true | `. "$scripts/forEachDeploymentUser.sh"` |
| `/home/dev/server/setupProd/docker` | 66 | false | `local user="$1"` |
| `/home/dev/server/setupProd/docker` | 69 | false | `gpasswd -d "$user" docker >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/setupProd/docker` | 71 | false | `configureRootlessDocker "$user"` |
| `/home/dev/server/setupProd/htpasswd` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/micro` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/micro` | 6 | false | `cd /usr/local/bin && curl -fsSL https://getmic.ro \\| bash \\|\\| error "Failed to install Micro"` |
| `/home/dev/server/setupProd/micro` | 7 | false | `success "Installed Micro"` |
| `/home/dev/server/setupProd/nginx` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/nginx` | 6 | false | `info "Installing NGINX from nginx.org ..."` |
| `/home/dev/server/setupProd/nginx` | 10 | false | `"$setupProd/nginxRepositoryKey" \\|\\| error "Failed to import NGINX signing key"` |
| `/home/dev/server/setupProd/nginx` | 12 | false | `echo "deb [signed-by=/usr/share/keyrings/nginxArchiveKeyring.gpg] \` |
| `/home/dev/server/setupProd/nginx` | 13 | false | `https://nginx.org/packages/debian $(lsb_release -cs) nginx" \\| tee /etc/apt/sources.list.d/nginx.list > /dev/null` |
| `/home/dev/server/setupProd/nginx` | 22 | false | `apt-get install -y nginx \\|\\| error "Failed to install NGINX"` |
| `/home/dev/server/setupProd/nginx` | 26 | false | `success "Installed NGINX $(nginx -v 2>&1 \\| cut -d/ -f2)"` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 6 | false | `trap 'rm -f "$keyFile" "$keyringFile"' EXIT` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 8 | false | `curl -fsSL https://nginx.org/keys/nginx_signing.key -o "$keyFile"` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 9 | false | `gpg --show-keys --with-colons "$keyFile" 2>/dev/null \\| rg -q '^fpr:::::::::8540A6F18833A80E9C1653A42FD21310B49F6B46:'` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 10 | false | `gpg --batch --yes --dearmor -o "$keyringFile" "$keyFile"` |
| `/home/dev/server/setupProd/nginxRepositoryKey` | 11 | false | `install -m 644 "$keyringFile" /usr/share/keyrings/nginxArchiveKeyring.gpg` |
| `/home/dev/server/setupProd/node` | 2 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/node` | 3 | false | `. "$scripts/logger.sh"` |
| `/home/dev/server/setupProd/node` | 9 | false | `if [[ -x "/usr/bin/$executable" ]] && [[ -L "/usr/local/bin/$executable" ]] && [[ "$(readlink "/usr/local/bin/$executable")" == "/usr/local/node/bin/$executable" ]]; then` |
| `/home/dev/server/setupProd/node` | 10 | false | `ln -sfn "/usr/bin/$executable" "/usr/local/bin/$executable"` |
| `/home/dev/server/setupProd/node` | 17 | false | `export PATH="$nodeBinDirectory:$PATH"` |
| `/home/dev/server/setupProd/node` | 29 | false | `if ! rg -qxF 'export NODE_OPTIONS="--trace-deprecation"' ~/.bashrc; then` |
| `/home/dev/server/setupProd/node` | 30 | false | `echo 'export NODE_OPTIONS="--trace-deprecation"' >> ~/.bashrc` |
| `/home/dev/server/setupProd/node` | 32 | false | `export NODE_OPTIONS="--trace-deprecation"` |
| `/home/dev/server/setupProd/node` | 39 | false | `if [[ -z "$nodeExecutable" ]] && [[ -x /usr/local/node/bin/node ]]; then` |
| `/home/dev/server/setupProd/node` | 42 | false | `if [[ -n "$nodeExecutable" ]]; then` |
| `/home/dev/server/setupProd/node` | 43 | false | `"$nodeExecutable" --version` |
| `/home/dev/server/setupProd/node` | 56 | false | `if [[ -z "$nodeExecutable" ]] && [[ -x /usr/local/node/bin/node ]]; then` |
| `/home/dev/server/setupProd/node` | 59 | false | `if [[ -z "$nodeExecutable" ]]; then` |
| `/home/dev/server/setupProd/node` | 62 | false | `nodeBinDirectory=$(dirname "$(readlink -f "$nodeExecutable")")` |
| `/home/dev/server/setupProd/node` | 64 | false | `export PATH="$nodeBinDirectory:$PATH"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 5 | false | `local group="$3"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 6 | false | `local homeDir="$1"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 7 | false | `local user="$2"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 11 | false | `"    PS1='\\u@\\h:\\w\\$ '" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 13 | false | `> "$homeDir/.bashrc"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 15 | false | `'if [ -n "$BASH_VERSION" ]; then' \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 16 | false | `'    . "$HOME/.bashrc"' \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 18 | false | `> "$homeDir/.profile"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 20 | false | `'if [ -f "$HOME/.profile" ]; then' \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 21 | false | `'    . "$HOME/.profile"' \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 23 | false | `> "$homeDir/.bash_profile"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 24 | false | `: > "$homeDir/.bash_logout"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 25 | false | `chown "$user:$group" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 26 | false | `"$homeDir/.bash_logout" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 27 | false | `"$homeDir/.bash_profile" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 28 | false | `"$homeDir/.bashrc" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 29 | false | `"$homeDir/.profile"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 31 | false | `"$homeDir/.bash_logout" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 32 | false | `"$homeDir/.bash_profile" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 33 | false | `"$homeDir/.bashrc" \` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 34 | false | `"$homeDir/.profile"` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 41 | false | `if [[ "$homeDir" == /home/* ]] && [[ -d "$homeDir" ]]; then` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 42 | false | `group=$(getent group "$groupId" \\| cut -d: -f1)` |
| `/home/dev/server/setupProd/normalizeShells.sh` | 43 | false | `normalizeShell "$homeDir" "$user" "$group"` |
| `/home/dev/server/setupProd/pm2` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/pm2` | 11 | true | `. "$scripts/configurePm2.sh"` |
| `/home/dev/server/setupProd/pm2` | 12 | true | `. "$scripts/forEachDeploymentUser.sh"` |
| `/home/dev/server/setupProd/rclone` | 3 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/rclone` | 7 | false | `success "Installed Rclone"` |
| `/home/dev/server/setupProd/rclone` | 12 | false | `[ -d "$homeDir" ] \\|\\| continue` |
| `/home/dev/server/setupProd/rclone` | 14 | false | `configDir="$homeDir/.config/rclone"` |
| `/home/dev/server/setupProd/rclone` | 15 | false | `configFile="$configDir/rclone.conf"` |
| `/home/dev/server/setupProd/rclone` | 17 | false | `if [ ! -f "$configFile" ]; then` |
| `/home/dev/server/setupProd/rclone` | 18 | false | `mkdir -p "$configDir"` |
| `/home/dev/server/setupProd/rclone` | 20 | false | `cat > "$configFile" << 'EOF'` |
| `/home/dev/server/setupProd/rclone` | 32 | false | `chown -R "$(stat -c '%U:%G' "$homeDir")" "$configDir"` |
| `/home/dev/server/setupProd/rclone` | 34 | false | `success "Created rclone config for $(basename "$homeDir")"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 4 | false | `. "$scripts/logger.sh"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 7 | false | `local homeDir="$2"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 8 | false | `local user="$1"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 10 | false | `usermod -aG shared,www-data "$user"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 11 | false | `passwd -d "$user" >/dev/null` |
| `/home/dev/server/setupProd/secureUsers.sh` | 12 | false | `rm -f "/etc/sudoers.d/$user"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 15 | false | `gpasswd -d "$user" sudo >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/setupProd/secureUsers.sh` | 18 | false | `gpasswd -d "$user" admin >/dev/null 2>&1 \\|\\| true` |
| `/home/dev/server/setupProd/secureUsers.sh` | 21 | false | `chmod 0711 "$homeDir"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 22 | false | `mkdir -p "$homeDir/.ssh"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 23 | false | `touch "$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 24 | false | `chown -R "$user:$user" "$homeDir/.ssh"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 25 | false | `chmod 0700 "$homeDir/.ssh"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 26 | false | `chmod 0600 "$homeDir/.ssh/authorized_keys"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 28 | false | `check "Secured $user"` |
| `/home/dev/server/setupProd/secureUsers.sh` | 34 | false | `if [[ "$homeDir" == /home/* ]] && [[ -d "$homeDir" ]]; then` |
| `/home/dev/server/setupProd/secureUsers.sh` | 35 | false | `secureUser "$user" "$homeDir"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 4 | false | `base="/holism"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 5 | false | `group="shared"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 6 | false | `usersFile="$base/users"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 7 | false | `cmdsDir="$base/server/commands"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 9 | false | `for dir in "$base" "$base/users" "$base/server" "$base/fonts"; do` |
| `/home/dev/server/setupProd/setPermissions.sh` | 10 | false | `if [[ -d "$dir" ]]; then` |
| `/home/dev/server/setupProd/setPermissions.sh` | 11 | false | `chown root:$group "$dir"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 12 | false | `chmod 2775 "$dir"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 16 | false | `if [[ -f "$base/users" ]]; then` |
| `/home/dev/server/setupProd/setPermissions.sh` | 17 | false | `chown root:root "$base/users"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 18 | false | `chmod 0640 "$base/users"` |
| `/home/dev/server/setupProd/setPermissions.sh` | 21 | false | `if [[ -d "$cmdsDir" ]]; then` |
| `/home/dev/server/setupProd/setPermissions.sh` | 22 | false | `mapfile -t files < <(find "$cmdsDir" -maxdepth 1 -type f)` |
| `/home/dev/server/setupProd/setPermissions.sh` | 24 | false | `chmod 0755 "${files[@]}"` |
| `/home/dev/server/setupProd/setup` | 4 | true | `. "$scripts/installer.sh"` |
| `/home/dev/server/setupProd/setup` | 7 | false | `info "Updating apt ..."` |
| `/home/dev/server/setupProd/setup` | 8 | false | `apt-get update \\|\\| error "Failed to update apt"` |
| `/home/dev/server/setupProd/setup` | 19 | false | `local source="/holism/server/webServer/default"` |
| `/home/dev/server/setupProd/setup` | 20 | false | `local target="/etc/nginx/conf.d/default.conf"` |
| `/home/dev/server/setupProd/setup` | 22 | false | `if [ -L "$target" ] && [ "$(readlink -f "$target")" = "$(readlink -f "$source")" ]; then` |
| `/home/dev/server/setupProd/setup` | 25 | false | `ln -sfn "$source" "$target"` |
| `/home/dev/server/setupProd/setup` | 32 | false | `local bashLine='export PATH="/holism/server/commands:$PATH"'` |
| `/home/dev/server/setupProd/setup` | 33 | false | `local environmentLine="PATH=\"/holism/server/commands:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:$nodeBinDirectory\""` |
| `/home/dev/server/setupProd/setup` | 36 | false | `sed -i "\\|/holism/server/commands\\|c\\$environmentLine" /etc/environment` |
| `/home/dev/server/setupProd/setup` | 39 | false | `printf '%s\n' "$environmentLine" \\| tee -a /etc/environment > /dev/null` |
| `/home/dev/server/setupProd/setup` | 42 | false | `sed -i "\\|/holism/server/commands\\|c\\$bashLine" /etc/bash.bashrc` |
| `/home/dev/server/setupProd/setup` | 45 | false | `printf '%s\n' "$bashLine" \\| tee -a /etc/bash.bashrc > /dev/null` |
| `/home/dev/server/setupProd/setup` | 51 | false | `if timedatectl \\| rg -q "Time zone: UTC"; then` |
| `/home/dev/server/setupProd/setup` | 55 | false | `info "Configuring Time Zone to UTC ..."` |
| `/home/dev/server/setupProd/setup` | 56 | false | `timedatectl set-timezone UTC \\|\\| error "Failed to set time zone"` |
| `/home/dev/server/setupProd/setup` | 61 | false | `local file="/etc/bash.bashrc"` |
| `/home/dev/server/setupProd/setup` | 64 | true | `if ! rg -Fxq "$line" "$file"; then` |
| `/home/dev/server/setupProd/setup` | 65 | true | `echo "$line" \\| tee -a "$file" > /dev/null` |
| `/home/dev/server/setupProd/setup` | 66 | false | `check "/usr/sbin added to PATH in $file"` |
| `/home/dev/server/setupProd/setup` | 73 | false | `"$setupProd/nginxRepositoryKey"` |
| `/home/dev/server/setupProd/setup` | 106 | false | `source "$setupProd/node"` |
| `/home/dev/server/setupProd/setup` | 107 | false | `"$setupProd/configureNginxHash"` |
| `/home/dev/server/setupProd/setup` | 113 | false | `source "$setupProd/normalizeShells.sh"` |
| `/home/dev/server/setupProd/setup` | 116 | false | `source "$setupProd/secureUsers.sh"` |
| `/home/dev/server/setupProd/setup` | 117 | false | `source "$setupProd/setPermissions.sh"` |
