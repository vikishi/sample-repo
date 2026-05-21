// PostToolUse hook — runs ESLint --fix after every file write.
// Only applies to .ts / .js files.

const { execSync } = require('child_process');
const input = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8'));

const filePath = input?.tool_input?.file_path || input?.tool_result?.file_path;
if (!filePath) process.exit(0);

if (!/\.(js|ts|jsx|tsx)$/.test(filePath)) process.exit(0);

try {
  execSync(`npx eslint --fix "${filePath}"`, { stdio: 'pipe' });
  process.stdout.write(`✅ Auto-linted: ${filePath}\n`);
} catch {
  process.stdout.write(`⚠️  Lint issues remain in: ${filePath}\n`);
}

process.exit(0);
