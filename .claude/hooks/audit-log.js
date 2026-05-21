// PreToolUse hook — appends every tool call to .claude/audit.jsonl.
// Used in Module 4 to demonstrate the audit trail pattern.

const fs = require('fs');
const input = JSON.parse(fs.readFileSync('/dev/stdin', 'utf8'));

const entry = {
  timestamp: new Date().toISOString(),
  tool: input.tool_name,
  input: input.tool_input,
  session: input.session_id,
};

fs.appendFileSync('.claude/audit.jsonl', JSON.stringify(entry) + '\n');
process.exit(0);
