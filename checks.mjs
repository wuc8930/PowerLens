// Run with Node.js 18+ from the project directory: node checks.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const data = html.slice(html.indexOf('const funcs='), html.indexOf('let i=1,'));
const {funcs, quiz} = runInNewContext(data + '\n;({funcs,quiz})');
assert.equal(funcs.length, 5);
for (const fn of funcs) assert.equal(fn.f(1), 1, fn.s);
const [linear, square, cube, root, reciprocal] = funcs;
assert.equal(root.f(0), 0);
assert.equal(reciprocal.f(0), null);
for (let k=1; k<=80; k++) {
  const x = k/20;
  assert.equal(root.f(-x), null);
  assert.equal(square.f(-x), square.f(x));
  for (const fn of [linear,cube,reciprocal]) assert.equal(fn.f(-x), -fn.f(x));
  assert.ok(Math.abs(root.f(x)**2 - x) < 1e-12);
  assert.ok(Math.abs(reciprocal.f(x)*x - 1) < 1e-12);
  if (x === 1) continue;
  const order = [reciprocal,root,linear,square,cube].map(fn => fn.f(x));
  if (x < 1) order.reverse();
  assert.ok(order.every((value,n) => !n || order[n-1] < value));
}
assert.equal(quiz.length, 8);
for (const [question,options,key,why] of quiz) {
  assert.ok(question && why && options[key]);
  assert.equal(new Set(options).size, options.length);
}
console.log('PowerLens checks passed.');
