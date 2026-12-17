import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// One pass O(n), whole-row Set dedupe: first kept, order preserved.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input').find(f => f.endsWith('.in'));
const text = readFileSync('/input/' + file, 'utf8');
const lines = text ? text.split('\\n') : [];
if (lines.at(-1) === '') lines.pop(); // only the final newline's tail
const seen = new Set(), out = [];
for (let i = 0; i < lines.length; i++) {
  const row = lines[i];
  // header (i=0) always kept; size grows only for new exact data rows
  if (i === 0 || seen.size < seen.add(row).size) out.push(row);
}
writeFileSync('/output/' + file.slice(0, -3) + '.out', out.length ? out.join('\\n') + '\\n' : '');
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
