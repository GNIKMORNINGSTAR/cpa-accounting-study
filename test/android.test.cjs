// Public APK structure & bridge contract. A full build additionally runs the Java policy tests.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.join(__dirname, '..');
const client = path.join(root, 'clients/android/src/main');
const java = name => fs.readFileSync(path.join(client, 'java/io/github/gnikmorningstar/study', name+'.java'), 'utf8');
const manifest=fs.readFileSync(path.join(client,'AndroidManifest.xml'),'utf8');
assert.deepEqual(Array.from(manifest.matchAll(/<uses-permission android:name="([^"]+)"/g), m=>m[1]), ['android.permission.INTERNET']);
for(const attr of ['allowBackup','usesCleartextTraffic','fullBackupContent'])
 assert(manifest.includes('android:'+attr+'="false"'));
const activity=java('StudyActivity'), policy=java('Policy'), vault=java('SyncVault');
assert.equal((activity.match(/@JavascriptInterface/g)||[]).length,1);
assert(activity.includes('new Bridge(), "StudyAndroid"')&&activity.includes('window.StudyNativeReply('));
assert(activity.includes('Policy.sync(')&&activity.includes('setAllowFileAccess(false)'));
assert(policy.includes("frame-src 'none'")&&policy.includes("script-src 'self' 'unsafe-inline'"));
assert(vault.includes('"AndroidKeyStore"')&&vault.includes('"AES/GCM/NoPadding"'));
assert(!/Log\.|System\.(out|err)/.test(activity+vault));
for(const op of ['save','load','clear','export','open'])assert(activity.includes('case "'+op+'"'));
const apk=process.env.STUDY_APK;
if(apk){
 const dist=path.join(root,'clients/dist');
 const files=fs.readdirSync(dist).sort();
 const list=execFileSync('unzip',['-Z1',apk],{encoding:'utf8'}).trim().split('\n');
 assert(list.includes('AndroidManifest.xml')&&list.includes('classes.dex')&&list.includes('resources.arsc'));
 assert.equal(new Set(list).size,list.length);
 assert(!list.some(f=>/\.(keystore|p12|pem|jks)$/.test(f)));
 assert.deepEqual(list.filter(f=>f.startsWith('assets/')).sort(),files.map(f=>'assets/'+f));
 for(const name of files){
  const bytes=execFileSync('unzip',['-p',apk,'assets/'+name],{maxBuffer:64<<20});
  assert(bytes.equals(fs.readFileSync(path.join(dist,name))),name);
  assert(name==='index.html'||policy.includes('".'+name.split('.').pop()+'"'),name);
 }
 console.log('PASS signed APK exact byte match for '+files.length+' bundled assets');
}
console.log('PASS Android manifest and native bridge contract');
