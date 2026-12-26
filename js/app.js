'use strict';
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const app=$('#app'), BY=Object.fromEntries(QUESTIONS.map(q=>[q.id,q]));
const KEY='mar101-v1', blank=()=>({seen:{},wrong:{},history:[],practice:{types:[],group:'',pos:null},exam:null});
let store;
try{store=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){store=blank()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const usedTypes=Object.keys(TYPES).filter(t=>QUESTIONS.some(q=>q.type===t));
const count=t=>QUESTIONS.filter(q=>q.type===t).length;

/* ---------- answers & grading ---------- */
const WRITTEN=['define','explain','short','essay','compare'];
const isAuto=q=>!WRITTEN.includes(q.type)&&!q.noauto;
function parseNum(s){
  s=String(s??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.').replace(/[٬\s]/g,'');
  s=/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)?s.replace(/,/g,''):s.replace(',','.');
  return s===''?NaN:Number(s);
}
const norm=s=>String(s??'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[أإآ]/g,'ا').replace(/\s+/g,' ').trim();
function parts(q,a){ // per-field correctness for multi-field questions
  if(q.nums)return q.nums.map((f,i)=>f.options?String(a?.[i])===String(f.value):Math.abs(parseNum(a?.[i])-f.value)<=f.tol+1e-9);
  if(q.labels)return q.labels.map((l,i)=>l[1]?l[1].some(x=>norm(x)===norm(a?.[i])):null);
  if(q.type==='complete')return q.blanks.map((b,i)=>b.some(x=>norm(x)===norm(a?.[i])));
  if(q.type==='match')return q.pairs.map((p,i)=>a?.[i]===p[1]);
  return [];
}
function grade(q,a){ // true / false / null (not auto-graded)
  if(!isAuto(q))return null;
  if(q.type==='mcq'||q.type==='tf')return a===q.correct;
  return parts(q,a).every(x=>x!==false);
}
const answered=a=>Array.isArray(a)?a.some(x=>x!==''&&x!=null):a!==undefined&&a!==''&&a!==null;
function record(q,a,result){
  store.seen[q.id]={a,ok:result,t:Date.now()};
  if(result===false)store.wrong[q.id]=(store.wrong[q.id]||0)+1;
  if(result===true)delete store.wrong[q.id];
  save();
}

/* ---------- question card: ar → en → choices → answer → confirm → correct → why ---------- */
function inputs(q,a,done){
  const d=done?'disabled':'', mark=(i)=>{if(!done||!isAuto(q))return '';const p=parts(q,a)[i];return p===true?'ok':p===false?'bad':''};
  if(q.type==='mcq'||q.type==='tf'){
    const opts=q.options||[['True','صح'],['False','خطأ']];
    return opts.map((o,i)=>`<label class="opt ${done?(i===q.correct?'ok':a===i?'bad':''):''}"><input type="radio" name="${q.id}" value="${i}" ${a===i?'checked':''} ${d}><b>${'ABCD'[i]}</b><span class="en">${esc(o[0])}<small dir="rtl">${esc(o[1])}</small></span></label>`).join('');
  }
  const sel=(i,opts,vals)=>`<select data-i="${i}" ${d}><option value="">اختر…</option>${opts.map((o,j)=>`<option value="${esc(vals?vals[j]:j)}" ${String(a?.[i])===String(vals?vals[j]:j)&&a?.[i]!==''?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
  const txt=(i,ph)=>`<input data-i="${i}" value="${esc(a?.[i])}" placeholder="${ph}" ${d} dir="auto" autocomplete="off">`;
  const row=(i,label,ctl,unit='')=>`<div class="field ${mark(i)}"><label>${label}</label>${ctl}<span class="mu en">${unit}</span></div>`;
  if(q.nums)return q.nums.map((f,i)=>row(i,esc(f.label),f.options?sel(i,f.options):txt(i,'اكتب الناتج'),f.unit)).join('');
  if(q.labels)return q.labels.map((l,i)=>row(i,l[0],txt(i,'اسم العنصر بالإنجليزية أو العربية'))).join('');
  if(q.type==='complete')return q.blanks.map((b,i)=>row(i,'الفراغ '+(i+1),txt(i,''))).join('');
  if(q.type==='match'){const r=q.pairs.map(p=>p[1]).sort();return q.pairs.map((p,i)=>row(i,esc(p[0]),sel(i,r,r))).join('')}
  return `<textarea dir="auto" placeholder="اكتب إجابتك هنا (بالإنجليزية أو العربية)" ${d}>${esc(a)}</textarea>`;
}
function readAnswer(q,box){
  if(q.type==='mcq'||q.type==='tf'){const c=$('input:checked',box);return c?+c.value:undefined}
  const f=$$('[data-i]',box);
  if(f.length)return f.map(x=>x.value);
  return $('textarea',box).value;
}
const sub=s=>esc(s).replace(/_([A-Za-z0-9]+)/g,'<sub>$1</sub>');
function solution(q,a,result){
  let ans=q.answer||'';
  if(q.options)ans=`<p class="en"><b>${'ABCD'[q.correct]}. ${esc(q.options[q.correct][0])}</b> — <span dir="rtl">${esc(q.options[q.correct][1])}</span></p>`;
  if(q.labels)ans='<ul>'+q.labels.map(l=>`<li>${l[0]} ${l[2]}</li>`).join('')+'</ul>';
  const st=STEPS[q.id];
  if(st)ans=`<p><b>المعطيات:</b></p><div class="formula">${sub(st[0])}</div><p><b>المطلوب:</b> ${q.nums.filter(f=>!f.options).map(f=>f.label).join('، ')}</p>`+st.slice(1).map(([t,m])=>`<p><b>${t}</b></p><div class="formula">${sub(m)}</div>`).join('');
  if(ARABIC[q.id])ans+=`<p><b>الإجابة بالعربي:</b> ${ARABIC[q.id]}</p>`;
  const v=result===true?'<p class="verdict ok-t">✓ إجابة صحيحة</p>':result===false?`<p class="verdict bad-t">✗ ${answered(a)?'إجابة غير صحيحة':'لم تتم الإجابة'}</p>`:'';
  return `<div class="sol">${v}<h3>الإجابة ${isAuto(q)?'الصحيحة':'النموذجية'}</h3>${ans}${q.imgAfter?`<img class="fig" src="assets/${q.img}" alt="رسم خطوط التحميل">`:''}${finalAnswer(q)}<div class="why"><p><b>ليه الإجابة دي صح؟</b> ${q.why}</p><p class="en"><b>Why is it correct?</b> ${WHY_EN[q.id]||''}</p></div>${whyWrong(q,a,result)}</div>`;
}
function whyWrong(q,a,result){
  const o=WRONG_OPTIONS[q.id];
  if(o){const mine=result===false&&o[a]?`<p><b>اختيارك ${'ABCD'[a]} غلط:</b> ${o[a]}</p>`:'';
    return `<div class="wrongwhy"><b>ليه باقي الاختيارات غلط؟</b>${mine}<ul>${o.map((t,i)=>t?`<li><b dir="ltr">${'ABCD'[i]}. ${esc(q.options[i][0])}:</b> ${t}</li>`:'').join('')}</ul></div>`}
  return MISTAKES[q.id]?`<div class="wrongwhy"><b>غلطات شائعة، وليه هي غلط</b><ul>${MISTAKES[q.id].map(t=>`<li>${t}</li>`).join('')}</ul></div>`:'';
}
/* mode: 'practice' (confirm), 'exam' (collect only), 'review' (show solution), 'list' (collapsed) */
function card(q,mode,{answer,index,onChange,onDone,self,study}={}){
  const el=document.createElement('article');el.className='card q';
  const draw=(a,done)=>{
    const result=done&&!study?grade(q,a):null;
    el.innerHTML=`<div class="meta">${index?`<span class="tag">${index}</span>`:''}<span class="tag">${TYPES[q.type]}</span><span class="tag">${esc(q.src)}</span>${q.review?'<span class="tag w">تحتاج مراجعة</span>':''}</div>
    <p class="qar">${esc(q.ar)}</p>${q.en?`<div class="qen en">${esc(q.en)}</div>`:''}
    ${q.img&&!q.imgAfter?`<img class="fig" src="assets/${q.img}" alt="الرسم المصاحب للسؤال">`:''}
    ${q.img&&!q.imgAfter?'':ART(q.id)}
    <div class="ans">${study?'':inputs(q,a,done)}</div>
    ${mode!=='exam'&&!done?'<div class="row"><button class="btn confirm">تأكيد الإجابة</button>'+(mode==='list'?'<button class="btn ghost reveal">اعرض الإجابة</button>':'')+'<span class="msg mu"></span></div>':''}
    ${done?solution(q,a,result):''}
    ${done&&q.review?`<div class="note">ملاحظة مراجعة: ${q.review}</div>`:''}
    ${done&&!study&&result===null&&self!==false?`<div class="row"><span class="mu">قيّم إجابتك بنفسك (تقييم ذاتي وليس حكمًا نهائيًا):</span><button class="btn ghost" data-self="1">أجبت بشكل صحيح</button><button class="btn ghost" data-self="0">أحتاج مراجعة</button></div>`:''}
    ${done&&mode==='practice'?'<div class="row"><button class="btn ghost retry">إعادة المحاولة</button></div>':''}`;
    const box=$('.ans',el);
    if(mode==='exam')box.oninput=box.onchange=()=>onChange(readAnswer(q,box));
    const c=$('.confirm',el);
    if(c)c.onclick=()=>{const v=readAnswer(q,box);
      if(!answered(v)){$('.msg',el).textContent='أدخل إجابتك أولًا';return}
      record(q,v,grade(q,v));draw(v,true);onDone&&onDone()};
    const v=$('.reveal',el);
    if(v)v.onclick=()=>{el.insertAdjacentHTML('beforeend',solution(q,undefined,null)+(q.review?`<div class="note">ملاحظة مراجعة: ${q.review}</div>`:''));v.disabled=true};
    const r=$('.retry',el);if(r)r.onclick=()=>draw(undefined,false);
    $$('[data-self]',el).forEach(b=>b.onclick=()=>{record(q,a,b.dataset.self==='1');$$('[data-self]',el).forEach(x=>x.classList.toggle('ghost',x!==b));onDone&&onDone()});
  };
  draw(answer,mode==='review');
  return el;
}
const chips=(items,sel)=>`<div class="chips">${items.map(([v,l])=>`<button class="chip ${sel.includes(v)?'on':''}" data-v="${v}">${l}</button>`).join('')}</div>`;
const toggle=(arr,v)=>arr.includes(v)?arr.filter(x=>x!==v):[...arr,v];
const filter=(types,group)=>QUESTIONS.filter(q=>(!types.length||types.includes(q.type))&&(!group||q.g===group));

/* ---------- pages ---------- */
const icon=p=>`<svg class="ic" viewBox="0 0 24 24"><path d="${p}"/></svg>`;
function home(){
  const seen=Object.keys(store.seen).filter(i=>BY[i]).length, wrong=Object.keys(store.wrong).filter(i=>BY[i]).length;
  app.innerHTML=`<section class="hero"><h1><span>Introduction to Ship Technology</span>مقدمة في تكنولوجيا السفن</h1>
  <p class="mu">${QUESTIONS.length} سؤالًا من ملفات المادة، مع الترجمة والإجابة والشرح.</p>
  <div class="row"><a class="btn" href="#prep">ليلة الامتحان: مقالي ومسائل</a><a class="btn ghost" href="#practice">${store.practice.pos?'استكمل التدريب':'ابدأ التدريب'}</a><a class="btn ghost" href="#exam">${store.exam&&!store.exam.done?'استكمل الامتحان':'ادخل امتحانًا'}</a></div>
  <div class="cruise" aria-hidden="true"><svg viewBox="0 0 200 90">${$('#splash .ship').innerHTML}</svg></div><div class="wave"></div><div class="wave w2"></div></section>
  <div class="card" style="margin-top:14px"><b>تقدمك: ${seen} من ${QUESTIONS.length}</b><div class="bar"><i style="width:${seen/QUESTIONS.length*100}%"></i></div></div>
  <div class="grid">${[['all','جميع الأسئلة','تصفح وابحث','M4 6h16M4 12h16M4 18h10'],['practice','التدريب','سؤال بسؤال مع الشرح','M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8'],['exam','الامتحان','بمؤقت وتصحيح تلقائي','M12 7v5l3 2M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18'],['results','النتائج والإحصائيات','تابع مستواك','M5 20V11M12 20V4M19 20v-6'],['wrong','مراجعة الأخطاء',wrong+' سؤال يحتاج مراجعة','M4 4v6h6M5 15a8 8 0 1 0 1-8']].map(([h,t,s,p])=>`<a class="card" href="#${h}">${icon(p)}<b>${t}</b><span class="mu">${s}</span></a>`).join('')}</div>`;
}
let listState={types:[],group:'',text:''};
function all(){
  const s=listState;
  app.innerHTML=`<h2>جميع الأسئلة</h2>${chips(usedTypes.map(t=>[t,`${TYPES[t]} (${count(t)})`]),s.types)}
  <div class="grid" style="margin:0 0 12px"><select id="grp" aria-label="المصدر"><option value="">كل المصادر</option>${Object.entries(GROUPS).map(([k,v])=>`<option value="${k}" ${s.group===k?'selected':''}>${v}</option>`).join('')}</select><input id="find" type="search" placeholder="ابحث بالعربية أو الإنجليزية" value="${esc(s.text)}" aria-label="بحث"></div>
  <p class="mu" id="n"></p><div id="list"></div>`;
  const draw=()=>{const t=norm(s.text), l=filter(s.types,s.group).filter(q=>!t||norm(q.ar+' '+q.en+' '+(q.options||[]).join(' ')).includes(t));
    $('#n').textContent=`المعروض: ${l.length} سؤال`;$('#list').replaceChildren(...l.map((q,i)=>card(q,'list',{index:i+1})))};
  $$('.chip').forEach(b=>b.onclick=()=>{s.types=toggle(s.types,b.dataset.v);b.classList.toggle('on');draw()});
  $('#grp').onchange=e=>{s.group=e.target.value;draw()};
  $('#find').oninput=e=>{s.text=e.target.value;draw()};
  draw();
}
function practice(){
  const p=store.practice, l=filter(p.types,p.group);
  let i=Math.max(0,l.findIndex(q=>q.id===p.pos));
  app.innerHTML=`<h2>التدريب</h2>${chips(usedTypes.map(t=>[t,TYPES[t]]),p.types)}
  <select id="grp" aria-label="المصدر"><option value="">كل المصادر</option>${Object.entries(GROUPS).map(([k,v])=>`<option value="${k}" ${p.group===k?'selected':''}>${v}</option>`).join('')}</select>
  <div class="row"><span id="pos" class="mu"></span></div><div class="bar" style="margin:6px 0 14px"><i></i></div><div id="slot"></div>
  <div class="row"><button class="btn ghost" id="prev">السابق</button><button class="btn" id="next">التالي</button><button class="btn ghost" id="todo">أول سؤال لم أحله</button></div>`;
  const show=()=>{
    if(!l.length){$('#slot').innerHTML='<div class="card">لا توجد أسئلة بهذا الاختيار. غيّر النوع أو المصدر.</div>';$('#pos').textContent='';$$('#prev,#next,#todo').forEach(b=>b.disabled=true);return}
    p.pos=l[i].id;save();
    $('#slot').replaceChildren(card(l[i],'practice',{index:i+1}));
    $('#pos').textContent=`السؤال ${i+1} من ${l.length}`;$('.bar i',app).style.width=(i+1)/l.length*100+'%';
    $('#prev').disabled=i===0;$('#next').disabled=i===l.length-1;
  };
  $$('.chip').forEach(b=>b.onclick=()=>{p.types=toggle(p.types,b.dataset.v);save();practice()});
  $('#grp').onchange=e=>{p.group=e.target.value;save();practice()};
  $('#prev').onclick=()=>{i--;show()};$('#next').onclick=()=>{i++;show()};
  $('#todo').onclick=()=>{const j=l.findIndex(q=>!store.seen[q.id]);if(j>=0){i=j;show()}else $('#pos').textContent='أحسنت! حللت كل الأسئلة المعروضة.'};
  show();
}

/* ---------- exam ---------- */
let tick=null, setup={types:[],n:10,min:20};
function exam(){
  const e=store.exam;
  if(e&&!e.done)return running();
  app.innerHTML=`<h2>إعداد الامتحان</h2><div class="card"><h3>أنواع الأسئلة <small class="mu">(بدون اختيار = الكل)</small></h3>${chips(usedTypes.map(t=>[t,`${TYPES[t]} (${count(t)})`]),setup.types)}
  <div class="grid"><label>عدد الأسئلة (المتاح: <span id="max"></span>)<input id="num" type="number" min="1" inputmode="numeric" value="${setup.n}"></label><label>الوقت بالدقائق<input id="min" type="number" min="1" max="240" inputmode="numeric" value="${setup.min}"></label></div>
  <div class="row"><button class="btn" id="go">ابدأ الامتحان</button></div><p class="mu">الأسئلة الموضوعية والمسائل تُصحح تلقائيًا، والمقالية تظهر إجابتها النموذجية بعد التسليم.</p></div>`;
  const pool=()=>filter(setup.types,'');
  const max=()=>$('#max').textContent=pool().length;max();
  $$('.chip').forEach(b=>b.onclick=()=>{setup.types=toggle(setup.types,b.dataset.v);b.classList.toggle('on');max()});
  $('#go').onclick=()=>{
    const l=pool();for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}
    setup.n=Math.min(l.length,Math.max(1,parseInt($('#num').value)||10));setup.min=Math.min(240,Math.max(1,parseInt($('#min').value)||20));
    store.exam={ids:l.slice(0,setup.n).map(q=>q.id),answers:{},cur:0,start:Date.now(),end:Date.now()+setup.min*60000,done:false};save();running();
  };
}
function running(){
  const e=store.exam;
  e.ids=e.ids.filter(i=>BY[i]);
  if(Date.now()>=e.end||!e.ids.length)return submit();
  app.innerHTML=`<div class="examhead"><span id="pos" dir="ltr"></span><span class="timer" id="time" role="timer"></span><button class="btn" id="end">تسليم</button></div><div id="confirm"></div><div id="slot"></div>
  <div class="row"><button class="btn ghost" id="prev">السابق</button><button class="btn" id="next">التالي</button></div><div class="dots" id="dots"></div>`;
  const dots=()=>{$('#dots').replaceChildren(...e.ids.map((id,i)=>{const b=document.createElement('button');b.textContent=i+1;b.className=(answered(e.answers[id])?'done':'')+(i===e.cur?' cur':'');b.onclick=()=>{e.cur=i;show()};return b}))};
  const show=()=>{const q=BY[e.ids[e.cur]];save();
    $('#slot').replaceChildren(card(q,'exam',{answer:e.answers[q.id],index:e.cur+1,onChange:v=>{e.answers[q.id]=v;save();dots()}}));
    $('#pos').textContent=`${e.cur+1} / ${e.ids.length}`;$('#prev').disabled=!e.cur;$('#next').disabled=e.cur===e.ids.length-1;dots()};
  $('#prev').onclick=()=>{e.cur--;show()};$('#next').onclick=()=>{e.cur++;show()};
  $('#end').onclick=()=>{const left=e.ids.filter(i=>!answered(e.answers[i])).length;
    $('#confirm').innerHTML=`<div class="note">تسليم الامتحان؟ أسئلة بلا إجابة: ${left}<div class="row"><button class="btn" id="yes">نعم، سلّم</button><button class="btn ghost" id="no">أكمل الحل</button></div></div>`;
    $('#yes').onclick=submit;$('#no').onclick=()=>$('#confirm').innerHTML='';window.scrollTo(0,0)};
  const time=()=>{const s=Math.max(0,Math.ceil((e.end-Date.now())/1000)),t=$('#time');
    t.textContent=String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0');t.classList.toggle('low',s<60);if(!s)submit()};
  clearInterval(tick);tick=setInterval(time,500);show();time();
}
function submit(){
  clearInterval(tick);const e=store.exam;if(!e||e.done)return;
  e.done=true;e.used=Math.round((Math.min(Date.now(),e.end)-e.start)/1000);e.at=Date.now();
  e.ids.filter(i=>BY[i]).forEach(id=>{const q=BY[id],a=e.answers[id],r=grade(q,a);if(r!==null)record(q,a??null,r)});
  store.history.unshift({at:e.at,used:e.used,ids:e.ids,answers:e.answers,self:{}});store.history=store.history.slice(0,30);
  save();location.hash==='#result/0'?route():location.hash='#result/0';
}
function score(h){
  let ok=0,auto=0,written=0;
  h.ids.filter(i=>BY[i]).forEach(id=>{const r=grade(BY[id],h.answers[id]);if(r===null)written++;else{auto++;if(r)ok++}});
  return {ok,auto,written,pct:auto?Math.round(ok/auto*100):null};
}
function result(i){
  const h=store.history[i];if(!h)return results();
  const s=score(h);
  app.innerHTML=`<h2>نتيجة الامتحان</h2><div class="grid" style="margin-top:0"><div class="card stat"><b>${s.pct===null?'—':s.pct+'%'}</b>نسبة التصحيح التلقائي</div><div class="card stat"><b>${s.ok}/${s.auto}</b>إجابات صحيحة</div><div class="card stat"><b>${s.written}</b>للتقييم الذاتي</div><div class="card stat"><b>${h.used/60|0}:${String(h.used%60).padStart(2,'0')}</b>الوقت المستغرق</div></div>
  <h3>مراجعة الإجابات</h3>${chips([['all','الكل'],['bad','الخاطئة'],['ok','الصحيحة'],['w','المقالية']],['all'])}<div id="list"></div><div class="row"><a class="btn" href="#exam">امتحان جديد</a><a class="btn ghost" href="#results">كل النتائج</a></div>`;
  const draw=f=>$('#list').replaceChildren(...h.ids.map((id,n)=>[BY[id],n]).filter(([q])=>{if(!q)return false;const r=grade(q,h.answers[q.id]);return f==='all'||(f==='bad'&&r===false)||(f==='ok'&&r===true)||(f==='w'&&r===null)}).map(([q,n])=>card(q,'review',{answer:h.answers[q.id],index:n+1})));
  $$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(x=>x.classList.toggle('on',x===b));draw(b.dataset.v)});
  draw('all');
}
function results(){
  const rows=usedTypes.map(t=>{const l=QUESTIONS.filter(q=>q.type===t&&store.seen[q.id]),g=l.filter(q=>store.seen[q.id].ok!==null);return{t,done:l.length,ok:g.filter(q=>store.seen[q.id].ok).length,g:g.length}});
  app.innerHTML=`<h2>النتائج والإحصائيات</h2><div class="card scroll"><table class="tbl"><tr><th>النوع</th><th>المحلول</th><th>الصحيح من المصحح</th><th style="width:30%">التغطية</th></tr>${rows.map(r=>`<tr><td>${TYPES[r.t]}</td><td>${r.done}/${count(r.t)}</td><td>${r.g?r.ok+'/'+r.g:'—'}</td><td><div class="bar"><i style="width:${r.done/count(r.t)*100}%"></i></div></td></tr>`).join('')}</table></div>
  <h3>الامتحانات السابقة</h3><div class="card scroll">${store.history.length?`<table class="tbl"><tr><th>التاريخ</th><th>الأسئلة</th><th>النتيجة</th><th></th></tr>${store.history.map((h,i)=>{const s=score(h);return`<tr><td>${new Date(h.at).toLocaleString('ar-EG')}</td><td>${h.ids.length}</td><td>${s.pct===null?'—':s.pct+'%'}</td><td><a class="btn ghost" href="#result/${i}">مراجعة</a></td></tr>`}).join('')}</table>`:'لا توجد امتحانات بعد. ابدأ من قسم الامتحان.'}</div>
  <div class="row"><button class="btn ghost" id="reset">مسح كل بياناتي</button></div>`;
  let armed=false;$('#reset').onclick=ev=>{if(!armed){armed=true;ev.target.textContent='اضغط مرة أخرى لتأكيد المسح';return}store=blank();save();results()};
}
function wrong(){
  const l=Object.keys(store.wrong).filter(i=>BY[i]).map(i=>BY[i]);
  app.innerHTML=`<h2>مراجعة الأسئلة الخاطئة</h2><p class="mu">يخرج السؤال من القائمة عندما تجيبه إجابة صحيحة.</p><div id="list" style="margin-top:12px"></div>`;
  if(l.length)$('#list').replaceChildren(...l.map((q,i)=>card(q,'practice',{index:i+1})));
  else $('#list').innerHTML='<div class="card">لا توجد أخطاء مسجلة حاليًا. <a class="btn" href="#practice">تدرب الآن</a></div>';
}
function report(){
  const flagged=QUESTIONS.filter(q=>q.review);
  app.innerHTML=`<h2>تقرير اكتمال الأسئلة</h2><div class="card scroll"><table class="tbl"><tr><th>النوع</th><th>العدد</th></tr>${Object.entries(TYPES).map(([k,v])=>`<tr><td>${v}</td><td>${count(k)}</td></tr>`).join('')}<tr><th>الإجمالي</th><th>${QUESTIONS.length}</th></tr></table></div>
  <h3>حسب المصدر (بعد حذف المكرر)</h3><div class="card scroll"><table class="tbl">${Object.entries(GROUPS).map(([k,v])=>`<tr><td>${v}</td><td>${QUESTIONS.filter(q=>q.g===k).length}</td></tr>`).join('')}</table></div>
  <h3>عدد الأسئلة في كل ملف (شاملًا المكرر بين الملفات)</h3><div class="card scroll"><table class="tbl">${[["صورة ورقة الأسئلة (WhatsApp 11-08)", 7], ["صورة ورقة الأسئلة (WhatsApp 12-26) — نفس السابقة", 7], ["homework.pdf", 7], ["محاضرة دكتورة بسمة3.pdf", 10], ["Assignment 2 (Sheet No. 2)", 9], ["Assignment 3", 2], ["امتحان العملي (Model Answer)", 12], ["review.pdf", 5], ["محاضرة 1", 1], ["محاضرة 2", 3], ["محاضرة 4", 3], ["محاضرة 5", 3], ["محاضرة 6", 7], ["محاضرة 7-8 (نسختان متطابقتان، في كل منهما)", 1], ["محاضرة 9", 1], ["محاضرة 9-10", 6], ["محاضرة 11", 4]].map(([f,c])=>`<tr><td>${f}</td><td>${c}</td></tr>`).join('')}</table></div>
  <h3>قائمة المراجعة (${flagged.length})</h3>${flagged.map(q=>`<div class="note"><b>${esc(q.src)}</b><br>${q.review}</div>`).join('')}
  <div class="note"><b>review.pdf ص10</b><br>تحتوي على رمز QR لم يُفتح محتواه، ولم تُضف منه أسئلة.</div>`;
}

const EXAM_TYPES=['calc','define','explain','short','essay'];
function prep(){
  app.innerHTML=`<h2>ليلة الامتحان: مقالي ومسائل</h2><p class="mu">الحلول مفتوحة للمذاكرة. ابدأ بالقوانين، ثم غطِّ الحل وحاول بنفسك.</p>
  <div class="row"><button class="btn" id="mock">امتحان مقالي ومسائل</button></div>
  <h3>ورقة القوانين</h3><div class="grid" style="margin-top:0">${FORMULAS.map(([t,l])=>`<div class="card"><b>${t}</b>${l.map(f=>`<div class="formula" dir="auto">${sub(f)}</div>`).join('')}</div>`).join('')}</div>
  <h3>الأسئلة</h3>${chips([['calc',`المسائل (${count('calc')})`],['text',`المقالي (${filter(EXAM_TYPES,'').length-count('calc')})`]],['calc'])}<div id="list"></div>`;
  const draw=v=>$('#list').replaceChildren(...filter(v==='calc'?['calc']:EXAM_TYPES.filter(t=>t!=='calc'),'').map((q,i)=>card(q,'review',{index:i+1,answer:undefined,self:false,study:true})));
  $$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(x=>x.classList.toggle('on',x===b));draw(b.dataset.v)});
  $('#mock').onclick=()=>{if(!(store.exam&&!store.exam.done))setup={types:[...EXAM_TYPES],n:6,min:60};location.hash='#exam'};
  draw('calc');
}

