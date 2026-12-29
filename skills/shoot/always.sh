#!/usr/bin/env bash
# The always-on switch. "always.sh on" (this session), "on all" (every session), "off" (this session) or "off all" (every session) sets it and says what to do.
# Without a word it prints the rules if the switch is on, else nothing: a hook runs it when a session starts, resumes, is cleared or compacted.
# ~/.shoot-always holds "all", "on <session>" or "off <session>". This session's line counts first, then SHOOT_ALWAYS=1 or 0, then "all".
HERE=$(cd "$(dirname "$0")" && pwd -P)
FILE=$HOME/.shoot-always ID=$CLAUDE_CODE_SESSION_ID
has() { grep -qxF -- "$1" "$FILE" 2>/dev/null; }
save() { # <line to add, or nothing> <pattern of the lines to drop>
  local rest; rest=$(grep -vxE -- "$2" "$FILE" 2>/dev/null)
  if [ -n "$1$rest" ]; then printf '%s\n' "$rest" "$1" | sed '/^$/d' > "$FILE"; else rm -f "$FILE"; fi 2>/dev/null ||
    { echo "The switch could not be saved in $FILE. Tell the user; nothing has changed."; exit 1; }
}
rules() { cat <<TEXT
# Shoot is always on in this session

Work by Shoot at full strength on every task, without waiting for /shoot. Before your first task that makes or changes something, read $HERE/SKILL.md in full; read it again if you no longer have its text. Then for each such task:

- **Alignment**, for each new task again and in both kinds: push back on every part the need does not justify, and ask all that is open, each with your recommended answer; at least one question unless the task is mechanical. Keep realigning while you work: ask again as soon as a finding or a new message changes the goal or the extent, or contradicts what you agreed. If nobody can answer, as in a scheduled job, take your recommendations, do the work and list them in the report.
- **Review and audit**: how far the task reaches, the full audit of all it touches, worst first, and the smallest answer that does the whole job.
- **Skills** (all but the written prompt): search anew for each task, among installed ones and skills.sh, read the most promising in full, choose, then work by them; digest them into one only if there are several that overlap or disagree. The report names each skill and what it gave the result, or says which you read and why none fitted.
- **Test**: do the work, with its review, its bloated tests, its full check on the last commit and its report. The user's request and answers are the "go" for what they cover.

Once the user calls /shoot, that task follows SKILL.md alone, to its end: the prompt, the plan and the wait for "go" too, and no answer or "enough" replaces that "go". Without /shoot, leave out the prompt, the plan with its tables, and the wait for "go". Still ask first, naming each one, before you delete a test or existing data, push, publish or send; if nobody can answer, leave that undone and say so. Report serious faults outside the task; do not fix them unasked.

Answer a plain question directly. Mechanical work, such as a rename, needs no questions and no skill search.
TEXT
  [ "$CLAUDE_CODE_ENTRYPOINT" != sdk-cli ] || echo "This session was started by a single command (claude -p): nobody can answer."
}
case $* in
  "")
    if has "on $ID"; then rules
    elif has "off $ID" || [ "$SHOOT_ALWAYS" = 0 ]; then :
    elif [ "$SHOOT_ALWAYS" = 1 ] || has all; then rules
    fi;;
  on|"on all")
    if [ "$*" = "on all" ]; then
      save all '.*'; where="in every session, now and later, until /shoot off all"
      [ "$SHOOT_ALWAYS" != 0 ] || where="in this session only: SHOOT_ALWAYS=0 is set and must go before later sessions can start with it"
      [ "$SHOOT_ALWAYS" != 0 ] || save "on $ID" "on $ID"
    elif has all && [ "$SHOOT_ALWAYS" != 0 ]; then save "" "off $ID"; where="in every session, as before"
    else save "on $ID" "(on|off) $ID"; where="in this session only"
      [ -n "$ID" ] || where="$where, until a long chat is shortened"
    fi
    echo "Tell the user in one or two sentences: always-on is now on $where. For each task that changes something, Shoot also makes a new branch, commits there and checks for its own updates."
    [ "$* $CLAUDE_CODE_REMOTE" != "on all true" ] || echo "But this is a cloud session, and its files are gone in the next one. So propose adding SHOOT_ALWAYS=1 to this cloud environment (update_environment), which the user approves. If you lack that tool, or the environment is shared with others, tell the user to add the line under Environment variables in an environment of their own. Until then it is on in this session only: say so."
    echo; rules;;
  off)
    if [ "$SHOOT_ALWAYS" = 1 ] || has all; then save "off $ID" "(on|off) $ID"; later="Later sessions still start with it on; /shoot off all ends that."
      [ -n "$ID" ] || later="$later In this one it may come back when a long chat is shortened."
    else save "" "(on|off) $ID"; later="Later sessions start with it off too."; fi
    echo "Stop working by Shoot's always-on rules now. Tell the user in one or two sentences: always-on is off in this session, and /shoot still works. $later";;
  "off all")
    save "" "all|on .*"
    [ "$SHOOT_ALWAYS" != 1 ] || save "off $ID" "off $ID"
    echo "Stop working by Shoot's always-on rules now. Tell the user in one sentence: always-on is off, here and in later sessions; /shoot still works."
    if [ "$CLAUDE_CODE_REMOTE" = true ]; then echo "This is a cloud session: if its environment has the variable SHOOT_ALWAYS, later sessions start with it on. Then propose removing it (update_environment), which the user approves, or tell the user to remove it in the environment's settings."
    elif [ "$SHOOT_ALWAYS" = 1 ]; then echo "But SHOOT_ALWAYS=1 is set on this computer, so later sessions start with it on until the user removes it: say so."; fi;;
  *) echo "Unknown: $*. Use on, on all, off or off all."; exit 1;;
esac
