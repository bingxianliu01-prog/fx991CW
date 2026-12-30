const assert = require('node:assert/strict');
const { press } = require('./modes.cjs');

// Run on a fresh English HOME screen. Check Ans independently of whether the
// selected display renders an exact fraction, a root or a decimal.
async function runCalculus(page) {
  const traces = {};
  const check = async (name, keys, expected) => {
    const result = await press(page, 'AC catalog 1 ' + keys + ' exe');
    const label = name + ' → ' + result;
    if (expected instanceof RegExp) {
      assert.match(result, expected, label);
    } else {
      assert.doesNotMatch(result, /ERROR|Cannot|No Data/, label);
      const number = await page.evaluate(() => +JSON.parse(calculatorData.backup()).data.ans);
      assert.ok(Math.abs(number - expected) <= 2e-10 * Math.max(1, Math.abs(expected)), label + ', Ans=' + number);
    }
    traces[name] = result;
  };
  await press(page, 'home ok settings 1 2 2 AC');
  await check('whole-period integral', '2 sin 4 shift 7 x ) sq right 0 right 1', 0.5);
  await check('quarter-period integral', '2 sin 4 shift 7 x ) sq right 0 right 0 . 2 5', 0.125);
  await check('manual integration example', '2 shift log x ) right 1 right shift 8', 1);
  await check('reversed interval', '2 x sq right 3 right 0', -9);
  await check('endpoint square root', '2 sqrt x right right 0 right 1', 2 / 3);
  await check('narrow central peak', '2 shift 8 pow − x sq right right − 1 0 0 0 0 right 1 0 0 0 0', Math.sqrt(Math.PI));
  await check('boundary layer', '2 shift 8 pow − x right right 0 right 1 exp 6', 1);
  await check('integrable endpoint', '2 shift log x ) right 0 right 1', -1);
  await check('zero width integral', '2 x right 2 right 2', 0);
  await check('interior pole', '2 1 ÷ x right − 1 right 1', /Math ERROR/);
  await check('manual derivative example', '1 sin x ) right shift 7 ÷ 2', 0);
  await check('large angle derivative', '1 sin x ) right 1 exp 6', Math.cos(1e6));
  await check('near-domain derivative', '1 shift log x ) right 1 exp − 8', 1e8);
  await check('corner at origin', '1 catalog 3 1 x right right 0', /Math ERROR/);
  await press(page, 'AC settings 1 1 3 AC');
  const comma = ' shift ) ';
  await check('LineI integral tolerance', '2 x' + comma + '1' + comma + '2' + comma + '0 . 0 0 0 1 )', 1.5);
  await check('LineI derivative tolerance', '1 x' + comma + '2' + comma + '0 . 0 0 1 )', 1);
  await check('minimum tolerance', '1 x sq' + comma + '3' + comma + '1 exp − 2 2 )', 6);
  await check('tolerance too small', '2 x' + comma + '0' + comma + '1' + comma + '1 exp − 2 3 )', /Math ERROR/);
  await check('zero tolerance', '1 x' + comma + '1' + comma + '0 )', /Math ERROR/);
  await check('negative tolerance', '2 x' + comma + '0' + comma + '1' + comma + '− 1 )', /Math ERROR/);
  await check('missing argument', '1 x )', /Syntax ERROR/);
  await check('LineI default tolerance', '2 x sq' + comma + '0' + comma + '3 )', 9);
  await press(page, 'AC settings 1 1 1 AC settings 1 2 1 AC home');
  return traces;
}

module.exports = { runCalculus };
