const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const base=path.resolve(__dirname,'../clients/ios');
const read=p=>fs.readFileSync(path.join(base,p),'utf8');
const project=read('Study.xcodeproj/project.pbxproj');
const scheme=read('Study.xcodeproj/xcshareddata/xcschemes/Study.xcscheme');
const product=scheme.match(/BlueprintIdentifier="([A-F0-9]+)"/)[1];
assert(project.includes(product+' /* Study */ = {'));
assert(project.includes('path = ../dist;')&&project.includes('dist in Resources'));
assert(project.includes('TARGETED_DEVICE_FAMILY = "1,2"'));
for(const file of fs.readdirSync(path.join(base,'Study')).filter(f=>f.endsWith('.swift'))){
 assert(project.includes(file+' in Sources'),file);
}
const web=read('Study/StudyController.swift'),server=read('Study/BundleServer.swift');
const vault=read('Study/Vault.swift'),plist=read('Study/Info.plist');
assert(!plist.includes('NSAllowsArbitraryLoads'));
for(const op of ['load','save','clear','export','open'])assert(web.includes('"'+op+'"'));
for(const check of ['frame.isMainFrame','frame.securityOrigin.host == BundleServer.host','isIndex(frame.request.url)','StudyNativeReply','safeAreaLayoutGuide','keyboardLayoutGuide','UIDocumentPickerViewController','completeFileProtection'])assert(web.includes(check),check);
for(const check of ['.ipv4(.loopback)','UUID().uuidString','hosts.count == 1','parts[1].hasPrefix(prefix)','allowLocalEndpointReuse = false',"frame-ancestors 'none'"])assert(server.includes(check),check);
assert(vault.includes('kSecAttrAccessibleWhenUnlockedThisDeviceOnly')&&vault.includes('SecItemUpdate'));
assert(!/\b(print|NSLog)\(/.test(web+server+vault));
console.log('PASS iOS project membership, loopback isolation, Keychain and native bridge source checks (no Xcode)');
