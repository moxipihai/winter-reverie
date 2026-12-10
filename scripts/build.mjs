
import { readFileSync as read, writeFileSync as write, mkdirSync, cpSync, existsSync } from 'node:fs';
const htmlRead=p=>read(p,'utf8');
const openingFont=read('web/fonts/pinyon-script.woff2').toString('base64');
const openingStyle=htmlRead('web/aurora-opening.css').replace('./fonts/pinyon-script.woff2',`data:font/woff2;base64,${openingFont}`);
const fontLicense=htmlRead('web/fonts/PinyonScript-OFL.txt');
const original=htmlRead('index.html')
  .replace('<link rel="stylesheet" href="./web/aurora-opening.css" />',()=>`<style>\n/*\n${fontLicense}\n*/\n${openingStyle}</style>`);
const quiz=JSON.parse(htmlRead('web/questions.json'));
if(quiz.length!==0 && (quiz.length!==10 || quiz.some(r=>r.length!==5||!r.slice(0,3).every(x=>typeof x==='string'&&x.trim())||![0,1].includes(r[3])||typeof r[4]!=='string')))throw Error('Provide zero questions or ten complete question rows');
const streamlined=original
  .replace('await initDB();','await Promise.race([initDB(), new Promise((_,reject)=>setTimeout(()=>reject(new Error("Local photo store is slow")),1400))]);')
  .replace('const ps=await loadPhotosFromDB();','const ps=await Promise.race([loadPhotosFromDB(),new Promise(resolve=>setTimeout(()=>resolve([]),1200))]);')
  .replace(/^                    await startupStage\('星尘汇聚 · 编译 GPU 着色器…',[\s\S]*?^                    },.9\);/m,'                    buildUniform.value=1;fireworks.clock=99;');
const markup=streamlined.replace("if(document.hidden){clock.getDelta();return;}","if(document.hidden || document.getElementById('winter-letter')?.open){clock.getDelta();return;}").replace("window.addEventListener('keydown', (e) => {","window.addEventListener('keydown', (e) => {\n                      if (document.getElementById('winter-letter')?.open || e.target.closest?.('#winter-letter-open')) return;").replace('</head>',()=>'<style>\n'+htmlRead('web/challenge.css')+'\n</style>\n</head>').replace('</body>',()=>htmlRead('web/challenge.html')+'<script>\n'+htmlRead('web/challenge.js').replace('/*QUIZ_READY*/false',String(quiz.length===10))+'\n</script>\n</body>').replace("const caption=document.getElementById('share-loading-text');","document.body.classList.add('winter-scene-failed');\n          const caption=document.getElementById('share-loading-text');");
const moduleCode='const HTML='+JSON.stringify(markup)+';\nconst MP3='+JSON.stringify(read('winter-bells.mp3').toString('base64'))+';\nconst QUIZ='+JSON.stringify(quiz)+';\n'+htmlRead('worker/handler.mjs');
mkdirSync('dist/server',{recursive:true});
mkdirSync('dist/.openai',{recursive:true});
write('dist/server/index.js',moduleCode);
if(existsSync('.openai/hosting.json'))cpSync('.openai/hosting.json','dist/.openai/hosting.json');

