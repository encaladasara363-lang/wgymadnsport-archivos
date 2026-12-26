// Uso: node scripts/render-post.js <archivo.html> <salida.png>  (1080x1350)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(800);
await p.screenshot({path:process.argv[3]});await b.close()})();
