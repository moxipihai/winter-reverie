
const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
function graded(choices){
  if(!Array.isArray(choices)||choices.length!==10||choices.some(x=>x!==0&&x!==1))return null;
  const review=QUIZ.map(([, , , correct,note],i)=>{
    const right=Array.isArray(correct)?correct.includes(choices[i]):correct===choices[i];
    return {correct,right,note};
  });
  return {score:review.filter(x=>x.right).length,review};
}
async function readSmall(r){
  if(!r.headers.get('content-type')?.toLowerCase().startsWith('application/json')||!r.body)throw new Error('invalid');
  const reader=r.body.getReader(), decoder=new TextDecoder();
  let size=0,s='';
  while(true){
    const {value,done}=await reader.read();
    if(done)break;
    size+=value.length;
    if(size>1024){await reader.cancel();throw new Error('large')}
    s+=decoder.decode(value,{stream:true});
  }
  return JSON.parse(s+decoder.decode());
}
const quizReady=QUIZ.length===10;
const publicQuestions=QUIZ.map(([prompt,a,b])=>({prompt,options:[a,b]}));
const musicTracks=new Map([
  ['/winter-bells.mp3',MP3],
  ['/'+encodeURIComponent('圣诞星.mp3'),CHRISTMAS_STAR_MP3]
]);
const decodedMusic=new Map();
async function api(r,env,path){
  if(r.method==='GET'&&path==='questions')return reply({ready:quizReady,questions:publicQuestions});
  if(r.method==='GET'&&path==='board'){
    const {results}=await env.DB.prepare(
      'SELECT score, nickname, total FROM (SELECT score,nickname,COUNT(*) OVER (PARTITION BY score) total, ROW_NUMBER() OVER (PARTITION BY score ORDER BY placed,id) place FROM personal_stars) WHERE place<=8 ORDER BY score DESC,place'
    ).all();
    const levels=[];
    for(const {score,nickname,total} of results){
      if(levels.at(-1)?.score!==score)levels.push({score,count:total,names:[]});
      levels.at(-1).names.push(nickname);
    }
    return reply({levels});
  }
  if(r.method==='GET'&&path==='layer'){
    const p=new URL(r.url).searchParams;
    const score=Number(p.get('score')), page=Number(p.get('page')||0);
    if(!p.has('score')||!Number.isInteger(score)||score<0||score>10||!Number.isInteger(page)||page<0||page>10000)return reply({error:'找不到这个分层。'},400);
    const {results}=await env.DB.prepare('SELECT nickname FROM personal_stars WHERE score=? ORDER BY placed,id LIMIT 8 OFFSET ?').bind(score,page*8).all();
    return reply({names:results.map(x=>x.nickname)});
  }
  if(r.method==='POST'&&(path==='grade'||path==='pin')){
    if(!quizReady)return reply({error:'题目还没有开放。'},409);
    const origin=r.headers.get('origin');
    if(origin&&origin!==new URL(r.url).origin)return reply({error:'请从圣诞树页面提交。'},403);
    let body;
    try{body=await readSmall(r)}catch{return reply({error:'这次提交没读到，请重试。'},400)}
    const grade=graded(body?.choices);
    if(!grade)return reply({error:'要先完成全部十道题。'},400);
    if(path==='grade')return reply(grade);
    const {id,nickname}=body;
    if(typeof id!=='string'||!/^[a-f0-9]{32}$/.test(id)||typeof nickname!=='string')return reply({error:'没能识别这颗星，请刷新再试。'},400);
    const name=nickname.normalize('NFKC').trim();
    if(Array.from(name).length>18||!/^[\p{L}\p{M}\p{N} _·-]+$/u.test(name)||/\d{5,}/.test(name))return reply({error:'昵称请用 18 字以内的文字，不要写联系方式。'},400);
    const saved=await env.DB.prepare('INSERT INTO personal_stars (id,nickname,score,placed) VALUES (?,?,?,?) ON CONFLICT(id) DO UPDATE SET nickname=excluded.nickname,score=MAX(personal_stars.score,excluded.score),placed=CASE WHEN excluded.score>personal_stars.score THEN excluded.placed ELSE personal_stars.placed END RETURNING score').bind(id,name,grade.score,Date.now()).first();
    return reply({score:saved.score});
  }
  return reply({error:'没有这个入口。'},404);
}
export default {async fetch(r,env){
  const u=new URL(r.url), path=u.pathname;
  try{
    if(path.startsWith('/api/winter/'))return await api(r,env,path.slice('/api/winter/'.length));
    if(r.method!=='GET'&&r.method!=='HEAD')return new Response(null,{status:405});
    if(path==='/'||path==='/index.html')return new Response(r.method==='HEAD'?null:HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'}});
    if(musicTracks.has(path)){
      let mp3=decodedMusic.get(path);
      if(!mp3){
        mp3=Uint8Array.from(atob(musicTracks.get(path)),b=>b.charCodeAt(0));
        decodedMusic.set(path,mp3);
      }
      const headers={'Content-Type':'audio/mpeg','Cache-Control':'public, max-age=86400','Accept-Ranges':'bytes'};
      const range=r.headers.get('range');
      if(range && r.method==='GET'){
        const m=/^bytes=(\d*)-(\d*)$/.exec(range);
        if(m&&(m[1]||m[2])){
          const from=m[1]?Number(m[1]):Math.max(0,mp3.length-Number(m[2]));
          const to=m[1]&&m[2]?Math.min(mp3.length-1,Number(m[2])):mp3.length-1;
          if(from<=to)return new Response(mp3.slice(from,to+1),{status:206,headers:{...headers,'Content-Range':'bytes '+from+'-'+to+'/'+mp3.length,'Content-Length':String(to-from+1)}});
        }
        return new Response(null,{status:416,headers:{...headers,'Content-Range':'bytes */'+mp3.length}});
      }
      return new Response(r.method==='HEAD'?null:mp3,{headers:{...headers,'Content-Length':String(mp3.length)}});
    }
    return new Response('未找到页面',{status:404});
  }catch(e){console.error('Winter Reverie request failed',path,e?.message);return reply({error:'雪夜邮局暂时离线，请稍后再试。'},503)}
}};

