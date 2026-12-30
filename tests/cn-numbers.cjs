const assert = require('node:assert/strict');
const { press } = require('./modes.cjs');

// Start with the Chinese panel selected, the Calculate icon focused and MathI/MathO.
async function runNumbers(page) {
  const traces = {};
  const check = async (name, keys, expected, pattern, dots) => {
    const output = await press(page, keys);
    traces[name] = output;
    const info = name + ' → ' + output;
    if (expected == null) {
      assert.match(output, /错误|ERROR|出错/, info);
      return;
    }
    const state = await page.evaluate(() => {
      const answer = document.querySelector('#screen .answer');
      return {
        ans: +JSON.parse(calculatorData.backup()).data.ans,
        text: answer?.textContent.replace(/\s+/g, ''),
        dots: answer?.querySelectorAll('.recurring-digit').length,
      };
    });
    assert.ok(state.text, info);
    assert.ok(Math.abs(state.ans - expected) <= 1e-13 * Math.max(1, Math.abs(expected)), info + ' Ans=' + state.ans);
    if (pattern) assert.match(state.text, pattern, info);
    if (dots !== undefined) assert.equal(state.dots, dots, info);
  };
  const recurring = 'catalog 3 4', remainder = 'catalog 1 5', simp = 'catalog 1 6';
  const round = 'AC catalog 3 8 ', comma = ' shift ) ';
  await press(page, 'home ok');
  await check('quotient and remainder', 'AC 5 ' + remainder + ' 2 exe', 2, /^2余1$/);
  await check('Ans contains only quotient', '+ 3 exe', 5, /^5$/);
  await check('decimal remainder', 'AC 5 . 5 ' + remainder + ' 2 exe', 2, /^2余1\.5$/);
  await check('small dividend', 'AC 1 ' + remainder + ' 2 exe', 0.5, /^12$/);
  await check('negative dividend', 'AC − 5 ' + remainder + ' 2 exe', -2.5);
  await check('exact division', 'AC 6 ' + remainder + ' 2 exe', 3, /^3$/);
  await check('division by zero', 'AC 5 ' + remainder + ' 0 exe', null);
  await check('manual recurring example', 'AC 3 . ' + recurring + ' 0 2 1 right + 0 . ' +
    recurring + ' 3 1 2 exe', 10 / 3, /^103$/);
  await check('single period', 'shift format 3', 10 / 3, /^3\.3$/, 1);
  await check('nonrecurring prefix', 'AC 0 . 1 ' + recurring + ' 6 exe shift format 3', 1 / 6, /^0\.16$/, 1);
  await check('longer period', 'AC 1 ÷ 7 exe shift format 3', 1 / 7, /^0\.142857$/, 2);
  await check('repeating nines', 'AC 0 . ' + recurring + ' 9 exe', 1, /^1$/, 0);
  await check('RndFix manual example', round + '1 . 2 3 4 5 6' + comma + '4 ) exe', 1.2346);
  await check('negative halfway', round + '− 2 . 5' + comma + '0 ) exe', -3);
  await check('nine places', round + '1 ÷ 6' + comma + '9 ) exe', 0.166666667);
  await check('too many places', round + '3' + comma + '1 0 ) exe', null);
  await check('noninteger places', round + '3' + comma + '1 . 5 ) exe', null);
  await press(page, 'AC tools 2 2 AC');
  const fraction = 'AC frac 2 3 4 down 6 7 8 ';
  await check('unreduced fraction', fraction + 'exe', 39 / 113, /^234678◢$/);
  await check('first common factor', simp + ' exe', 39 / 113, /^117339◢$/);
  await check('fully simplified', simp + ' exe', 39 / 113, /^39113$/);
  await check('selected factor', fraction + 'right ' + simp + ' 3 exe', 39 / 113, /^78226◢$/);
  await check('invalid factor', fraction + 'right ' + simp + ' 5 exe', null);
  await press(page, 'AC tools 2 1 AC');
  await check('auto reduction restored', fraction + 'exe', 39 / 113, /^39113$/);
  await check('scientific notation priority', 'AC 1 ÷ 2 exp 3 exe', 0.0005);
  await check('manual scientific example', 'AC 1 0 0 ÷ 2 exp 2 exe', 0.5);
  await check('two-digit exponent', 'AC 1 . 2 exp 1 2 exe', 1.2e12);
  await check('negative scientific exponent', 'AC 1 ÷ 2 exp Ans 1 2 exe', 5e11);
  await check('leave exponent on operator', 'AC 2 exp − 2 + 1 exe', 1.02);
  await check('scientific exponent too long', 'AC 1 exp 1 0 0 exe', null);
  await check('scientific exponent noninteger', 'AC 1 exp 2 . 5 exe', null);
  await press(page, 'AC settings 1 9 2 AC');
  await check('multiply by power priority', '1 ÷ 2 exp 3 exe', 500);
  await check('manual multiplication example', 'AC 1 0 0 ÷ 2 exp 2 exe', 5000);
  await press(page, 'AC settings 1 9 1 AC');
  await check('scientific notation restored', '1 ÷ 2 exp 3 exe', 0.0005);
  await press(page, 'AC home');
  return traces;
}

module.exports = { runNumbers };
