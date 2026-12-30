// Build one artifact from the checked release, or all local test targets.
// The root package.json is the single source of the release version.
'use strict';
const cp = require('node:child_process');
const path = require('node:path');
process.chdir(path.join(__dirname,'..'));
const [target='web', ...flags]=process.argv.slice(2);
const py=process.env.PYTHON || (process.platform==='win32'?'python':'python3');
const run=(...args)=>cp.execFileSync(args[0],args.slice(1),{stdio:'inherit'});
const node=(...args)=>run(process.execPath,...args);
const python=(...args)=>run(py,...args);
const signed=flags.includes('--test-sign');
const apple=flags.includes('--ad-hoc');
if(!['web','android','macos','ios','windows','all'].includes(target)||flags.some(x=>!['--test-sign','--ad-hoc'].includes(x)))
  throw Error('npm run clients -- web|android|macos|ios|windows|all [--test-sign] [--ad-hoc]');
if(['macos','ios','all'].includes(target)&&!apple)
  throw Error('Apple local testing needs explicit --ad-hoc (no certificate).');
if(target==='all'&&!signed)throw Error('Use --test-sign for the local Android test APK, or build android separately unsigned.');
node('tools/release.cjs');
node('tools/client-web.cjs');
if(target==='web') process.exit(0);
python('tools/package.py','--app-only');
const doTarget=name=>target==='all'||target===name;
if(doTarget('android')){
  python('clients/android/build.py',...(signed?['--test-sign']:[]));
  if(signed) python('clients/android/test.py');
}
if(doTarget('macos'))python('clients/apple/build.py','macos');
if(doTarget('windows')){
  node('clients/windows/build.cjs');
  node('clients/windows/test.cjs');
}
if(doTarget('ios'))python('clients/apple/build.py','ios');
if(target==='all')python('tools/package.py','--clients');
