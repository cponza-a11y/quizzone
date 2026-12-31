const fs=require('fs');const esc=s=>s.replace(/<\/script/gi,'<\\/script').replace(/\/\/# sourceMappingURL.*/g,'');
const lib=['node_modules/mqtt/dist/mqtt.min.js','node_modules/qrcode-generator/qrcode.js'].map(f=>esc(fs.readFileSync(f,'utf8'))).join('\n;\n');
const src=fs.readFileSync('src.html','utf8').replace('/*LIB*/',()=>lib);
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',src);

/* cena con delitto */
const ritratti=fs.readFileSync('delitto-ritratti.js','utf8');
fs.writeFileSync('dist/delitto.html',fs.readFileSync('delitto-src.html','utf8').replace('/*LIB*/',()=>lib).replace('/*RIT*/',()=>ritratti));

/* escape room */
fs.writeFileSync('dist/torre.html',fs.readFileSync('torre-src.html','utf8').replace('/*LIB*/',()=>lib).replace('/*RIT*/',()=>fs.readFileSync('torre-ritratti.js','utf8')));
