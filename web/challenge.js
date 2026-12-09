
(() => {
  const ready=/*QUIZ_READY*/false;
  const dlg=document.getElementById('winter-letter'), body=document.getElementById('winter-letter-content'), opener=document.getElementById('winter-letter-open');
  const stamp='<svg class="w-postmark" viewBox="0 0 120 96" aria-hidden="true"><circle cx="60" cy="48" r="39" fill="#17374a" stroke="currentColor" stroke-opacity=".55"/><circle cx="60" cy="48" r="34" fill="none" stroke="currentColor" stroke-opacity=".42" stroke-dasharray="1 4"/><path fill="#31675c" d="m60 23-14 19h6L39 57h11L33 73h54L70 57h11L68 42h6Z"/><path stroke="currentColor" stroke-width="1.2" fill="none" d="M49 47q10 7 21 6M42 62q15 11 33 5"/><path fill="currentColor" d="m60 13 2 5 6 1-5 3 1 6-4-3-4 3 1-6-5-3 6-1Z"/><g fill="#fce7b2"><circle cx="41" cy="38" r="1.4"/><circle cx="79" cy="37" r="1.2"/><circle cx="32" cy="54" r="1"/><circle cx="88" cy="51" r="1.5"/></g></svg>';
  const tree='<svg viewBox="0 0 330 382" aria-hidden="true"><defs><linearGradient id="w-fir" x2=".74" y2="1"><stop stop-color="#3b7664"/><stop offset="1" stop-color="#1b3949"/></linearGradient><pattern id="w-snow" width="49" height="61" patternUnits="userSpaceOnUse"><circle cx="7" cy="9" r="1" fill="#d9e7f4"/><circle cx="34" cy="41" r="1.6" fill="#f7daa0"/><circle cx="17" cy="54" r=".7" fill="#d9e7f4"/></pattern></defs><rect width="330" height="382" fill="url(#w-snow)" opacity=".42"/><ellipse cx="165" cy="355" rx="141" ry="10" fill="#8fb8c8" opacity=".19"/><rect x="153" y="311" width="24" height="39" rx="5" fill="#8b644d"/><path fill="url(#w-fir)" stroke="#749e8c" stroke-opacity=".6" d="M165 40 99 136l25-3-57 70 34-6-59 63 45-9-70 77c30 14 69 12 99 1 28 13 68 13 98 0 34 11 68 13 99-1l-70-77 45 9-59-63 34 6-57-70 25 3Z"/><path fill="none" stroke="#e8c882" stroke-opacity=".86" stroke-width="1.5" d="M138 102q29 31 58 17m-89 42q68 40 115 10M79 221q77 48 171 16M52 286q108 48 226 12"/><path fill="#ffe0a0" d="m165 13 4 12 13 1-10 8 3 12-10-7-10 7 3-12-10-8 13-1Z"/></svg>';
  const layout=s=>{body.innerHTML=s;dlg.scrollTop=0;body.querySelector('h2')?.focus({preventScroll:true})};
  const escape=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const title=s=>'<h2 id="w-title" tabindex="-1">'+s+'</h2>';
  const button=(key,label,gold=false)=>'<button type="button" data-do="'+key+'"'+(gold?' class="w-gold"':'')+'>'+label+'</button>';
  const actions=(...b)=>'<div class="w-actions">'+b.join('')+'</div>';
  let qs=[], choices=[], result=null, saved=null, busy=false;
  let id;
  try { id=localStorage.getItem('winter-star-ticket'); } catch {}
  if(!/^[a-f0-9]{32}$/.test(id||'')){
    id=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
    try {localStorage.setItem('winter-star-ticket',id)} catch {}
  }
  const run=fn=>{if(busy)return;busy=true;const controls=[...body.querySelectorAll('button')];controls.forEach(b=>b.disabled=true);fn().catch(e=>{const msg=body.querySelector('.w-error');if(msg)msg.textContent=e.message||'连接没成功，请再试一次。';}).finally(()=>{busy=false;controls.forEach(b=>b.disabled=false)})};
  async function api(path,payload){
    let r,data;
    const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),8500);
    try {
      r=await fetch('./api/winter/'+path,{cache:'no-store',signal:controller.signal,...(payload?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}:{})});
      data=await r.json();
    } catch {throw Error('暂时连不上雪夜邮局，请再试一次。')}
    finally {clearTimeout(timeout)}
    if(!r.ok)throw Error(data.error||'暂时没能完成，请再试一次。');
    return data;
  }
  const err='<p class="w-error" role="status"></p>';
  function card(){
    layout('<article class="w-card">'+stamp+'<p class="w-eyebrow">WINTER REVERIE · 雪夜来信</p>'+title('送你一小片冬夜')+
      '<p class="w-blessing">圣诞快乐！谢谢你来看看我做的这棵树。<br>愿你这个冬天，冷了有人提醒你添衣，<br>累了能睡个好觉，也总有些小事让你开心。</p><p class="w-signed">送你这棵树的人</p><div class="w-rule"></div><p class="w-muted">'+(ready?'想玩的话，留下来答 10 道关于我的题。答对得越多，星星挂得越高。不玩也可以，祝福已经送到了。':'「你有多了解我」挑战还没开放。可以先收下这张贺卡，看看圣诞树。')+'</p>'+
      actions(ready?button(choices.length&&!result?'resume':'start',choices.length&&!result?'继续挑战':'参加挑战',true):'',button('board','看好友成绩树'),button('close','回去看圣诞树'))+err+'</article>');
  }
  function question(){
    const n=choices.length;
    if(n===10){finish();return}
    layout('<p class="w-eyebrow w-quiz-label">你有多了解我 · 第 '+(n+1)+' / 10 题</p>'+title('')+
      '<div class="w-progress" aria-hidden="true">'+Array.from({length:10},(_,i)=>'<span'+(i<=n?' data-lit':'')+'></span>').join('')+'</div><div class="w-options">'+qs[n].options.map((_,i)=>'<button type="button" data-do="answer" data-choice="'+i+'"><b>'+('AB'[i])+'</b><span></span></button>').join('')+'</div>'+
      actions(n?button('back','上一题'):button('card','返回贺卡')));
    body.querySelector('h2').textContent=qs[n].prompt;
    body.querySelectorAll('.w-options span').forEach((s,i)=>s.textContent=qs[n].options[i]);
  }
  function finish(){
    layout('<p class="w-eyebrow">雪夜挑战 · 10 / 10</p>'+title('十题答完啦')+
      '<p class="w-muted">看看你的星星能挂到哪一层。查看结果不会公开成绩。</p>'+
      actions(button('grade','查看结果',true),button('back','检查最后一题'))+err);
  }
  function showResult(){
    const review=result.review.map((r,i)=>'<li><strong>'+escape(qs[i].prompt)+'</strong><br>正确答案：'+escape(qs[i].options[r.correct])+'。'+escape(r.note)+'</li>').join('');
    layout('<p class="w-eyebrow">挑战成绩</p>'+title('你的这颗星')+
      '<p class="w-score">'+result.score+' <small>/ 10 题答对</small></p>'+
      (saved?'<p class="w-muted">已挂在好友成绩树的 '+saved.score+' 分层。</p>':
      '<form id="w-pin"><label for="w-name">你的昵称</label><input id="w-name" name="nickname" required maxlength="18" placeholder="例如：雪夜来客" aria-describedby="w-consent"><p class="w-muted" id="w-consent">点击挂星后，昵称和最高分会对所有访客可见。请勿填写真实姓名或联系方式。</p><button class="w-gold" type="submit">把星星挂上树</button></form>')+
      actions(button('board',saved?'去看我的星星':'只看成绩树'),button('start','再玩一次'),button('card','返回贺卡'))+err+'<details><summary>查看十题答案</summary><ol>'+review+'</ol></details>');
  }
  async function board(preferred){
    const data=await api('board');
    layout('<p class="w-eyebrow">朋友们留下的星光</p>'+title('好友成绩树')+
      '<p class="w-muted">答对几题，就挂在几分层。同分同高，点星星可以看昵称。</p><div class="w-board"><div class="w-tree">'+tree+'</div><section class="w-tier" aria-live="polite"></section></div>'+
      actions(result?button('result','回到我的成绩'):ready?button('start','参加挑战',true):'',button('card','返回贺卡'))+err);
    const svg=body.querySelector('.w-tree'), tier=body.querySelector('.w-tier');
    function pick(score,layerPage=0, layerNames=null){
      const row=data.levels.find(x=>x.score===score);
      svg.querySelectorAll('button[data-score]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.score)===score)));
      tier.replaceChildren();const caption=document.createElement('strong');
      caption.textContent=row?row.score+' 分层 · '+row.count+' 颗星':'还没有星星';
      tier.append(caption);
      if(!row){const p=document.createElement('p');p.className='w-muted';p.textContent=ready?'要不要挂上第一颗？':'挑战开放后，大家的昵称和星星会出现在这里。';tier.append(p);return}
      const list=document.createElement('ul');
      const displayed=layerNames??row.names;
      displayed.forEach(n=>{const li=document.createElement('li');li.textContent=n;list.append(li)});tier.append(list);
      const controls=document.createElement('div');controls.className='w-tier-nav';
      const paginate=(label,target)=>{
        const b=document.createElement('button');b.type='button';b.textContent=label;
        b.onclick=()=>run(async()=>{const {names}=await api('layer?score='+row.score+'&page='+target);paintPins(row,names,target);pick(row.score,target,names)});
        controls.append(b);
      };
      if(layerPage>0)paginate('上一组',layerPage-1);
      if((layerPage+1)*8<row.count)paginate('下一组',layerPage+1);
      tier.append(controls);

    }
    data.levels.forEach(r=>{
      const b=document.createElement('button');b.type='button';b.dataset.score=r.score;b.style.top=(86-r.score*7)+'%';b.style.left='9%';
      b.textContent='✦ '+r.score+' 分'; b.setAttribute('aria-label',r.score+' 分层，'+r.count+' 颗星');b.onclick=()=>pick(r.score);svg.append(b)
    });
    function paintPins(row,names=row.names,layerPage=0){
      svg.querySelector('.w-pins[data-layer="'+row.score+'"]')?.remove();
      const pins=document.createElement('div');pins.className='w-pins';pins.dataset.layer=row.score; pins.setAttribute('aria-label',row.score+' 分层的访客星星');
      names.forEach((name,i)=>{
        const star=document.createElement('button');star.type='button';star.className='w-person-star';star.textContent='✦';
        star.style.top=(86-row.score*7)+'%';
        const span=Math.min(78,Math.max(20,names.length*8));
        star.style.left=(56+(i-(names.length-1)/2)*span/Math.max(1,names.length-1))+'%';
        star.title=name;star.setAttribute('aria-label',name+'，'+row.score+' 分');
        star.onclick=()=>{
          pick(row.score,layerPage,names);
          tier.querySelectorAll('li').forEach((li,j)=>li.toggleAttribute('data-chosen',j===i));
          tier.querySelector('strong').textContent=name+' · '+row.score+' 分';
        };
        pins.append(star);
      });
      svg.append(pins);
    }
    data.levels.forEach(r=>paintPins(r));
    pick(preferred ?? saved?.score ?? data.levels[0]?.score);
  }
  body.addEventListener('submit',e=>{
    if(e.target.id!=='w-pin')return;e.preventDefault();
    run(async()=>{saved=await api('pin',{id,nickname:body.querySelector('#w-name').value,choices});showResult();await board(saved.score)});
  });
  body.addEventListener('click',e=>{
    const b=e.target.closest('[data-do]');if(!b||busy)return;
    const act=b.dataset.do;
    if(act==='close')dlg.close();
    if(act==='card')card();
    if(act==='resume')question();
    if(act==='back'){choices.pop();question()}
    if(act==='start')run(async()=>{qs=(await api('questions')).questions;choices=[];result=null;saved=null;question()});
    if(act==='answer'){choices.push(Number(b.dataset.choice));question()}
    if(act==='grade')run(async()=>{result=await api('grade',{choices});showResult()});
    if(act==='result')showResult();
    if(act==='board')run(()=>board());
  });
  opener.onclick=()=>{card();dlg.showModal();body.querySelector('h2').focus()};
  dlg.querySelector('.w-x').onclick=()=>dlg.close();
  dlg.addEventListener('cancel',e=>e.stopPropagation());
  dlg.addEventListener('close',()=>opener.focus());
})();

