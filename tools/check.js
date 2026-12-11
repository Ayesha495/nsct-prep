// Validates the question bank and reports answer-length bias. Run: node tools/check.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..', 'content');
const NSCT = { courses: [], byId: {}, course(c) { c.qs = c.qs.map((r, i) => ({ id: c.id + '-' + i, d: r[0], q: r[1], o: r[2], a: r[3], x: r[4], code: r[5] || '' })); this.courses.push(c); this.byId[c.id] = c; } };
const ctx = vm.createContext({ NSCT, String });
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });

let bad = 0, total = 0, longest = 0, shortest = 0;
const seen = new Map();
for (const c of NSCT.courses) {
  const cnt = { e: 0, m: 0, h: 0 }; let cl = 0;
  if (!c.lessons?.length) { console.log(`ERR ${c.id}: no lessons`); bad++; }
  for (const q of c.qs) {
    total++; cnt[q.d]++;
    const err = [];
    if (!Array.isArray(q.o) || q.o.length !== 4) err.push('needs 4 options');
    else if (new Set(q.o).size !== 4) err.push('duplicate options');
    if (!(q.a >= 0 && q.a < 4)) err.push('answer index out of range');
    if (!'emh'.includes(q.d) || q.d.length !== 1) err.push('difficulty must be e/m/h');
    if (!q.x || q.x.length < 20) err.push('explanation missing/too short');
    if (/all of the above|none of the above/i.test(q.o.join('|'))) err.push('uses all/none of the above');
    if (seen.has(q.q + q.code)) err.push('duplicate of ' + seen.get(q.q + q.code)); seen.set(q.q + q.code, q.id);
    if (err.length) { bad++; console.log(`ERR ${q.id}: ${err.join(', ')}`); continue; }
    const L = q.o.map(s => s.length), mx = Math.max(...L), mn = Math.min(...L);
    if (L[q.a] === mx && L.filter(v => v === mx).length === 1) { longest++; cl++; }
    if (L[q.a] === mn && L.filter(v => v === mn).length === 1) shortest++;
  }
  const cp = Math.round(100 * cl / c.qs.length);
  if (cp > 30) { bad++; console.log(`ERR ${c.id}: key is the longest option in ${cp}% (max 30%)`); }
  console.log(`${c.id.padEnd(5)} ${String(c.qs.length).padStart(3)} Qs  e${cnt.e} m${cnt.m} h${cnt.h}  lessons ${c.lessons?.length}  key-is-longest ${cp}%`);
}
const pl = Math.round(100 * longest / total), ps = Math.round(100 * shortest / total);
console.log(`\n${total} questions, ${bad} errors. Correct option is the unique longest in ${pl}% and the unique shortest in ${ps}% (random would be ~25% each).`);
if (NSCT.prompt) console.log(`Prompt lab: ${NSCT.prompt.scenarios.length} scenarios, ${NSCT.prompt.criteria.length} criteria`);
if (bad || pl > 30) { console.log(pl > 30 ? 'FAIL: answer-length bias too high' : 'FAIL'); process.exit(1); }
console.log('OK');
