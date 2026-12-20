// CSV dedupe: header once, first occurrence of each row kept, order kept.
// One read, one split, one pass with a Set, one join, one write per file.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const raw = readFileSync(`/input/${name}`, 'utf8');
  const text = raw.endsWith('\n') ? raw.slice(0, -1) : raw; // ignore one trailing empty line
  const seen = new Set();
  const kept = [];
  for (const line of raw === '' ? [] : text.split('\n')) {
    const before = seen.size;
    seen.add(line); // one lookup per row: size only grows on a new row
    if (seen.size !== before) kept.push(line);
  }
  writeFileSync(`/output/${name.slice(0, -3)}.out`, kept.length ? kept.join('\n') + '\n' : '');
}
