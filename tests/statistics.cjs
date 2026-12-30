const assert = require('node:assert/strict');
const { press } = require('./modes.cjs');

async function runStatistics(page) {
  const traces = {};
  const check = async (name, seq, expected) => {
    const result = await press(page, seq);
    if (typeof expected === 'number') {
      assert.doesNotMatch(result, /ERROR|No Data/, name + ' → ' + result);
      const value = +(await page.evaluate(() => JSON.parse(calculatorData.backup()).data.ans));
      assert.ok(Math.abs(value - expected) < 1e-9, name + ' → ' + result + ', Ans=' + value);
    } else assert.match(result, expected, name + ' → ' + result);
    traces[name] = result;
  };
  await check('statistics screen', 'home right ok 1 2 exe 4 exe 6 exe tools up ok', /Statistics Calc/);
  await check('sum / count', 'catalog 1 1 1 ÷ catalog 1 2 6 exe', 4);
  await check('sample standard deviation', 'AC catalog 1 2 5 exe', 2);
  await check('median', 'AC catalog 1 3 3 exe', 4);
  await check('normalized value', 'AC 6 catalog 1 4 4 exe', Math.sqrt(1.5));
  await check('P(1)', 'AC catalog 1 4 1 1 ) exe', 0.841344746068543);
  await check('Q(1)', 'AC catalog 1 4 2 1 ) exe', 0.341344746068543);
  await check('R(1)', 'AC catalog 1 4 3 1 ) exe', 0.158655253931457);
  await check('statistics results', 'tools 1', /Σx 12/);
  await check('paired data', 'back tools 2 tools 2 2 1 exe 2 exe 3 exe up up up right 3 exe 5 exe 7 exe tools up ok 1', /y=a\+bx/);
  await check('sum x cubed', 'catalog 1 1 6 exe', 36);
  await check('sum x squared y', 'AC catalog 1 1 7 exe', 86);
  await check('sum x fourth power', 'AC catalog 1 1 8 exe', 98);
  await check('mean y', 'AC catalog 1 2 2 exe', 5);
  await check('max y', 'AC catalog 1 3 4 exe', 7);
  await check('linear coefficient', 'AC catalog 1 4 2 exe', 2);
  await check('estimate x', 'AC 9 catalog 1 4 4 exe', 4);
  await check('estimate y', 'AC 5 . 5 catalog 1 4 5 exe', 12);
  await check('regression report', 'tools 2', /a 1 b 2 r 1/);
  await check('change fit', 'back tools 3 2', /y=a\+bx\+cx²/);
  await check('quadratic coefficient', 'tools 4 up up up 1 exe 4 exe 9 exe tools up ok 2 catalog 1 4 3 exe', 1);
  await check('quadratic estimate 1', 'AC 1 6 catalog 1 4 4 exe', 4);
  await check('quadratic estimate 2', 'AC 1 6 catalog 1 4 5 exe', -4);
  await page.screenshot({ path: 'test-results/' + page.context().browser().browserType().name() + '-quadratic.png' });
  await check('quadratic y', 'AC 5 catalog 1 4 6 exe', 25);
  await check('invalid quadratic inverse', 'AC ( − 1 ) catalog 1 4 4 exe', /Math ERROR/);
  for (const [index, name] of ['log', 'natural exponential', 'base exponential', 'power', 'inverse'].entries()) {
    await check(name + ' round trip', 'AC tools 3 ' + (index + 3) + ' 2 catalog 1 4 5 exe catalog 1 4 4 exe', 2);
  }
  await check('repeat quadratic', 'tools 3 2 5 catalog 1 4 6 exe', 25);
  const saved = await page.evaluate(() => calculatorData.backup());
  await page.reload();
  assert.equal(await page.evaluate(() => calculatorData.backup()), saved);
  assert.equal(await page.evaluate(() => calculatorData.warning), '');
  await press(page, 'ok');
  await page.evaluate(() => calculatorData.recall(calculatorData.records().findIndex((row) => row.expression === 'Σx÷n')));
  await check('prior mode read only', '', /History \(1-Var\).*Σx÷n = 4/);
  await check('preserve paired data', 'back', /x y 1 1 1 2 2 4 3 3 9/);
  assert.equal(await page.evaluate(() => calculatorData.backup()), saved);
  await page.evaluate(() => calculatorData.recall(calculatorData.records().length - 1));
  await check('statistics history', '', /ŷ\s+25$/);
  await check('statistics editor', 'tools 4', /x y/);
  await press(page, 'home left ok home');
  return traces;
}
module.exports = { runStatistics };
