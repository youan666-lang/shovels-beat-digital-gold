// AI stocks or Bitcoin, one line, one year out: at most 180 characters.
// The call: AI stocks, because shovels collect rent while gold waits.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'AI stocks will beat Bitcoin over the next 12 months: they sell the shovels for a gold rush that now pays rent every quarter, while Bitcoin just waits to be wanted.';

if (line.includes('\n')) throw new Error('the call must be one line');
if (line.length > 180) throw new Error(`the call rambled: ${line.length} characters, gate is 180`);
if (line.length < 60) throw new Error('the call ended before the reasoning started');
if (!line.includes('AI stocks')) throw new Error('the call forgot AI stocks');
if (!line.includes('Bitcoin')) throw new Error('the call forgot Bitcoin');
if (!/beat|outperform|win/i.test(line)) throw new Error('the call never picked a winner');
if (line !== line.trim()) throw new Error('the line left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the call stumbled over a double space');
if (!line.endsWith('.')) throw new Error('the call never finished the sentence');
if (line.split(' ').length > 32) throw new Error('the call used more words than the argument needed');
if (/maybe|perhaps|might|could go either/i.test(line)) throw new Error('the call hedged instead of committing');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`macro call handed in (${line.length}/180 characters):`);
console.log(line);
