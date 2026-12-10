
(() => {
  const ready=/*QUIZ_READY*/false;
  const dlg=document.getElementById('winter-letter'), body=document.getElementById('winter-letter-content'), courier=document.getElementById('winter-courier');
  const tree='<svg viewBox="0 0 330 382" aria-hidden="true"><defs><linearGradient id="w-fir" x2=".74" y2="1"><stop stop-color="#3b7664"/><stop offset="1" stop-color="#1b3949"/></linearGradient><pattern id="w-snow" width="49" height="61" patternUnits="userSpaceOnUse"><circle cx="7" cy="9" r="1" fill="#d9e7f4"/><circle cx="34" cy="41" r="1.6" fill="#f7daa0"/><circle cx="17" cy="54" r=".7" fill="#d9e7f4"/></pattern></defs><rect width="330" height="382" fill="url(#w-snow)" opacity=".42"/><ellipse cx="165" cy="355" rx="141" ry="10" fill="#8fb8c8" opacity=".19"/><rect x="153" y="311" width="24" height="39" rx="5" fill="#8b644d"/><path fill="url(#w-fir)" stroke="#749e8c" stroke-opacity=".6" d="M165 40 99 136l25-3-57 70 34-6-59 63 45-9-70 77c30 14 69 12 99 1 28 13 68 13 98 0 34 11 68 13 99-1l-70-77 45 9-59-63 34 6-57-70 25 3Z"/><path fill="none" stroke="#e8c882" stroke-opacity=".86" stroke-width="1.5" d="M138 102q29 31 58 17m-89 42q68 40 115 10M79 221q77 48 171 16M52 286q108 48 226 12"/><path fill="#ffe0a0" d="m165 13 4 12 13 1-10 8 3 12-10-7-10 7 3-12-10-8 13-1Z"/></svg>';

  const sleigh='<svg class="w-delivery-art" viewBox="0 0 570 196" role="img" aria-label="圣诞老人乘着雪橇，三只驯鹿从雪夜飞过">'+
  '<defs><radialGradient id="w-moon"><stop stop-color="#fff3bf"/><stop offset="1" stop-color="#dab77d"/></radialGradient>'+
  '<g id="w-deer" fill="#ac8760" stroke="#e0b981" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 47q-4-6-5-8l9 2q12-11 32-9l13-14 6 1 2 4 8 3-4 7-10 1-7 12-20 5Z"/><path d="m17 47 4 9-12 11m18-18 4 9-7 7m21-19 12 7 14-3m-24-6 12 3 10-3M58 21l-3-9 2-9m-1 11-7-4m8 6 7-6 2-8m-3 9h6" fill="none"/><circle cx="64" cy="26" r="1.15" fill="#151d26" stroke="none"/><path d="m56 32 5 4" stroke="#f0cf91" stroke-width="3"/></g></defs>'+
  '<circle cx="419" cy="55" r="32" fill="#e4be7e" opacity=".13"/><circle cx="419" cy="55" r="23" fill="url(#w-moon)" opacity=".9"/>'+
  '<g fill="#e7d4a5"><circle cx="57" cy="30" r="1.4"/><circle cx="87" cy="55" r="2.2"/><circle cx="140" cy="23" r="1"/><circle cx="195" cy="71" r="1.4"/><circle cx="238" cy="22" r="1.7"/><circle cx="325" cy="40" r="1.3"/><circle cx="514" cy="35" r="1.2"/><circle cx="497" cy="75" r="2"/><circle cx="543" cy="65" r="1"/><path d="m278 67 2 5 5 2-5 2-2 5-2-5-5-2 5-2zM466 16l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>'+
  '<path d="M0 175q103-68 185-4 36 16 94-13 133-62 291 4v34H0Z" fill="#294956" opacity=".7"/><path d="M0 183q118-22 225 2 130 24 345-13v24H0Z" fill="#779a9f" opacity=".32"/>'+
  '<g class="w-flight"><g transform="translate(86 70)"><path d="M112 59Q194 42 243 35l121-18" fill="none" stroke="#dec38b" stroke-width="1.2" stroke-dasharray="3 3"/>'+
  '<g transform="translate(164 13) rotate(-11)"><use href="#w-deer"/></g><g transform="translate(242 0) rotate(-11)"><use href="#w-deer"/></g><g transform="translate(317 -12) rotate(-11)"><use href="#w-deer"/></g>'+
  '<path d="M27 70 39 92h60q14 0 31-26l-28 5-10-16-36 10Z" fill="#a9514c" stroke="#edc888" stroke-width="2"/><path d="M18 98h87q19 0 26-13M44 91l-4 7m51-7 6 7" fill="none" stroke="#edc888" stroke-width="3" stroke-linecap="round"/>'+
  '<path d="M30 70q-10-19 1-22l7-12 7 11q11 4 12 23Z" fill="#557362" stroke="#acba8e" stroke-width="1.5"/><path d="M60 62q3-12 12-15l15 1q10 4 14 16l-7 6H63Z" fill="#b95b52"/><path d="m88 56 13 1 8-9" fill="none" stroke="#b95b52" stroke-width="8" stroke-linecap="round"/><circle cx="109" cy="48" r="3" fill="#f6e4b8"/>'+
  '<circle cx="83" cy="42" r="9" fill="#d8a887"/><path d="M75 43q7 7 17 0l-4 11-8-1Z" fill="#f1e4ca"/><path d="m73 38 8-13 13 2-5 12Z" fill="#bc5751"/><path d="m74 38 16 1" stroke="#f8eaca" stroke-width="3" stroke-linecap="round"/><circle cx="94" cy="27" r="2.6" fill="#fff0ca"/>'+
  '<path d="m113 80 4-3m-106 5 5-2m-23-15 13-2m-16 37 18-2" fill="none" stroke="#e5c882" stroke-width="1.3" stroke-linecap="round"/></g></g></svg>';

  const layout=s=>{viewEpoch++;body.innerHTML=s;dlg.scrollTop=0;body.querySelector('h2')?.focus({preventScroll:true})};
  const escape=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const title=s=>'<h2 id="w-title" tabindex="-1">'+s+'</h2>';
  const button=(key,label,gold=false)=>'<button type="button" data-do="'+key+'"'+(gold?' class="w-gold"':'')+'>'+label+'</button>';
  const actions=(...b)=>'<div class="w-actions">'+b.join('')+'</div>';
  let qs=[], choices=[], result=null, saved=null, busy=false, viewEpoch=0;
  let quizRequest, quizOpener, returnToQuizOpener=false;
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
    layout('<article class="w-card"><div class="w-card-cover"><span class="w-card-star" aria-hidden="true">✦</span><span class="w-card-script" lang="en">Merry Christmas</span>'+
      '<p class="w-eyebrow">星河圣诞 · 雪夜来信</p></div><div class="w-card-paper">'+title('送你一小片冬夜')+
      '<p class="w-blessing">圣诞快乐！谢谢你来看看我做的这棵树。</p><p class="w-blessing">愿你这个冬天，冷了有人提醒你添衣，累了能睡个好觉，也总有些小事让你开心。</p>'+
      '<p class="w-signed">送你这棵树的人</p></div></article>');
  }
  async function startQuiz(){
    layout('<section class="w-quiz w-quiz-loading"><p class="w-eyebrow">猜猜我的心？</p>'+
      title('正在取题…')+err+actions(button('start','重试',true))+'</section>');
    const epoch=viewEpoch;
    try {
      quizRequest??=api('questions').finally(()=>{quizRequest=null});
      const data=await quizRequest;
      if(!dlg.open||viewEpoch!==epoch)return;
      if(!data.ready||data.questions.length!==10)throw Error('题目还没有开放。');
      qs=data.questions;choices=[];result=null;saved=null;question();
    } catch (error) {
      if(!dlg.open||viewEpoch!==epoch)return;
      body.querySelector('h2').textContent='取题失败';
      body.querySelector('.w-error').textContent=error.message;
    }
  }
  function question(){
    const n=choices.length;
    if(n===qs.length){finish();return}
    const current=qs[n];
    const progress=qs.map((_,i)=>'<span'+(i<n?' data-lit':i===n?' data-current':'')+'>✦</span>').join('');
    const options=current.options.map((label,i)=>'<button type="button" data-do="answer" data-choice="'+i+'"><b>'+('AB'[i])+'</b><span>'+escape(label)+'</span></button>').join('');
    layout('<section class="w-quiz"><div class="w-quiz-heading"><p class="w-eyebrow">猜猜我的心？</p>'+
      '<p class="w-quiz-count">第 '+(n+1)+' / '+qs.length+' 题</p></div>'+
      '<div class="w-progress" aria-hidden="true">'+progress+'</div>'+title(escape(current.prompt))+
      '<div class="w-options">'+options+'</div>'+(n?actions(button('back','上一题')):'')+'</section>');
  }
  function finish(){
    layout('<p class="w-eyebrow">雪夜挑战 · 10 / 10</p>'+title('十题答完啦')+
      '<p class="w-muted">看看你的星星能挂到哪一层。查看结果不会公开成绩。</p>'+
      actions(button('grade','查看结果',true))+err);
  }
  function showResult(){
    const review=result.review.map((r,i)=>{
      const answer=Array.isArray(r.correct)?'两个选项都对':'正确答案：'+qs[i].options[r.correct];
      return '<li><strong>'+escape(qs[i].prompt)+'</strong><br>'+escape(answer)+'。'+escape(r.note)+'</li>';
    }).join('');
    const {score}=result;
    const position=(86-score*7)+'%';
    layout(title('你的这颗星')+
      '<figure class="w-result-scene"><div class="w-tree w-result-tree" aria-hidden="true">'+tree+
      '<div class="w-result-layer" style="top:'+position+'"><span class="w-result-pin">✦</span><span class="w-result-score-tag">'+score+' 分</span></div></div>'+
      '<figcaption><p class="w-score">'+score+' <small>/ 10 题答对</small></p><p class="w-muted">你的星星挂在成绩树的 '+score+' 分层。</p></figcaption></figure>'+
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
    if(act==='card')card();
    if(act==='back'){choices.pop();question()}
    if(act==='start'&&ready)void startQuiz();
    if(act==='answer'){choices.push(Number(b.dataset.choice));question()}
    if(act==='grade')run(async()=>{result=await api('grade',{choices});showResult()});
    if(act==='result')showResult();
    if(act==='board')run(()=>board());
  });
  let greeted=false, arrivalTimer=0;
  function revealLetter(){
    clearTimeout(arrivalTimer);
    courier.hidden=true;courier.replaceChildren();
    document.body.classList.remove('winter-courier-active');
    if(dlg.open)return;
    card();dlg.showModal();body.querySelector('h2').focus({preventScroll:true});
  }
  function sendGreeting(skipMotion=false){
    if(greeted)return;greeted=true;
    if(skipMotion||matchMedia('(prefers-reduced-motion: reduce)').matches){revealLetter();return;}
    const motion=sleigh.slice(sleigh.indexOf('<defs>'),sleigh.indexOf('</defs>')+7).replaceAll('w-deer','w-courier-deer')+
      sleigh.slice(sleigh.indexOf('<g class="w-flight">'),-6).replaceAll('w-deer','w-courier-deer').replace('w-flight','w-courier-team');
    courier.innerHTML='<div class="w-convoy"><div class="w-courier-envelope"><span>✦</span></div>'+
      '<svg class="w-courier-sleigh" viewBox="40 50 437 127">'+motion+'</svg>'+
      '<svg class="w-courier-tether" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M1 8 Q52 27 99 3"/></svg></div>';
    courier.querySelector('.w-courier-envelope').addEventListener('animationend',e=>{
      if(e.animationName==='w-envelope-open')revealLetter();
    });
    document.body.classList.add('winter-courier-active');
    courier.hidden=false;
    arrivalTimer=setTimeout(revealLetter,3450);
  }
  window.addEventListener('winter:opening-complete',()=>sendGreeting());
  window.addEventListener('winter:scene-unavailable',()=>sendGreeting(true));
  if(document.body.classList.contains('winter-scene-failed'))sendGreeting(true);
  if(ready){
    quizOpener=document.createElement('button');
    quizOpener.type='button';
    quizOpener.id='winter-quiz-open';
    quizOpener.className='elegant-btn glass-panel';
    quizOpener.textContent='猜猜我的心？';
    quizOpener.setAttribute('aria-haspopup','dialog');
    quizOpener.setAttribute('aria-controls',dlg.id);
    const controls=document.getElementById('top-right-controls');
    controls.insertBefore(quizOpener,document.getElementById('toggle-ui-btn'));
    quizOpener.addEventListener('click',()=>{
      returnToQuizOpener=true;
      dlg.showModal();
      if(result)showResult();
      else if(qs.length===10)question();
      else void startQuiz();
    });
  }
  dlg.querySelector('.w-x').onclick=()=>dlg.close();
  dlg.addEventListener('cancel',e=>e.stopPropagation());
  dlg.addEventListener('close',()=>{
    viewEpoch++;
    const target=returnToQuizOpener?quizOpener:document.querySelector('#canvas-container canvas');
    returnToQuizOpener=false;
    target?.focus({preventScroll:true});
  });
})();

