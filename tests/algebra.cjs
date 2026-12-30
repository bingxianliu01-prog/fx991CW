const assert = require('node:assert/strict');
const { press } = require('./modes.cjs');

// Fresh English HOME. Traverse the real catalog and the data editors.
async function runAlgebra(page) {
  const traces = {};
  async function check(label, keys, expected) {
    const result = await press(page, keys);
    assert.match(result.replace(/\s+/g, ''), expected, label + ' → ' + result);
    traces[label] = result;
  }
  const digits = (n) => String(n).split('').join(' ');
  const power = 'AC ( − 8 ) pow ';
  await press(page, 'home ok 2 exe variable 1 1');
  await check('computed numerator', power + 'frac 1 + 1 down 3 exe', /4$/);
  await check('variable numerator', power + 'frac shift 4 down 3 exe', /4$/);
  await check('two fractions', power + 'frac 1 down 9 right + frac 2 down 9 exe', /−2$/);
  await check('rational root index', 'AC shift sqrt frac 3 down 2 right right − 8 exe', /4$/);
  await check('reduced even denominator', power + 'frac 1 + 1 down 4 exe', /MathERROR/);
  await check('rounded exponent', power + digits('0.3333333333333333') + ' exe', /MathERROR/);
  await check('rounded decimal', 'AC ' + digits('0.3333333333333333') + ' exe', /0\.3333333333$/);
  await check('exact third', 'AC 1 ÷ 3 exe', /13$/);
  await check('unlike radicals', 'AC sqrt 8 right + sqrt 2 7 exe', /3√3\+2√2$/);
  await check('fraction radicals', 'AC frac sqrt 3 right + sqrt 1 1 right down 2 exe', /√11\+√32$/);
  await check('large pi', 'AC 1 0 0 0 0 shift 7 exe', /10000π$/);

  const coefficients = '0 . 1 exe 0 . 3 exe 0 . 4 exe 0 . 3 exe 0 . 9 exe ';
  await check('dependent equations', 'home down right right ok 1 1 ' + coefficients + '1 . 2 exe', /InfiniteSolutions/);
  await check('inconsistent equations', 'home ok 1 1 ' + coefficients + '1 . 1 exe', /NoSolution/);
  await check('unique equations', 'home ok 1 1 1 exe 1 exe 2 exe 1 exe 2 exe 3 exe', /x=1/);

  await check('complex example', 'home right right ok ( 1 + shift 9 ) pow 4 right + ( 1 − shift 9 ) sq exe', /−4−2i$/);
  await check('complex exponent', 'AC shift 9 pow ' + digits(9999999999) + ' exe', /−i$/);
  await check('complex exponent limit', 'AC shift 9 pow ' + digits(10000000000) + ' exe', /MathERROR/);
  await check('small imaginary part', 'AC catalog 1 6 1 exp 2 0 right + shift 9 ) exe', /1$/);
  await check('polar to rectangular', 'AC 2 catalog 1 2 4 5 exe', /√2\+√2i$/);
  await check('polar axis', 'AC 2 catalog 1 2 9 0 exe', /2i$/);
  await check('complex magnitude', 'AC catalog 4 1 1 + shift 9 exe', /√2$/);
  await check('complex argument', 'AC catalog 1 3 1 + shift 9 ) exe', /45$/);

  const mat = 'catalog 1 1';
  await press(page, 'home right right ok tools 1 exe − 0 . 1 exe 0 . 3 exe − 0 . 3 exe 0 . 9 exe');
  await check('singular determinant', 'catalog 1 6 ' + mat + ' ) exe', /0$/);
  await check('singular inverse', 'AC ' + mat + ' shift pow exe', /MathERROR/);
  await check('elementwise absolute', 'AC catalog 4 1 ' + mat + ' exe', /MatAns\[1,1\]=0\.1/);
  await check('reduced dependent row', 'AC catalog 1 9 ' + mat + ' ) exe down', /MatAns\[2,1\]=0/);
  await check('second dependent entry', 'right', /MatAns\[2,2\]=0/);

  await press(page, 'home right ok tools 1 exe 1 exe 1 exe tools 2 exe 1 exe ' + digits('1.00000001') + ' exe');
  const vectors = 'catalog 1 1 shift ) catalog 1 2 ) exe';
  await check('near parallel angle', 'catalog 1 7 ' + vectors, /2\.86478896\d×10−7$/);
  await check('vector dot product', 'AC catalog 1 6 ' + vectors + ' format 2', /2\.00000001$/);
  await check('vector magnitude', 'AC catalog 1 9 catalog 1 1 exe', /√2$/);
  await press(page, 'home up up up left');
  return traces;
}

module.exports = { runAlgebra };
