// Full PWA and shared asset tests. No device is accessed by this runner.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
process.chdir(path.join(__dirname,'..'));
const sub=(file,...args)=>cp.execFileSync(process.execPath,[file,...args],{stdio:'inherit'});
fs.mkdirSync('test-results',{recursive:true});
sub('tools/clients.cjs','web');
for(const test of ['accuracy','core310','roots310','mem310','modes310','sum320','precision320','policy320','nested330','round330','keys330']){
  for(const dir of ['dist','build/client-web'])sub('tests/'+test+'.cjs',dir);
}
sub('tests/pwa.cjs');
for (const test of ['cw330','cw320','review310','cn','v2','parity','hosting'])
  sub('tests/'+test+'.cjs','dist');
sub('tests/clients.cjs');
if(process.argv.includes('--install'))sub('tests/install.cjs','dist');
