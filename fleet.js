/* רכבים וטכנאים: נטען רק אצל מנהלים, בלחיצה על הלשונית, ונפתח עם סיסמה נפרדת.
   אין כאן שום פרט אמיתי, כי הדף ציבורי. הכול מגיע מהשרת (הפעולות fleet... בקובץ Code.gs).
   המסך יושב ב-shadow root כדי שהעיצוב שלו והעיצוב של האפליקציה לא יתערבבו. */
window.flMount=({host,api,b64dl,badge})=>{
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{display:block;--link:light-dark(#1d4f91,#9cc4f5);--org:#b85508;
--r:light-dark(#a31515,#ffb3ab);--rb:light-dark(#fde4e1,#4d1c1c);--o:light-dark(#7a4300,#ffd08a);--ob:light-dark(#ffedcc,#473009);--g:light-dark(#1b5e33,#9fdcb3);--gb:light-dark(#e2f3e7,#17382a)}
*{box-sizing:border-box;min-width:0}
#fl{color:var(--ink);font:16px/1.5 Heebo,Arial,sans-serif}
[hidden]{display:none!important}
nav{display:flex;gap:6px;margin-bottom:14px}
button,.btn{cursor:pointer;font:700 16px Heebo,Arial,sans-serif;border-radius:10px;min-height:44px;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:0 16px}
nav button[aria-pressed=true]{background:var(--blue);border-color:var(--blue);color:#fff}
:focus-visible{outline:3px solid #6aa3e6;outline-offset:1px}
.pri{background:var(--blue);border-color:var(--blue);color:#fff}
.org{background:var(--org);border-color:var(--org);color:#fff}
.lnk{border:0;background:none;color:var(--link);text-decoration:underline;padding:0 4px;font-weight:500}
#fl.busy{cursor:progress}#fl.busy button,#fl.busy select,#fl.busy input{pointer-events:none}.docs button{min-height:40px;font-size:15px}.foot{margin:18px 0 0;text-align:end}
.bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:14px}
.bar input{flex:1 1 200px;max-width:360px}
h2{font-size:20px;margin:24px 0 8px;line-height:1.2}h2:first-child{margin-top:0}
h3{font-size:17px;margin:22px 0 8px}
input,select,textarea{width:100%;min-height:46px;border:1px solid var(--line);border-radius:10px;background:light-dark(#fff,#0f1828);color:var(--ink);font:16px Heebo,Arial,sans-serif;padding:8px 12px}
.list{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.due{display:grid;grid-template-columns:130px minmax(0,1.1fr) minmax(0,1.2fr) minmax(0,1.2fr) auto;gap:4px 14px;align-items:center;padding:10px 14px;border-top:1px solid var(--line)}
.due:first-child{border:0}.due .k{font-weight:700}.due small,.mut{color:var(--mut);font-size:14px}
.pl{display:inline-flex;direction:ltr;align-items:stretch;border:2px solid #111;border-radius:6px;background:#ffcf1a;color:#111;font:800 17px/1 Heebo,Arial,sans-serif;overflow:hidden;white-space:nowrap}
.pl::before{content:"IL";background:#1546a0;color:#fff;font-size:10px;display:grid;place-items:end center;padding:3px 3px;width:18px}
.pl b{padding:6px 7px;font-weight:800}
.big{font-size:26px}
.st{display:inline-block;border-radius:8px;padding:3px 9px;font-weight:700;font-size:14px;line-height:1.35}
.s0{background:var(--rb);color:var(--r)}.s1,.s3{background:var(--ob);color:var(--o)}.s2{background:var(--gb);color:var(--g)}
table{width:100%;border-collapse:collapse}th{text-align:start;font-size:14px;color:var(--mut);font-weight:500;padding:10px 12px}
td{padding:9px 12px;border-top:1px solid var(--line);vertical-align:middle}
tr[data-a]{cursor:pointer}tr[data-a]:hover td{background:light-dark(#f2f6fc,#1d2a3e)}
.open{all:unset;cursor:pointer;font-weight:700}.open:focus-visible{outline:3px solid #6aa3e6}
td .st{display:block;width:fit-content}
.empty{padding:22px;text-align:center;color:var(--mut)}
dialog{border:0;border-radius:16px;padding:0;background:var(--card);color:var(--ink);width:min(780px,calc(100vw - 20px));max-height:calc(100dvh - 24px);overflow:auto}
dialog::backdrop{background:#0009}
.dh{position:sticky;top:0;z-index:2;background:var(--blue);color:#fff;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.dh h2{margin:0;font-size:20px}.dh button{background:#ffffff29;border:0;color:#fff}
.db{padding:16px}#cB{padding-bottom:84px}
.top{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px;margin-top:16px}
.tile{border:1px solid var(--line);border-radius:12px;padding:12px;display:grid;gap:6px;justify-items:start;align-content:space-between}
.tile button{width:100%}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px 18px;margin:16px 0 0}
.facts dt{color:var(--mut);font-size:14px}.facts dd{margin:0;font-weight:500;overflow-wrap:anywhere}
.log{list-style:none;margin:0;padding:0}.log li{border-top:1px solid var(--line);padding:9px 0}.log li:first-child{border:0}
.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px 16px}
.two label{display:grid;gap:3px;font-weight:700;font-size:15px;align-content:start}.two .full{grid-column:1/-1}
fieldset{border:0;padding:0;margin:0 0 20px}legend{font-weight:800;font-size:17px;padding:0;margin-bottom:8px;color:var(--link)}
.act{position:sticky;bottom:0;background:var(--card);border-top:1px solid var(--line);padding:12px 16px;display:flex;gap:10px}
.act .org{flex:1;min-height:50px;font-size:18px}
.err{color:var(--r);font-weight:700;margin:0 0 10px}
#toast{position:fixed;bottom:16px;inset-inline:12px;margin:auto;width:fit-content;max-width:calc(100% - 24px);background:#17202b;color:#fff;border:1px solid #5a6a80;border-radius:12px;padding:8px 16px;display:flex;gap:12px;align-items:center;z-index:9;inset-block-start:auto}
#toast:not(:popover-open){display:none}#toast button{flex:none;background:none;border:0;color:#ffd08a;padding:0 4px;text-decoration:underline}
.chk{display:flex;gap:8px;align-items:center;min-height:44px}.bar .chk input{flex:none;width:22px;padding:0;min-height:22px;accent-color:var(--blue)}
.cks{display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:0 10px}.cks label{display:flex;gap:8px;align-items:center;min-height:44px}.cks input{flex:none;width:22px;min-height:22px;padding:0;accent-color:var(--blue)}
.wa{flex:1.4;min-height:50px;display:grid;place-items:center;text-align:center;text-decoration:none;background:#146c43;border-color:#146c43;color:#fff}
@media(max-width:760px){
.due{grid-template-columns:auto minmax(0,1fr)}.due>:nth-child(3){grid-column:1/-1}.due>:nth-child(4){grid-column:1/-1}.due>:nth-child(5){grid-column:1/-1}
nav button{flex:1;padding:0 6px;font-size:15px}
thead{display:none}tr{display:grid;grid-template-columns:1fr 1fr;gap:6px 10px;padding:12px;border-top:1px solid var(--line)}tr:first-child{border:0}
td{border:0;padding:0}td[data-l]::before{content:attr(data-l);display:block;font-size:13px;color:var(--mut)}td.full{grid-column:1/-1}}
</style>
<div id="fl"><nav aria-label="תצוגה"><button id="n-due" data-a="tab" data-i="due"></button><button id="n-cars" data-a="tab" data-i="cars">רכבים</button><button id="n-techs" data-a="tab" data-i="techs">טכנאים</button></nav>
<div id="main"></div>
<dialog id="card" aria-labelledby="cT"><div class="dh"><h2 id="cT"></h2><button data-a="close">סגירה</button></div><div class="db" id="cB"></div></dialog>
<dialog id="fd" aria-labelledby="fT"><form id="f" autocomplete="off" novalidate><div class="dh"><h2 id="fT"></h2><button type="button" data-a="fclose">ביטול</button></div><div class="db" id="fB"></div><div class="act"><button class="org" id="fS">שמירה</button></div></form></dialog>
<dialog id="sh" aria-labelledby="sT"><div class="dh"><h2 id="sT">שליחת פרטי טכנאי</h2><button data-a="sclose">סגירה</button></div><div class="db"><fieldset><legend>אילו פרטים</legend><div class="cks" id="sF"></div></fieldset><fieldset><legend>אילו טכנאים</legend><div class="cks" id="sP"></div></fieldset><label for="sX"><b>כך זה יישלח, אפשר לתקן כאן</b></label><textarea id="sX" rows="8"></textarea><p id="sN" class="mut" style="margin:8px 0 0">התוכנה לא נפתחה? <a id="sV" target="_blank" rel="noopener" style="color:var(--link)">שליחה דרך הדפדפן</a></p></div><div class="act"><button data-a="copy" style="flex:1;min-height:50px">העתקה</button><a class="btn wa" id="sW" target="_blank" rel="noopener">שליחה בוואטסאפ</a></div></dialog>
<div id="toast" role="status" popover="manual"><span id="tM"></span><button data-a="undo">ביטול הפעולה</button></div>
<p class="foot"><button class="lnk" data-a="pw">שינוי סיסמת המסך</button></p>
<dialog id="lk" aria-labelledby="lT" style="max-width:440px"><form id="lf" novalidate><div class="dh"><h2 id="lT"></h2><button type="button" data-a="lclose">סגירה</button></div><div class="db"><p id="lN" style="margin-top:0"></p><p class="err" id="lE" role="alert" hidden></p><div class="two"><label class="full" id="lOl">סיסמה נוכחית<input type="password" id="lO" autocomplete="current-password"></label><label class="full"><span id="lP1"></span><input type="password" id="lPw"></label><label class="full" id="lP2l">שוב, לאימות<input type="password" id="lPw2" autocomplete="new-password"></label></div></div><div class="act"><button class="org" id="lG">אישור</button></div></form></dialog>
</div>`;
const $=i=>root.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const prs=s=>{const[a,b,c]=s.split('-');return new Date(+a,b-1,+c)};
const D=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return iso(d)};
const addM=(s,m)=>{const d=prs(s),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+m);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
const days=s=>Math.round((prs(s)-prs(D(0)))/864e5),fmt=s=>s?s.split('-').reverse().join('/'):'',num=n=>Number(n).toLocaleString('he-IL');
const ptx=p=>{const d=String(p).replace(/\D/g,''),t=d.length===8?d.replace(/(...)(..)(...)/,'$1-$2-$3'):d.length===7?d.replace(/(..)(...)(..)/,'$1-$2-$3'):p;return t},plate=(p,c='')=>`<span class="pl ${c}"><b>${esc(ptx(p))}</b></span>`;

let S={cars:[],techs:[]},tab='due',q='',old=false,cur=null,F=null,prev=null,busy=false;
const car=i=>S.cars.find(c=>c.id===+i),tec=i=>S.techs.find(t=>t.id===+i),tn=i=>tec(i)?.name||'',carOf=t=>S.cars.find(c=>!c.off&&c.tech===t.id);
const L={test:'טסט',ins:'ביטוח חובה',ins2:'ביטוח מקיף',sv:'טיפול',licD:'רישיון נהיגה',h:'הסמכת עבודה בגובה'};
const dt=n=>n<-1?`באיחור של ${-n} ימים`:n===-1?'באיחור של יום':n===0?'היום':n===1?'מחר':`בעוד ${n} ימים`;
function chk(o,k){
 if(k==='sv'){const a=o.svD?days(o.svD):null,b=o.svK?o.svK-o.km:null;if(a===null&&b===null)return{st:3,s:0,m:'חסר תאריך',x:''};
  const st=(a!==null&&a<0)||(b!==null&&b<0)?0:(a!==null&&a<=30)||(b!==null&&b<=1000)?1:2,byKm=b!==null&&(a===null||(b<0?a>=0||-b>500:b<=1000&&a>30));
  return{st,s:Math.min(a??1e4,b===null?1e4:b/60),m:byKm?(b<0?`עבר ב-${num(-b)} ק"מ`:`עוד ${num(b)} ק"מ`):dt(a),x:[o.svD&&fmt(o.svD),o.svK&&`${num(o.svK)} ק"מ`].filter(Boolean).join(' או ')}}
 if(!o[k])return k==='h'?{st:4,s:1e5,m:'אין',x:''}:{st:3,s:0,m:'חסר תאריך',x:''};
 const n=days(o[k]);return{st:n<0?0:n<=30?1:2,s:n,m:dt(n),x:fmt(o[k])}}
const all=()=>[...S.cars.filter(c=>!c.off).flatMap(c=>['test','ins','ins2','sv'].map(k=>({o:c,c:1,k,...chk(c,k)}))),...S.techs.filter(t=>!t.off).flatMap(t=>['licD','h'].map(k=>({o:t,c:0,k,...chk(t,k)})))].filter(x=>x.st<4).sort((a,b)=>a.s-b.s);
const pill=r=>r.st===4?'<span class="mut">אין</span>':`<span class="st s${r.st}">${esc(r.m)}</span>`;
const cnt=()=>all().filter(x=>x.st<2).length;
const doneL=k=>k==='sv'?'רישום טיפול':k==='test'?'עבר טסט':'חודש';

const V={
 due(){const A=all(),g=(t,r)=>`<h2>${t}</h2><div class="list">${r.length?r.map(x=>`<div class="due"><div>${x.c?plate(x.o.plate):'<b>טכנאי</b>'}</div><div class="k">${L[x.k]}</div><div><button class="open" data-a="${x.c?'car':'tech'}" data-i="${x.o.id}">${esc(x.c?x.o.model:x.o.name)}</button> <small>${x.c?esc(tn(x.o.tech)||'ללא טכנאי'):''}</small></div><div>${pill(x)} <small>${esc(x.x)}</small></div><button data-a="done" data-i="${x.o.id}" data-k="${x.k}">${doneL(x.k)}</button></div>`).join(''):'<div class="empty">אין כלום כאן</div>'}</div>`;
  return g('באיחור',A.filter(x=>x.st===0))+g('ב-30 הימים הקרובים',A.filter(x=>x.st===1))+g('עד 3 חודשים',A.filter(x=>x.st===2&&x.s<=92))+(A.some(x=>x.st===3)?g('חסר תאריך, עוד לא הוזן',A.filter(x=>x.st===3)):'')},
 cars(){const r=S.cars.filter(c=>c.off===old&&(c.plate+c.model+tn(c.tech)).includes(q.replace(/(\d)-(?=\d)/g,'$1').trim()));
  return tools('car','הוספת רכב','מספר, דגם או טכנאי','רכבים שיצאו משימוש')+`<div class="list">${r.length?`<table><thead><tr><th>רכב</th><th>דגם</th><th>טכנאי</th><th>ק"מ</th><th>טסט</th><th>ביטוח חובה</th><th>טיפול</th></tr></thead><tbody>${r.map(c=>`<tr data-a="car" data-i="${c.id}"><td><button class="open" aria-label="פתיחת כרטיס רכב ${c.plate}">${plate(c.plate)}</button></td><td>${esc(c.model)}<br><small class="mut">${c.year||''}</small></td><td data-l="טכנאי">${esc(tn(c.tech))||'<span class="mut">ללא טכנאי</span>'}</td><td data-l='ק"מ'>${num(c.km)}</td>${['test','ins','sv'].map(k=>`<td data-l="${L[k]}">${pill(chk(c,k))}</td>`).join('')}</tr>`).join('')}</tbody></table>`:`<div class="empty">${S.cars.length?'לא נמצאו רכבים':'עוד אין רכבים. מתחילים בכפתור "הוספת רכב"'}</div>`}</div>`},
 techs(){const r=S.techs.filter(t=>t.off===old&&(t.name+t.phone+t.role).includes(q.trim()));
  return tools('tech','הוספת טכנאי','שם או טלפון','טכנאים שסיימו לעבוד')+`<div class="list">${r.length?`<table><thead><tr><th>שם</th><th>טלפון</th><th>רכב</th><th>רישיון נהיגה</th><th>עבודה בגובה</th></tr></thead><tbody>${r.map(t=>{const c=carOf(t);return `<tr data-a="tech" data-i="${t.id}"><td><button class="open">${esc(t.name)}</button><br><small class="mut">${esc(t.role)}</small></td><td data-l="טלפון"><bdi>${esc(t.phone)}</bdi></td><td class="full">${c?plate(c.plate)+` <small class="mut">${esc(c.model)}</small>`:'<span class="mut">ללא רכב</span>'}</td><td data-l="רישיון נהיגה">${pill(chk(t,'licD'))}</td><td data-l="עבודה בגובה">${pill(chk(t,'h'))}</td></tr>`}).join('')}</tbody></table>`:'<div class="empty">לא נמצאו טכנאים</div>'}</div>`}};
const tools=(k,t,ph,o)=>`<div class="bar"><button class="org" data-a="new" data-k="${k}">${t}</button><input id="q" type="search" value="${esc(q)}" placeholder="חיפוש: ${ph}" aria-label="חיפוש"><label class="chk"><input type="checkbox" id="old" ${old?'checked':''}>${o}</label></div>`;

const fact=(a,b)=>`<div><dt>${a}</dt><dd>${esc(b)||'<span class="mut">לא מולא</span>'}</dd></div>`;
const tile=(o,k)=>{const r=chk(o,k);return `<div class="tile"><b>${L[k]}</b>${pill(r)}<small class="mut">${esc(r.x)}</small><button data-a="done" data-i="${o.id}" data-k="${k}">${r.st===4?'הוספת תאריך':doneL(k)}</button></div>`};
const docs=o=>`<h3>מסמכים</h3><div class="row" id="docs">${o.docs.map((d,i)=>`<span class="row docs" style="gap:2px"><button data-a="dopen" data-i="${i}">${esc(d.name)}</button><button class="lnk" data-a="ddel" data-i="${i}" aria-label="הסרת ${esc(d.name)}">הסרה</button></span>`).join('')}<label class="btn row" style="font-size:15px">הוספת צילום או קובץ<input type="file" id="doc" hidden></label></div>`;
const opts=(a,v,none)=>`<option value="0">${none}</option>`+a.map(([i,t])=>`<option value="${i}" ${i===v?'selected':''}>${esc(t)}</option>`).join('');
function carCard(c){$('cT').textContent='כרטיס רכב';
 $('cB').innerHTML=`<div class="top">${plate(c.plate,'big')}<div><b style="font-size:20px">${esc(c.model)}</b><br><span class="mut">${[c.year,esc(c.own)].filter(Boolean).join(', ')}</span></div><button data-a="edit" data-k="car" data-i="${c.id}" style="margin-inline-start:auto">עריכת פרטים</button></div>
 ${c.off?'<p class="st s3">הרכב יצא משימוש</p>':`<div class="two" style="margin-top:16px"><label>הטכנאי שמחזיק ברכב<select id="asg">${opts(S.techs.filter(t=>!t.off).map(t=>[t.id,t.name]),c.tech,'ללא טכנאי')}</select></label><label>ק"מ נוכחי <span class="row" style="flex-wrap:nowrap"><input id="km" inputmode="numeric" value="${c.km}" maxlength="7"><button data-a="km" data-i="${c.id}">עדכון</button></span><small class="mut" style="font-weight:400">עודכן ${fmt(c.kmAt)}</small></label></div>
 <div class="tiles">${['test','sv','ins','ins2'].map(k=>tile(c,k)).join('')}</div>`}
 ${c.note?`<h3>הערות</h3><div>${esc(c.note)}</div>`:''}
 <div class="row" style="justify-content:space-between;margin-top:18px"><h3 style="margin:0">מה נעשה ברכב</h3>${c.off?'':`<button data-a="done" data-i="${c.id}" data-k="fix">רישום תיקון</button>`}</div>
 <ul class="log">${c.log.map(l=>`<li><b>${esc(l.t)}</b> ${fmt(l.d)}${l.km?`, ${num(l.km)} ק"מ`:''}${l.by?', '+esc(l.by):''}${l.cost?`, ${num(l.cost)} ₪`:''}${l.n?`<br><span class="mut">${esc(l.n)}</span>`:''}</li>`).join('')||'<li class="mut">עדיין לא נרשם כלום</li>'}</ul>
 <h3>מי החזיק ברכב</h3><ul class="log">${c.hist.map(h=>`<li>${esc(tn(h.t))} <span class="mut">${h.to?`${fmt(h.from)} עד ${fmt(h.to)}`:`מ-${fmt(h.from)} ועד היום`}</span></li>`).join('')||'<li class="mut">אף אחד עדיין</li>'}</ul>
 ${docs(c)}<p style="margin-bottom:0"><button class="lnk" data-a="off" data-i="${c.id}">${c.off?'החזרה לשימוש':'הרכב יצא משימוש'}</button></p>`}
function techCard(t){const c=carOf(t);$('cT').textContent='כרטיס טכנאי';
 $('cB').innerHTML=`<div class="top"><div><b style="font-size:24px">${esc(t.name)}</b><br><span class="mut">${esc(t.role)}</span></div><div class="row" style="margin-inline-start:auto">${t.off?'':`<button class="pri" data-a="share" data-i="${t.id}">שליחת פרטים</button>`}<button data-a="edit" data-k="tech" data-i="${t.id}">עריכת פרטים</button></div></div>
 ${t.off?'<p class="st s3">סיים לעבוד</p>':''}
 <dl class="facts">${fact('תעודת זהות',t.tz)}${fact('טלפון',t.phone)}${fact('מייל',t.mail)}${fact('כתובת',t.addr)}${fact('תאריך לידה',fmt(t.birth))}${fact('תחילת עבודה',fmt(t.start))}${fact('איש קשר לחירום',[t.em,t.emp].filter(Boolean).join(', '))}${fact('דרגת רישיון',t.lic)}${fact('מידת חולצה / נעליים',[t.size,t.shoe].filter(Boolean).join(' / '))}</dl>
 ${t.note?`<h3>הערות</h3><div>${esc(t.note)}</div>`:''}
 ${t.off?'':`<h3>רכב</h3><div class="row">${c?`${plate(c.plate)}<button data-a="car" data-i="${c.id}">לכרטיס הרכב</button>`:''}<select id="asgT" aria-label="החלפת רכב" style="flex:1 1 220px">${opts(S.cars.filter(x=>!x.off).map(x=>[x.id,`${ptx(x.plate)} ${x.model}${x.tech&&x.tech!==t.id?` (אצל ${tn(x.tech)})`:''}`]),c?.id,'ללא רכב')}</select></div>
 <h3>תוקף</h3><div class="tiles" style="margin:0">${tile(t,'licD')}${tile(t,'h')}</div>`}
 ${docs(t)}<p style="margin-bottom:0"><button class="lnk" data-a="offT" data-i="${t.id}">${t.off?'חזרה לעבודה':'הטכנאי סיים לעבוד'}</button></p>`}

/* שליחת פרטי טכנאי */
const dg=v=>String(v||'').replace(/\D/g,''),SF=[['name','שם',t=>t.name],['tz','ת.ז',t=>t.tz],['plate','מס רכב',t=>carOf(t)?.plate],['phone','נייד',t=>dg(t.phone)],['model','סוג רכב',t=>carOf(t)?.model],['role','תפקיד',t=>t.role],['lic','דרגת רישיון',t=>t.lic],['licD','תוקף רישיון',t=>fmt(t.licD)],['h','עבודה בגובה עד',t=>fmt(t.h)],['mail','מייל',t=>t.mail]];
let sf=['name','tz','plate','phone'],sp=[];
function shTxt(){$('sX').value=sp.map(i=>SF.filter(f=>sf.includes(f[0])&&f[2](tec(i))).map(f=>(f[0]==='name'?'':f[1]+' ')+f[2](tec(i))).join('\n')).join('\n\n');shUrl()}
const PC=!/Android|iPhone|iPad|iPod/.test(navigator.userAgent)&&!(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
if(PC)$('sW').removeAttribute('target');$('sN').hidden=!PC;
function shUrl(){const x=encodeURIComponent($('sX').value),w='https://wa.me/?text='+x;$('sW').href=PC?'whatsapp://send?text='+x:w;$('sV').href=w}
function share(id){sp=[id];const ck=(p,v,l,on)=>`<label><input type="checkbox" id="${p}${v}" value="${v}" ${on?'checked':''}>${esc(l)}</label>`;
 $('sF').innerHTML=SF.map(f=>ck('sf_',f[0],f[1],sf.includes(f[0]))).join('');$('sP').innerHTML=S.techs.filter(t=>!t.off).map(t=>ck('sp_',t.id,t.name,t.id===id)).join('');shTxt();$('sh').showModal();$('sh').scrollTop=0}
$('sh').addEventListener('change',e=>{if(e.target.type!=='checkbox')return;const v=p=>[...$(p).querySelectorAll(':checked')].map(x=>x.value);sf=v('sF');sp=v('sP').map(Number);shTxt()});
$('sX').addEventListener('input',shUrl);
async function copy(){try{await navigator.clipboard.writeText($('sX').value);say('הועתק, אפשר להדביק בוואטסאפ',false)}catch{$('sX').focus();$('sX').select();say('ההעתקה נחסמה. הטקסט מסומן, אפשר להעתיק ידנית',false)}}
/* טפסים: [שם, כותרת, סוג, חובה] */
const FT={car:[['הרכב',[['plate','מספר רכב','num',1],['model','יצרן ודגם','text',1],['year','שנת ייצור','num'],['own','בעלות',['בבעלות החברה','ליסינג','השכרה']],['tech','טכנאי','tech'],['km','ק"מ נוכחי','num']]],['תאריכים',[['test','טסט בתוקף עד','date'],['ins','ביטוח חובה עד','date'],['ins2','ביטוח מקיף עד','date']]],['טיפולים, לפי מה שמגיע קודם',[['svD','הטיפול הבא בתאריך','date'],['svK','הטיפול הבא בק"מ','num'],['evM','כל כמה חודשים','num'],['evK','כל כמה ק"מ','num']]],['',[['note','הערות','area']]]],
tech:[['פרטים אישיים',[['name','שם מלא','text',1],['tz','תעודת זהות','num'],['phone','טלפון','tel',1],['role','תפקיד',['טכנאי','טכנאי בכיר','מתלמד','משרד']],['mail','מייל','email'],['addr','כתובת','text'],['birth','תאריך לידה','date'],['start','תחילת עבודה','date'],['size','מידת חולצה','text'],['shoe','מידת נעליים','num']]],['איש קשר לחירום',[['em','שם','text'],['emp','טלפון','tel']]],['רישיון והסמכות',[['lic','דרגת רישיון',['B','C1','C','A','אין']],['licD','רישיון נהיגה עד','date'],['h','הסמכת עבודה בגובה עד','date']]],['',[['note','הערות','area']]]]};
const NUM=['year','km','svK','evM','evK','tech'];
const fld=([k,l,t],v)=>`<label class="${t==='area'?'full':''}">${l}${Array.isArray(t)?`<select id="f_${k}">${(t.includes(v)?t:[v,...t]).map(o=>`<option ${o===v?'selected':''}>${esc(o)}</option>`).join('')}</select>`:t==='tech'?`<select id="f_${k}">${opts(S.techs.filter(x=>!x.off).map(x=>[x.id,x.name]),v,'ללא טכנאי')}</select>`:t==='area'?`<textarea id="f_${k}" rows="2">${esc(v)}</textarea>`:`<input id="f_${k}" type="${t==='num'?'text':t}" ${t==='num'?'inputmode="numeric"':''} value="${esc(v)}">`}</label>`;
const sets=(a,o)=>'<p class="err" id="fE" role="alert" hidden></p>'+a.map(([h,fs])=>`<fieldset>${h?`<legend>${h}</legend>`:''}<div class="two">${fs.map(x=>fld(x,o[x[0]]??'')).join('')}</div></fieldset>`).join('');
function form(kind,id,k,vals){F={kind,id,k};let t,h,o;
 if(kind==='done'){const isC=k in{test:1,ins:1,ins2:1,sv:1,fix:1};o=isC?car(id):tec(id);const today=D(0);
  t=(k==='fix'?'רישום תיקון':k==='sv'?'רישום טיפול':'חידוש '+L[k])+(isC?` ${ptx(o.plate)}`:` ${o.name}`);
  const base=k!=='fix'&&k!=='sv'&&o[k]&&days(o[k])>0?o[k]:today,v={d:today,km:isC?o.km:'',by:'',cost:'',n:'',nd:k==='sv'?addM(today,o.evM||12):addM(base,k==='licD'?60:k==='h'?24:12),nk:isC?o.km+(o.evK||15000):''};
  const a=[['d','תאריך ביצוע','date',1]];if(k==='sv'||k==='fix')a.push(['km','ק"מ ברכב','num'],['by','מוסך','text']);if(isC)a.push(['cost','עלות בש"ח','num'],['n','מה נעשה, הערות','area']);
  h=sets([['מה בוצע',a],...(k==='fix'?[]:[['הפעם הבאה, מתמלא לבד ואפשר לשנות',k==='sv'?[['nd','בתאריך','date'],['nk','או בק"מ','num']]:[['nd','בתוקף עד','date']]]])],v)}
 else{o=id?(kind==='car'?car(id):tec(id)):kind==='car'?{own:'בבעלות החברה',evK:15000,evM:12}:{role:'טכנאי',lic:'B',tz:''};
  t=id?'עריכת '+(kind==='car'?'רכב':'פרטי טכנאי'):kind==='car'?'רכב חדש':'טכנאי חדש';if(!id&&kind==='tech')t='טכנאי חדש';h=sets(FT[kind],o)+(!id&&kind==='tech'?'<p class="mut">קוד הכניסה האישי לאפליקציה נפתח בנפרד, במלאי.</p>':'')}
 $('fT').textContent=t;$('fB').innerHTML=h;if(vals)for(const[i,x]of Object.entries(vals))if($(i))$(i).value=x;if(!$('fd').open)$('fd').showModal();$('fd').scrollTop=0}
const g=k=>$('f_'+k)?.value.trim()??'',gn=k=>+g(k).replace(/\D/g,'')||0;
function bad(k,m){$('fE').textContent=m;$('fE').hidden=false;$('fd').scrollTop=0;$('f_'+k)?.focus()}
function assign(c,t){if(c.tech===t)return'';const end=x=>{const h=x.hist.find(h=>!h.to);if(h)h.to=D(0);x.tech=0};let m='';const o=t&&S.cars.find(x=>x!==c&&x.tech===t&&!x.off);if(o){end(o);m=`, ורכב ${ptx(o.plate)} נשאר ללא טכנאי`}
 end(c);if(t){c.tech=t;c.hist.unshift({t,from:D(0),to:''})}return m}
const mark=()=>prev=JSON.stringify(S);
/* שמירה בשרת: שולחים רק את הרשומות שהשתנו. לא מצליח = חוזרים למצב הקודם */
const same=(a,b)=>JSON.stringify({...a,ver:0})===JSON.stringify({...b,ver:0});
function diff(a,b){return['cars','techs'].flatMap(k=>[...b[k].filter(o=>{const p=a[k].find(x=>x.id===o.id);return!p||!same(p,o)}).map(o=>({k,o})),...a[k].filter(p=>!b[k].some(o=>o.id===p.id)).map(o=>({k,o,del:true}))])}
const setBusy=v=>{busy=v;$('fl').classList.toggle('busy',v);$('fS').textContent=v?'שומר…':'שמירה'};
async function A(action,body){try{return await api(action,{...body,token:tok()})}catch(e){if(e.message==='FLEET_LOCKED'){setTok('');lock('צריך להקליד שוב את הסיסמה');throw new Error('הכניסה למסך פגה. אחרי הסיסמה צריך לשמור שוב')}throw e instanceof SyntaxError||e instanceof TypeError?new Error('אין חיבור לשרת, אפשר לנסות שוב'):e}}
async function commit(msg,undo=true){const was=JSON.parse(prev),ch=diff(was,S);if(!ch.length){prev=null;draw();return true}
 setBusy(true);say('שומר…',false,true);
 try{for(const x of await A('fleetPut',{ch})){const o=S[x.k].find(o=>o.id===x.id);if(o)o.ver=x.ver}
  if(!undo)prev=null;draw();say(msg,undo);return true}
 catch(e){S=was;prev=null;if(/בינתיים/.test(e.message))try{S=await A('fleetGet')}catch(_){}draw();
  if($('fd').open){$('fE').textContent='לא נשמר: '+e.message;$('fE').hidden=false;$('fd').scrollTop=0;hideT()}else say('לא נשמר: '+e.message,false);return false}
 finally{setBusy(false)}}
function undo(){const t=JSON.parse(prev);for(const k of['cars','techs'])for(const o of t[k])o.ver=S[k].find(x=>x.id===o.id)?.ver||0;mark();S=t;return commit('הפעולה בוטלה',false)}
const hideT=()=>{const t=$('toast');if(t.matches(':popover-open'))t.hidePopover()};
function say(m,u=true,stay=false){$('tM').textContent=m;$('toast').lastElementChild.hidden=!u;const t=$('toast');if(t.matches(':popover-open'))t.hidePopover();($('card').open?$('card'):$('fl')).append(t);t.showPopover();clearTimeout(say.t);if(!stay)say.t=setTimeout(()=>t.matches(':popover-open')&&t.hidePopover(),7000)}
function draw(){badge(cnt());const n=cnt();$('n-due').textContent=`תזכורות (${n})`;for(const k of['due','cars','techs'])$('n-'+k).setAttribute('aria-pressed',k===tab);$('main').innerHTML=V[tab]();
 if(cur){const o=cur[0]==='car'?car(cur[1]):tec(cur[1]);if(o){(cur[0]==='car'?carCard:techCard)(o);if(!$('card').open)$('card').showModal()}else{cur=null;$('card').close()}}}
$('f').addEventListener('submit',async e=>{e.preventDefault();if(busy)return;$('fE').hidden=true;const keep={tab,q,old,cur};const{kind,id,k}=F;let msg;
 if(kind==='done'){if(!g('d'))return bad('d','חסר תאריך ביצוע');if(k!=='fix'&&!g('nd')&&!gn('nk'))return bad('nd','חסר התאריך הבא');mark();const isC=k in{test:1,ins:1,ins2:1,sv:1,fix:1},o=isC?car(id):tec(id);
  if(isC){o.log.unshift({d:g('d'),t:k==='fix'?'תיקון':L[k],km:gn('km')||'',by:g('by'),cost:gn('cost')||'',n:g('n')});o.log.sort((a,b)=>a.d<b.d?1:-1);if(gn('km')>o.km){o.km=gn('km');o.kmAt=g('d')}}
  if(k==='sv'){o.svD=g('nd');o.svK=gn('nk')}else if(k!=='fix')o[k]=g('nd');msg=k==='fix'?'התיקון נרשם':`${L[k]} נרשם. הבא: ${fmt(g('nd'))||num(gn('nk'))+' ק"מ'}`}
 else{for(const[,fs]of FT[kind])for(const[n,l,,r]of fs)if(r&&!g(n))return bad(n,'חסר: '+l);
  if(kind==='tech'){const z=g('tz').replace(/\D/g,'');if(g('tz')&&(z.length<8||z.length>9))return bad('tz','תעודת זהות צריכה 9 ספרות')}
  if(kind==='car'){const p=g('plate').replace(/\D/g,'');if(p.length<7||p.length>8)return bad('plate','מספר רכב צריך 7 או 8 ספרות');if(S.cars.some(c=>c.plate===p&&c.id!==id))return bad('plate','הרכב הזה כבר קיים')}
  mark();const A=kind==='car'?S.cars:S.techs;let o=id?A.find(x=>x.id===id):null;
  if(!o){o={id:Math.max(0,...A.map(x=>x.id))+1,ver:0,docs:[],off:false,...(kind==='car'?{tech:0,kmAt:D(0),log:[],hist:[]}:{})};A.push(o)}
  let x='';for(const[,fs]of FT[kind])for(const[n]of fs){if(n==='tech'){x=assign(o,gn(n));continue}if(n==='km'&&o.km!==gn(n))o.kmAt=D(0);o[n]=n==='plate'?dg(g(n)):n==='tz'?dg(g(n))&&dg(g(n)).padStart(9,'0'):NUM.includes(n)?gn(n):g(n)}
  msg=(id?'השינויים נשמרו':kind==='car'?'הרכב נוסף':'הטכנאי נוסף')+x;if(!id){old=false;q='';tab=kind==='car'?'cars':'techs'}cur=[kind,o.id]}
 if(await commit(msg)){F=null;$('fd').close();draw();if($('card').open)say(msg,!!prev)}else{({tab,q,old,cur}=keep);draw()}});
root.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||busy)return;const{a,i,k}=b.dataset,n=+i;
 if(a==='tab'){tab=i;q='';old=false;draw()}
 else if(a==='car'||a==='tech'){cur=[a,n];draw();$('card').scrollTop=0}
 else if(a==='close')$('card').close();else if(a==='fclose')$('fd').close();
 else if(a==='share')share(n);else if(a==='copy')copy();else if(a==='sclose')$('sh').close();else if(a==='new')form(k);else if(a==='edit')form(k,n);else if(a==='done')form('done',n,k);
 else if(a==='km'){const v=+$('km').value.replace(/\D/g,''),c=car(n);if(!v)return;if(v<c.km)return say('המספר נמוך מהק"מ הקודם. לתיקון: עריכת פרטים',false);mark();c.km=v;c.kmAt=D(0);commit('הק"מ עודכן')}
 else if(a==='off'){mark();const c=car(n);if(!c.off)assign(c,0);c.off=!c.off;commit(c.off?'הרכב יצא משימוש. ההיסטוריה נשמרת':'הרכב חזר לשימוש')}
 else if(a==='offT'){mark();const t=tec(n),c=carOf(t);if(!t.off&&c)assign(c,0);t.off=!t.off;commit(t.off?'הטכנאי הועבר לרשימת מי שסיים'+(c?', והרכב התפנה':''):'הטכנאי חזר לרשימה')}
 else if(a==='undo'&&prev)undo();else if(a==='dopen')docOpen(n);else if(a==='ddel'){mark();rec().docs.splice(n,1);commit('המסמך הוסר מהכרטיס')}else if(a==='lock')lock('');else if(a==='pw')passForm();else if(a==='lclose')$('lk').close()});
const rec=()=>(cur[0]==='car'?car:tec)(cur[1]);
async function docOpen(i){const d=rec().docs[i];setBusy(true);say('פותח…',false,true);try{const r=await A('fleetDocOpen',{id:d.id});b64dl(r.name,r.mime,r.b64);say('המסמך ירד למכשיר',false)}catch(e){say('לא נפתח: '+e.message,false)}finally{setBusy(false)}}
async function shrink(f){if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size<1.5e6)return f;try{const b=await createImageBitmap(f),k=Math.min(1,2200/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);const o=await new Promise(r=>c.toBlob(r,'image/jpeg',.88));return o?new File([o],f.name.replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'}):f}catch(e){return f}}
async function docAdd(f0){const o=rec();setBusy(true);say('מעלה את המסמך…',false,true);try{const f=await shrink(f0);if(f.size>2e7)throw new Error('הקובץ גדול מ-20MB');
 const b64=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(new Error('הקובץ לא נקרא'));r.readAsDataURL(f)});
 const d=await A('fleetDoc',{name:f.name,mime:f.type,b64});mark();o.docs.push(d);await commit('המסמך נשמר')}catch(e){say('ההעלאה נכשלה: '+e.message,false)}finally{setBusy(false)}}
root.addEventListener('change',e=>{const x=e.target;if(busy)return;
 if(x.id==='old'){old=x.checked;draw()}
 if(x.id==='asg'){mark();const m=assign(car(cur[1]),+x.value);commit((+x.value?'הרכב עבר אל '+tn(x.value):'הרכב ללא טכנאי')+m)}
 if(x.id==='asgT'){mark();const t=tec(cur[1]);let m='';if(+x.value)m=assign(car(x.value),t.id);else assign(carOf(t),0);commit('הרכב עודכן'+m)}
 if(x.id==='doc'&&x.files[0])docAdd(x.files[0])});
root.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;const p=e.target.selectionStart;draw();$('q').focus();$('q').setSelectionRange(p,p)}});
$('card').addEventListener('close',()=>{cur=null;const t=$('toast');if(t.parentNode===$('card'))$('fl').append(t)});$('fd').addEventListener('close',()=>{F=null});

/* סיסמת המסך. הכניסה נשמרת רק בחלון הזה, עד 6 שעות בלי שימוש */
function tok(){try{return sessionStorage.getItem('flT')||''}catch(e){return tok.v||''}}
function setTok(v){tok.v=v;try{v?sessionStorage.setItem('flT',v):sessionStorage.removeItem('flT')}catch(e){}}
let mode='';
function lkShow(m,note){mode=m;$('lT').textContent=m==='set'?'בחירת סיסמה למסך':m==='change'?'שינוי סיסמה':'כניסה לרכבים וטכנאים';
 $('lN').textContent=m==='set'?'במסך הזה יש פרטים אישיים ותעודות זהות, ולכן יש לו סיסמה משלו. לפחות 8 תווים. מוסרים אותה רק למי שצריך לראות את הפרטים.':note||(m==='change'?'אחרי השינוי כולם ייכנסו עם הסיסמה החדשה.':'');
 $('lOl').hidden=m!=='change';$('lP2l').hidden=m==='in';$('lP1').textContent=m==='change'?'סיסמה חדשה':'סיסמה';$('lPw').autocomplete=m==='in'?'current-password':'new-password';for(const i of['lO','lPw','lPw2'])$(i).value='';$('lE').hidden=true;if(!$('lk').open)$('lk').showModal();$(m==='change'?'lO':'lPw').focus()}
const lockView=()=>{if(!S.cars.length&&!S.techs.length)$('main').innerHTML='<div class="list empty"><p>המסך נעול.</p><button class="pri" data-a="lock">כניסה עם סיסמה</button></div>'};
async function lock(note){lockView();try{const r=await api('fleetOpen');lkShow(r.setup?'set':'in',note)}catch(e){$('main').innerHTML='<div class="list empty"><p class="err"></p><button data-a="lock">ניסיון נוסף</button></div>';$('main').querySelector('p').textContent='לא הצלחתי לטעון: '+e.message}}
const passForm=()=>lkShow('change');
$('lf').addEventListener('submit',async e=>{e.preventDefault();if($('lG').disabled)return;const p=$('lPw').value,er=m=>{$('lE').textContent=m;$('lE').hidden=false};
 if(mode!=='in'){if(p.length<8)return er('הסיסמה צריכה לפחות 8 תווים');if(p!==$('lPw2').value)return er('שתי הסיסמאות לא זהות')}
 $('lG').disabled=true;$('lG').textContent='רגע…';
 try{if(mode==='change')await A('fleetPass',{old:$('lO').value,pass:p});const r=await api('fleetOpen',{pass:p,set:mode==='set'});setTok(r.token);$('lk').close();for(const i of['lO','lPw','lPw2'])$(i).value='';if(mode==='change')say('הסיסמה הוחלפה',false);else if(!$('fd').open)await load()}
 catch(e){er(e.message)}finally{$('lG').disabled=false;$('lG').textContent='אישור'}});
async function load(){if(!S.cars.length&&!S.techs.length)$('main').innerHTML='<p class="mut">טוען…</p>';try{S=await A('fleetGet');draw()}catch(e){if(tok()){$('main').innerHTML='<div class="list empty"><p class="err"></p><button data-a="lock">ניסיון נוסף</button></div>';$('main').querySelector('p').textContent='לא הצלחתי לטעון: '+e.message}}}
tok()?load():lock('');
};
