import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const wf = JSON.parse(readFileSync(new URL('./weekly.json', import.meta.url), 'utf8'));
assert.equal(wf.active, false, 'workflow must be inactive');
const sched = wf.nodes.find(n => /schedule/i.test(n.type));
const http = wf.nodes.find(n => n.type === 'n8n-nodes-base.httpRequest');
const code = wf.nodes.find(n => n.type === 'n8n-nodes-base.code');
assert.ok(sched && http && code, 'missing schedule, httpRequest, or code node');
const next = n => (wf.connections?.[n.name]?.main ?? []).flat().map(c => c.node);
assert.ok(next(sched).includes(http.name) && next(http).includes(code.name), 'expected schedule -> http -> code');
assert.ok(Object.keys(http.credentials ?? {}).some(k => /header/i.test(k)), 'HTTP node must use header credential');
const hdrs = http.parameters?.headerParameters?.parameters ?? [];
assert.ok(!hdrs.some(h => /auth|token|key/i.test(h.name ?? '') && /\S/.test(String(h.value ?? ''))), 'no embedded header token');
assert.ok(!/bearer\s+[a-z0-9._-]{8,}|(?:sk|pk|ghp)_[a-z0-9]{10,}/i.test(JSON.stringify(wf)), 'no embedded token');
const jsCode = code.parameters?.jsCode;
assert.ok(typeof jsCode === 'string' && jsCode.trim().length > 0, 'Code node must define jsCode');

const run = async (store, rows) => {
  const ctx = {
    $getWorkflowStaticData: t => { assert.equal(t, 'node'); return store; },
    $input: { all: () => rows.map(r => ({ json: structuredClone(r) })) },
  };
  const out = await vm.runInNewContext(`(async()=>{\n${jsCode}\n})()`, ctx, { timeout: 1000 });
  assert.ok(Array.isArray(out), 'Code node must return an array');
  return out.map(i => (assert.ok(i && i.json && typeof i.json === 'object'), structuredClone(i.json)));
};
const byNo = (res, no) => res.find(r => String(r.data.usApplNo) === String(no));

const a = { usApplNo: '209637', usApplType: 'NDA', brandName: 'OZEMPIC', usActiveCompetitors: 1, usExactFormShortage: true };
const b = { usApplNo: '215256', usApplType: 'NDA', brandName: 'WEGOVY', usActiveCompetitors: 0, usExactFormShortage: false };
const c = { usApplNo: '210922', usApplType: 'NDA', brandName: 'RYBELSUS', usActiveCompetitors: 2, usExactFormShortage: false };
const store = {};

assert.equal(byNo(await run(store, [a]), '209637')?.status, 'baseline');
assert.equal(byNo(await run(store, [a]), '209637')?.status, 'unchanged');

const r3 = await run(store, [{ ...a, usActiveCompetitors: 2 }, b]);
assert.equal(byNo(r3, '209637')?.status, 'changed');
assert.equal(byNo(r3, '215256')?.status, 'new');
const r4 = await run(store, [{ ...a, usActiveCompetitors: 2 }, b]);
assert.equal(byNo(r4, '209637')?.status, 'unchanged');
assert.equal(byNo(r4, '215256')?.status, 'unchanged');

const aZero = { ...a, usActiveCompetitors: 0, usExactFormShortage: false };
assert.equal(byNo(await run(store, [aZero, b]), '209637')?.status, 'changed');
assert.equal(byNo(await run(store, [aZero, b]), '209637')?.status, 'unchanged');

assert.equal(byNo(await run(store, [a, b]), '209637')?.status, 'changed');
const rNull = await run(store, [
  { ...a, usActiveCompetitors: null, usExactFormShortage: null },
  { ...b, usActiveCompetitors: null, usExactFormShortage: null },
]);
assert.equal(byNo(rNull, '209637')?.status, 'unchanged');
assert.equal(byNo(rNull, '215256')?.status, 'unchanged');
const rAfterNull = await run(store, [a, b]);
assert.equal(byNo(rAfterNull, '209637')?.status, 'unchanged');
assert.equal(byNo(rAfterNull, '215256')?.status, 'unchanged');

const snap = JSON.stringify(store);
const aMut = { ...a, usActiveCompetitors: 9 };
for (const bad of [
  [c, aMut, a],
  [c, aMut, { usApplType: 'NDA', brandName: 'NO_ID', usActiveCompetitors: 1, usExactFormShortage: false }],
  [c, aMut, { usApplNo: '', usApplType: 'NDA', brandName: 'EMPTY_ID', usActiveCompetitors: 1, usExactFormShortage: false }],
  [c, aMut, null],
]) {
  await assert.rejects(() => run(store, bad));
  assert.equal(JSON.stringify(store), snap, 'failed batch must not partially commit');
}
const rFinal = await run(store, [a, b, c]);
assert.equal(byNo(rFinal, '209637')?.status, 'unchanged');
assert.equal(byNo(rFinal, '210922')?.status, 'new');
{
  const st = {}, id = 'US:NDA-209637', [base] = await run(st, [a]);
  assert.equal(base.recordId, id); assert.equal(base.data.usApplNo, '209637'); assert.equal(base.status, 'baseline');
  const [kept] = await run(st, [{ ...a, usActiveCompetitors: null, usExactFormShortage: null }]);
  assert.equal(kept.recordId, id); assert.equal(kept.data.usApplNo, '209637'); assert.equal(kept.status, 'unchanged');
  assert.equal(kept.data.usActiveCompetitors, 1); assert.equal(kept.data.usExactFormShortage, true); assert.deepEqual(kept.changes ?? {}, {});
  const [zero] = await run(st, [{ ...a, usActiveCompetitors: 0, usExactFormShortage: false }]);
  assert.equal(zero.recordId, id); assert.equal(zero.data.usApplNo, '209637'); assert.equal(zero.status, 'changed');
  assert.equal(zero.data.usActiveCompetitors, 0); assert.equal(zero.data.usExactFormShortage, false); assert.deepEqual(zero.changes.usActiveCompetitors, { old: 1, new: 0 }); assert.deepEqual(zero.changes.usExactFormShortage, { old: true, new: false });
  const bk = ['brand', 'brandName', 'usBrandName', 'brand_name', 'proprietaryName', 'productName', 'drugName'].find((k) => k in a) ?? 'brand', [ren] = await run(st, [{ ...a, usActiveCompetitors: 0, usExactFormShortage: false, [bk]: `${a[bk] ?? 'Brand'} Renamed` }]);
  assert.equal(ren.recordId, id); assert.equal(ren.data.usApplNo, '209637'); assert.equal(ren.status, 'changed');
}
console.log('PASS');
