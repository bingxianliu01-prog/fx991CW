const assert = require('node:assert/strict');
const { press } = require('./modes.cjs');

async function runDistribution(page) {
  const traces = {};
  const check = async (name, keys, expected) => {
    const result = await press(page, keys);
    if (expected instanceof RegExp) assert.match(result, expected, name + ' → ' + result);
    else assert.deepEqual(await page.locator('#screen .grid td').allTextContents(), expected, name + ' → ' + result);
    traces[name] = result;
  };
  await check('single', 'home right right ok 4 2 2 exe 5 exe exe', /Binomial PD/);
  await check('stored Ans', 'home left left ok Ans exe format 2', /0\.3125$/);
  await check('row error', 'home right right ok 4 1 2 exe 6 exe 3 exe exe 5 exe exe',
    ['2', '0.3125', '6', 'ERROR', '3', '0.3125']);
  await check('edit clears P', 'down 1 exe', ['2', '1', '3']);
  await check('delete shifts up', 'up del', ['2', '3', '']);
  await check('insert zero', 'tools 2 1', ['2', '0', '3']);
  await check('reuse N and p', 'tools 1 exe exe', ['2', '0.3125', '0', '0.03125', '3', '0.3125']);
  await check('clear all', 'tools 2 3 exe', ['', '', '']);
  await check('empty list', 'exe', /No Data/);
  await check('invalid N', 'AC 1 exe exe 0 exe exe', /Math ERROR/);
  await check('invalid p', 'AC back exe 5 exe 2 exe', /Math ERROR/);
  await check('Poisson PD', 'home ok 6 1 0 exe 1 exe exe exe', /0\.367879/);
  await check('invalid mean', 'exe 0 exe', /Math ERROR/);
  await check('list preserves Ans', 'home left left ok Ans exe format 2', /0\.3125$/);
  await press(page, 'home');
  return traces;
}

module.exports = { runDistribution };
