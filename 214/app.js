{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Content index ---------- */
const LS=[],Q={},C={};
D.forEach(c=>{c.L.forEach((l,i)=>{l.id=c.n+'.'+(i+1);l.c=c.n;l.ix=LS.length;LS.push(l);l.qs=l.q.map((q,k)=>{const id=l.id+'.'+k;Q[id]={id,l,q:q[0],o:q[1],x:q[2],num:!!q[3]};return id})});c.cs=c.G.map((g,k)=>{const id='c'+c.n+'.'+k;C[id]={id,n:c.n,g};return id})});
const ALL=Object.keys(Q),chQ=n=>ALL.filter(i=>Q[i].l.c===n);

/* ---------- Progress: q[id]=[rights still needed, wrong count, time], r[lesson]=time ---------- */
let S={q:{},r:{}},ref=null,tmr=0;const KEY='p214';
const merge=o=>{if(!o)return;for(const k in o.q||{})if(!S.q[k]||o.q[k][2]>S.q[k][2])S.q[k]=[...o.q[k]];for(const k in o.r||{})if(!S.r[k]||o.r[k]>S.r[k])S.r[k]=o.r[k]};
try{merge(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const push=async()=>{tmr=0;if(!ref)return;try{await ref.set({j:JSON.stringify(S)})}catch(e){}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(ref&&!tmr)tmr=setTimeout(push,1500);badge()};
const need=id=>S.q[id]?S.q[id][0]:1,done=id=>need(id)===0,bad=id=>!!S.q[id]&&S.q[id][0]>0&&S.q[id][1]>0;
const grade=(id,ok)=>{const s=S.q[id]||[1,0,0];S.q[id]=ok?[Math.max(0,s[0]-1),s[1],Date.now()]:[2,s[1]+1,Date.now()];save()};
const wrongs=()=>ALL.filter(bad);
const badge=()=>{const n=wrongs().length;$('wn').hidden=!n;$('wn').textContent=n};
const pct=n=>{const q=chQ(n);return Math.round(q.filter(done).length/q.length*100)};
const nextL=()=>LS.find(l=>!S.r[l.id]||l.qs.some(i=>!done(i)));

/* ---------- Navigation ---------- */
const V=['home','reels','learn','quiz','wrong'];let view='home';
const show=(v,keep)=>{if(!V.includes(v))v='home';if(view==='reels'&&v!=='reels')halt();view=v;V.forEach(x=>$(x).hidden=x!==v);document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));if(location.hash.slice(1)!==v)try{history.replaceState(null,'','#'+v)}catch(e){}
if(v==='home')home();if(v==='learn')learn();if(v==='quiz'&&!keep){R=null;menu()}if(v==='wrong')wrongV();if(v==='reels'&&!keep)openReel(cur>=0?cur:(nextL()||LS[0]).ix)};
$('nav').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.v)};
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(V.includes(v)&&v!==view)show(v)});

/* ---------- Home ---------- */
function home(){const n=nextL(),left=ALL.filter(i=>!done(i)).length,started=Object.keys(S.r).length+Object.keys(S.q).length;
$('hB').innerHTML=pic(left?(started?'baby.talk':'baby.smile'):'baby.laugh');
if(!n){$('hT').textContent='خلصت المنهج!';$('hP').textContent='باقي تجرب نفسك باختبار تجريبي.';$('go').textContent='اختبار تجريبي';$('go').onclick=()=>mock()}
else{$('hT').textContent=started?`باقي ${left} سؤال`:'يلا نبدأ';$('hP').textContent=started?`وقفت عند Chapter ${n.c}: ${n.ar}`:`${LS.length} ريل قصير، وبعد كل ريل أسئلته.`;const rq=S.r[n.id];$('go').textContent=rq?'كمّل أسئلة الدرس':started?'كمّل الريلز':'ابدأ أول ريل';$('go').onclick=()=>rq?quizL(n):goReel(n.ix)}
const t=new Date(),d=`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`;
$('plan').innerHTML=[['2026-12-26','السبت','Chapter 1 و 2',[1,2]],['2026-12-27','الأحد','Chapter 3 و 4 و 5',[3,4,5]],['2026-12-28','يوم الاختبار','أغلاطك، الزبدة، واختبار تجريبي']].map(p=>{const k=p[3]?Math.round(p[3].reduce((a,x)=>a+pct(x),0)/p[3].length):null;return `<div class="${p[0]===d?'now':''}"><b class="d">${p[1]}</b><span>${p[2]}</span>${k===null?'':`<b class="d">${k}%</b>`}</div>`}).join('');
$('chs').innerHTML=D.map(c=>`<button class="ch c${c.n}" data-n="${c.n}"><span class="n">${c.n}</span><span><h3>${c.ar}</h3><p>${c.L.length} درس، ${chQ(c.n).length} سؤال</p><span class="bar" style="display:block"><i style="width:${pct(c.n)}%"></i></span></span><span class="pc">${pct(c.n)}%</span></button>`).join('')}
$('chs').onclick=e=>{const b=e.target.closest('.ch');if(b){lc=+b.dataset.n;lm='all';show('learn');$('learn').scrollTop=0}};

