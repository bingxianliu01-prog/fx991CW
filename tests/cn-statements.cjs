const assert = require('node:assert/strict');
const { press } = require('./modes.cjs');

// Begin on the Chinese HOME screen with the default model and numbered apps.
async function runStatements(page) {
  const traces = {};
  const snapshot = () => page.evaluate(() => {
    const text = calculatorData.backup();
    calculatorData.parse(text);
    return JSON.parse(text).data;
  });
  async function check(label, keys, expected) {
    const result = await press(page, keys);
    if (typeof expected === 'number') {
      assert.equal(+(await snapshot()).ans, expected, label + ' → ' + result);
      assert.doesNotMatch(result, /错误|ERROR/);
    } else assert.match(result, expected, label + ' → ' + result);
    traces[label] = result;
  }
  await check('step 1', 'ok 3 + 3 catalog 9 1 3 × 3 exe', 6);
  await check('step 2', 'exe', 9);
  await check('store A', 'AC 5 catalog 9 2 catalog 9 1 shift 4 + 1 exe', 5);
  assert.equal((await snapshot()).mem.A, 5);
  await check('use A', 'exe', 6);
  await check('step with Ans', 'AC 2 + 2 catalog 9 1 shift exe × 3 exe exe', 12);
  await check('cancel sequence', 'AC 7 catalog 9 1 8 exe AC 4 exe', 4);
  await check('undo assignment', 'AC 9 catalog 9 2 tools up ok exe', 9);
  assert.equal((await snapshot()).mem.A, 5);
  await check('prior statement committed', 'AC 3 catalog 9 3 catalog 9 1 1 ÷ 0 exe', 3);
  await check('later statement fails', 'exe', /数学|Math/);
  assert.equal((await snapshot()).mem.B, 3);
  await check('verify radical', 'AC tools 1 4 sqrt 9 right catalog 1 1 1 2 exe', /True/);
  assert.equal(+(await snapshot()).ans, 1);
  await check('continue right side', 'catalog 1 1 1 3 exe', /False/);
  assert.equal(+(await snapshot()).ans, 0);
  await check('ordered chain', 'AC 1 catalog 1 6 1 catalog 1 4 2 exe', /True/);
  await check('reverse chain', 'AC 1 catalog 1 4 2 catalog 1 3 1 exe', /语法|Syntax/);
  await check('incompatible signs', 'AC 1 catalog 1 4 2 catalog 1 2 3 exe', /语法|Syntax/);
  await check('verify off', 'AC tools 1 7 + 1 exe', 8);
  await check('complex identity', 'home 8 tools 1 shift 9 sq catalog 1 1 − 1 exe', /True/);
  await check('complex unequal', 'AC shift 9 catalog 1 2 1 exe', /True/);
  await check('table correct', 'home 5 tools 3 x sq exe tools 1 right 1 exe', /True/);
  await check('table incorrect', 'ok 3 exe', /False/);
  await check('table retry', 'ok 4 exe', /True/);
  await check('table reveal', 'ok tools 1', /3 3 9/);
  await check('both roots', 'home 6 2 1 tools 1 1 exe 3 exe 2 exe 1 2 − 1 exe − 2 exe', /True/);
  await check('vertex', 'ok exe 3 − 1 . 5 exe − 0 . 2 5 exe', /True/);
  await check('linear solution', 'home 6 1 1 tools 1 1 exe 1 exe 3 exe 1 exe − 1 exe 1 exe 1 2 exe 1 exe', /True/);
  await check('linear no solution', 'home 6 1 1 tools 1 1 exe 1 exe 1 exe 1 exe 1 exe 2 exe 2', /True/);
  await check('linear infinite solutions', 'home 6 1 1 tools 1 1 exe 1 exe 1 exe 2 exe 2 exe 2 exe 3', /True/);
  await check('unsupported cubic', 'home 6 2 2 tools 1', /不支持运算验证/);
  await press(page, 'home 1 home');
  await snapshot();
  return traces;
}

module.exports = { runStatements };