/* ---------- router ---------- */
const PAGES={home:['الرئيسية',home],prep:['ليلة الامتحان',prep],all:['كل الأسئلة',all],practice:['التدريب',practice],exam:['الامتحان',exam],results:['النتائج',results],wrong:['الأخطاء',wrong],report:['التقرير',report]};
function route(){
  clearInterval(tick);
  const [name,arg]=location.hash.slice(1).split('/'), page=PAGES[name]?name:name==='result'?'results':'home';
  $('#nav').innerHTML=Object.entries(PAGES).map(([k,[l]])=>`<a href="#${k}" class="${k===page?'on':''}">${l}</a>`).join('');
  name==='result'?result(+arg):PAGES[page][1]();
  reveal();
  app.classList.remove('in');void app.offsetWidth;app.classList.add('in');window.scrollTo(0,0);
}
const seenIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('shown');seenIO.unobserve(x.target)}}),{rootMargin:'0px 0px 60px'}):null;
const reveal=()=>seenIO&&$$('a.card,article.q',app).forEach(c=>{if(!c.classList.contains('rise')){c.classList.add('rise');seenIO.observe(c)}});
new MutationObserver(reveal).observe(app,{childList:true,subtree:true});
addEventListener('hashchange',route);
if(store.exam&&!store.exam.done&&Date.now()>=store.exam.end)submit();
route();
setTimeout(()=>$('#splash').classList.add('out'),2000);
