// WKWebView/Electron fixture. Run in a clean test profile, never a release.
(async (phase) => {
  const $ = id => document.getElementById(id);
  const check = (value, name) => { if (!value) throw Error(phase+' '+name); };
  const keys = (seq, expected) => {
    for (const key of seq.split(' ')) document.querySelector('[data-key="'+key+'"]').click();
    const shown = $('announce').textContent.trim().replace(/\s+/g,' ');
    if (expected) check(expected.test(shown),seq+' → '+shown);
    return shown;
  };
  const snap = () => calculatorData.parse(calculatorData.backup());
  const count = document.querySelectorAll('.hit').length;
  check(count === 48 && !calculatorData.warning, '48 buttons / storage');
  check($('installation').hidden && $('check').hidden && $('connection').textContent.includes('内置离线'), 'embedded UI');
  await document.fonts.ready;
  check([...document.fonts].some(f=>f.family==='CWMenuHan'&&f.status==='loaded'),'menu font');
  if(phase==='restart') {
    const saved = snap();
    check(!calculatorData.international && String(saved.ans)==='166667166667000000' && saved.history.length>0, 'persisted result '+saved.ans);
    keys('home 1 AC 6 × 7 exe',/42$/);
    keys('settings');
    check(fxBack(),'back');
    $('app-menu').click();
    check(fxBack()&&!$('manager').open,'dialog dismissal');
    return {ok:true,phase,ans:String(saved.ans),records:saved.history.length,keys:count};
  }
  check(phase==='fresh'&&!calculatorData.international,'startup layout');
  check(fxBack()===false,'root back');
  $('app-menu').click();
  $('layout-intl').click();
  check(calculatorData.international,'international keyboard');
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

  const traces={};
  for (const [name,seq,expected] of modes) {
    const selection = keys(name==='Calculate'?'home':'home right');
    check(selection===name,'expected '+name+' got '+selection);
    const value=keys('ok '+seq,expected);
    traces[name]=name==='Math Box'?value.replace(/\d+/g,'#'):value;
  }
  keys('home right ok AC 2 + 3 × 4 exe',/14$/);
  keys('settings 5 2 home',/计算/);
  keys('settings 5 1 home',/Calculate/);
  $('app-menu').click();
  $('layout-cn').click();
  check(!calculatorData.international,'CN keyboard');
  keys('home 1 AC 0 . 0 0 0 0 3 7 5 exe shift format 6',/0°0′0\.14″/);
  keys('AC catalog 1 3 catalog 1 3 x right 1 right x right right 1 right 1 0 0 0 0 0 0 exe');
  check(String(snap().ans)==='166667166667000000','precision '+snap().ans);
  return {ok:true,phase,keys:count,modes:traces,records:snap().history.length,ans:String(snap().ans)};
})