/* ---------- Notes ---------- */
let lc=1,lm='all';
const pt=p=>{const [a,b]=p.split(' :: ');return `<div class="pt"><div class="en">${esc(a)}</div><div class="a">${esc(b)}</div></div>`};
function learn(){const c=D[lc-1],w=$('lw');w.className='w c'+lc;
w.innerHTML=`<div class="chips">${D.map(x=>`<button class="c${x.n} ${x.n===lc?'on':''}" data-c="${x.n}">Ch ${x.n}</button>`).join('')}</div><div class="lh"><span class="n">${c.n}</span><h1>${c.ar}</h1><div class="en" style="text-align:right">${esc(c.t)}</div></div>
<div class="chips">${[['all','الشرح كامل'],['m','الزبدة'],['num','الأرقام والأعمار']].map(x=>`<button class="${lm===x[0]?'on':''}" data-m="${x[0]}">${x[1]}</button>`).join('')}</div>
${lm==='m'?c.L.map(l=>`<b class="d">${esc(l.ar)}</b><div class="hook">${esc(l.m)}</div>`).join(''):lm==='num'?`<div class="pts">${c.L.flatMap(l=>l.p).filter(p=>/\d/.test(p.split(' :: ')[0].replace(/^\d\. /,''))).map(pt).join('')}</div>`:c.L.map((l,i)=>{const d=l.qs.filter(done).length;return `<details class="ls"${i?'':' open'}><summary>${pic(l.r[0][0].split(/><|\+/)[0])}<span><h3>${esc(l.ar)}</h3><p class="en" style="text-align:right">${esc(l.t)}</p></span><span class="sc">${d===l.qs.length?'خلصته':d+' من '+l.qs.length}</span></summary><div class="hook">${esc(l.m)}</div><div class="pts">${l.p.map(pt).join('')}</div><div class="row" style="margin:14px 0 20px"><button class="btn" data-r="${l.ix}">شوف الريل</button><button class="btn lo" data-q="${l.ix}">اختبرني فيه</button></div></details>`}).join('')}
${c.out&&lm==='all'?`<div class="out"><b class="d">محذوف: المظلّل بالأصفر بالملزمة، خارج الاختبار</b>${c.out.map(o=>`<div class="en">${esc(o)}</div>`).join('')}</div>`:''}
<div class="row" style="margin-top:22px"><button class="btn sun" id="lq">اختبار Chapter ${lc}</button><button class="btn lo" id="lk">بطاقات المصطلحات</button></div>`}
$('lw').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.c){lc=+d.c;learn()}else if(d.m){lm=d.m;learn()}else if(d.r)goReel(+d.r);else if(d.q)quizL(LS[d.q]);else if(b.id==='lq')quizC(lc);else if(b.id==='lk')cards(lc)};

