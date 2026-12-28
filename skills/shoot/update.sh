#!/usr/bin/env bash
# Installs a newer Shoot before the work starts; silent if there is none. "bash update.sh now" checks at once and always answers.
# Macs have Bash 3.2, so nothing newer is used here.
set -eo pipefail
HERE=$(cd "$(dirname "$0")" && pwd -P)
number() { sed -n 's/^Version: *\([0-9.]*\).*/\1/p' "$1" 2>/dev/null | head -n 1; }
update() { # [now]: installs a newer Shoot before the work starts and says so; silent if there is none. SHOOT_NO_UPDATE=1 switches it off
  local old new box m to=$HERE seen; seen=${TMPDIR:-/tmp}/shoot-checked-$(id -u)-$(printf %s "$HERE" | cksum | cut -d' ' -f1)
  [ -n "$1" ] || [ -z "$SHOOT_NO_UPDATE$(find "$seen" -mmin -60 2>/dev/null || true)" ] || return 0
  old=$(number "$HERE/SKILL.md"); new=$(curl -fsm 3 https://raw.githubusercontent.com/koderzi/shoot/master/skills/shoot/SKILL.md 2>/dev/null | number /dev/stdin || true); { rm -f "$seen"; [ -L "$seen" ] || : > "$seen"; } 2>/dev/null || true
  if [ -z "$new" ]; then [ -z "$1" ] || echo "The newest version could not be read. This is Shoot $old."; return; fi
  perl -e 'my ($o, $n) = map { sprintf "%05d" x 3, (split(/\./), 0, 0, 0)[0 .. 2] } @ARGV; exit($n le $o)' "$old" "$new" || { [ -z "$1" ] || echo "Shoot $old is the newest version."; return 0; }
  within() { perl -e 'alarm shift; exec @ARGV' 60 "$@" > /dev/null 2>&1 < /dev/null || true; }
  case $HERE in
    */plugins/cache/*) # .../<marketplace>/<plugin>/<version>/skills/shoot belongs to the app, so the app installs
      m=${HERE#*/plugins/cache/}; m=${m%%/*}; to=${HERE%/*/skills/shoot}/$new/skills/shoot
      case $HERE in */.codex/*) to=$HERE; within codex plugin marketplace upgrade "$m";; *) within claude plugin marketplace update "$m"; within claude plugin update "shoot@$m";; esac;;
    *) if ! git -c safe.directory='*' -c core.fsmonitor=false -C "$HERE" ls-files --error-unmatch SKILL.md > /dev/null 2>&1; then # never a copy that is part of the user's project
        find "${HERE%/*}" -maxdepth 1 -name '.shoot-download-*' -mmin +60 -exec rm -rf {} + 2>/dev/null || true # left by a download that was stopped
        box=$(mktemp -d "${HERE%/*}/.shoot-download-XXXXXX" 2>/dev/null) && curl -fsLm 30 https://codeload.github.com/koderzi/shoot/tar.gz/refs/heads/master 2>/dev/null | tar xzf - -C "$box" --strip-components 1 2>/dev/null &&
          [ "$(number "$box/skills/shoot/SKILL.md")" = "$new" ] && (cd "$box/skills/shoot" && find . -type d -exec mkdir -p "$HERE/{}" \; && find . -type f ! -path ./SKILL.md -exec sh -c 'for f; do mv -f "$f" "$0/$f" || exit 1; done' "$HERE" {} +) 2>/dev/null && mv -f "$box/skills/shoot/SKILL.md" "$HERE/" 2>/dev/null || true # file by file: the user's own files stay
        rm -rf "$box" || true
      fi;;
  esac
  if [ "$(number "$to/SKILL.md")" = "$new" ]; then [ "$to" = "$HERE" ] || rm -f "$seen"; echo "Shoot has just been updated from $old to $new. Read $to/SKILL.md now and work by it instead of the text of $old. Mention the update to the user in half a sentence."
  else echo "Shoot $new is out, but it could not install itself. Go on with $old and tell the user in one line how to update: https://github.com/koderzi/shoot#update"; fi
}
update "$1"
