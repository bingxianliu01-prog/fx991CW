const assert = require('node:assert/strict');
const { press } = require('./modes.cjs');

// Begin on HOME with Calculate selected. Use only visible calculator buttons.
async function runMath(page) {
  const traces = {};
  async function check(name, keys, expected) {
    const result = await press(page, 'AC ' + keys + ' exe');
    assert.match(result, expected, name + ' → ' + result);
    traces[name] = result;
  }
  const digits = (value) => String(value).split('').join(' ');
  const angle = (choice) => press(page, 'AC settings 1 2 ' + choice + ' AC');
  await press(page, 'home ok settings 1 1 1 AC');
  await angle(1);
  const power = '( − 8 ) pow ';
  await check('odd root', power + 'frac 1 down 3', /−2$/);
  await check('reduced exponent', power + 'frac 2 down 6', /−2$/);
  await check('even numerator', power + 'frac 2 down 3', /4$/);
  await check('signed denominator', power + 'frac 1 down − 3', /−.*1\s*2$/);
  await check('even denominator', power + 'frac 1 down 2', /Math ERROR/);
  await check('approximate third', power + digits('0.3333333333333333'), /Math ERROR/);
  await check('degree limit', 'sin ' + digits(9000000000) + ' )', /Math ERROR/);
  await check('degree pole', 'tan ' + digits(8999999910) + ' )', /Math ERROR/);
  await check('valid large angle', 'sin ' + digits(8999999910) + ' )', /−1$/);
  await check('negative radius', 'catalog 4 5 − 1 shift ) 0 )', /Math ERROR/);
  await check('Rec angle limit', 'catalog 4 5 1 shift ) ' + digits(9000000000) + ' )', /Math ERROR/);
  await check('Rec quadrant', 'catalog 4 5 1 shift ) 9 0 )', /x=0 y=1$/);
  const rand = (a, b) => 'catalog 2 5 ' + a + ' shift ) ' + b + ' )';
  await check('equal endpoints', rand('4', '4'), /Math ERROR/);
  await check('wide interval', rand('− 1', digits(9999999999)), /Math ERROR/);
  await check('large integers', rand(digits(1000000001), digits(1000000002)), /100000000[12]$/);
  await angle(2);
  await check('radian pole', 'tan 3 shift 7 ÷ 2 )', /Math ERROR/);
  await check('radian limit', 'cos ' + digits('157079632.7') + ' )', /Math ERROR/);
  await check('radian quadrant', 'sin shift 7 ÷ 2 )', /1$/);
  await angle(3);
  await check('gradian pole', 'tan 1 0 0 )', /Math ERROR/);
  await check('gradian limit', 'sin ' + digits(10000000000) + ' )', /Math ERROR/);
  await check('gradian quadrant', 'sin 1 0 0 )', /1$/);
  await angle(1);
  await press(page, 'home');
  return traces;
}

module.exports = { runMath };
