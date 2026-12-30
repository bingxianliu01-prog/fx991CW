const assert = require('node:assert/strict');
const modes = [
  ['Calculate', '2 + 3 × 4 exe', /14$/],
  ['Statistics', '1 2 exe 4 exe tools 1', /Σx 6.*Σx² 20/],
  ['Distribution', '1 exe exe exe', /0\.3989422804/],
  ['Spreadsheet', '8 exe up', /A1: 8/],
  ['Table', 'tools 2 x sq exe', /3 3 9/],
  ['Equation', '2 1 1 exe 3 exe 2 exe', /x₁ = −1/],
  ['Inequality', '1 1 1 exe 0 exe 1 exe', /All Real Numbers/],
  ['Complex', '3 + 2 shift 9 exe', /3\+2i$/],
  ['Base-N', '1 5 exe format 2', /0000000F$/],
  ['Matrix', 'tools 1 exe 1 exe 2 exe 3 exe 4 exe catalog 1 1 exe', /MatAns\[1,1\]=1/],
  ['Vector', 'tools 1 exe 3 exe 4 exe catalog 1 1 exe', /VctAns\[1\]=3/],
  ['Ratio', '1 2 exe 3 exe 6 exe', /X = 4/],
  ['Math Box', '2 exe exe 2', /H Freq.*Coin Toss/],
];
async function press(page, keys) {
  return page.evaluate((seq) => {
    for (const key of seq) {
      const button = document.querySelector('[data-key="' + key + '"]');
      if (!button) throw new Error('Missing key: ' + key);
      button.click();
    }
    return document.querySelector('#announce').textContent.trim().replace(/\s+/g, ' ');
  }, keys.split(/\s+/).filter(Boolean));
}
async function runModes(page) {
  assert.equal(await page.locator('.hit').count(), 48);
  const traces = {};
  for (const [name, keys, expected] of modes) {
    const selection = await press(page, name === 'Calculate' ? 'home' : 'home right');
    assert.equal(selection, name);
    const result = await press(page, 'ok ' + keys);
    assert.match(result, expected, name + ' → ' + result);
    traces[name] = name === 'Math Box' ? result.replace(/\d+/g, '#') : result;
  }
  for (const [name, keys, expected] of [
    ['root', 'home right ok sqrt 8 1 exe', /9$/],
    ['trig', 'AC sin 3 0 ) exe format 2', /0\.5$/],
    ['fraction', 'AC frac 1 down 2 right + frac 1 down 2 exe', /1$/],
    ['power', 'AC 5 sq exe', /25$/],
    ['Ans', '+ 1 exe', /26$/],
    ['variable', 'variable 1 1 AC variable 1 2 exe', /26$/],
    ['division by zero', 'AC 1 ÷ 0 exe', /Math ERROR/],
    ['clear error', 'AC 3 × 4 exe', /12$/],
    ['last expression', 'AC up', /12$/],
    ['QR', 'shift x', /QR Code/],
    ['language', 'back settings 5 2 home', /计算/],
    ['restore English', 'settings 5 1 home', /Calculate/],
    ['power cycle', 'shift AC on', /Calculate/],
  ]) {
    const result = await press(page, keys);
    assert.match(result, expected, name + ' → ' + result);
    if (name === 'QR') assert.ok(await page.locator('#screen canvas.qr').count());
    traces[name] = result;
  }
  return traces;
}
// Drive the previous international key sequences on their original panel.
async function international(page) {
  if (!(await page.locator('#layout-intl').count())) return;
  if (await page.evaluate(() => calculatorData.international)) return;
  await page.click('#app-menu');
  await page.click('#layout-intl');
  await page.waitForFunction(() => calculatorData.international && !document.querySelector('#manager').open);
}
module.exports = { runModes, press, international };
