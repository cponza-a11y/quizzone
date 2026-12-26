const fs=require('fs');const esc=s=>s.replace(/<\/script/gi,'<\\/script').replace(/\/\/# sourceMappingURL.*/g,'');
const lib=['node_modules/mqtt/dist/mqtt.min.js','node_modules/qrcode-generator/qrcode.js'].map(f=>esc(fs.readFileSync(f,'utf8'))).join('\n;\n');
const src=fs.readFileSync('src.html','utf8').replace('/*LIB*/',()=>lib);
fs.mkdirSync('dist/centonoi',{recursive:true});fs.writeFileSync('dist/index.html',src);
/* Cento noi come gioco a parte */
fs.writeFileSync('dist/centonoi/index.html',src.replace('const CENTO=false','const CENTO=true').replace(/<title>[^<]*<\/title>/,'<title>Cento noi</title>'));
