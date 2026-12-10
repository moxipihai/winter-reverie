import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import live from '../dist/server/index.js';
const fixture=Array.from({length:10},(_,i)=>['测试题 '+(i+1),'选项 A','选项 B',i===9?[0,1]:i%2,'测试解析']);
const moduleText=readFileSync('dist/server/index.js','utf8').replace('const QUIZ=[];',()=> 'const QUIZ='+JSON.stringify(fixture)+';');
const {default:app}=moduleText.includes('const QUIZ='+JSON.stringify(fixture))?await import('data:text/javascript;base64,'+Buffer.from(moduleText).toString('base64')):{default:live};
import {openDB} from './db-local.mjs';
const origin='https://tree.test', DB=openDB(), send=(path,body)=>app.fetch(new Request(origin+path,body?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}:{}),{DB});
const api=(path,b)=>send('/api/winter/'+path,b);
const configured=JSON.parse(readFileSync('web/questions.json'));
const answerKeys=(configured.length?configured:fixture).map(x=>x[3]);
const correct=answerKeys.map(answer=>Array.isArray(answer)?answer[0]:answer);
const wrong=correct.map(answer=>1-answer);
const minimumScore=answerKeys.filter(Array.isArray).length;
test('draft questions are not public and submissions are blocked',async()=>{
 if(configured.length)return;
 const draft=await live.fetch(new Request(origin+'/api/winter/questions'),{DB});
 assert.deepEqual(await draft.json(),{ready:false,questions:[]});
 const grade=await live.fetch(new Request(origin+'/api/winter/grade',{method:'POST'}),{DB});
 assert.equal(grade.status,409);
});
test('public experience, original scene, and valid client scripts',async()=>{
 const html=await (await send('/')).text();
 assert.doesNotMatch(html,/拆开圣诞贺卡|winter-letter-open/);assert.match(html,/winter:opening-complete/);assert.match(html,/id="winter-courier"/);assert.match(html,/canvas-container/);assert.match(html,/播放音乐/);assert.doesNotMatch(html,/getUserMedia|MediaPipe/i);
 assert.doesNotMatch(html,/回去看圣诞树|看好友成绩树|检查最后一题/);
 assert.match(html,/class="w-x" aria-label="返回圣诞树"/);
 assert.match(html,/只看成绩树/);
 const checks=mkdtempSync(join(tmpdir(),'winter-check-'));
 for(const [n,m] of [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].entries()){
   const path=join(checks,n+'.mjs');writeFileSync(path,m[1]);execFileSync(process.execPath,['--check',path]);
 }
 for(const track of ['/winter-bells.mp3','/'+encodeURIComponent('圣诞星.mp3')]){
   const music=await app.fetch(new Request(origin+track,{headers:{range:'bytes=0-99'}}),{DB});
   assert.equal(music.status,206);assert.equal((await music.arrayBuffer()).byteLength,100);
 }
});
test('10 two-option questions, all valid scores, and no leaked key or score injection',async()=>{
 const {questions}=await (await api('questions')).json();
 assert.equal(questions.length,10);assert(questions.every(x=>x.options.length===2&&!('correct' in x)));
 assert.equal((await api('grade',{choices:[1]})).status,400);
 const mandatory=answerKeys.flatMap((answer,index)=>Array.isArray(answer)?[]:[index]);
 for(let i=0;i<=mandatory.length;i++){
   const choices=[...wrong];
   for(const index of mandatory.slice(0,i))choices[index]=correct[index];
   const {score,review}=await (await api('grade',{choices,score:999})).json();
   assert.equal(score,minimumScore+i);
   assert.equal(review.filter(result=>result.right).length,score);
 }
 const alternate=correct.map((answer,index)=>Array.isArray(answerKeys[index])?1-answer:answer);
 const {score,review}=await (await api('grade',{choices:alternate})).json();
 assert.equal(score,10);
 assert.deepEqual(review.map(result=>result.correct),answerKeys);
});
test('shared board, optional publication, nickname handling, and best scores',async()=>{
 const id='0'.repeat(32), id2='1'.repeat(32);
 await api('grade',{choices:correct});assert.deepEqual(await(await api('board')).json(),{levels:[]});
 assert.equal((await api('pin',{id,nickname:'<img>',choices:correct})).status,400);
 assert.equal((await (await api('pin',{id,nickname:'雪夜来客',choices:correct})).json()).score,10);
 assert.equal((await (await api('pin',{id,nickname:'雪夜来客',choices:wrong})).json()).score,10);
 assert.equal((await api('pin',{id:id2,nickname:'',choices:correct})).status,400);
 await api('pin',{id:id2,nickname:'银色雪花',choices:wrong});
 assert.deepEqual(await(await api('layer?score='+minimumScore)).json(),{names:['银色雪花']});
 assert.deepEqual((await(await api('board')).json()).levels,[{score:10,count:1,names:['雪夜来客']},{score:minimumScore,count:1,names:['银色雪花']}]);
});
