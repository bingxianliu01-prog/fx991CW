// Use physical menu positions, including entries beyond 9. Expected values use
// CODATA 2018 or defining relationships and NIST SP 811 conversion factors.
const assert = require('node:assert/strict');
const { press } = require('./modes.cjs');
const h = 6.62607015e-34, c = 299792458, e = 1.602176634e-19;
const k = 1.380649e-23, N = 6.02214076e23, g = 9.80665, atm = 101325;
const constants = [
  [c, 1.25663706212e-6, 8.8541878128e-12, 376.730313668, 6.6743e-11,
   1.616255e-35, 5.391247e-44, h, h/(2*Math.PI)],
  [5.0507837461e-27, 9.2740100783e-24, e, h/(2*e), 2*e*e/h, 2*e/h, h/(e*e)],
  [1.67262192369e-27, 1.67492749804e-27, 9.1093837015e-31, 1.883531627e-28,
   5.29177210903e-11, 7.2973525693e-3, 2.8179403262e-15, 2.42631023867e-12,
   2.6752218744e8, 1.32140985539e-15, 1.31959090581e-15, 10973731.56816,
   1.41060679736e-26, -9.2847647043e-24, -9.6623651e-27, -4.4904483e-26, 3.16754e-27],
  [1.6605390666e-27, N*e, N, k, N*k, N*k*273.15/atm, 2*Math.PI*h*c*c,
   h*c/k, 2*(Math.PI**5)*(k**4)/(15*(h**3)*c*c)],
  [g, atm, 25812.807, 483597.9e9],
  [273.15],
];
const foot = 0.3048, lb = 0.45359237;
const units = [
  [2.54, foot, 3*foot, 5280*foot/1000, 1852, 149597870.7*648000/Math.PI, c*31557600/1000],
  [43560*foot*foot, 10000],
  [231*(0.0254**3)*1000, 4.54609],
  [lb*1000/16, lb*1000/1000],
  [1000/3600, 5280*foot/1000],
  [atm, 133.322387415, g*10000, lb*g/(0.0254**2)/1000],
  [g, 1/4.1868, 4.184, 1/4.1858],
  [550*foot*lb*g/1000],
  [[32, 0], [0, 273.15]],
];
const choose = index => index < 9 ? String(index+1) : 'down '.repeat(index) + 'ok';
async function runCatalog(page) {
  const traces = {};
  async function example(label, keys, expected) {
    const visible = await press(page, keys);
    const actual = +(await page.evaluate(() => JSON.parse(calculatorData.backup()).data.ans));
    assert.doesNotMatch(visible, /ERROR|Cannot/);
    assert.ok(Math.abs(actual - expected) <= Math.abs(expected)*2e-12,
      label + ' ' + actual + ' vs ' + expected + ' in ' + visible);
    traces[label] = {visible, actual, expected};
  }
  await press(page,'ok');
  for (const [i, group] of constants.entries()) {
    for (const [j, n] of group.entries()) {
      await example('constant ' + (i+1) + '.' + (j+1), 'AC catalog 7 ' + (i+1) + ' ' + choose(j) + ' exe', n);
    }
  }
  assert.equal(Object.keys(traces).length, 47);
  for (const [i, group] of units.entries()) {
    for (const [j, factor] of group.entries()) {
      const [from,to] = Array.isArray(factor) ? factor : [1,factor];
      const menu = 'catalog 8 ' + (i+1) + ' ';
      const key = 'conversion ' + (i+1) + '.' + (j+1);
      await example(key + ' forward','AC ' + String(from).split('').join(' ') + ' ' + menu + choose(2*j),to);
      await example(key + ' reverse',menu + choose(2*j+1),from);
    }
  }
  assert.equal(Object.keys(traces).length, 99);
  return traces;
}
module.exports = { runCatalog };