/* ---------- Quiz engine: right answers leave, wrong ones return ---------- */
let R=null;
const start=o=>{R=o;show('quiz',1);$('quiz').scrollTop=0;draw()};
const round=(name,pool,cls,again)=>{const p=pool.filter(i=>!done(i)),b=p.filter(bad),f=p.filter(i=>!bad(i));const ids=[...b.slice(0,5),...f].slice(0,10);if(!ids.length)return finished(name,pool,cls,again);start({k:'q',name,cls,again,q:ids,all:ids.length,ok:0,first:0,seen:new Set})};
const quizL=l=>round(l.ar,l.qs,'c'+l.c,()=>quizL(l)),quizC=n=>round('Chapter '+n,shuf(chQ(n)),'c'+n,()=>quizC(n)),quizN=()=>round('الأرقام والأعمار',shuf(ALL.filter(i=>Q[i].num)),'c4',quizN),quizW=()=>round('أغلاطي',shuf(wrongs()),'c3',()=>wrongs().length?quizW():show('wrong')),quizAll=()=>round('كل المنهج',shuf(ALL),'c1',quizAll);
const cards=n=>{const ids=D[n-1].cs.filter(i=>!done(i)).slice(0,12);if(!ids.length)return finished('مصطلحات Chapter '+n,D[n-1].cs,'c'+n,()=>cards(n));start({k:'c',name:'مصطلحات Chapter '+n,cls:'c'+n,again:()=>cards(n),q:ids,all:ids.length,ok:0,first:0,seen:new Set})};
const mock=()=>start({k:'m',name:'اختبار تجريبي',cls:'c1',again:mock,q:shuf(D.flatMap(c=>shuf(chQ(c.n)).slice(0,6))),all:30,ok:0,ans:[]});
function menu(){const m=wrongs().length,w=$('qw');w.className='w';w.innerHTML=`<h1 style="font-size:36px;margin-bottom:6px">الاختبارات</h1><p style="margin-bottom:18px;color:var(--dim)">الي تحله صح يطلع وما يرجع. الي تغلط فيه يرجع لك لين تجاوبه صح مرتين.</p><div class="menu">
${D.map(c=>{const q=chQ(c.n),l=q.filter(i=>!done(i)).length;return `<button class="mi c${c.n}" data-a="c${c.n}"><span><h3>Chapter ${c.n}</h3><p>${c.ar}</p><p>${l?`باقي ${l} من ${q.length}`:'خلصته كامل'}</p></span>${pic(['','baby.hear','point','lips','dog','blocks'][c.n])}</button>`}).join('')}
<button class="mi s" data-a="num"><span><h3>الأرقام والأعمار</h3><p>أكثر شي ينلخبط فيه. باقي ${ALL.filter(i=>Q[i].num&&!done(i)).length}</p></span>${pic('clock')}</button>
<button class="mi i" data-a="mock"><span><h3>اختبار تجريبي</h3><p>30 سؤال، 6 من كل شابتر، والنتيجة بالأخير. الوحيد الي ممكن يعيد سؤال حليته.</p></span>${pic('list')}</button>
${m?`<button class="mi c3" data-a="w"><span><h3>أغلاطي</h3><p>${m} سؤال ينطرونك</p></span>${pic('baby.cry')}</button>`:''}</div>
<h2 style="margin:28px 0 12px">بطاقات المصطلحات</h2><div class="row">${D.map(c=>`<button class="btn lo" data-a="k${c.n}">Ch ${c.n}: ${c.cs.filter(done).length} من ${c.cs.length}</button>`).join('')}</div>`}
function finished(name,pool,cls,again){R=null;show('quiz',1);const w=$('qw');w.className='w '+cls;w.innerHTML=`<div class="qz sco">${pic('baby.laugh')}<h1>خلصت ${esc(name)}</h1><p>كل الأسئلة جاوبتها صح.</p><div class="row"><button class="btn" data-a="menu">اختبارات ثانية</button><button class="btn lo" id="rs">صفّرها وعيد من جديد</button></div></div>`;$('rs').onclick=()=>{pool.forEach(i=>S.q[i]=[1,0,Date.now()]);save();again()}}
const opts=q=>q.o.length===2?['True','False']:shuf(q.o);
function draw(){const w=$('qw');w.className='w '+R.cls;if(!R.q.length)return summary();
const id=R.q[0],head=`<div class="qt"><button data-a="menu" aria-label="طلوع">×</button><div class="bar"><i style="width:${(R.k==='m'?R.ans.length:R.ok)/R.all*100}%"></i></div><b class="d">${R.k==='m'?R.ans.length+1:R.ok}/${R.all}</b></div>`;
if(R.k==='c'){const c=C[id];w.innerHTML=`<div class="qz">${head}<button class="card" id="cd"><span class="big">${esc(c.g[0])}</span><span id="ca">اضغط تشوف التعريف</span></button><div class="row" id="cb" hidden style="margin-top:14px"><button class="btn" style="flex:1" data-k="1">عرفتها</button><button class="btn lo" style="flex:1" data-k="0">ما عرفتها</button></div></div>`;$('cd').onclick=()=>{$('ca').innerHTML=`<span class="en" style="display:block">${esc(c.g[1])}</span><b class="d" style="font-size:22px;display:block;margin-top:10px">${esc(c.g[2])}</b>`;$('cb').hidden=false};$('cb').onclick=e=>{const b=e.target.closest('[data-k]');if(b)step(id,b.dataset.k==='1'),draw()};return}
const q=Q[id];w.innerHTML=`<div class="qz">${head}<div class="tag">${R.k==='m'?'':`Ch ${q.l.c}، ${esc(q.l.ar)}${bad(id)?'، راجع لك':''}`}</div><div class="qq en">${esc(q.q)}</div><div class="op">${opts(q).map(o=>`<button>${esc(o)}</button>`).join('')}</div><div id="fb"></div></div>`;
const bs=[...w.querySelectorAll('.op button')];bs.forEach(b=>b.onclick=()=>{const ok=b.textContent===q.o[0];
if(R.k==='m'){R.ans.push([id,b.textContent,ok]);if(ok?need(id)>0:true)grade(id,ok);R.q.shift();$('quiz').scrollTop=0;return draw()}
mark(bs,b,q);step(id,ok);fb($('fb'),q,ok,need(id),()=>{$('quiz').scrollTop=0;draw()})})}
const mark=(bs,b,q)=>{b.textContent===q.o[0]?ding():buzz();bs.forEach(x=>{x.disabled=true;if(x.textContent===q.o[0])x.classList.add('ok');else if(x===b)x.classList.add('no')})};
const fb=(el,q,ok,n,next,label='التالي')=>{el.innerHTML=`<div class="fb ${ok?'g':'r'}"><b>${ok?(n?'صح! باقي مرة وحدة للتأكيد':'صح! ما راح يرجع لك'):'غلط، بيرجع لك بعد شوي'}</b><p>${esc(q.x)}</p><p style="margin-top:6px"><strong>احفظها: </strong>${esc(q.l.m)}</p><button class="btn">${label}</button></div>`;const b=el.querySelector('.btn');b.onclick=next;b.focus({preventScroll:true});el.scrollIntoView({block:'nearest',behavior:'smooth'})};
function step(id,ok){if(!R.seen.has(id)){R.seen.add(id);if(ok)R.first++}grade(id,ok);R.q.shift();if(done(id))R.ok++;else R.q.splice(ok?Math.min(5,R.q.length):Math.min(3,R.q.length),0,id)}
function summary(){const w=$('qw'),r=R;R=null;
if(r.k==='m'){const g=r.ans.filter(a=>a[2]).length,p=Math.round(g/r.all*100),b=r.ans.filter(a=>!a[2]);w.innerHTML=`<div class="qz"><div class="sco">${pic(p>=80?'baby.laugh':p>=60?'baby.smile':'baby.cry')}<div class="k">${p}%</div><h1>${g} من ${r.all}</h1><p>${p>=85?'جاهز. راجع أغلاطك ونام زين.':p>=60?'ناجح، بس لا تعتمد. راجع أغلاطك وعيد.':'للحين مو جاهز. ارجع لريلز الشباتر الي غلطت فيها.'}</p><div class="row"><button class="btn" id="ag">اختبار ثاني</button>${b.length?'<button class="btn sun" data-a="w">راجع أغلاطي</button>':''}</div></div>${b.map(a=>wl(a[0],a[1])).join('')}</div>`}
else w.innerHTML=`<div class="qz sco">${pic(r.first===r.all?'baby.laugh':'baby.smile')}<h1>خلصت الجولة</h1><p>${r.first} من ${r.all} صح من أول مرة${r.first<r.all?'، والباقي رجع لك وحفظته':''}.</p><div class="row"><button class="btn sun" id="ag">الجولة الجاية</button><button class="btn lo" data-a="reel">كمّل الريلز</button><button class="btn lo" data-a="menu">اختبارات ثانية</button></div></div>`;
$('quiz').scrollTop=0;$('ag').onclick=r.again}
const wl=(id,a)=>{const q=Q[id];return `<div class="wl"><div class="en">${esc(q.q)}</div>${a?`<div class="en" style="color:var(--no)">${esc(a)}</div>`:''}<div class="en r">${esc(q.o[0])}</div><p class="a">${esc(q.x)}</p></div>`};
$('qw').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='menu'){R=null;menu()}else if(a==='mock')mock();else if(a==='num')quizN();else if(a==='w')quizW();else if(a==='reel')goReel((nextL()||LS[0]).ix);else if(a[0]==='c')quizC(+a[1]);else if(a[0]==='k')cards(+a[1])};
addEventListener('keydown',e=>{if(view==='quiz'&&/^[1-4]$/.test(e.key)){const b=document.querySelectorAll('#qw .op button')[e.key-1];if(b&&!b.disabled)b.click()}});
function wrongV(){const w=wrongs().sort((a,b)=>S.q[b][1]-S.q[a][1]),fix=ALL.filter(i=>S.q[i]&&S.q[i][1]&&done(i)).length;$('ww').className='w c3';$('ww').innerHTML=w.length?`<div class="qz"><h1 style="font-size:36px">${w.length} سؤال غلطت فيها</h1><p style="margin:6px 0 16px;color:var(--dim)">اقرا الجواب الصح، بعدين اختبر نفسك.${fix?` صلّحت ${fix} لين الحين.`:''}</p><button class="btn sun" id="wg" style="width:100%;margin-bottom:22px">اختبرني فيهم</button>${w.map(i=>wl(i)).join('')}</div>`:`<div class="qz sco">${pic(fix?'baby.laugh':'baby.sleep')}<h1>ما عندك أغلاط</h1><p>${fix?`صلّحت ${fix} سؤال كنت غلطان فيها.`:'أي سؤال تغلط فيه بيتجمع هني مع جوابه الصح.'}</p><div class="row"><button class="btn" id="wm">روح للاختبارات</button></div></div>`;if($('wg'))$('wg').onclick=quizW;if($('wm'))$('wm').onclick=()=>show('quiz')}

