// PreToolUse hook — blocks dangerous commands before they execute.
// Exit code 2 = hard block (Claude never runs the command).
// Exit code 0 = allow.

const input = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8'));
const cmd = input?.tool_input?.command || '';

const blocked = [
  /git push.*--force/,
  /git push.*-f\b/,
  /rm\s+-rf\s+\//,
  /DROP\s+TABLE/i,
  /DROP\s+DATABASE/i,
  /truncate\s+table/i,
];

if (blocked.some((pattern) => pattern.test(cmd))) {
  process.stderr.write(`🚫 BLOCKED: Dangerous command detected\nCommand: ${cmd}\n`);
  process.exit(2);
}

process.exit(0);
