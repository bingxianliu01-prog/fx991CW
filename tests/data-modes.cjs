const assert = require('node:assert/strict');
const { press } = require('./modes.cjs');

async function runDataModes(page) {
  const traces = {};
  const data = () => page.evaluate(() => JSON.parse(calculatorData.backup()).data);
  async function check(label, keys, expected) {
    const result = await press(page, keys);
    if (typeof expected === 'number') {
      assert.doesNotMatch(result, /ERROR|No Data/);
      const value = Number((await data()).ans);
      assert.ok(Math.abs(value - expected) <= Math.abs(expected) * 1e-12, label + ': ' + value);
    } else assert.match(result, expected);
    traces[label] = result;
  }
  await check('speed of light', 'ok catalog 7 1 1 exe', 299792458);
  await check('Planck', 'AC catalog 7 1 8 exe', 6.62607015e-34);
  await check('cm in', 'AC 5 catalog 8 1 2', 5 / 2.54);
  await check('cal15 J', 'AC 1 catalog 8 7 8', 4.1858);
  await check('J cal15', 'catalog 8 7 7', 1);
  await check('IT calorie', 'AC 1 catalog 8 7 4', 4.1868);
  await check('F C', 'AC 2 1 2 catalog 8 9 1', 100);
  await check('C F', 'catalog 8 9 2', 212);
  await check('broken copy', 'home down ok 7 exe shift ( shift 4 1 exe up tools 5 up exe AC', /A1: =A\?/);
  assert.deepEqual((await data()).sheet, { A1: '=A?', A2: '=A1' });
  await check('error propagation', 'down', /ERROR.*ERROR/);
  await check('repair reference', 'up 8 exe', /1 8.*2 8/);
  await check('49 bytes', 'right ' + '1 + '.repeat(24) + '1 exe up', /B2: 25/);
  await check('50 bytes', 'shift ( ' + '1 + '.repeat(24) + '1 exe', /Memory ERROR/);
  assert.equal((await data()).sheet.B2, '25');
  await check('cancellation', 'home up right ok 1 1 exp 9 9 exe 1 exe − 1 exp 9 9 exe tools up ok catalog 1 1 1 exe', 1);
  await check('large regression', 'tools 2 tools 2 2 1 exp 8 0 exe 2 exp 8 0 exe 3 exp 8 0 exe up up up right 2 exp 8 0 exe 4 exp 8 0 exe 6 exp 8 0 exe tools up ok 1 catalog 1 4 3 exe', 1);
  await check('large slope', 'AC catalog 1 4 2 exe', 2);
  await check('large quadratic', 'tools 3 2 ( 2 exp 8 0 right ) catalog 1 4 6 exe', 4e80);
  await press(page, 'home left ok home');
  return traces;
}

module.exports = { runDataModes };