/* ---------- Reels ---------- */
const ic={on:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9q2 3 0 6M19 6.500q4 5.500 0 11"/></svg>',off:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5"/></svg>',nx:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg>'};
const CC=['','#e8431f','#1f62f2','#d01b66','#6b3df0','#007f75'];
const pal=(c,i)=>[[CC[c],'#fff','#ffd23f'],['#fff','#1b1433',CC[c]],['#ffd23f','#1b1433','#fff'],['#1b1433','#fff',CC[c]]][i%4];
const feed=$('feed');let cur=-1,bt=0,run=0,tm=0,paused=false,voice=true,rate=1,snd=false,t0=0,dur=0,rest=0;
try{voice=localStorage.getItem('p214v')!=='0';rate=+localStorage.getItem('p214s')||1}catch(e){}
feed.innerHTML=LS.map(l=>`<section class="reel c${l.c}" data-i="${l.ix}" style="--g:${CC[l.c]}"></section>`).join('');
const els=[...feed.children];
const shell=i=>{const el=els[i];if(!el||el.firstChild)return;const l=LS[i];el.innerHTML=`<div class="segs">${l.r.map(()=>'<i></i>').join('')}</div><div class="hd"><span>Ch ${l.c}، ${esc(l.ar)}</span><button data-x="spd">${rate}x</button></div><div class="st"></div><div class="pz"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></div><div class="act"><button data-x="snd" aria-label="الصوت">${voice?ic.on:ic.off}</button><button data-x="nx" aria-label="الريل الجاي">${ic.nx}</button></div>`;beat(i,0,0)};
function beat(i,b,d){const el=els[i],[p,t,say]=LS[i].r[b],pl=pal(LS[i].c,b);['g','f','o'].forEach((k,j)=>el.style.setProperty('--'+k,pl[j]));
[...el.querySelectorAll('.segs i')].forEach((s,j)=>s.classList.toggle('on',j<=b));const ps=p.split(/><|\+/),it=(x,k)=>`<span class="it" style="animation-delay:${.15+k*.3}s">${esc(x.trim())}</span>`;
const h=t.includes('><')?`<div class="vs">${t.split('><').map(it).join('')}</div>`:t.includes('|')?t.split('|').map(it).join(''):t.includes(' > ')?t.split(' > ').map(it).join('<span class="ar">↓</span>'):`<div class="big" style="--z:${t.length<9?60:t.length<18?44:t.length<30?35:29}">${esc(t)}</div>`;
const ws=say.split(' ');el.querySelector('.st').innerHTML=`<div class="art${ps.length>1&&p.includes('><')?' two':''}">${ps.map(x=>pic(x)).join('')}</div><div class="tx">${h}</div><div class="cap">${ws.map((x,k)=>`<span style="${d?`animation-delay:${Math.round(k/ws.length*d)}ms`:'opacity:1'}">${esc(x)}</span>`).join(' ')}</div>`}
const len=s=>Math.max(2600,s.length*78)/rate;
/* Sound: one <audio> element for every reel (phones unlock it once, on the first tap); sounds.js gives the second at which each beat starts. */
const au=new Audio();au.preload='auto';au.preservesPitch=true;const BL={};let ax=null,open0=false;
const load=i=>{const l=LS[i];if(!l||!window.SND||!SND[l.id])return Promise.reject(0);return BL[i]||(BL[i]=fetch('a/'+l.id+'.mp3').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}))).catch(e=>{delete BL[i];throw e}))};
const unlock=()=>{if(open0)return;open0=true;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}try{ax=new (window.AudioContext||window.webkitAudioContext)();ax.resume()}catch(e){}if(!snd){au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';const p=au.play();if(p)p.catch(()=>{open0=false})}};
document.addEventListener('click',unlock,true);
const tone=(f,t,d,v,ty='sine')=>{if(!ax||!voice)return;const o=ax.createOscillator(),g=ax.createGain(),n=ax.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0006,n+d);o.connect(g).connect(ax.destination);o.start(n);o.stop(n+d+.03)};
const ding=()=>{tone(660,0,.16,.16);tone(990,.1,.32,.16)},buzz=()=>{tone(220,0,.18,.14,'triangle');tone(165,.14,.3,.14,'triangle')},pop=()=>{tone(520,0,.07,.05);tone(780,.04,.07,.04)};
const wait=(ms,f)=>{clearTimeout(tm);t0=Date.now();dur=ms;tm=setTimeout(f,ms)};
const halt=()=>{run++;clearTimeout(tm);if(snd){snd=false;au.pause()}};
function timed(i,b,k){if(k!==run)return;if(b>=LS[i].r.length)return ended(i);bt=b;const d=len(LS[i].r[b][2]);beat(i,b,d);wait(d+350,()=>timed(i,b+1,k))}
function play(i){halt();paused=false;const k=run,l=LS[i];els[i].classList.remove('ps');const q=els[i].querySelector('.endq');if(q)q.remove();
if(!voice)return timed(i,0,k);
beat(i,0,0);bt=-1;load(i+1).catch(()=>{});
load(i).then(u=>{if(k!==run)return;snd=true;au.src=u;au.playbackRate=au.defaultPlaybackRate=rate;if(paused)return;return au.play()}).then(()=>{if(k===run)tick(i,k)}).catch(e=>{if(k!==run)return;if(e&&e.name==='NotAllowedError'){paused=true;bt=-1;els[i].classList.add('ps');tick(i,k)}else if(!e||e.name!=='AbortError'){snd=false;timed(i,0,k)}})}
function tick(i,k){if(k!==run||!snd)return;const o=SND[LS[i].id],t=au.currentTime;if(au.ended)return snd=false,ended(i);
if(!au.paused){let j=0;while(j<LS[i].r.length-1&&t>=o[j+1]-.06)j++;if(j!==bt){bt=j;if(j)pop();beat(i,j,(o[j+1]-t)*930/rate)}}setTimeout(()=>tick(i,k),60)}
function ended(i){const l=LS[i],el=els[i];S.r[l.id]=Date.now();save();const id=l.qs.find(x=>!done(x)),nx=i+1<LS.length;const box=document.createElement('div');box.className='endq c'+l.c;
if(!id){box.innerHTML=`<div class="sco">${pic('baby.laugh')}<h2>خلصت هالدرس كامل</h2><div class="row"><button class="btn sun" data-x="nx">${nx?'الريل الجاي':'روح للاختبارات'}</button><button class="btn lo" data-x="re">عيد الريل</button></div></div>`;el.append(box);return}
const q=Q[id];box.innerHTML=`<div class="tag">سؤال سريع على الي شفته</div><div class="qq en">${esc(q.q)}</div><div class="op">${opts(q).map(o=>`<button>${esc(o)}</button>`).join('')}</div><div class="f"></div>`;el.append(box);
const bs=[...box.querySelectorAll('.op button')];bs.forEach(b=>b.onclick=()=>{const ok=b.textContent===q.o[0];mark(bs,b,q);grade(id,ok);const f=box.querySelector('.f');fb(f,q,ok,need(id),()=>nx?go(i+1):show('quiz'),nx?'الريل الجاي':'روح للاختبارات');const n=l.qs.filter(x=>!done(x)).length;if(n){const m=document.createElement('button');m.className='btn lo';m.style.cssText='width:100%;margin-top:10px';m.textContent=`باقي أسئلة الدرس (${n})`;m.onclick=()=>quizL(l);f.append(m)}})}
const go=i=>{if(i<LS.length)els[i].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const active=i=>{cur=i;[i-1,i,i+1].forEach(shell);play(i)};
const openReel=i=>{cur=-1;[i-1,i,i+1].forEach(shell);feed.scrollTo({top:els[i].offsetTop,behavior:'instant'});active(i)};
const goReel=i=>{show('reels',1);openReel(i)};
let sc=0;feed.addEventListener('scroll',()=>{clearTimeout(sc);sc=setTimeout(()=>{if(view!=='reels'||!feed.clientHeight)return;const i=Math.round(feed.scrollTop/feed.clientHeight);if(i!==cur&&els[i])active(i)},90)},{passive:true});
const ro=new ResizeObserver(()=>{if(view==='reels'&&cur>=0)feed.scrollTo({top:els[cur].offsetTop,behavior:'instant'})});ro.observe(feed);
const toggle=()=>{const el=els[cur];if(!el||el.querySelector('.endq'))return;paused=!paused;el.classList.toggle('ps',paused);if(voice&&bt<0&&!snd){return}if(snd){paused?au.pause():au.play().catch(()=>{})}else if(paused){clearTimeout(tm);rest=Math.max(300,dur-(Date.now()-t0))}else{const k=run,b=bt;wait(rest,()=>timed(cur,b+1,k))}};
feed.onclick=e=>{const b=e.target.closest('[data-x]');if(b){const x=b.dataset.x;if(x==='nx')cur+1<LS.length?go(cur+1):show('quiz');else if(x==='re')play(cur);else if(x==='snd'){voice=!voice;document.querySelectorAll('[data-x=snd]').forEach(s=>s.innerHTML=voice?ic.on:ic.off);try{localStorage.setItem('p214v',voice?'1':'0')}catch(e){}if(!els[cur].querySelector('.endq'))play(cur)}else if(x==='spd'){rate=rate===1?1.25:rate===1.25?1.5:1;document.querySelectorAll('[data-x=spd]').forEach(s=>s.textContent=rate+'x');try{localStorage.setItem('p214s',rate)}catch(e){}if(snd)au.playbackRate=rate;}return}
if(e.target.closest('.endq,button'))return;toggle()};
feed.onkeydown=e=>{if(e.target.closest('button'))return;if(e.key===' '){e.preventDefault();toggle()}if(e.key==='ArrowDown'){e.preventDefault();go(cur+1)}if(e.key==='ArrowUp'&&cur){e.preventDefault();go(cur-1)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&view==='reels'&&!paused&&cur>=0)toggle()});

/* ---------- Start; saved progress arrives later ---------- */
badge();show(location.hash.slice(1)||'home');
}
