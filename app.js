{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dk=(d=new Date())=>{const z=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())};
const addDays=(k,n)=>{const [y,m,d]=k.split("-").map(Number);return dk(new Date(y,m-1,d+n))};
const TODAY=()=>dk();
const pick=a=>a[Math.floor(Math.random()*a.length)];
const ddmm=k=>k.slice(8)+"."+k.slice(5,7);
const XTRA=typeof EXTRA!=="undefined"?EXTRA:[];

/* ---------- состояние ---------- */
const KEY="prokachka-v1";
const MODES=[["endless","Задачи"],["gambits","Гамбиты и ловушки"],["endgame","Эндшпиль"],["cpu","Партия с компьютером"],["coords","Координаты"],["classic","Классика матов"]];
/* Старые ключи (цели, XP, дота, задачи...) не удаляются: fix() только добавляет недостающее, остальное остаётся как есть */
const blank=()=>({days:{},solved:{},pz:0,mode:{chess:"endless"},diff:"mix",best:{},life:{days:{},weights:[],weeks:{},saved:0},updated:0});
const fix=o=>{const r=Object.assign(blank(),o);r.mode=Object.assign(blank().mode,o.mode||{});r.best=Object.assign(blank().best,o.best||{});r.life=Object.assign(blank().life,o.life||{});return r};
let S=blank();
try{const l=localStorage.getItem(KEY);if(l)S=fix(JSON.parse(l))}catch(e){}
const tidy=()=>{const L=S.life=S.life&&typeof S.life==="object"?S.life:{};if(!L.days||typeof L.days!=="object"||Array.isArray(L.days))L.days={};if(!Array.isArray(L.weights))L.weights=[];L.weights=L.weights.filter(x=>x&&typeof x.d==="string"&&+x.kg>0);if(!L.weeks||typeof L.weeks!=="object"||Array.isArray(L.weeks))L.weeks={};L.saved=+L.saved||0;if(!L.goals||typeof L.goals!=="object"||Array.isArray(L.goals))L.goals={};if(!Array.isArray(L.savedLog))L.savedLog=[];L.savedLog=L.savedLog.filter(x=>x&&typeof x.d==="string"&&isFinite(x.v));if(!L.savedLog.length&&L.saved>0)L.savedLog.push({d:TODAY(),v:L.saved});if(!L.focus||typeof L.focus!=="object"||!(L.focus.dur>0))L.focus=null;
  const J=S.jp=S.jp&&typeof S.jp==="object"&&!Array.isArray(S.jp)?S.jp:{};if(!J.cards||typeof J.cards!=="object"||Array.isArray(J.cards))J.cards={};J.newPerDay=+J.newPerDay>0?Math.min(100,Math.round(+J.newPerDay)):10;if(!J.decks||typeof J.decks!=="object")J.decks={"n5-vocab":true,"n5-kanji":true};if(J.dir!=="ru-jp")J.dir="jp-ru";if(!J.log||typeof J.log!=="object"||Array.isArray(J.log))J.log={};
  if(!J.course||typeof J.course!=="object"||Array.isArray(J.course))J.course={};if(!J.course.done||typeof J.course.done!=="object"||Array.isArray(J.course.done))J.course.done={};J.course.cur=String(J.course.cur||"");if(!["course","review","dict"].includes(J.view))J.view="course";if(typeof J.furi!=="boolean")J.furi=true;
  if(!S.days||typeof S.days!=="object")S.days={};if(!S.solved||typeof S.solved!=="object")S.solved={};if(!S.best||typeof S.best!=="object")S.best={};if(!S.mode||typeof S.mode!=="object")S.mode={};if(!MODES.some(m=>m[0]===S.mode.chess))S.mode.chess="endless"};tidy();
const day=()=>{const k=TODAY(),d=S.days[k]||(S.days[k]={chess:0});d.chess=d.chess||0;return d};
let dbRef=null,saveT=null,writing=false,again=false;
function save(){S.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(dbRef){clearTimeout(saveT);saveT=setTimeout(push,1200)}if(window.TGS){clearTimeout(saveT);saveT=setTimeout(()=>TGS.push(),1500)}}
async function push(){if(!dbRef)return;if(writing){again=true;return}writing=true;
  try{await dbRef.set({state:JSON.stringify(S)});$("#sync").textContent="Сохранено в аккаунте"}catch(e){$("#sync").textContent="Сохраняю только в этом браузере"}
  writing=false;if(again){again=false;push()}}

/* ---------- уведомления ---------- */
let toastT;
function toast(html){const t=$("#toast");t.innerHTML=html;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),1800)}
/* очков больше нет: вызовы остались в шахматном коде, теперь это просто сохранение */
function gain(){save()}

/* ---------- навигация ---------- */
const NAV=[["life","Жизнь","生活"],["jp","Японский","日本語"],["chess","Шахматы","チェス"]];
const VIEWS=NAV.map(n=>n[0]);
const OLD={skills:"chess",path:"life",today:"life",tasks:"life",journal:"life",dota:"life"};
const navHtml=NAV.map(([k,n,j])=>`<a href="#${k}" data-v="${k}"><span class="nk" aria-hidden="true">${j}</span><span class="nl">${n}</span></a>`).join("");
$("#snav").innerHTML=navHtml;$("#tabbar").innerHTML=navHtml;
function route(){let v=location.hash.slice(1);const sh=$("#sheet");if(sh)sh.hidden=true;const lwk=v==="life-week";if(lwk)v="life";
  if(OLD[v]){location.replace("#"+OLD[v]);return}
  if(!VIEWS.includes(v))v="life";
  VIEWS.forEach(x=>$("#v-"+x).hidden=x!==v);
  $$(".snav a,.tabbar a").forEach(a=>a.dataset.v===v?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  ({life:renderLife,jp:renderJp,chess:renderChess})[v]();lwk?$("#lifeWeek").scrollIntoView():window.scrollTo(0,0);fzBoot()}
addEventListener("hashchange",route);

/* ---------- доска ---------- */
const GL={k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"};
const sqName=i=>"abcdefgh"[i%8]+(8-Math.floor(i/8)),sqIdx=s=>(8-+s[1])*8+"abcdefgh".indexOf(s[0]);
function makeBoard(root,msgEl,onSolved,onWrong){let B=[],turn="w",sel=null,node={},last=[],locked=false,hinted=false,flip=false,pz=null;
  const msg=(t,c)=>{msgEl.textContent=t;msgEl.className="msg "+(c||"")};
  function load(p){pz=p;const [pl,t]=p.fen.split(" ");B=[];pl.split("/").forEach(r=>{for(const ch of r){if(/\d/.test(ch))for(let j=0;j<+ch;j++)B.push(null);else B.push(ch)}});
    turn=t;flip=t==="b";sel=null;node=p.t;last=[];locked=false;hinted=false;msg("");draw()}
  function draw(){if(!pz)return;let h="";
    for(let r=0;r<8;r++)for(let c=0;c<8;c++){const i=flip?(7-r)*8+(7-c):r*8+c,p=B[i],light=(Math.floor(i/8)+i%8)%2===0,nm=sqName(i);
      const cls=["sq",light?"l":"d",sel===i?"sel":"",last.includes(i)?"last":"",hinted&&sel===null&&Object.keys(node).some(m=>sqIdx(m.slice(0,2))===i)?"hint":""].join(" ");
      const lab=(c===0?`<span class="co" style="top:1px;bottom:auto">${nm[1]}</span>`:"")+(r===7?`<span class="co" style="left:auto;right:3px">${nm[0]}</span>`:"");
      h+=`<button class="${cls}" data-i="${i}" aria-label="${nm}${p?" "+p:""}">${p?`<span class="${p===p.toUpperCase()?"pw":"pb"}">${GL[p.toLowerCase()]}</span>`:""}${lab}</button>`}
    root.innerHTML=h}
  const own=p=>p&&(turn==="w"?p===p.toUpperCase():p===p.toLowerCase());
  function mv(u){const f=sqIdx(u.slice(0,2)),t=sqIdx(u.slice(2,4));B[t]=B[f];B[f]=null;last=[f,t];
    if(u.length>4)B[t]=turn==="w"?u[4].toUpperCase():u[4];else if(B[t]&&B[t].toLowerCase()==="p"&&(t<8||t>55))B[t]=turn==="w"?"Q":"q";turn=turn==="w"?"b":"w"}
  const depth=n=>{const v=Object.values(n)[0];return v===null?1:1+depth(v.n)};
  root.addEventListener("click",e=>{const b=e.target.closest(".sq");if(!b||locked||!pz)return;const i=+b.dataset.i;
    if(own(B[i])){sel=i;draw();return}if(sel===null)return;const u=sqName(sel)+sqName(i);sel=null;
    const key=Object.keys(node).find(k=>k.slice(0,4)===u);
    if(key!==undefined){mv(key);const sub=node[key];
      if(sub===null){locked=true;draw();msg("Мат! Отлично.","good");onSolved&&onSolved(pz,hinted)}
      else{locked=true;draw();msg("Сильно! Соперник отвечает…","good");
        setTimeout(()=>{mv(sub.r);node=sub.n;locked=false;const left=depth(node);msg(`Соперник сыграл ${sub.r.slice(0,2)}–${sub.r.slice(2,4)}. Теперь мат в ${left} ${left===1?"ход":"хода"}.`,"good");draw()},700)}}
    else{draw();msg("Не то. Проверь все шахи, взятия и куда может уйти король.","bad");onWrong&&onWrong();root.classList.remove("shake");void root.offsetWidth;root.classList.add("shake")}});
  return{load,draw,hint(){hinted=true;sel=null;draw();msg("Подсвечена фигура, которой нужно ходить.")},reset(){pz&&load(pz)}}}
const sideTxt=p=>p.fen.split(" ")[1]==="w"?"белых":"чёрных";
const mateTxt=m=>m===1?"мат в 1 ход":m===2?"мат в 2 хода":"мат в 3 хода";

/* ---------- шахматы ---------- */
let run={streak:0};
function renderChess(){const box=$("#chessBox");run={streak:0};
  box.innerHTML=`<div class="trainhead"><div class="seg" id="modeSeg" role="group" aria-label="Режим">${MODES.map(([m,n])=>`<button data-m="${m}" aria-pressed="${S.mode.chess===m}">${n}</button>`).join("")}</div><span class="streak" id="streak"></span></div><div id="trainer" class="card"></div>`;
  $("#modeSeg").onclick=e=>{const b=e.target.closest("button");if(!b)return;S.mode.chess=b.dataset.m;save();renderChess()};
  ({endless:trChess,classic:trClassic,gambits:trGambits,endgame:trEndgame,cpu:trCpu,coords:trCoords})[S.mode.chess]($("#trainer"))}
function setStreak(ok){run.streak=ok?run.streak+1:0;const s=$("#streak");if(s)s.textContent=run.streak>1?`серия ${run.streak}`:""}

/* шахматы: бесконечно */
const POOL=[...LEVELS,...XTRA,...PZ];
function trChess(el){const d=S.diff,pool=POOL.filter(p=>d==="mix"||p.m===+d),p=pick(pool);
  el.innerHTML=`<div class="cols bcols"><div class="boardwrap"><div class="board" id="tBoard" aria-label="Тренировочная доска"></div></div>
  <div><div class="seg" id="diffSeg">${[["1","Мат в 1"],["2","Мат в 2"],["3","Мат в 3"],["mix","Микс"]].map(([v,n])=>`<button data-d="${v}" aria-pressed="${d===v}">${n}</button>`).join("")}</div>
  <h2 style="margin:16px 0 6px;font-size:24px">${mateTxt(p.m)[0].toUpperCase()+mateTxt(p.m).slice(1)}</h2><p>Ход ${sideTxt(p)}.</p>
  <p class="msg" id="tMsg" aria-live="polite"></p><div class="row"><button class="btn ghost" id="tHint">Подсказка</button><button class="btn go" id="tNext">Следующая</button></div>
  <p class="note" style="margin-top:14px">В базе ${POOL.length} задач, все решения проверены движком.</p></div></div>`;
  $("#diffSeg").onclick=e=>{const b=e.target.closest("button");if(!b)return;S.diff=b.dataset.d;save();trChess(el)};
  let failed=false;const bd=makeBoard($("#tBoard"),$("#tMsg"),(pz,h)=>{day().chess++;if(!h&&!failed){gain("chess",pz.m*10);setStreak(true)}else{gain("chess",2)}},()=>{failed=true;setStreak(false)});
  bd.load(p);$("#tHint").onclick=()=>bd.hint();$("#tNext").onclick=()=>trChess(el)}
/* шахматы: классика */
function trClassic(el){el.innerHTML=`<div class="cols bcols"><div class="boardwrap"><div class="board" id="cBoard"></div></div>
  <div><span class="pill" id="pzType"></span><h2 id="pzName" style="margin:12px 0 6px;font-size:22px"></h2><p id="pzTask"></p><p class="msg" id="pzMsg" aria-live="polite"></p>
  <div class="row"><button class="btn ghost" id="pzHint">Подсказка</button><button class="btn ghost" id="pzReset">Заново</button><button class="btn go" id="pzNext">Следующая</button></div>
  <h3 style="margin:18px 0 10px">Все классические маты <span class="note" id="pzCount"></span></h3><div class="plist" id="plist"></div>
  <p class="note" style="margin-top:14px">Дальше: бесплатные задачи на <a href="https://lichess.org/training">lichess.org/training</a>.</p></div></div>`;
  const bd=makeBoard($("#cBoard"),$("#pzMsg"),p=>{const k=TODAY();if(S.solved[p.n]!==k){S.solved[p.n]=k;day().chess++;gain("chess",p.m*8)}plist()});
  const load=i=>{S.pz=(i+PZ.length)%PZ.length;const p=PZ[S.pz];$("#pzType").textContent=mateTxt(p.m);$("#pzName").textContent=(S.pz+1)+". "+p.n;$("#pzTask").textContent=`Ход ${sideTxt(p)}.`;bd.load(p);plist();save()};
  const plist=()=>{$("#pzCount").textContent=PZ.filter(p=>S.solved[p.n]).length+" из "+PZ.length;$("#plist").innerHTML=PZ.map((p,i)=>`<button class="${S.solved[p.n]?"done":""} ${i===S.pz?"cur":""}" data-p="${i}" aria-label="Задача ${i+1}">${i+1}</button>`).join("")};
  $("#plist").onclick=e=>{const b=e.target.closest("button");if(b)load(+b.dataset.p)};$("#pzNext").onclick=()=>load(S.pz+1);$("#pzReset").onclick=()=>bd.reset();$("#pzHint").onclick=()=>bd.hint();load(S.pz||0)}

/* ---------- жизнь ---------- */
const LF0={"version":1,"tz":"Europe/Bratislava","appUrl":"https://belt1ng.github.io/k3they/#life","marks":[{"k":"diploma","n":"Диплом","type":"count","max":3,"unit":"блок"},{"k":"money","n":"Деньги","type":"bool","hint":"смена или свой проект"},{"k":"move","n":"Движение","type":"bool","hint":"прогулка, тренировка, плавание"},{"k":"food","n":"Своя еда","type":"bool","hint":"готовил сам"},{"k":"jp","n":"Японский","type":"bool","hint":"15 минут"},{"k":"sleep","n":"Сон до 23:30","type":"bool","hint":"отмечаешь утром за прошлую ночь"}],"weekNorms":{"diploma":5,"move":5,"food":2,"jp":5,"sleep":5,"shifts":1},"dayDoneAt":4,"shiftPay":{"weekday":50,"sat":65,"sun":75},"week":{"1":{"title":"Понедельник","fixed":[["10:00–11:45","Пара"]],"plan":["1 блок диплома после пары","Прогулка или тренировка","15 мин японского"],"auto":{}},"2":{"title":"Вторник","fixed":[["10:15–11:00","Плавание"]],"plan":["2 блока диплома","15 мин японского"],"auto":{"move":true}},"3":{"title":"Среда","fixed":[["8:00–9:45","Пара: Bachelor Project"]],"plan":["1 блок диплома","Прогулка или тренировка","Готовка на 2 дня"],"auto":{}},"4":{"title":"Четверг","fixed":[],"plan":["2 блока диплома","Если есть встреча с руководителем — подготовь вопросы","Прогулка или тренировка"],"auto":{}},"5":{"title":"Пятница","fixed":[],"plan":["2 блока диплома или смена","Прогулка","15 мин японского"],"auto":{}},"6":{"title":"Суббота","fixed":[],"plan":["Смена, если есть","Большая готовка","Отдых без чувства вины"],"auto":{}},"0":{"title":"Воскресенье","fixed":[],"plan":["Длинная прогулка","20:00 — итог недели и 3 задачи на следующую"],"auto":{}}},"shiftDay":{"fixed":[["9:00","Подъём, еда с собой"],["9:30–12:30","Дорога: 15 мин японского в поезде"],["12:30–21:00","Смена"],["21:00–23:00","Дорога домой"]],"plan":["Отметить: деньги и движение","Спать до 0:00, утро после смены лёгкое"],"auto":{"money":true,"move":true}}};
let LF=LF0,LD="",LW=0,LSE=false;
const LDOW=k=>{const [y,m,d]=k.split("-").map(Number);return new Date(y,m-1,d).getDay()};
const LMON=k=>addDays(k,-((LDOW(k)+6)%7));
const LISO=k=>{const t=addDays(LMON(k),3),[y,m,d]=t.split("-").map(Number),n=Math.round((Date.UTC(y,m-1,d)-Date.UTC(y,0,1))/864e5);return y+"-W"+String(Math.floor(n/7)+1).padStart(2,"0")};
const lfNum=n=>String(Math.round((+n||0)*100)/100).replace(".",",");
const lfPl=(n,u)=>n===1?u:n>1&&n<5?u+"а":u+"ов";
const lfPay=k=>{const d=LDOW(k),p=LF.shiftPay||{};return d===6?p.sat:d===0?p.sun:p.weekday};
const lfC=r=>r&&r.m?LF.marks.filter(x=>x.type==="count"?r.m[x.k]>=1:r.m[x.k]).length:0;
const lfOk=r=>lfC(r)>=LF.dayDoneAt;
const lfAuto=(r,auto)=>Object.entries(auto||{}).forEach(([a,v])=>{const x=LF.marks.find(m=>m.k===a);if(x)r.m[a]=x.type==="count"?Math.min(x.max,Math.max(r.m[a]||0,+v||0)):r.m[a]||!!v});
function lfRec(k){let r=S.life.days[k];if(!r){r=S.life.days[k]={m:{},shift:null,note:""};LF.marks.forEach(x=>r.m[x.k]=x.type==="count"?0:false);lfAuto(r,(LF.week[LDOW(k)]||{}).auto);save()}if(!r.m)r.m={};return r}
const lfWeek=k=>{const mon=LMON(k),o={mon,sun:addDays(mon,6),done:0,dip:0,shifts:0,earn:0,c:{}};for(let i=0;i<7;i++){const r=S.life.days[addDays(mon,i)];if(!r||!r.m)continue;if(lfOk(r))o.done++;o.dip+=+r.m.diploma||0;LF.marks.forEach(x=>{if(x.type!=="count"&&r.m[x.k])o.c[x.k]=(o.c[x.k]||0)+1});if(r.shift){o.shifts++;o.earn+=+r.shift.pay||0}}return o};
const lfMonth=k=>Object.entries(S.life.days).reduce((a,[d,r])=>a+(d.slice(0,7)===k.slice(0,7)&&r&&r.shift?+r.shift.pay||0:0),0);
const lfStreak=()=>{let k=TODAY();if(!lfOk(S.life.days[k]))k=addDays(k,-1);let n=0;while(n<400&&lfOk(S.life.days[k])){n++;k=addDays(k,-1)}return n};
const lfTopKey=()=>LISO(LW?addDays(LMON(LD),7):LD);
const lfTop=key=>{const t=(S.life.weeks[key]||{}).top||[];return [0,1,2].map(i=>({t:String((t[i]||{}).t||""),done:!!(t[i]||{}).done}))};
function lfTopW(key){const w=S.life.weeks[key]||(S.life.weeks[key]={});w.top=lfTop(key);return w.top}
function lfChart(ws){const a=ws.slice(-8);if(a.length<2)return a.length?`<div class="note">Пока одна запись. Следующая появится на графике.</div>`:`<div class="note">Записей пока нет.</div>`;
  const W=300,H=84,px=10,pt=16,pb=14,v=a.map(x=>x.kg),mn=Math.min(...v),mx=Math.max(...v),rg=mx-mn||1,X=i=>px+(W-2*px)*i/(a.length-1),Y=y=>pt+(H-pt-pb)*(1-(y-mn)/rg),pts=a.map((x,i)=>X(i).toFixed(1)+","+Y(x.kg).toFixed(1));
  return `<svg class="lch" viewBox="0 0 ${W} ${H}" role="img" aria-label="График веса"><polyline points="${pts.join(" ")}" fill="none" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round" class="lc-line"/><circle cx="${X(a.length-1).toFixed(1)}" cy="${Y(a[a.length-1].kg).toFixed(1)}" r="3.5" class="lc-dot"/><text x="${px}" y="10">${lfNum(mx)}</text><text x="${px}" y="${H-2}">${lfNum(mn)}</text><text x="${W-px}" y="${H-2}" text-anchor="end">${ddmm(a[a.length-1].d)}</text></svg>`}
function lfDelta(ws){if(ws.length<2)return"";const l=ws[ws.length-1],f=ws.find(x=>x.d>=addDays(l.d,-30)),days=Math.round((Date.parse(l.d)-Date.parse(f.d))/864e5);if(!days)return"";const d=Math.round((l.kg-f.kg)*10)/10,s=d===0?"без изменений":(d<0?"−":"+")+lfNum(Math.abs(d))+" кг";return `<b>${s}</b> ${d===0?"":""}${days>=25?"за месяц":"за "+days+" дн."}`}
function renderLife(){LD=TODAY();LW=0;LSE=false;lifePaint()}
function lifePaint(){const T=TODAY(),box=$("#lifeBox");if(!box)return;if(!LD||LD>T)LD=T;if(LD<addDays(T,-7))LD=addDays(T,-7);
  const L=S.life,r=lfRec(LD),dow=LDOW(LD),w=LF.week[dow]||{title:"",fixed:[],plan:[]},src=r.shift?LF.shiftDay:w,wk=lfWeek(LD),c=lfC(r),n=LF.marks.length,isT=LD===T;
  const lbl=isT?"Сегодня":LD===addDays(T,-1)?"Вчера":ddmm(LD),year=LD.slice(0,4);
  const list=(src.fixed||[]).map(([t,x])=>`<div class="lfx"><b>${esc(t)}</b><span>${esc(x)}</span></div>`).join("")+(src.plan||[]).map(x=>`<div class="lfx"><i>•</i><span>${esc(x)}</span></div>`).join("");
  const marks=LF.marks.map(x=>x.type==="count"?`<div class="lm cnt"><div class="row between" style="width:100%;flex-wrap:nowrap"><span>${esc(x.n)}</span>${x.k==="diploma"&&isT?`<button class="btn ghost sm fzbtn" data-a="fz"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 0.5L9 5L1.5 9.5z"/></svg>${S.life.focus?"Фокус идёт":"Фокус"}</button>`:""}</div><div class="row" style="flex-wrap:nowrap"><button class="btn ghost sm" data-a="dp" data-k="${x.k}" data-d="-1" aria-label="Минус" ${r.m[x.k]<=0?"disabled":""}>−</button><b>${r.m[x.k]||0} ${lfPl(r.m[x.k]||0,esc(x.unit||""))}</b><button class="btn ghost sm" data-a="dp" data-k="${x.k}" data-d="1" aria-label="Плюс" ${r.m[x.k]>=x.max?"disabled":""}>+</button></div></div>`
    :`<button class="lm" data-a="mk" data-k="${x.k}" aria-pressed="${!!r.m[x.k]}"><span>${esc(x.n)}</span><small>${esc(x.hint||"")}</small></button>`).join("");
  const rows=Object.entries(LF.weekNorms).map(([k,nm])=>{const val=k==="diploma"?wk.dip:k==="shifts"?wk.shifts:wk.c[k]||0,mk=LF.marks.find(x=>x.k===k),ok=val>=nm;return `<div class="lwr"><span>${k==="shifts"?"Смены":esc(mk?mk.n:k)}</span><div class="bar"><b class="${ok?"ok":""}" style="width:${Math.min(100,val/nm*100)}%"></b></div><b>${val}/${nm}</b></div>`}).join("");
  const tk=lfTopKey(),top=lfTop(tk),sun=LDOW(T)===0&&lfTop(LISO(addDays(LMON(T),7))).every(x=>!x.t);
  const ws=[...L.weights].sort((a,b)=>a.d<b.d?-1:1),cur=ws.find(x=>x.d===LD),dl=lfDelta(ws);
  let hist="";for(let i=0;i<8;i++){const o=lfWeek(addDays(LMON(T),-7*i));const dots=[0,1,2,3,4,5,6].map(j=>`<i class="${lfOk(S.life.days[addDays(o.mon,j)])?"on":""}"></i>`).join("");hist+=`<div class="lhr"><div><b>${ddmm(o.mon)}–${ddmm(o.sun)}</b><span class="dots" role="img" aria-label="Засчитано дней: ${o.done} из 7">${dots}</span></div><span>${o.done}/7</span><span>${o.dip}</span><span>${o.shifts}</span><span>${lfNum(o.earn)}</span></div>`}
  box.innerHTML=`<div class="card"><div class="row between"><div><h2><span class="kj" aria-hidden="true">今日</span>${esc(r.shift?"Смена":w.title)}</h2><div class="note">${r.shift?esc(w.title)+", ":(LD===TODAY()?"Сегодня, ":"")}${ddmm(LD)}.${year}</div></div><button class="btn ghost sm" data-a="shift" aria-pressed="${!!r.shift}">${isT?"Сегодня смена":"Была смена"}</button></div>
    ${r.shift?`<div class="row" style="margin-top:12px"><label for="lfPay" style="margin:0">Оплата, €</label><input id="lfPay" data-a="pay" type="number" min="0" step="1" inputmode="decimal" value="${+r.shift.pay||0}" style="width:110px"></div>`:""}
    <div class="lfl">${list||'<div class="note">Планов нет.</div>'}</div></div>
  <div class="card"><div class="row between"><h2><span class="kj" aria-hidden="true">記録</span>Отметки дня</h2><div class="row" style="gap:6px"><button class="btn ghost sm" data-a="nav" data-n="-1" aria-label="Предыдущий день" ${LD<=addDays(T,-7)?"disabled":""}>‹</button><b style="min-width:5em;text-align:center">${lbl}</b><button class="btn ghost sm" data-a="nav" data-n="1" aria-label="Следующий день" ${LD>=T?"disabled":""}>›</button></div></div>
    <div class="lmarks" style="margin-top:12px">${marks}</div>
    <div class="lsum"><div class="ensow" role="img" aria-label="Отмечено ${c} из ${n}">${enso(c/n)}<b class="ensn">${c}</b></div><div>${lfOk(r)?'<span class="row" style="gap:8px"><span class="seal" aria-hidden="true">済</span><b>день засчитан</b></span>':"<b>для зачёта нужно "+LF.dayDoneAt+"</b>"}<span class="note">отмечено ${c} из ${n}</span></div></div>
    <textarea data-a="note" maxlength="500" placeholder="Заметка дня" aria-label="Заметка дня">${esc(r.note||"")}</textarea></div>
  <div class="card" id="lifeWeek"><div class="row between"><h2><span class="kj" aria-hidden="true">週</span>Неделя</h2><span class="note">${ddmm(wk.mon)}–${ddmm(wk.sun)}</span></div><div class="lweek">${rows}</div>
    <div class="lmoney"><div class="row between"><span><span class="kj kj-i" aria-hidden="true">金</span>Заработано за неделю</span><b>${lfNum(wk.earn)} €</b></div><div class="row between"><span>За месяц</span><b>${lfNum(lfMonth(LD))} €</b></div>
    <div class="row between">${LSE?`<input id="lfSv" type="number" min="0" step="1" inputmode="decimal" value="${+L.saved||0}" aria-label="Отложено, €" style="width:130px"><button class="btn sm" data-a="svOk">Готово</button>`:`<span>Отложено: <b>${lfNum(L.saved)} €</b></span><button class="btn ghost sm" data-a="svEdit">Изменить</button>`}</div>
    <div class="row between"><span>Серия засчитанных дней</span><b>${lfStreak()}</b></div></div></div>
  <div class="card ltop"><div class="row between"><h2><span class="kj" aria-hidden="true">目標</span>3 задачи недели</h2><div class="row" style="gap:6px"><button class="btn ghost sm" data-a="lw" data-w="0" aria-pressed="${!LW}">Эта</button><button class="btn ghost sm" data-a="lw" data-w="1" aria-pressed="${!!LW}">Следующая</button></div></div>
    ${sun?`<p class="note" style="margin:10px 0 0">Выбери 3 главные задачи на следующую неделю</p>`:""}
    <div class="lt3">${top.map((x,i)=>`<div class="row" style="flex-wrap:nowrap"><input type="checkbox" data-a="tc" data-i="${i}" ${x.done?"checked":""} aria-label="Задача ${i+1} выполнена"><input type="text" data-a="tt" data-i="${i}" maxlength="120" value="${esc(x.t)}" placeholder="Задача ${i+1}" aria-label="Задача ${i+1}"></div>`).join("")}</div></div>
  <div class="card"><h2><span class="kj" aria-hidden="true">体</span>Вес</h2><div class="row" style="flex-wrap:nowrap;margin-top:12px"><input id="lwIn" type="number" min="20" max="400" step="0.1" inputmode="decimal" placeholder="кг, ${lbl.toLowerCase()}" value="${cur?cur.kg:""}" aria-label="Вес, кг"><button class="btn" data-a="wt">Записать</button></div>
    <div style="margin-top:12px">${lfChart(ws)}</div>${dl?`<p class="small" style="margin:8px 0 0">${dl}</p>`:""}</div>
  <div class="card"><h2><span class="kj" aria-hidden="true">歴史</span>История</h2><div class="lhist"><div class="lhr note"><span>Неделя</span><span>Дни</span><span>Диплом</span><span>Смены</span><span>€</span></div>${hist}</div></div>`;pathPaint()}
{const V=$("#v-life");
V.addEventListener("click",e=>{const t=e.target.closest("[data-a]");if(!t||t.disabled)return;const a=t.dataset.a,T=TODAY(),r=S.life.days[LD]||lfRec(LD);let sv=true;
  if(a==="nav"){LD=addDays(LD,+t.dataset.n);sv=false}
  else if(a==="shift"){if(r.shift)r.shift=null;else{r.shift={pay:lfPay(LD)||0};lfAuto(r,LF.shiftDay.auto)}}
  else if(a==="mk")r.m[t.dataset.k]=!r.m[t.dataset.k];
  else if(a==="dp"){const x=LF.marks.find(m=>m.k===t.dataset.k);r.m[x.k]=Math.max(0,Math.min(x.max,(r.m[x.k]||0)+ +t.dataset.d))}
  else if(a==="svEdit"){LSE=true;sv=false}
  else if(a==="svOk"){S.life.saved=Math.max(0,+String($("#lfSv").value).replace(",",".")||0);lfSaved(S.life.saved);LSE=false}
  else if(a==="fz"){fzOpen();return}
  else if(a==="lw"){LW=+t.dataset.w;sv=false}
  else if(a==="wt"){const v=parseFloat(String($("#lwIn").value).replace(",","."));if(!(v>=20&&v<=400)){toast("Введи вес в кг");return}const ws=S.life.weights.filter(x=>x.d!==LD);ws.push({d:LD,kg:Math.round(v*10)/10});ws.sort((a,b)=>a.d<b.d?-1:1);S.life.weights=ws.slice(-500);toast("<b>Записано</b> "+lfNum(v)+" кг")}
  else return;
  if(sv)save();lifePaint();if(a==="svEdit"){const i=$("#lfSv");i&&i.focus()}});
V.addEventListener("input",e=>{const t=e.target,a=t.dataset.a;if(a==="note"){lfRec(LD).note=t.value;save()}else if(a==="tt"){lfTopW(lfTopKey())[+t.dataset.i].t=t.value;save()}});
V.addEventListener("change",e=>{const t=e.target,a=t.dataset.a;if(a==="tc"){lfTopW(lfTopKey())[+t.dataset.i].done=t.checked;save()}else if(a==="pay"){const r=lfRec(LD);if(r.shift){r.shift.pay=Math.max(0,+String(t.value).replace(",",".")||0);save();lifePaint()}}})}


/* ---------- ensō, общие помощники ---------- */
const dmy=k=>k.slice(8)+"."+k.slice(5,7)+"."+k.slice(0,4);
const MON=["янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя","дек"];
const hap=t=>{try{Telegram.WebApp.HapticFeedback.notificationOccurred(t)}catch(e){}};
const dayDiff=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
/* открытый кисточный круг: два слегка смещённых мазка; f — доля заполнения 0..1 */
function enso(f){f=Math.max(0,Math.min(1,f));const A=(f*88).toFixed(2),B=(f*85).toFixed(2);
  return `<svg class="enso" viewBox="0 0 100 100" aria-hidden="true"><circle class="et" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="88 100" transform="rotate(-104 50 50)"/>${f>0?`<circle class="ea" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${A} 100" transform="rotate(-104 50 50)"/><circle class="eb" cx="51" cy="49.2" r="41" pathLength="100" stroke-dasharray="${B} 100" transform="rotate(-99 50 50)"/>`:""}</svg>`}
const ICO_SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a8 8 0 0 1 0 11"/></svg>';
function lfSaved(v){const g=S.life.savedLog,l=g[g.length-1];if(l&&l.v===v)return;g.push({d:TODAY(),v});if(g.length>300)g.splice(0,g.length-300)}
/* засчитать сегодняшний день японского в «Жизни» */
function jpCount(){const T=TODAY(),r=lfRec(T);if(r.m.jp)return;r.m.jp=true;save();toast("<b>Японский засчитан</b>");if(!$("#v-life").hidden)lifePaint()}

/* ---------- японский ---------- */
let JP={decks:[]},JPM={},JS=null,JV=null,JD={q:"",lim:60,open:""};
const jpIndex=()=>{JPM={};JP.decks.forEach(d=>(d.cards||[]).forEach(c=>JPM[c.id]={c,d}))};
try{const j=JSON.parse(localStorage.getItem("jp-data"));if(j&&Array.isArray(j.decks)){JP=j;jpIndex()}}catch(e){}
const jpAct=d=>S.jp.decks[d.id]!==false;
const jpLog=()=>{const k=TODAY(),g=S.jp.log;if(!g[k]){g[k]={rev:0,new:0,again:0,sec:0};Object.keys(g).forEach(x=>{if(x<addDays(k,-400))delete g[x]})}return g[k]};
const jpSt=id=>{const s=S.jp.cards[id];return!s?"new":s.st==="rev"&&s.iv>=21?"known":"learn"};
const jpLab=iv=>iv<=0?"<10 мин":iv<7?iv+" д":iv<30?Math.round(iv/7)+" нед":iv<365?Math.round(iv/30)+" мес":"1 г";
const jpFs=(s,max)=>Math.round(Math.max(24,Math.min(max,236/Math.max(1,[...String(s)].length))));
/* расписание: g 0 Снова, 1 Трудно, 2 Хорошо, 3 Легко; re — повторный показ ошибки в той же сессии */
function jpSched(c,g,re){const T=TODAY();
  if(!c||c.st==="learn"){const n={st:"learn",iv:0,ef:c?c.ef:2.5,due:T,reps:(c?c.reps:0)+1,lapses:c?c.lapses:0};if(g===0)return n;n.st="rev";n.iv=g===3?4:1;n.due=addDays(T,n.iv);return n}
  if(re)return c;
  const n=Object.assign({},c);n.reps=(c.reps||0)+1;
  if(g===0){n.lapses=(c.lapses||0)+1;n.ef=Math.max(1.3,c.ef-.2);n.iv=1}
  else if(g===1){n.iv=Math.max(c.iv+1,Math.round(c.iv*1.2));n.ef=Math.max(1.3,c.ef-.15)}
  else if(g===2)n.iv=Math.max(c.iv+1,Math.round(c.iv*c.ef));
  else{n.iv=Math.max(c.iv+2,Math.round(c.iv*c.ef*1.3));n.ef=Math.min(4,c.ef+.15)}
  n.iv=Math.min(365,n.iv);n.due=addDays(T,n.iv);return n}
function jpBuild(){const J=S.jp,T=TODAY(),act=JP.decks.filter(jpAct),due=[];
  act.forEach(d=>d.cards.forEach(c=>{const s=J.cards[c.id];if(s&&s.due<=T)due.push([s.due,c.id])}));due.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
  const left=Math.max(0,J.newPerDay-(J.log[T]?J.log[T].new:0)),ls=act.map(d=>({w:d.kind==="kanji"?1:2,a:d.cards.filter(c=>!J.cards[c.id]).map(c=>c.id)})).sort((a,b)=>b.w-a.w),nw=[];
  while(nw.length<left&&ls.some(l=>l.a.length))for(const l of ls)for(let i=0;i<l.w&&l.a.length&&nw.length<left;i++)nw.push(l.a.shift());
  JS={T,q:[...due.slice(0,200).map(x=>x[1]),...nw],re:{},flip:false,t0:Date.now(),counted:false}}
function jpFront(c,d,dir){
  if(dir==="ru-jp")return `<div class="jru big">${esc(c.ru)}</div>${c.pos?`<div class="jpos">${esc(c.pos)}</div>`:d.kind==="kanji"?`<div class="jpos">кандзи</div>`:""}`;
  const t=d.kind==="kanji"?c.k:c.w;return `<div class="jw" lang="ja" style="font-size:${jpFs(t,d.kind==="kanji"?120:72)}px">${esc(t)}</div>`}
const spk=(k,l)=>`<button class="spk" data-sp="${k}" aria-label="${l||"Произнести"}">${ICO_SPK}</button>`;
function jpBack(c,d,id){const di=id?` data-id="${esc(id)}"`:"";
  if(d.kind==="kanji")return `<div class="jw" lang="ja" style="font-size:64px">${esc(c.k)}</div><div class="jru big">${esc(c.ru)}</div><div class="jrd"><div><small>он</small><span lang="ja">${esc(c.on||"—")}</span></div><div><small>кун</small><span lang="ja">${esc(c.kun||"—")}</span></div></div>`+((c.ex||[]).length?`<div class="jexs">${c.ex.map((e,i)=>`<div><b lang="ja">${esc(e[0])}</b><span lang="ja">${esc(e[1])}</span><i>${esc(e[2])}</i>${i===0?spk("k"):""}</div>`).join("")}</div>`:`<div class="row" style="justify-content:center">${spk("k")}</div>`);
  return `<div class="jw" lang="ja" style="font-size:${jpFs(c.w,56)}px">${esc(c.w)}</div><div class="jr" lang="ja">${c.r&&c.r!==c.w?esc(c.r):""}${spk("r")}</div><div class="jru big">${esc(c.ru)}</div>${c.pos?`<div class="jpos">${esc(c.pos)}</div>`:""}${c.ex?`<div class="jex"><div class="exj" lang="ja">${esc(c.ex)}${spk("e")}</div>${c.exr?`<div class="exr" lang="ja">${esc(c.exr)}</div>`:""}${c.exru?`<div class="exru">${esc(c.exru)}</div>`:""}</div>`:""}`}
const jpSayText=(c,d,k)=>d.kind==="kanji"?(c.ex&&c.ex[0]?c.ex[0][1]:c.k):k==="e"?(c.exr||c.ex):(c.r||c.w);
function jpVoices(){try{JV=speechSynthesis.getVoices().find(v=>/^ja/i.test(v.lang))||null}catch(e){JV=null}document.documentElement.toggleAttribute("data-tts",!!JV)}
try{if("speechSynthesis"in window){jpVoices();speechSynthesis.addEventListener("voiceschanged",jpVoices)}}catch(e){}
function jpSay(t){if(!JV||!t)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";u.voice=JV;u.rate=.85;speechSynthesis.speak(u)}catch(e){}}
function renderJp(){const J=S.jp;if(!$("#jpTrain"))return;if(!JS||JS.T!==TODAY())jpBuild();else JS.t0=Date.now();JD.open="";jpTrain();jpProg();jpDict();jpView()}
function jpTrain(anim){const el=$("#jpTrain"),J=S.jp;if(!el)return;
  if(!JP.decks.length){el.innerHTML=`<p class="muted" style="margin:0">Словарь загружается…</p>`;return}
  if(!JS||JS.T!==TODAY())jpBuild();
  const T=TODAY(),L=J.log[T]||{rev:0,new:0,again:0,sec:0},dirSeg=`<div class="seg jdir" id="jpDir" role="group" aria-label="Направление"><button data-d="jp-ru" aria-pressed="${J.dir==="jp-ru"}">Японский → русский</button><button data-d="ru-jp" aria-pressed="${J.dir==="ru-jp"}">Русский → японский</button></div>`;
  if(!JS.q.length){const did=L.rev+L.new,m=Math.round(L.sec/60);
    el.innerHTML=did?`<div class="jdone"><div class="ensow big">${enso(1)}<span class="jdk" lang="ja">完了</span></div><h2>На сегодня всё</h2><p class="muted" style="margin:0">Тихо и ровно. Завтра продолжим.</p><div class="jstats"><div><b>${did}</b><span>карточек</span></div><div><b>${L.new}</b><span>новых</span></div><div><b>${L.again}</b><span>снова</span></div><div><b>${m}</b><span>мин</span></div></div></div>`
      :`<div class="jdone"><div class="ensow big">${enso(0)}<span class="jdk" lang="ja">休</span></div><h2>Сегодня карточек нет</h2><p class="muted" style="margin:0">Повторения сделаны или лимит новых исчерпан. Лимит можно поднять ниже.</p></div>`;
    if(did)jpCount();return}
  const id=JS.q[0],{c,d}=JPM[id],old=J.cards[id],seen=new Set();let nr=0,nn=0;JS.q.forEach(i=>{if(seen.has(i))return;seen.add(i);const s=J.cards[i];!s||s.st==="learn"?nn++:nr++});
  const body=JS.flip?jpBack(c,d,id):jpFront(c,d,J.dir)+`<div class="jtap">нажми, чтобы увидеть ответ</div>`;
  const bt=[0,1,2,3].map(g=>{const n=jpSched(old,g,JS.re[id]);return `<button class="jb g${g}" data-g="${g}" aria-label="${["Снова","Трудно","Хорошо","Легко"][g]}, следующее повторение ${g?jpLab(n.iv):"меньше чем через 10 минут"}"><b>${["Снова","Трудно","Хорошо","Легко"][g]}</b><small>${g?jpLab(n.iv):"<10 мин"}</small></button>`}).join("");
  el.innerHTML=`<div class="jchips"><span class="pill">Повторить <b>${nr}</b></span><span class="pill">Новые <b>${nn}</b></span><span class="note" style="margin-left:auto" lang="ja">${esc(d.n)}</span></div>${dirSeg}
    <div class="jcard ${JS.flip?"bk":""} ${anim?"jin":""}" id="jpCard" ${JS.flip?"":'role="button" tabindex="0" aria-label="Показать ответ"'}>${body}</div>
    ${JS.flip?`<div class="jrate">${bt}</div>`:`<button class="btn jshow" data-a="flip">Показать</button>`}`;}
function jpFlip(){if(!JS||!JS.q.length||JS.flip)return;JS.flip=true;jpTrain(true)}
function jpRate(g){if(!JS||!JS.q.length||!JS.flip)return;const J=S.jp,id=JS.q[0],old=J.cards[id],L=jpLog();
  L.sec+=Math.min(60,Math.round((Date.now()-JS.t0)/1000));if(g===0)L.again++;if(old)L.rev++;else L.new++;
  const re=!!JS.re[id];J.cards[id]=jpSched(old,g,re);JS.q.shift();
  if(g===0){JS.q.splice(Math.min(JS.q.length,3),0,id);if(old&&old.st==="rev")JS.re[id]=1}else delete JS.re[id];
  JS.flip=false;JS.t0=Date.now();save();
  if(L.sec>=900&&!JS.counted){JS.counted=true;jpCount()}
  jpTrain(true);jpProg();jpList()}
/* прогноз: когда будут показаны все новые карточки */
function jpFore(){const J=S.jp,T=TODAY(),a=JP.decks.filter(jpAct).map(d=>({d,w:d.kind==="kanji"?1:2,r:d.cards.filter(c=>!J.cards[c.id]).length,day:null})),pend=()=>a.filter(x=>x.r>0);
  a.forEach(x=>{if(!x.r)x.day=-1});
  for(let day=0;day<1500&&pend().length;day++){let q=day===0?Math.max(0,J.newPerDay-(J.log[T]?J.log[T].new:0)):J.newPerDay;
    while(q>0&&pend().length)for(const x of pend())for(let i=0;i<x.w&&x.r>0&&q>0;i++){x.r--;q--}
    a.forEach(x=>{if(x.r===0&&x.day===null)x.day=day})}
  return a}
function jpProg(){const el=$("#jpProg"),J=S.jp;if(!el)return;if(!JP.decks.length){el.innerHTML="";return}
  const T=TODAY(),rows=JP.decks.map(d=>{let k=0,l=0;d.cards.forEach(c=>{const s=jpSt(c.id);s==="known"?k++:s==="learn"&&l++});const n=d.cards.length,nw=n-k-l;
    return `<div class="jdrow" style="${jpAct(d)?"":"opacity:.5"}"><div class="h"><b>${esc(d.n)}</b><span class="note">${n} карт.</span></div><div class="jbar" role="img" aria-label="выучено ${k}, в работе ${l}, новых ${nw}"><i class="k" style="flex:${k}"></i><i class="l" style="flex:${l}"></i><i style="flex:${nw}"></i></div><div class="jlg">выучено ${k} · в работе ${l} · новые ${nw}</div></div>`}).join("");
  const days=[...Array(14).keys()].map(i=>addDays(T,i-13)),v=days.map(k=>{const l=J.log[k];return l?l.rev+l.new:0}),mx=Math.max(1,...v),tot=v.reduce((a,b)=>a+b,0);
  const hist=`<div class="jhist" role="img" aria-label="Повторений за 14 дней: ${tot}">${v.map((x,i)=>`<i class="${i===13?"t":x?"on":""}" style="height:${x?Math.max(6,x/mx*100):0}%" title="${ddmm(days[i])}: ${x}"></i>`).join("")}</div>`;
  const fo=jpFore().map(x=>x.day===-1?"":x.day===null?"":`${esc(x.d.n)} пройдены к ~${dmy(addDays(T,x.day))} при ${J.newPerDay} новых в день`).filter(Boolean);
  el.innerHTML=`<h2><span class="kj" aria-hidden="true">進捗</span>Прогресс</h2>${rows}<div style="margin-top:16px"><div class="jlg" style="display:flex;justify-content:space-between"><span>Повторений за 14 дней</span><span>${tot}</span></div>${hist}</div>
    ${fo.length?`<p class="note" style="margin:12px 0 0">${fo.join("<br>")}</p>`:""}
    <div class="jset"><div><label>Новых в день</label><div class="seg" id="jpNpd">${[5,10,15,20].map(n=>`<button data-n="${n}" aria-pressed="${J.newPerDay===n}">${n}</button>`).join("")}</div></div>
    <div><label>Колоды в занятиях</label><div class="seg" id="jpDecks">${JP.decks.map(d=>`<button data-id="${esc(d.id)}" aria-pressed="${jpAct(d)}">${esc(d.n)}</button>`).join("")}</div></div></div>`}
function jpDict(){const el=$("#jpDict");if(!el)return;if(!JP.decks.length){el.innerHTML="";return}
  el.innerHTML=`<h2><span class="kj" aria-hidden="true">辞書</span>Словарь</h2><input class="jsrch" id="jpQ" type="search" placeholder="Поиск: слово, чтение, перевод" aria-label="Поиск по словарю" value="${esc(JD.q)}" autocomplete="off"><div class="jlist" id="jpList"></div>`;jpList()}
function jpList(){const el=$("#jpList");if(!el)return;const q=JD.q.trim().toLowerCase(),all=JP.decks.flatMap(d=>d.cards.map(c=>({c,d}))).filter(({c})=>!q||[c.w,c.r,c.k,c.ru,c.on,c.kun].some(x=>x&&String(x).toLowerCase().includes(q))),vis=all.slice(0,JD.lim);
  const nm={new:"новая",learn:"в работе",known:"выучена"};
  el.innerHTML=(vis.map(({c,d})=>{const st=jpSt(c.id),o=JD.open===c.id;return `<div class="jd"><button class="jdb" data-id="${esc(c.id)}" aria-expanded="${o}"><i class="dot ${st}" role="img" aria-label="${nm[st]}"></i><span class="w" lang="ja">${esc(c.w||c.k)}${c.r&&c.r!==c.w?`<small>${esc(c.r)}</small>`:""}</span><span class="m">${esc(c.ru)}</span></button>${o?`<div class="jdd">${jpBack(c,d,c.id)}</div>`:""}</div>`}).join("")||`<p class="note" style="margin:8px 0 0">Ничего не найдено.</p>`)+(all.length>vis.length?`<button class="btn ghost sm" data-more style="margin-top:12px;justify-self:center">Показать ещё (${all.length-vis.length})</button>`:"")}
{const V=$("#v-jp");
V.addEventListener("click",e=>{const t=e.target;let b;
  if(b=t.closest("[data-sp]")){e.stopPropagation();const dd=t.closest(".jdd"),id=dd?dd.previousElementSibling.dataset.id:JS&&JS.q[0],o=JPM[id];if(o)jpSay(jpSayText(o.c,o.d,b.dataset.sp));return}
  if(b=t.closest("#jpDir button")){S.jp.dir=b.dataset.d;save();jpTrain();return}
  if(b=t.closest("[data-g]")){jpRate(+b.dataset.g);return}
  if(t.closest("[data-a=flip]")||t.closest("#jpCard:not(.bk)")){jpFlip();return}
  if(b=t.closest("#jpNpd button")){S.jp.newPerDay=+b.dataset.n;save();JS=null;jpTrain();jpProg();return}
  if(b=t.closest("#jpDecks button")){const id=b.dataset.id;S.jp.decks[id]=S.jp.decks[id]===false;save();JS=null;jpTrain();jpProg();return}
  if(b=t.closest(".jdb")){JD.open=JD.open===b.dataset.id?"":b.dataset.id;jpList();return}
  if(t.closest("[data-more]")){JD.lim+=60;jpList()}});
V.addEventListener("input",e=>{if(e.target.id==="jpQ"){JD.q=e.target.value;JD.lim=60;JD.open="";jpList()}});
V.addEventListener("keydown",e=>{if((e.key==="Enter")&&e.target.id==="jpCard"){e.preventDefault();jpFlip()}})}
const jpKeyOk=e=>!$("#v-jp").hidden&&S.jp.view==="review"&&$("#lp").hidden&&$("#fz").hidden&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(e.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
addEventListener("keydown",e=>{if(!jpKeyOk(e)||!JS||!JS.q.length)return;
  if(e.key===" "){e.preventDefault();JS.flip?jpRate(2):jpFlip()}else if(JS.flip&&e.key.length===1&&"1234".includes(e.key))jpRate(+e.key-1)});
addEventListener("keyup",e=>{if(e.key===" "&&jpKeyOk(e))e.preventDefault()});
function jpLoaded(j){if(!j||!Array.isArray(j.decks))return;const s=JSON.stringify(j);let prev="";try{prev=localStorage.getItem("jp-data")||""}catch(e){}
  try{localStorage.setItem("jp-data",s)}catch(e){}
  if(s===prev&&JP.decks.length)return;JP=j;jpIndex();JS=null;if(!$("#v-jp").hidden)renderJp();if(!$("#v-life").hidden)pathPaint()}

/* ---------- путь ---------- */
let PO=false;
const pathBest=()=>{let b=0,n=0,p=null;for(const k of Object.keys(S.life.days).sort()){if(!lfOk(S.life.days[k])){n=0;p=null;continue}n=p&&addDays(p,1)===k?n+1:1;p=k;if(n>b)b=n}return b};
function pathJp(){if(!JP.decks.length)return null;const J=S.jp,T=TODAY();let tot=0,seen=0,kn=0;JP.decks.filter(jpAct).forEach(d=>d.cards.forEach(c=>{tot++;const s=J.cards[c.id];if(s){seen++;if(s.st==="rev"&&s.iv>=21)kn++}}));if(!tot)return null;
  let rec=0;for(let i=0;i<7;i++){const l=J.log[addDays(T,-i)];rec+=l?l.new:0}const rem=tot-seen;
  return{tot,seen,kn,eta:rem===0?"done":rec>0?addDays(T,Math.ceil(rem/J.newPerDay)):null}}
function pathMoney(){const L=S.life,g=+L.goals.money||0;if(!g)return null;const T=TODAY(),p=L.savedLog.filter(x=>x.d>=addDays(T,-30)).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);let eta=null;
  if(L.saved>=g)eta="done";else if(p.length>=2){const a=p[0],b=p[p.length-1],dd=dayDiff(a.d,b.d),rate=dd>0?(b.v-a.v)/dd:0;if(rate>0){const n=Math.ceil((g-L.saved)/rate);if(n<3650)eta=addDays(T,n)}}
  return{v:L.saved,g,eta}}
function pathW(){const ws=[...S.life.weights].sort((a,b)=>a.d<b.d?-1:1);if(ws.length<2)return null;const l=ws[ws.length-1];if(l.d<addDays(TODAY(),-30))return null;const f=ws.find(x=>x.d>=addDays(l.d,-30)),days=dayDiff(f.d,l.d);if(!days)return null;
  const d=Math.round((l.kg-f.kg)*10)/10;return{d,days,s:(d===0?"0":(d<0?"−":"+")+lfNum(Math.abs(d)))+" кг"}}
const pathEta=(e,m)=>{const T=TODAY(),far=e>addDays(T,365);return m?"~"+MON[+e.slice(5,7)-1]+(far?" "+e.slice(2,4):""):"~"+ddmm(e)+(far?"."+e.slice(2,4):"")};
function pathPaint(){const el=$("#pathBox");if(!el)return;const T=TODAY(),L=S.life,st=lfStreak(),best=pathBest(),jp=pathJp(),mo=pathMoney(),w=pathW(),def=L.goals.defense,dd=def&&/^\d{4}-\d\d-\d\d$/.test(def)?dayDiff(T,def):null;
  const ch=[];
  if(st>0)ch.push(`<span class="pc" title="лучшая серия: ${best} дн"><span class="k" lang="ja">連</span>${st} дн</span>`);
  const cr=crStat();
  if(cr)ch.push(`<span class="pc"><span class="k" lang="ja">日本語</span>урок ${cr.nd}/${cr.tot}${cr.eta?`<span class="e">· ${cr.eta==="done"?"готово":pathEta(cr.eta)}</span>`:""}</span>`);
  else if(jp)ch.push(`<span class="pc"><span class="k" lang="ja">日本語</span>${jp.seen}/${jp.tot}<span class="e">· ${jp.eta==="done"?"готово":jp.eta?pathEta(jp.eta):"—"}</span></span>`);
  if(dd!==null&&dd>=0)ch.push(`<span class="pc"><span class="k" lang="ja">卒論</span>${dd===0?"защита сегодня":"до защиты "+dd+" дн"}</span>`);
  if(mo)ch.push(`<span class="pc"><span class="k" lang="ja">金</span>${lfNum(mo.v)}/${lfNum(mo.g)} €<span class="e">· ${mo.eta==="done"?"цель достигнута":mo.eta?pathEta(mo.eta,1):"—"}</span></span>`);
  if(w)ch.push(`<span class="pc"><span class="k" lang="ja">体</span>${w.s}${w.days>=25?"/мес":" за "+w.days+" дн"}</span>`);
  el.className="path"+(PO?" open":"");
  el.innerHTML=`<div class="pstrip" id="pStrip" role="button" tabindex="0" aria-expanded="${PO}" aria-controls="pBody" aria-label="Путь: цели и прогнозы"><span class="pk" lang="ja">道</span>${ch.join("")||'<span class="note">задай цели</span>'}<svg class="pchev" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 5l4 4 4-4"/></svg></div>
  <div class="pbody" id="pBody"><div class="pin"><div class="pgrid">
   <div class="pr"><div class="h"><span><span class="k" lang="ja">連</span>Серия</span><b>${st} дн · лучшая ${best}</b></div><div class="m">Подряд засчитанных дней (нужно отметок за день: ${LF.dayDoneAt}).</div></div>
   ${cr?`<div class="pr"><div class="h"><span><span class="k" lang="ja">課</span>Курс</span><b>пройдено ${cr.nd} из ${cr.tot} ${plRu(cr.tot,["урока","уроков","уроков"])}</b></div><div class="m">Прогноз по темпу уроков за последние 14 дней, нужно минимум два пройденных урока.</div></div>`:""}
   <div class="pr"><div class="h"><span><span class="k" lang="ja">日本語</span>Повторение</span><b>${jp?`пройдено ${jp.seen} из ${jp.tot} · выучено ${jp.kn}`:"—"}</b></div><div class="m">Прогноз: оставшиеся новые карточки ÷ новых в день (${S.jp.newPerDay}), если за последние 7 дней были новые карточки.</div></div>
   <div class="pr"><div class="h"><label for="pDef" style="margin:0"><span class="k" lang="ja">卒論</span>Защита диплома</label><input id="pDef" type="date" value="${esc(def||"")}" aria-label="Дата защиты"></div><div class="m">${dd===null?"Укажи дату защиты или сдачи, чтобы видеть обратный отсчёт.":dd<0?"Дата уже прошла.":"Осталось "+dd+" дн."}</div></div>
   <div class="pr"><div class="h"><label for="pMon" style="margin:0"><span class="k" lang="ja">金</span>Цель, €</label><input id="pMon" type="number" min="0" step="10" inputmode="decimal" value="${+L.goals.money||""}" placeholder="например 1000" aria-label="Денежная цель, евро"></div><div class="m">Отложено ${lfNum(L.saved)} €. Прогноз по среднему росту «Отложено» за последние 30 дней, нужно минимум две записи в разные дни.</div></div>
   <div class="pr"><div class="h"><span><span class="k" lang="ja">体</span>Вес</span><b>${w?w.s+" за "+w.days+" дн":"—"}</b></div><div class="m">Только изменение за последние 30 дней, без цели и оценок.</div></div>
  </div></div></div>`}
{const E=$("#pathBox");
const tg=()=>{PO=!PO;E.classList.toggle("open",PO);const s=$("#pStrip");s&&s.setAttribute("aria-expanded",PO)};
E.addEventListener("click",e=>{if(e.target.closest("#pStrip"))tg()});
E.addEventListener("keydown",e=>{if(e.target.id==="pStrip"&&(e.key==="Enter"||e.key===" ")){e.preventDefault();tg()}});
E.addEventListener("change",e=>{const t=e.target,G=S.life.goals;if(t.id==="pDef")G.defense=t.value||"";else if(t.id==="pMon")G.money=Math.max(0,+String(t.value).replace(",",".")||0);else return;save();pathPaint()})}

/* ---------- фокус 集中 ---------- */
let FZT=null,FZA=false;
const fzEl=$("#fz"),fzMs=f=>f.paused?f.acc:f.acc+Math.max(0,Date.now()-f.start);
const fzFmt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
function fzOpen(){const f=S.life.focus;if(f){fzShow();return}
  const sh=$("#sheet");sh.hidden=false;sh.innerHTML=`<div class="shin" role="dialog" aria-label="Фокус"><div class="row between"><h2><span class="kj kj-i" aria-hidden="true">集中</span>Фокус</h2><button class="btn ghost sm" data-z="x">Отмена</button></div><p class="note" style="margin:0">Блок для диплома. Выбери длину, остальное закрой.</p><div class="opts">${[25,60,90].map(m=>`<button data-m="${m}">${m}<small>минут</small></button>`).join("")}</div></div>`}
$("#sheet").addEventListener("click",e=>{const sh=$("#sheet"),b=e.target.closest("[data-m]");
  if(b){const m=+b.dataset.m;S.life.focus={start:Date.now(),dur:m,paused:null,acc:0,d:TODAY()};save();sh.hidden=true;fzShow();if(!$("#v-life").hidden)lifePaint();return}
  if(e.target===sh||e.target.closest("[data-z=x]"))sh.hidden=true});
function fzShow(){const f=S.life.focus;if(!f)return;FZA=false;fzEl.hidden=false;document.body.classList.add("nos");fzDraw();clearInterval(FZT);FZT=setInterval(fzTick,250)}
function fzDraw(){const f=S.life.focus;if(!f)return;const ms=fzMs(f),tot=f.dur*6e4,ask=FZA&&ms>=20*6e4;
  fzEl.innerHTML=`<div class="fzin"><div class="fzk" lang="ja">集中</div><div class="ensow fzr">${enso(Math.max(.001,1-ms/tot))}<div class="fzc"><div class="fzt" id="fzT" role="timer">${fzFmt(tot-ms)}</div><div class="note">Диплом · ${f.dur} мин${f.paused?" · пауза":""}</div></div></div>
   ${FZA?`<div class="fzb"><p style="margin:0 0 10px;font-weight:500">Засчитать блок?</p><div class="row" style="justify-content:center"><button class="btn" data-z="y">Да</button><button class="btn ghost" data-z="n">Нет</button><button class="btn ghost" data-z="b">Назад</button></div></div>`
   :`<div class="row fzb"><button class="btn ghost" data-z="p">${f.paused?"Продолжить":"Пауза"}</button><button class="btn ghost" data-z="s">Стоп</button></div>`}</div>`}
function fzTick(){const f=S.life.focus;if(!f){fzClose();return}const ms=fzMs(f),tot=f.dur*6e4;if(ms>=tot){fzFinish(true);return}
  const t=$("#fzT");if(t)t.textContent=fzFmt(tot-ms);const fr=Math.max(.001,1-ms/tot);const a=fzEl.querySelector(".ea"),b=fzEl.querySelector(".eb");a&&a.setAttribute("stroke-dasharray",(fr*88).toFixed(2)+" 100");b&&b.setAttribute("stroke-dasharray",(fr*85).toFixed(2)+" 100")}
function fzClose(){clearInterval(FZT);FZT=null;fzEl.hidden=true;fzEl.innerHTML="";document.body.classList.remove("nos")}
function fzFinish(ok){const f=S.life.focus;S.life.focus=null;fzClose();FZA=false;if(!f){return}
  if(ok){const k=f.d&&f.d<=TODAY()?f.d:TODAY(),r=lfRec(k),x=LF.marks.find(m=>m.k==="diploma"),mx=x?x.max:3;
    if((r.m.diploma||0)<mx){r.m.diploma=(r.m.diploma||0)+1;hap("success");toast("<b>Блок диплома засчитан</b>")}else toast("Фокус завершён, дневной лимит блоков уже набран")}
  save();if(!$("#v-life").hidden)lifePaint()}
fzEl.addEventListener("click",e=>{const b=e.target.closest("[data-z]");const f=S.life.focus;if(!b||!f)return;const z=b.dataset.z;
  if(z==="p"){if(f.paused){f.start=Date.now();f.paused=null}else{f.acc=fzMs(f);f.paused=Date.now()}save();fzDraw()}
  else if(z==="s"){if(fzMs(f)>=20*6e4){if(!f.paused){f.acc=fzMs(f);f.paused=Date.now();save()}FZA=true;fzDraw()}else fzFinish(false)}
  else if(z==="y")fzFinish(true);else if(z==="n")fzFinish(false);
  else if(z==="b"){FZA=false;if(f.paused){f.start=Date.now();f.paused=null;save()}fzDraw()}});
/* вернуться в таймер после закрытия приложения: засчитать закончившийся или показать идущий */
function fzBoot(){const f=S.life.focus;if(!f)return;if(fzMs(f)>=f.dur*6e4){fzFinish(true);return}if(fzEl.hidden)fzShow()}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&S.life.focus)fzTick()});


/* ---------- курс 課 ---------- */
const CRS={idx:null,units:{}};
const crRead=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const crOkUnit=d=>!!d&&Array.isArray(d.lessons)&&d.lessons.some(l=>l&&typeof l.id==="string");
const KANJI=/[一-鿿々]/;
/* [漢字|かんじ] -> ruby, всё остальное экранируется */
function fg(s){s=String(s??"");let o="",i=0,m;const re=/\[([^|\]]+)\|([^\]]+)\]/g;while((m=re.exec(s))){o+=esc(s.slice(i,m.index))+`<ruby>${esc(m[1])}<rt>${esc(m[2])}</rt></ruby>`;i=m.index+m[0].length}return o+esc(s.slice(i))}
const fgS=s=>String(s??"").replace(/\[([^|\]]+)\|([^\]]+)\]/g,"$2");
const fgN=s=>fg(s).replace(/\n/g,"<br>");
const plRu=(n,a)=>{const m=n%100,k=n%10;return m>10&&m<20?a[2]:k===1?a[0]:k>1&&k<5?a[1]:a[2]};
const shuf=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r};
const crFuri=()=>document.documentElement.classList.toggle("nofuri",S.jp.furi===false);
function crInit(){const i=crRead("course-index");if(i&&Array.isArray(i.units)){CRS.idx=i;i.units.forEach(u=>{const d=crRead("course-"+u.id);if(crOkUnit(d))CRS.units[u.id]=d})}}
const crAll=()=>{const out=[];(CRS.idx?CRS.idx.units:[]).forEach(u=>{const d=CRS.units[u.id];(d?d.lessons:[]).filter(l=>l&&typeof l.id==="string").forEach(l=>out.push({l,u}))});return out};
const crTotal=()=>CRS.idx?CRS.idx.units.reduce((a,u)=>a+(CRS.units[u.id]?CRS.units[u.id].lessons.filter(l=>l&&l.id).length:3),0):0;
const crLvl=()=>String((CRS.idx&&CRS.idx.level)||"A1").split("·")[0].trim();
/* прогресс для полосы «道»: eta по урокам за последние 14 дней */
function crStat(){if(!CRS.idx)return null;const all=crAll();if(!all.length)return null;const done=S.jp.course.done,T=TODAY(),dn=all.filter(x=>done[x.l.id]),nd=dn.length,tot=Math.max(crTotal(),nd);
  const rec=dn.map(x=>done[x.l.id].d).filter(d=>d>=addDays(T,-14)&&d<=T).sort();let eta=null;
  if(nd>=tot)eta="done";else if(rec.length>=2){const span=Math.min(14,Math.max(7,dayDiff(rec[0],T)+1)),n=Math.ceil((tot-nd)/(rec.length/span));if(n<3650)eta=addDays(T,n)}
  return{nd,tot,eta}}
const CR_ROW=88,CR_XS=[14,30,46,30];
function crsPaint(){const el=$("#jpCourse");if(!el)return;crFuri();
  if(!CRS.idx){el.innerHTML=`<div class="card"><p class="muted" style="margin:0">Курс загружается…</p></div>`;return}
  const all=crAll(),done=S.jp.course.done,isD=x=>!!done[x.l.id],nd=all.filter(isD).length,tot=Math.max(crTotal(),nd),nxt=all.find(x=>!isD(x)),fo=S.jp.furi!==false;
  const top=`<div class="cscont"><div class="row between"><div><span class="kj" aria-hidden="true">課程</span><b class="cstat">${nxt?`Урок ${nd+1} из ${tot}`:`Пройдено ${nd} из ${tot}`} · ${esc(crLvl())}</b></div><button class="btn ghost sm" data-c="furi" aria-pressed="${fo}">Фуригана: ${fo?"вкл":"выкл"}</button></div>
    <div class="bar" role="img" aria-label="Пройдено ${nd} из ${tot}"><b class="ok" style="width:${tot?nd/tot*100:0}%"></b></div>
    ${nxt?`<button class="btn cgo" data-c="les" data-id="${esc(nxt.l.id)}">Продолжить<small>${esc(nxt.l.n||"")}</small></button>`:`<p class="note" style="margin:0">Все доступные уроки пройдены. Новые появятся позже.</p>`}</div>`;
  const units=CRS.idx.units.map((u,ui)=>{const ls=all.filter(x=>x.u===u),dn=ls.filter(isD).length;
    const head=`<div class="cuh"><span class="cseal" aria-hidden="true">${String(ui+1).padStart(2,"0")}</span><div class="cut"><h3>${esc(u.n)}</h3><div class="cjp ja" lang="ja">${esc(u.jp||"")}</div></div></div><p class="cgoal">${esc(u.goal||"")}</p>`;
    if(!ls.length)return `<section class="cunit soon" aria-label="${esc(u.n)}">${head}<div class="csoon"><span lang="ja">準備中</span>Скоро</div></section>`;
    const pts=ls.map((x,i)=>[CR_XS[i%4],i*CR_ROW+CR_ROW/2]);let svg="";
    pts.forEach((p,i)=>{if(i){const q=pts[i-1],m=(q[1]+p[1])/2;svg+=`<path d="M${q[0]} ${q[1]}C${q[0]} ${m} ${p[0]} ${m} ${p[0]} ${p[1]}" class="${isD(ls[i-1])?"d":""}" vector-effect="non-scaling-stroke"/>`}});
    const nodes=ls.map((x,i)=>{const gi=all.indexOf(x),d=done[x.l.id],open=gi===0||isD(all[gi-1]),st=d?"done":open?"cur":"lock",first=nxt===x,nw=(x.l.words||[]).length;
      return `<button class="cn ${st}${first?" first":""}" style="left:${pts[i][0]}%;top:${i*CR_ROW+(CR_ROW-56)/2}px" data-c="les" data-id="${esc(x.l.id)}" aria-label="Урок ${i+1}: ${esc(x.l.n||"")}${d?", пройден":st==="lock"?", закрыт":""}">${d?'<span lang="ja">済</span>':i+1}</button>
      <button class="cnl ${st==="lock"?"lock":""}" style="left:calc(${pts[i][0]}% + 40px);top:${i*CR_ROW+(CR_ROW-44)/2}px" data-c="les" data-id="${esc(x.l.id)}" tabindex="-1" aria-hidden="true"><b>${esc(x.l.n||"")}</b><small>${d?"済 · "+d.acc+"%":nw+" "+plRu(nw,["слово","слова","слов"])}</small></button>`}).join("");
    return `<section class="cunit" aria-label="${esc(u.n)}">${head}<div class="cup"><div class="bar"><b class="ok" style="width:${dn/ls.length*100}%"></b></div><span>${dn}/${ls.length} ${plRu(ls.length,["урок","урока","уроков"])}</span></div>
      <div class="cpath" style="height:${ls.length*CR_ROW}px"><svg viewBox="0 0 100 ${ls.length*CR_ROW}" preserveAspectRatio="none" style="height:${ls.length*CR_ROW}px" aria-hidden="true">${svg}</svg>${nodes}</div></section>`}).join("");
  el.innerHTML=top+units}
function jpView(){const v=S.jp.view;$$("#jpSeg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));$("#jpCourse").hidden=v!=="course";$("#jpTrain").hidden=$("#jpProg").hidden=v!=="review";$("#jpDict").hidden=v!=="dict";crFuri();if(v==="course")crsPaint()}
function crsOpen(id){const all=crAll(),i=all.findIndex(x=>x.l.id===id);if(i<0)return;const done=S.jp.course.done;
  if(i===0||done[id]||done[all[i-1].l.id]){lpOpen(id);return}
  crAsk("Пропустить вперёд?","Предыдущие уроки ещё не пройдены. Всё равно начать этот?","Начать","Отмена",()=>lpOpen(id))}
function crAsk(title,text,yes,no,cb){const s=$("#csheet");s.hidden=false;s._cb=cb;s.innerHTML=`<div class="shin" role="dialog" aria-label="${esc(title)}"><h2>${esc(title)}</h2><p class="muted" style="margin:0">${esc(text)}</p><div class="row"><button class="btn" data-q="y">${esc(yes)}</button><button class="btn ghost" data-q="n">${esc(no)}</button></div></div>`}
function crSheet(html){const s=$("#csheet");s.hidden=false;s._cb=null;s.innerHTML=`<div class="shin" role="dialog" style="max-height:80vh;overflow:auto">${html}<button class="btn ghost" data-q="n">Закрыть</button></div>`}
$("#csheet").addEventListener("click",e=>{const s=$("#csheet"),b=e.target.closest("[data-q]");if(b){const cb=s._cb;s.hidden=true;if(b.dataset.q==="y"&&cb)cb();return}if(e.target===s)s.hidden=true});
{const V=$("#v-jp");
V.addEventListener("click",e=>{const t=e.target,b=t.closest("#jpSeg button,[data-c]");if(!b)return;
  if(b.closest("#jpSeg")){S.jp.view=b.dataset.v;save();jpView();return}
  const c=b.dataset.c;if(c==="les")crsOpen(b.dataset.id);else if(c==="furi"){S.jp.furi=S.jp.furi===false;save();crsPaint()}})}

/* ----- плеер урока ----- */
let LP=null;
const LP_KIK={choose:"Переведи",pairs:"Найди пары",gap:"Вставь пропущенное",order:"Составь предложение",listen:"Послушай",dialog:"Вопрос по диалогу",tf:"Верно ли перевод?"};
const exOk=e=>{if(!e||typeof e!=="object")return false;const o=e.o,A=Array.isArray,okA=A(o)&&o.length>=2&&Number.isInteger(e.a)&&e.a>=0&&e.a<o.length;
  switch(e.t){case"choose":return okA&&!!e.q;case"listen":return okA&&!!e.say;case"dialog":return okA&&!!e.q;case"gap":return okA&&typeof e.jp==="string"&&e.jp.includes("＿");
    case"pairs":return A(e.p)&&e.p.length>=2&&e.p.every(p=>A(p)&&p.length>=2);case"order":return A(e.tiles)&&e.tiles.length>0;case"tf":return typeof e.jp==="string"&&typeof e.a==="boolean"}return false};
function lpOpen(id){const x=crAll().find(y=>y.l.id===id);if(!x)return;const L=x.l;
  if(!Object.keys(JPM).length&&(L.words||[]).length){toast("Словарь загружается…");return}
  const words=(L.words||[]).map(i=>JPM[i]&&JPM[i].c?Object.assign({id:i},JPM[i].c):null).filter(Boolean),extra=(L.extra||[]).filter(w=>w&&w.w&&w.ru).map(w=>({w:w.w,r:w.r||w.w,ru:w.ru,pos:w.pos||"",ex:w.ex,exr:w.exr,exru:w.exru,extra:true})),all=[...words,...extra];
  const hasD=L.dialog&&Array.isArray(L.dialog.lines)&&L.dialog.lines.length,steps=[];
  all.forEach((w,i)=>steps.push({k:"w",w,n:i+1,m:all.length}));if(hasD)steps.push({k:"dlg"});
  (L.grammar||[]).forEach(g=>g&&steps.push({k:"gr",g}));(L.ex||[]).filter(exOk).forEach(e=>steps.push({k:"ex",e}));
  LP={x,L,steps,i:0,words:all,srs:words,sec:0,last:Date.now(),ok:0,tot:0,tok:0,X:null,fin:null,tr:false};
  crFuri();document.body.classList.add("nos");const el=$("#lp");el.hidden=false;el.className="lp";
  el.innerHTML=`<div class="lpin"><div class="lph"><button data-l="x" aria-label="Закрыть">✕</button><div class="lpbar" role="progressbar" aria-label="Прогресс урока"><b id="lpBar" style="width:0%"></b></div><button class="lpff" data-l="furi" lang="ja" aria-label="Фуригана" aria-pressed="${S.jp.furi!==false}">ふ</button></div><div class="lpb" id="lpb"></div><div class="lpfoot" id="lpfoot"></div></div><div class="lfb" id="lfb" aria-live="polite"></div>`;
  lpPaint()}
function lpStop(){if(LP)LP.tok++;try{speechSynthesis.cancel()}catch(e){}}
function lpClose(){lpStop();LP=null;const el=$("#lp");el.hidden=true;el.innerHTML="";document.body.classList.remove("nos");if(!$("#v-jp").hidden)jpView()}
function lpAdv(){const n=Date.now();LP.sec+=Math.min(60,(n-LP.last)/1000);LP.last=n}
function crSay(t,end,pitch){if(!JV||!t){end&&end();return}try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";u.voice=JV;u.rate=.85;if(pitch)u.pitch=pitch;if(end){u.onend=end;u.onerror=end}speechSynthesis.speak(u)}catch(e){end&&end()}}
const lpUnder=()=>LP.steps.length?LP.i/LP.steps.length*100:0;
function lpPaint(){const el=$("#lp");lpStop();el.classList.remove("fb");const fb=$("#lfb");fb.classList.remove("on");fb.innerHTML="";
  const s=LP.steps[LP.i];$("#lpBar").style.width=lpUnder()+"%";if(!s){lpResult();return}
  const b=$("#lpb"),f=$("#lpfoot");let h="",ft=`<button class="btn lpgo" data-l="next">Дальше</button>`;LP.X={};
  if(s.k==="w")h=lpWord(s);else if(s.k==="dlg")h=lpDlg();else if(s.k==="gr")h=lpGram(s);
  else{h=lpEx(s);if(s.e.t==="gap"||s.e.t==="order")ft=`<button class="btn lpgo" data-l="check" disabled>Проверить</button>`;else ft=""}
  b.innerHTML=h;f.innerHTML=ft;b.scrollTop=0;
  if(s.k==="ex"&&s.e.t==="listen"&&JV)setTimeout(()=>{if(LP&&LP.steps[LP.i]===s)jpSay(fgS(s.e.say))},350)}
function lpWord(s){const w=s.w,hk=KANJI.test(w.w)&&w.r&&w.r!==w.w,len=[...w.w].length,fs=Math.max(30,Math.min(64,Math.floor(240/len)));
  return `<div class="lpk">Новое слово · ${s.n} из ${s.m}</div><div class="lw"><div class="lwj" lang="ja" style="font-size:${fs}px">${hk?`<ruby>${esc(w.w)}<rt>${esc(w.r)}</rt></ruby>`:esc(w.w)}</div>${w.r&&w.r!==w.w?`<div class="lwr ja" lang="ja">${esc(w.r)}</div>`:""}<button class="spk" data-say="${esc(w.r||w.w)}" aria-label="Произнести">${ICO_SPK}</button><div class="lwru">${esc(w.ru)}</div>${w.pos?`<div class="jpos">${esc(w.pos)}</div>`:""}
    ${w.ex?`<div class="jex"><div class="exj" lang="ja">${esc(w.ex)}<button class="spk" data-say="${esc(w.exr||w.ex)}" aria-label="Произнести пример">${ICO_SPK}</button></div>${w.exr?`<div class="exr" lang="ja">${esc(w.exr)}</div>`:""}${w.exru?`<div class="exru">${esc(w.exru)}</div>`:""}</div>`:""}</div>`}
function lpDlgHtml(){const d=LP.L.dialog,who=[];d.lines.forEach(l=>{if(!who.includes(l.who))who.push(l.who)});
  return d.lines.map((l,i)=>`<div class="lbub ${who.indexOf(l.who)%2?"r":""}" role="button" tabindex="0" data-l="tr" data-i="${i}"><small class="who">${esc(l.who||"")}</small><div class="lj ja" lang="ja">${fg(l.jp)}</div><div class="ltr" ${LP.tr?"":"hidden"}>${esc(l.ru||"")}</div></div>`).join("")}
function lpDlg(){const d=LP.L.dialog;return `<div class="lpk">Диалог</div><h2>${esc(d.n||"Диалог")}</h2><div class="row"><button class="btn ghost sm ttsonly" data-l="dlgplay">▶ Слушать</button><button class="btn ghost sm" data-l="trall">${LP.tr?"Скрыть перевод":"Показать перевод"}</button></div><div class="ldlg" id="ldlg">${lpDlgHtml()}</div><p class="note" style="margin:0">Нажми на реплику, чтобы увидеть перевод.</p>`}
function lpGram(s){const g=s.g;return `<div class="lpk">Грамматика</div><div class="lg"><h3 lang="ja">${fg(g.n||"")}</h3><p>${fgN(g.text||"")}</p>${(g.ex||[]).length?`<div class="lgx">${g.ex.map(x=>`<div><div class="ja" lang="ja">${fg(x[0])}</div><span>${esc(x[1]||"")}</span></div>`).join("")}</div>`:""}</div>`}
const lpOpt=(e,i,ja)=>`<button class="lo ${ja?"ja":""}" data-l="opt" data-i="${i}" ${ja?'lang="ja"':""}>${ja?fg(e.o[i]):esc(e.o[i])}</button>`;
function lpEx(s){const e=s.e,X=LP.X;X.t=e.t;X.done=false;let h=`<div class="lpk">${LP_KIK[e.t]||""}</div>${s.retry?`<span class="lpretry">Повтор</span>`:""}`;
  if(e.t==="choose"){const ja=e.qa==="ru";h+=(ja?`<div class="lq">${esc(e.q)}</div>`:`<div class="lbig ja" lang="ja">${fg(e.q)}</div>`)+`<div class="lopts">${e.o.map((_,i)=>lpOpt(e,i,ja)).join("")}</div>`}
  else if(e.t==="listen"){h+=(JV?`<button class="lplay" data-l="play" aria-label="Прослушать">${ICO_SPK}</button>`:`<div class="lbig ja" lang="ja">${fg(e.say)}</div><p class="note" style="text-align:center;margin:0">Озвучки нет — прочитай</p>`)+`<div class="lopts">${e.o.map((_,i)=>lpOpt(e,i,false)).join("")}</div>`}
  else if(e.t==="dialog"){h+=`<div class="lq">${esc(e.q)}</div>${LP.L.dialog?`<button class="btn ghost sm" style="align-self:center" data-l="dlgopen">Открыть диалог</button>`:""}<div class="lopts">${e.o.map((_,i)=>lpOpt(e,i,false)).join("")}</div>`}
  else if(e.t==="tf"){h+=`<div class="lbig ja" lang="ja">${fg(e.jp)}</div><div class="lq" style="font-size:20px">${esc(e.ru||"")}</div><div class="ltf"><button class="lo" data-l="tf" data-v="1">Верно</button><button class="lo" data-l="tf" data-v="0">Неверно</button></div>`}
  else if(e.t==="pairs"){X.L=shuf(e.p.map((_,i)=>i));X.R=shuf(e.p.map((_,i)=>i));X.m=new Set();X.sl=-1;X.sr=-1;X.miss=0;X.fl=null;h+=`<div class="lpp" id="lpp">${lpPairs()}</div>`}
  else if(e.t==="gap"){X.sel=-1;const p=e.jp.split("＿");h+=`<div class="lgap ja" lang="ja">${fg(p[0])}<span class="gb" id="gb" data-l="blank" role="button" tabindex="0" aria-label="Пропуск">&nbsp;</span>${fg(p.slice(1).join("＿"))}</div>${e.ru?`<div class="lru">${esc(e.ru)}</div>`:""}<div class="lchips" id="lchips">${e.o.map((o,i)=>`<button class="lc" data-l="chip" data-i="${i}" lang="ja">${fg(o)}</button>`).join("")}</div>`}
  else if(e.t==="order"){const T=[...e.tiles,...(e.extra||[])];let b=T.map((_,i)=>i);for(let k=0;k<6;k++){b=shuf(b);if(T.length<2||b.slice(0,e.tiles.length).some((v,i)=>v!==i))break}X.T=T;X.bank=b;X.pl=[];h+=`<div class="lq" style="font-size:22px">${esc(e.ru||"")}</div><div class="lans" id="lans"></div><div class="lbank" id="lbank"></div>`}
  if(e.t==="order")setTimeout(lpOrd,0);return h}
function lpPairs(){const e=LP.steps[LP.i].e,X=LP.X,c=(side,i)=>{const m=X.m.has(i),sel=side==="l"?X.sl===i:X.sr===i,fl=X.fl&&(side==="l"?X.fl[0]===i:X.fl[1]===i);return `class="lpi ${side==="l"?"ja":""} ${m?"mt":""} ${sel?"sel":""} ${fl?"fl":""}" data-l="p${side}" data-i="${i}" ${m?"disabled":""}`};
  return `<div class="col">${X.L.map(i=>`<button ${c("l",i)} lang="ja">${fg(e.p[i][0])}</button>`).join("")}</div><div class="col">${X.R.map(i=>`<button ${c("r",i)}>${esc(e.p[i][1])}</button>`).join("")}</div>`}
function lpOrd(){const X=LP.X,e=LP.steps[LP.i]&&LP.steps[LP.i].e;if(!e||e.t!=="order"||!$("#lans"))return;
  $("#lans").innerHTML=X.pl.map(i=>`<button class="lt" data-l="tile-a" data-i="${i}" lang="ja">${fg(X.T[i])}</button>`).join("");
  $("#lbank").innerHTML=X.bank.map(i=>`<button class="lt ${X.pl.includes(i)?"used":""}" data-l="tile-b" data-i="${i}" lang="ja" ${X.pl.includes(i)?"disabled tabindex=-1":""}>${fg(X.T[i])}</button>`).join("");
  const c=$(".lpgo[data-l=check]");if(c)c.disabled=!X.pl.length}
/* ответ: показать нижнюю панель, учесть первую попытку, поставить повтор в конец */
function lpAnswer(ok,right,extra,why){const X=LP.X;if(X.done)return;X.done=true;const s=LP.steps[LP.i];
  if(!s.retry){LP.tot++;if(ok)LP.ok++;else LP.steps.push({k:"ex",e:s.e,retry:true})}
  const fb=$("#lfb");fb.innerHTML=`<div class="lfbin ${ok?"ok":"no"}"><div class="lfbh"><span class="lfk" lang="ja" aria-hidden="true">${ok?"正解":"残念"}</span><span>${ok?"Верно":"Неверно"}</span></div>${!ok&&right?`<div class="lfa">Правильно: <span class="ja" lang="ja">${right}</span></div>`:""}${extra?`<div class="lfa">${extra}</div>`:""}${why?`<p class="lfw">${fg(why)}</p>`:""}<button class="btn lpgo" data-l="next">Дальше</button></div>`;
  $("#lpfoot").innerHTML="";$("#lp").classList.add("fb");requestAnimationFrame(()=>{fb.classList.add("on");const nb=fb.querySelector(".lpgo");nb&&nb.focus({preventScroll:true})});if(!ok)hap("error")}
function lpMark(e,i,ok){$$("#lpb .lo").forEach((b,j)=>{b.disabled=true;b.classList.toggle("good",j===e.a);b.classList.toggle("bad",j===i&&!ok)})}
function lpNext(){lpAdv();LP.i++;lpPaint()}
function lpFinish(){const J=S.jp,T=TODAY(),L=LP.L,id=L.id;lpAdv();const sec=Math.round(LP.sec),acc=LP.tot?Math.round(LP.ok/LP.tot*100):100,prev=J.course.done[id];
  J.course.done[id]=prev?{d:prev.d,acc:Math.max(prev.acc||0,acc),sec}:{d:T,acc,sec};
  let added=0;LP.srs.forEach(w=>{if(!J.cards[w.id]){J.cards[w.id]={st:"rev",iv:1,ef:2.5,due:addDays(T,1),reps:1,lapses:0};added++}});
  const lg=jpLog();lg.sec+=sec;if(!prev)lg.les=(lg.les||0)+1;
  const nx=crAll().find(x=>!J.course.done[x.l.id]);J.course.cur=nx?nx.l.id:"";JS=null;save();hap("success");jpCount();LP.fin={acc,sec,added}}
function lpResult(){if(!LP.fin)lpFinish();const f=LP.fin,m=Math.floor(f.sec/60),sc=f.sec%60,b=$("#lpb");$("#lpBar").style.width="100%";
  b.innerHTML=`<div class="lres"><div class="ensow big" role="img" aria-label="Точность ${f.acc}%">${enso(f.acc/100)}<b class="ensn">${f.acc}%</b></div><div class="jdk2" lang="ja">完了</div><h2>Урок пройден</h2><p class="muted" style="margin:0">${esc(LP.L.n||"")}</p>
    <div class="lstat"><div><b>${f.acc}%</b><span>точность с первой попытки</span></div><div><b>${m}:${String(sc).padStart(2,"0")}</b><span>время</span></div><div><b>${LP.words.length}</b><span>${plRu(LP.words.length,["слово","слова","слов"])}</span></div></div>
    ${LP.words.length?`<div class="lwl">${LP.words.map(w=>`<div><span class="ja" lang="ja">${KANJI.test(w.w)&&w.r&&w.r!==w.w?`<ruby>${esc(w.w)}<rt>${esc(w.r)}</rt></ruby>`:esc(w.w)}</span><span>${esc(w.ru)}</span></div>`).join("")}</div>`:""}
    ${f.added?`<p class="note" style="margin:6px 0 0">Слова добавлены в повторение: завтра они появятся во вкладке «Повторение».</p>`:""}</div>`;
  $("#lpfoot").innerHTML=`<button class="btn lpgo" data-l="course">К курсу</button><button class="btn ghost" data-l="review">Повторить слова</button>`}
function lpPlayDlg(){const lines=LP.L.dialog.lines,tok=++LP.tok;let i=0;const who=[];lines.forEach(l=>{if(!who.includes(l.who))who.push(l.who)});
  const bs=$$("#ldlg .lbub"),hl=k=>bs.forEach((b,j)=>b.classList.toggle("say",j===k)),btn=$("[data-l=dlgplay]");if(btn)btn.textContent="■ Стоп";
  const step=()=>{if(!LP||LP.tok!==tok)return;if(i>=lines.length){hl(-1);const b=$("[data-l=dlgplay]");if(b)b.textContent="▶ Слушать";return}const k=i++;hl(k);crSay(fgS(lines[k].jp),()=>{if(LP&&LP.tok===tok)setTimeout(step,250)},who.indexOf(lines[k].who)%2?1.25:1)};step()}
$("#lp").addEventListener("click",e=>{if(!LP)return;const sb=e.target.closest("[data-say]");if(sb){jpSay(sb.dataset.say);return}
  const b=e.target.closest("[data-l]");if(!b||b.disabled)return;const a=b.dataset.l,s=LP.steps[LP.i],ex=s&&s.k==="ex"?s.e:null,X=LP.X,i=+b.dataset.i;
  if(a==="x"){if(LP.fin)lpClose();else crAsk("Выйти?","Прогресс урока не сохранится.","Выйти","Остаться",lpClose);return}
  if(a==="furi"){S.jp.furi=S.jp.furi===false;save();crFuri();b.setAttribute("aria-pressed",S.jp.furi!==false);return}
  if(a==="next"){lpNext();return}
  if(a==="course"){lpClose();window.scrollTo(0,0);return}
  if(a==="review"){lpClose();S.jp.view="review";save();jpView();window.scrollTo(0,0);return}
  if(a==="tr"){const t=b.querySelector(".ltr");t.hidden=!t.hidden;return}
  if(a==="trall"){LP.tr=!LP.tr;$$("#ldlg .ltr").forEach(t=>t.hidden=!LP.tr);b.textContent=LP.tr?"Скрыть перевод":"Показать перевод";return}
  if(a==="dlgplay"){const pl=b.textContent.startsWith("■");if(pl){lpStop();b.textContent="▶ Слушать";$$("#ldlg .lbub").forEach(x=>x.classList.remove("say"))}else lpPlayDlg();return}
  if(a==="dlgopen"){const who=[];LP.L.dialog.lines.forEach(l=>{if(!who.includes(l.who))who.push(l.who)});crSheet(`<h2>${esc(LP.L.dialog.n||"Диалог")}</h2><div class="ldlg">${LP.L.dialog.lines.map(l=>`<div class="lbub ${who.indexOf(l.who)%2?"r":""}"><small class="who">${esc(l.who||"")}</small><div class="lj ja" lang="ja">${fg(l.jp)}</div><div class="ltr">${esc(l.ru||"")}</div></div>`).join("")}</div>`);return}
  if(!ex||X.done)return;
  if(a==="play"){jpSay(fgS(ex.say));return}
  if(a==="opt"){const ok=i===ex.a,ja=ex.t==="choose"&&ex.qa==="ru";lpMark(ex,i,ok);
    lpAnswer(ok,ja?fg(ex.o[ex.a]):esc(ex.o[ex.a]),ex.t==="listen"?`<span class="ja" lang="ja">${fg(ex.say)}</span>`:"",ex.why);return}
  if(a==="tf"){const ok=(b.dataset.v==="1")===ex.a;$$("#lpb .lo").forEach(x=>{x.disabled=true;x.classList.toggle("good",(x.dataset.v==="1")===ex.a);x.classList.toggle("bad",x===b&&!ok)});lpAnswer(ok,ex.a?"Верно":"Неверно","",ex.why);return}
  if(a==="pl"||a==="pr"){const side=a;if(X.m.has(i))return;if(side==="pl")X.sl=X.sl===i?-1:i;else X.sr=X.sr===i?-1:i;
    if(X.sl>=0&&X.sr>=0){if(X.sl===X.sr)X.m.add(X.sl);else{X.miss++;X.fl=[X.sl,X.sr]}const fl=!!X.fl&&X.sl!==X.sr;X.sl=X.sr=-1;$("#lpp").innerHTML=lpPairs();X.fl=null;
      if(fl)setTimeout(()=>{$$("#lpp .fl").forEach(x=>x.classList.remove("fl"))},550);
      if(X.m.size===ex.p.length){const ok=X.miss<=1;lpAnswer(ok,"",`Все пары найдены${X.miss?`, ошибок: ${X.miss}`:""}`,ex.why)}return}
    $("#lpp").innerHTML=lpPairs();return}
  if(a==="chip"){X.sel=X.sel===i?-1:i;$$("#lchips .lc").forEach((c,j)=>c.classList.toggle("used",j===X.sel));const g=$("#gb");g.innerHTML=X.sel>=0?fg(ex.o[X.sel]):"&nbsp;";$(".lpgo[data-l=check]").disabled=X.sel<0;return}
  if(a==="blank"){if(X.sel>=0){X.sel=-1;$$("#lchips .lc").forEach(c=>c.classList.remove("used"));$("#gb").innerHTML="&nbsp;";$(".lpgo[data-l=check]").disabled=true}return}
  if(a==="tile-b"){X.pl.push(i);lpOrd();return}
  if(a==="tile-a"){X.pl=X.pl.filter(v=>v!==i);lpOrd();return}
  if(a==="check"){if(ex.t==="gap"){if(X.sel<0)return;const ok=X.sel===ex.a,p=ex.jp.split("＿");$("#gb").classList.add(ok?"good":"bad");$$("#lchips .lc").forEach(c=>c.disabled=true);
      lpAnswer(ok,fg(p[0]+ex.o[ex.a]+p.slice(1).join("＿")),"",ex.why)}
    else if(ex.t==="order"){if(!X.pl.length)return;const ok=X.pl.map(v=>X.T[v]).join("")===ex.tiles.join("");$("#lans").classList.add(ok?"good":"bad");$$("#lbank .lt, #lans .lt").forEach(c=>c.disabled=true);lpAnswer(ok,fg(ex.tiles.join("")),"",ex.why)}}});
addEventListener("keydown",e=>{if(e.key==="Escape"&&LP&&$("#csheet").hidden){const x=$("#lp [data-l=x]");x&&x.click()}});

/* загрузка курса: кэш в localStorage, свежие файлы с сервера */
async function crLoad(){const j=u=>fetch(u+"?v="+TODAY(),{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);
  const idx=await j("data/course/index.json");if(!idx||!Array.isArray(idx.units))return;
  try{localStorage.setItem("course-index",JSON.stringify(idx))}catch(e){}CRS.idx=idx;
  await Promise.all(idx.units.map(async u=>{const f=typeof u.file==="string"&&/^data\/course\/[\w.-]+\.json$/.test(u.file)?u.file:"data/course/"+u.id+".json",d=await j(f);if(crOkUnit(d)){CRS.units[u.id]=d;try{localStorage.setItem("course-"+u.id,JSON.stringify(d))}catch(e){}}}));
  if(!LP&&!$("#v-jp").hidden&&S.jp.view==="course")crsPaint();if(!$("#v-life").hidden)pathPaint()}
crInit();

/* ---------- старт ---------- */
route();
/* общие шахматные задачи из базы аккаунта (их пишет ежедневный скрипт) */
async function loadShared(db){try{
  const ch=await db.collection("chess").get();ch.docs.forEach(d=>{const ps=d.data().puzzles;if(Array.isArray(ps))ps.forEach(p=>{if(p&&p.fen&&p.t&&!POOL.some(q=>q.fen===p.fen))POOL.push({m:+p.m||1,fen:String(p.fen),t:p.t})})})}catch(e){}}
(async()=>{try{if(!window.claude?.use)return;const db=await claude.use("db"),user=await claude.use("user");if(!db||!user)return;const id=await user.id();if(!id)return;
  loadShared(db);dbRef=db.collection("data/users/"+id).doc("state");const tm=setTimeout(()=>$("#sync").textContent="Аккаунт недоступен, сохраняю в браузере",10000);
  const snap=await dbRef.get();clearTimeout(tm);
  if(snap.exists){const r=JSON.parse(snap.data().state||"{}");if((r.updated||0)>(S.updated||0)){S=fix(r);tidy();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}route()}}
  if(!snap.exists||(S.updated||0)>0)push();$("#sync").textContent="Сохранено в аккаунте"}catch(e){$("#sync").textContent="Сохраняю в этом браузере"}})();

/* ---------- Шахматы: гамбиты, эндшпиль, партия с компьютером, координаты ---------- */
/* доска на правилах chess.js */
function cBoard(root,o){let sel=null,hint=null;
  function draw(){const g=o.game(),B=g.board(),flip=o.orient()==="b",last=o.last?o.last():null,turn=g.turn(),dests=sel?g.moves({square:sel,verbose:true}):[];let h="";
    for(let r=0;r<8;r++)for(let c=0;c<8;c++){const rr=flip?7-r:r,cc=flip?7-c:c,sq="abcdefgh"[cc]+(8-rr),p=B[rr][cc],light=(rr+cc)%2===0;
      const d=dests.find(m=>m.to===sq),chk=p&&p.type==="k"&&p.color===turn&&g.in_check();
      const mk=o.mark&&o.mark()===sq;const cls=["sq",light?"l":"d",sel===sq?"sel":"",mk?"hint":"",last&&(last.from===sq||last.to===sq)?"last":"",d?(p?"cap":"dot"):"",chk?"chk":"",hint&&(hint[0]===sq||hint[1]===sq)?"hint":""].join(" ");
      const lab=(c===0?`<span class="co" style="top:1px;bottom:auto">${sq[1]}</span>`:"")+(r===7?`<span class="co" style="left:auto;right:3px">${sq[0]}</span>`:"");
      h+=`<button class="${cls}" data-s="${sq}" aria-label="${sq}${p?" "+(p.color==="w"?"белая ":"чёрная ")+p.type:""}">${p?`<span class="${p.color==="w"?"pw":"pb"}">${GL[p.type]}</span>`:""}${lab}</button>`}
    const ar=o.arrow&&o.arrow();if(ar){const pos=s=>{let f="abcdefgh".indexOf(s[0]),r=8-+s[1];if(flip){f=7-f;r=7-r}return [f*12.5+6.25,r*12.5+6.25]};const [x1,y1]=pos(ar[0]),[x2,y2]=pos(ar[1]),dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
      h+=`<svg class="arrow" viewBox="0 0 100 100" aria-hidden="true"><defs><marker id="ahd" viewBox="0 0 4 4" refX="2" refY="2" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0L4 2L0 4z" fill="#ff7a5c"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2-ux*4}" y2="${y2-uy*4}" stroke="#ff7a5c" stroke-width="2.6" stroke-linecap="round" opacity=".9" marker-end="url(#ahd)"/></svg>`}
    root.innerHTML=h}
  root.onclick=e=>{const b=e.target.closest(".sq");if(!b)return;const sq=b.dataset.s,g=o.game();if(o.can&&!o.can()){return}
    if(sel){const mv=g.moves({square:sel,verbose:true}).find(m=>m.to===sq);if(mv){const from=sel;sel=null;hint=null;o.move({from,to:sq,promotion:"q"});return}}
    const p=g.get(sq);sel=p&&p.color===g.turn()&&(!o.side||o.side()===p.color)?sq:null;draw()};
  return {draw,clear(){sel=null;hint=null},hint(h){hint=h;draw()}}}
function shake(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}

/* движок Stockfish в отдельном потоке */
let SFW=null,SFready=null,sfChain=Promise.resolve();
function sfInit(){if(SFready)return SFready;SFready=new Promise((res,rej)=>{try{SFW=new Worker("vendor/stockfish.js");let ok=false;
  SFW.onmessage=e=>{const l=String(e.data);if(l==="readyok"&&!ok){ok=true;res()}};SFW.onerror=()=>rej(new Error("engine"));SFW.postMessage("uci");SFW.postMessage("isready");setTimeout(()=>{if(!ok)rej(new Error("timeout"))},15000)}catch(e){rej(e)}});return SFready}
function sfBest(fen,{depth=10,ms=400,skill=20}={}){const job=()=>sfInit().then(()=>new Promise(res=>{const on=e=>{const l=String(e.data);if(l.startsWith("bestmove")){SFW.removeEventListener("message",on);res(l.split(" ")[1])}};
  SFW.addEventListener("message",on);SFW.postMessage("setoption name Skill Level value "+skill);SFW.postMessage("position fen "+fen);SFW.postMessage(`go depth ${depth} movetime ${ms}`)}));
  const p=sfChain.then(job,job);sfChain=p.catch(()=>{});return p}
const uciMove=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||"q"});

/* ===== Гамбиты и ловушки: изучение и адаптивная тренировка ===== */
let GB=null;
const GST=["","С подсказками","Полуподсказки","Сам"];
const gbP=id=>{if(!S.gb)S.gb={};const p=S.gb[id]||(S.gb[id]={});if(!p.stage)p.stage=1;if(!p.n)p.n=0;if(!p.weak)p.weak={};return p};
function sfEval(fen){const job=()=>sfInit().then(()=>new Promise(res=>{let sc=0;const on=e=>{const l=String(e.data);const m=l.match(/score (cp|mate) (-?\d+)/);if(m)sc=m[1]==="cp"?+m[2]:(+m[2]>0?10000:-10000);
  if(l.startsWith("bestmove")){SFW.removeEventListener("message",on);res(sc)}};SFW.addEventListener("message",on);SFW.postMessage("setoption name Skill Level value 20");SFW.postMessage("position fen "+fen);SFW.postMessage("go depth 12 movetime 350")}));
  const p=sfChain.then(job,job);sfChain=p.catch(()=>{});return p}
function trGambits(el){if(!S.gb)S.gb={};
  if(!GB){el.innerHTML=`<p class="muted" style="margin:0 0 12px">Выбери дебют. Сначала изучи ходы с объяснениями, потом играй сам: бот подсказывает на каждом ходу, а потом всё меньше, пока ты не сыграешь линию без подсказок.</p>
    <div class="gblist">${GAMBITS.map(g=>{const p=gbP(g.id);return `<button class="gbcard" data-id="${g.id}"><div class="row between"><span class="chip ${g.side==="w"?"cw":"cb"}">${g.side==="w"?"за белых":"за чёрных"}</span><span class="note">${esc(g.lvl)}</span></div>
      <b>${esc(g.n)}</b><p>${esc(g.idea)}</p><div class="gbdots">${[1,2,3].map(i=>`<i class="${i<p.stage||p.n?"on":""}"></i>`).join("")}<span class="note">${p.n>=2?"выучен":p.n?"почти выучен":"этап "+p.stage+": "+GST[p.stage].toLowerCase()}</span></div></button>`}).join("")}</div>`;
    el.querySelectorAll(".gbcard").forEach(b=>b.onclick=()=>{GB={id:b.dataset.id,ply:0,mode:"learn"};trGambits(el)});return}
  const g=GAMBITS.find(x=>x.id===GB.id),N=g.moves.length,P=gbP(g.id);
  const game=new Chess();const lim=GB.mode==="learn"?GB.ply:GB.tp||0;for(let i=0;i<lim;i++)game.move(g.moves[i].san);
  const lastMv=lim?{from:g.moves[lim-1].uci.slice(0,2),to:g.moves[lim-1].uci.slice(2,4)}:null;
  const myTurn=GB.mode==="train"&&(GB.tp||0)<N&&((GB.tp||0)%2===0?"w":"b")===g.side;
  /* какая подсказка нужна на этом ходу */
  let arrow=null,mark=null;if(myTurn&&!GB.busy){const e=g.moves[GB.tp],weak=P.weak[GB.tp]||0,m=GB.miss||0,lvl=GB.stage;
    if(lvl===1||m>=2||(lvl===2&&weak))arrow=[e.uci.slice(0,2),e.uci.slice(2,4)];else if(lvl===2||m>=1||weak)mark=e.uci.slice(0,2)}
  el.innerHTML=`<div class="row between" style="margin-bottom:12px"><button class="btn ghost sm" id="gbBack">← Все дебюты</button><div class="seg" id="gbMode"><button data-m="learn" aria-pressed="${GB.mode==="learn"}">Изучить</button><button data-m="train" aria-pressed="${GB.mode==="train"}">Играть с ботом</button></div></div>
   <div class="cols bcols"><div class="boardwrap"><div class="board" id="gbBoard" aria-label="Доска дебюта"></div>
    ${GB.mode==="learn"?`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost sm" data-n="0" aria-label="В начало">⏮</button><button class="btn ghost sm" data-n="-1" aria-label="Назад">◀</button><span class="note" style="min-width:70px;text-align:center">${GB.ply} / ${N}</span><button class="btn go sm" data-n="1" aria-label="Вперёд">▶</button><button class="btn ghost sm" data-n="${N}" aria-label="В конец">⏭</button></div>`:""}</div>
   <div><span class="chip ${g.side==="w"?"cw":"cb"}">${g.side==="w"?"Ты играешь белыми":"Ты играешь чёрными"}</span><h2 style="margin:10px 0 6px;font-size:24px">${esc(g.n)}</h2>
    ${GB.mode==="learn"?`<p class="muted" style="margin:0 0 12px">${esc(g.idea)}</p><div class="gbnote">${GB.ply?`<b>${Math.floor((GB.ply-1)/2)+1}.${GB.ply%2===0?"… ":" "}${esc(g.moves[GB.ply-1].san)}</b> ${esc(g.moves[GB.ply-1].note||"Обычный ход по линии.")}`:"Нажми ▶, чтобы пройти дебют ход за ходом."}</div>
      <div class="mvlist">${g.moves.map((m,i)=>`${i%2===0?`<span class="mvn">${i/2+1}.</span>`:""}<button class="mv ${i===GB.ply-1?"on":""} ${m.note?"nt":""}" data-p="${i+1}">${esc(m.san)}</button>`).join("")}</div>
      <h3 style="margin:14px 0 6px">План после дебюта</h3><ul class="mnotes">${g.plan.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`
     :`<div class="seg" id="gbStage" style="margin-bottom:10px">${[1,2,3].map(s=>`<button data-s="${s}" aria-pressed="${GB.stage===s}">${s}. ${GST[s]}</button>`).join("")}</div>
      <div class="gbprog"><div class="bar"><b style="width:${Math.min(GB.tp||0,N)/N*100}%"></b></div><span class="note">ход ${Math.min(GB.tp||0,N)} из ${N} · ошибок ${GB.err||0}</span></div>
      <div class="feed" id="gbFeed">${(GB.feed||[]).map(f=>`<div class="fmsg ${f.w}">${f.w==="bot"?`<span class="fav">♞</span>`:""}<div>${f.t}</div></div>`).join("")}</div>
      <div class="row" style="margin-top:10px"><button class="btn ghost sm" id="gbHint" ${myTurn&&!arrow?"":"disabled"}>Подсказать ход</button><button class="btn ghost sm" id="gbRestart">Заново</button>${GB.tp>=N?`<button class="btn go sm" id="gbAgain">Ещё раз</button>`:""}</div>`}</div></div>`;
  $("#gbBack").onclick=()=>{GB=null;trGambits(el)};
  $("#gbMode").onclick=e=>{const b=e.target.closest("button");if(!b)return;gbStart(el,g,b.dataset.m)};
  const bd=cBoard($("#gbBoard"),{game:()=>game,orient:()=>g.side,last:()=>lastMv,side:()=>g.side,arrow:()=>arrow,mark:()=>mark,can:()=>myTurn&&!GB.busy,move:mv=>gbMove(el,g,game,mv)});bd.draw();
  el.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;GB.ply=n===1?Math.min(N,GB.ply+1):n===-1?Math.max(0,GB.ply-1):n;trGambits(el)});
  el.querySelectorAll(".mv[data-p]").forEach(b=>b.onclick=()=>{GB.ply=+b.dataset.p;trGambits(el)});
  const st=$("#gbStage");if(st)st.onclick=e=>{const b=e.target.closest("button");if(!b)return;P.stage=+b.dataset.s;save();gbStart(el,g,"train")};
  const h=$("#gbHint");if(h)h.onclick=()=>{GB.miss=2;GB.err=(GB.err||0)+1;P.weak[GB.tp]=(P.weak[GB.tp]||0)+1;save();trGambits(el)};
  const rs=$("#gbRestart");if(rs)rs.onclick=()=>gbStart(el,g,"train");const ag=$("#gbAgain");if(ag)ag.onclick=()=>gbStart(el,g,"train");
  const f=$("#gbFeed");if(f)f.scrollTop=f.scrollHeight}
function gbSay(w,t){GB.feed=GB.feed||[];GB.feed.push({w,t});if(GB.feed.length>40)GB.feed.shift()}
function gbStart(el,g,mode){const P=gbP(g.id);GB={id:g.id,ply:0,mode,tp:0,err:0,miss:0,stage:P.stage,feed:[]};
  if(mode==="train"){gbSay("bot",`Этап ${P.stage}: ${GST[P.stage].toLowerCase()}. ${P.stage===1?"Я покажу каждый ход стрелкой и объясню, зачем он.":P.stage===2?"Подсвечу только фигуру, которой ходить. Где ты раньше ошибался, покажу стрелку.":"Играешь сам. Подскажу, только если ошибёшься."} Ты играешь ${g.side==="w"?"белыми":"чёрными"}.`)}
  trGambits(el);if(mode==="train")gbAuto(el,g)}
async function gbMove(el,g,game,mv){const N=g.moves.length,e=g.moves[GB.tp],P=gbP(g.id);
  if(mv.from+mv.to===e.uci.slice(0,4)){gbSay("you",esc(e.san));if(e.note)gbSay("bot",esc(e.note));else if(GB.miss)gbSay("bot","Верно.");
    if(!GB.miss&&P.weak[GB.tp])P.weak[GB.tp]--;GB.tp++;GB.miss=0;save();trGambits(el);gbAuto(el,g);return}
  /* ход не по линии: оценим его движком */
  const fen0=game.fen(),t=new Chess(fen0),mine=t.move(mv),san=mine?mine.san:"?";GB.err++;GB.miss++;P.weak[GB.tp]=(P.weak[GB.tp]||0)+1;save();
  GB.busy=true;gbSay("you",esc(san));gbSay("bot","Не по линии. Смотрю, что даёт этот ход…");trGambits(el);
  let txt;try{const a=await sfEval(t.fen());const t2=new Chess(fen0);t2.move(e.san);const b=await sfEval(t2.fen());const loss=a-b;
    txt=loss<=60?`${esc(san)} — нормальный ход, оценка почти не меняется. Но в этой линии играют по-другому, попробуй найти ход по идее дебюта.`
      :loss<=200?`${esc(san)} играть можно, но он слабее: часть преимущества уходит. Ищи ход, который продолжает идею дебюта.`
      :`${esc(san)} — ошибка: по оценке движка ты теряешь около ${(Math.min(loss,900)/100).toFixed(1)} пешки. ${loss>=500?"Где-то остаётся без защиты фигура.":""}`}
  catch(err){txt=`${esc(san)} не по линии.`}
  if(GB.miss>=2)txt+=` Подсказка на доске: стрелка показывает ход ${esc(e.san)}.`;else txt+=" Подсветил фигуру, которой нужно ходить.";
  GB.feed.pop();gbSay("bot",txt);GB.busy=false;shake($("#gbBoard"));trGambits(el)}
function gbAuto(el,g){if(!GB||GB.mode!=="train")return;const N=g.moves.length,P=gbP(g.id);
  if(GB.tp>=N){if(!GB.done){GB.done=true;if(!GB.err){if(P.stage<3){P.stage++;gbSay("bot",`Линия без ошибок! Открыт этап ${P.stage}: ${GST[P.stage].toLowerCase()}.`)}else{P.n=Math.min(3,P.n+1);gbSay("bot",P.n>=2?"Ты знаешь этот дебют наизусть. Он отмечен как выученный.":"Чистый проход без подсказок! Ещё один такой — и дебют выучен.")}gain("chess",15)}
      else{gbSay("bot",`Линия пройдена, ошибок: ${GB.err}. Ходы с ошибками я подскажу в следующий раз. Чтобы перейти дальше, нужен проход без ошибок.`);gain("chess",5)}
      P.last=TODAY();save();trGambits(el)}return}
  const turn=GB.tp%2===0?"w":"b";if(turn!==g.side){setTimeout(()=>{if(!GB||GB.mode!=="train")return;const e=g.moves[GB.tp];gbSay("opp",`Соперник: ${esc(e.san)}`);if(e.note)gbSay("bot",esc(e.note));GB.tp++;trGambits(el);gbAuto(el,g)},500)}}

/* ===== Эндшпиль против компьютера ===== */
let EG=null;
function trEndgame(el){if(!S.eg)S.eg={};
  if(!EG){el.innerHTML=`<p class="muted" style="margin:0 0 12px">Базовые окончания, которые надо уметь доводить до победы. Компьютер защищается лучшими ходами.</p><div class="gblist">${ENDGAMES.map(e=>{const d=S.eg[e.id];return `<button class="gbcard" data-id="${e.id}"><b>${esc(e.n)}</b><p>${e.goal==="mate"?`Поставь мат за ${e.limit} ходов.`:`Проведи пешку в ферзи за ${e.limit} ходов.`}</p><div class="gbdots"><span class="note">${d?`лучший результат: ${d} ход.`:"ещё не пройдено"}</span></div></button>`}).join("")}</div>`;
    el.querySelectorAll(".gbcard").forEach(b=>b.onclick=()=>{const e=ENDGAMES.find(x=>x.id===b.dataset.id);EG={e,game:new Chess(e.fen),last:null,n:0,over:""};trEndgame(el)});return}
  const e=EG.e,g=EG.game;
  el.innerHTML=`<div class="row between" style="margin-bottom:12px"><button class="btn ghost sm" id="egBack">← Все окончания</button><span class="note">Ход ${EG.n} из ${e.limit}</span></div>
   <div class="cols bcols"><div class="boardwrap"><div class="board" id="egBoard" aria-label="Доска эндшпиля"></div></div>
   <div><h2 style="font-size:24px;margin-bottom:8px">${esc(e.n)}</h2><div class="theory small">${esc(e.tip)}</div><p class="msg ${EG.over==="win"?"good":EG.over?"bad":""}" id="egMsg" aria-live="polite">${EG.msg||"Твой ход белыми."}</p>
    <div class="row"><button class="btn ghost sm" id="egHint" ${EG.over?"disabled":""}>Подсказка движка</button><button class="btn go sm" id="egRe">Заново</button></div></div></div>`;
  $("#egBack").onclick=()=>{EG=null;trEndgame(el)};$("#egRe").onclick=()=>{EG={e,game:new Chess(e.fen),last:null,n:0,over:""};trEndgame(el)};
  const bd=cBoard($("#egBoard"),{game:()=>g,orient:()=>"w",last:()=>EG.last,side:()=>"w",can:()=>!EG.over&&!EG.busy&&g.turn()==="w",move:async mv=>{const m=g.move(mv);if(!m)return;EG.last=m;EG.n++;
    if(egCheck(m)){trEndgame(el);return}EG.busy=true;EG.msg="Компьютер думает…";trEndgame(el);
    try{const u=await sfBest(g.fen(),{depth:12,ms:300});const r=g.move(uciMove(u));EG.last=r}catch(err){EG.msg="Движок не загрузился. Проверь интернет и открой заново.";EG.busy=false;trEndgame(el);return}
    EG.busy=false;if(!egCheck(null)){EG.msg=EG.n>=e.limit?"":"Твой ход."}trEndgame(el)}});
  bd.draw();
  $("#egHint").onclick=async()=>{$("#egMsg").textContent="Считаю…";try{const u=await sfBest(g.fen(),{depth:16,ms:600});bd.hint([u.slice(0,2),u.slice(2,4)]);$("#egMsg").textContent="Подсвечен лучший ход."}catch(e){$("#egMsg").textContent="Движок недоступен."}}}
function egCheck(m){const e=EG.e,g=EG.game;
  if(e.goal==="promote"&&m&&m.flags.includes("p")){return egEnd("win",`Пешка стала ферзём за ${EG.n} ход.! Отлично.`)}
  if(g.in_checkmate())return g.turn()==="b"?egEnd("win",`Мат за ${EG.n} ход.!`):egEnd("lose","Тебе поставили мат.");
  if(g.in_stalemate())return egEnd("lose","Пат — это ничья. Оставляй королю клетку, пока не готов мат.");
  if(g.in_draw()||g.insufficient_material())return egEnd("lose","Ничья: материала для мата не осталось.");
  if(g.turn()==="w"&&EG.n>=e.limit)return egEnd("lose",`Не уложился в ${e.limit} ходов. Попробуй ещё раз по подсказке.`);
  return false}
function egEnd(r,msg){EG.over=r;EG.msg=msg;if(r==="win"){const id=EG.e.id;if(!S.eg[id]||EG.n<S.eg[id])S.eg[id]=EG.n;gain("chess",25);save()}return true}

/* ===== Партия с компьютером ===== */
const CPU=[[0,1,60],[2,2,100],[4,3,150],[6,5,250],[9,7,400],[12,9,600],[16,11,800],[20,14,1200]];
let CG=null;
function trCpu(el){if(!S.cpu)S.cpu={lvl:2,stats:{}};
  if(!CG&&S.cpu.fen){try{CG={game:new Chess(S.cpu.fen),me:S.cpu.me||"w",last:null,over:""}}catch(e){}}
  if(!CG){el.innerHTML=`<p class="muted" style="margin:0 0 12px">Сыграй партию с компьютером. Начни с уровня 1–3 и поднимайся, когда начнёшь выигрывать.</p>
    <h3 style="margin-bottom:8px">Уровень</h3><div class="seg" id="cpLvl">${CPU.map((_,i)=>`<button data-l="${i+1}" aria-pressed="${S.cpu.lvl===i+1}">${i+1}</button>`).join("")}</div>
    <h3 style="margin:14px 0 8px">Цвет</h3><div class="seg" id="cpCol"><button data-c="w" aria-pressed="true">Белые</button><button data-c="b" aria-pressed="false">Чёрные</button><button data-c="r" aria-pressed="false">Случайно</button></div>
    <button class="btn go" id="cpGo" style="margin-top:16px">Начать партию</button>
    <div class="cpstats">${CPU.map((_,i)=>{const s=S.cpu.stats[i+1];return s?`<span>Ур. ${i+1}: ${s.w}–${s.d}–${s.l}</span>`:""}).join("")}</div>`;
    let col="w";$("#cpLvl").onclick=e=>{const b=e.target.closest("button");if(!b)return;S.cpu.lvl=+b.dataset.l;save();trCpu(el)};
    $("#cpCol").onclick=e=>{const b=e.target.closest("button");if(!b)return;col=b.dataset.c;$$("#cpCol button").forEach(x=>x.setAttribute("aria-pressed",x===b))};
    $("#cpGo").onclick=()=>{const me=col==="r"?(Math.random()<.5?"w":"b"):col;CG={game:new Chess(),me,last:null,over:""};cpSave();trCpu(el);if(me==="b")cpReply(el)};return}
  const g=CG.game,hist=g.history();
  el.innerHTML=`<div class="row between" style="margin-bottom:12px"><span class="pill">Уровень ${S.cpu.lvl} · ты ${CG.me==="w"?"белыми":"чёрными"}</span><div class="row"><button class="btn ghost sm" id="cpUndo" ${CG.over||hist.length<2?"disabled":""}>Вернуть ход</button><button class="btn ghost sm" id="cpHint" ${CG.over?"disabled":""}>Подсказка</button><button class="btn ghost sm" id="cpEnd">${CG.over?"Новая партия":"Сдаться"}</button></div></div>
   <div class="cols bcols"><div class="boardwrap"><div class="board" id="cpBoard" aria-label="Доска партии"></div></div>
   <div><p class="msg ${CG.over==="win"?"good":CG.over==="lose"?"bad":""}" id="cpMsg" aria-live="polite">${CG.msg||(g.turn()===CG.me?"Твой ход.":"Компьютер думает…")}</p>
    <div class="mvlist">${hist.map((m,i)=>`${i%2===0?`<span class="mvn">${i/2+1}.</span>`:""}<span class="mv ${i===hist.length-1?"on":""}">${esc(m)}</span>`).join("")||`<span class="note">Ходов пока нет.</span>`}</div></div></div>`;
  const bd=cBoard($("#cpBoard"),{game:()=>g,orient:()=>CG.me,last:()=>CG.last,side:()=>CG.me,can:()=>!CG.over&&!CG.busy&&g.turn()===CG.me,move:mv=>{const m=g.move(mv);if(!m)return;CG.last=m;cpSave();if(!cpOver(el))cpReply(el);else trCpu(el)}});
  bd.draw();
  $("#cpUndo").onclick=()=>{g.undo();g.undo();CG.last=null;CG.msg="";cpSave();trCpu(el)};
  $("#cpHint").onclick=async()=>{$("#cpMsg").textContent="Считаю…";try{const u=await sfBest(g.fen(),{depth:14,ms:600});bd.hint([u.slice(0,2),u.slice(2,4)]);$("#cpMsg").textContent="Подсвечен сильный ход."}catch(e){$("#cpMsg").textContent="Движок недоступен."}};
  $("#cpEnd").onclick=()=>{if(!CG.over){cpResult("lose","Ты сдался.")}CG=null;S.cpu.fen="";save();trCpu(el)}}
async function cpReply(el){if(!CG||CG.over)return;CG.busy=true;CG.msg="";trCpu(el);const [sk,dp,ms]=CPU[S.cpu.lvl-1];
  try{const u=await sfBest(CG.game.fen(),{depth:dp,ms,skill:sk});if(!CG)return;const m=CG.game.move(uciMove(u));CG.last=m}catch(e){if(CG)CG.msg="Движок не загрузился. Проверь интернет.";}
  if(!CG)return;CG.busy=false;cpSave();cpOver(el);if(!$("#v-chess").hidden&&S.mode.chess==="cpu")trCpu(el)}
function cpOver(el){const g=CG.game;if(g.in_checkmate())return cpResult(g.turn()===CG.me?"lose":"win",g.turn()===CG.me?"Мат. Компьютер выиграл.":"Мат! Ты выиграл.");
  if(g.in_draw()||g.in_stalemate()||g.in_threefold_repetition()||g.insufficient_material())return cpResult("draw","Ничья.");return false}
function cpResult(r,msg){CG.over=r;CG.msg=msg;const st=S.cpu.stats[S.cpu.lvl]||(S.cpu.stats[S.cpu.lvl]={w:0,d:0,l:0});st[r==="win"?"w":r==="draw"?"d":"l"]++;S.cpu.fen="";
  if(r==="win")gain("chess",20+S.cpu.lvl*5);else if(r==="draw")gain("chess",10);save();return true}
function cpSave(){if(!CG)return;S.cpu.fen=CG.over?"":CG.game.fen();S.cpu.me=CG.me;save()}

/* ===== Координаты ===== */
let CO=null;
function trCoords(el){if(!S.best.coords)S.best.coords=0;const or=S.coOr||"w";
  el.innerHTML=`<div class="cols bcols"><div class="boardwrap"><div class="board coords" id="coBoard" aria-label="Пустая доска"></div></div>
   <div><h2 style="font-size:24px">Видение доски</h2><p class="muted">За 30 секунд нажми как можно больше названных клеток. Это ускоряет счёт вариантов и чтение партий.</p>
    <div class="cotarget" id="coT">${CO&&CO.t?CO.target:"—"}</div><div class="row" style="gap:18px;margin:6px 0 14px"><span class="stat" id="coS">${CO?CO.score:0}</span><span class="note">очков · рекорд <b>${S.best.coords}</b></span><span class="stat" id="coTm">${CO&&CO.t?CO.left:30}</span><span class="note">сек</span></div>
    <div class="row"><button class="btn go" id="coGo">${CO&&CO.t?"Идёт…":"Старт"}</button><div class="seg" id="coOr"><button data-o="w" aria-pressed="${or==="w"}">Белыми</button><button data-o="b" aria-pressed="${or==="b"}">Чёрными</button></div></div></div></div>`;
  const draw=(flash)=>{let h="";for(let r=0;r<8;r++)for(let c=0;c<8;c++){const rr=or==="b"?7-r:r,cc=or==="b"?7-c:c,sq="abcdefgh"[cc]+(8-rr);h+=`<button class="sq ${(rr+cc)%2===0?"l":"d"} ${flash&&flash[0]===sq?flash[1]:""}" data-s="${sq}" aria-label="клетка"></button>`}$("#coBoard").innerHTML=h};draw();
  const next=()=>{CO.target="abcdefgh"[Math.floor(Math.random()*8)]+(1+Math.floor(Math.random()*8));$("#coT").textContent=CO.target};
  $("#coOr").onclick=e=>{const b=e.target.closest("button");if(!b||(CO&&CO.t))return;S.coOr=b.dataset.o;save();trCoords(el)};
  $("#coGo").onclick=()=>{if(CO&&CO.t)return;CO={score:0,left:30,t:setInterval(()=>{CO.left--;const tm=$("#coTm");if(tm)tm.textContent=CO.left;if(CO.left<=0||!tm){clearInterval(CO.t);const sc=CO.score;CO={score:sc,t:0};if(sc>S.best.coords){S.best.coords=sc;toast(`<b>Рекорд!</b> ${sc}`)}if(sc)gain("chess",Math.round(sc/2));save();if(tm)trCoords(el)}},1000)};next();$("#coGo").textContent="Идёт…"};
  $("#coBoard").onclick=e=>{const b=e.target.closest(".sq");if(!b||!CO||!CO.t)return;const ok=b.dataset.s===CO.target;if(ok){CO.score++;$("#coS").textContent=CO.score}draw([b.dataset.s,ok?"cok":"cbad"]);if(ok)next()}}


/* ---------- Telegram Mini App ---------- */
(()=>{const T=window.Telegram&&Telegram.WebApp;if(!T||!T.initData)return;const CS=T.CloudStorage;
  try{T.ready();T.expand();T.disableVerticalSwipes&&T.disableVerticalSwipes();document.documentElement.dataset.theme=T.colorScheme==="light"?"light":"dark";
    const bg=T.colorScheme==="light"?"#f4f1ea":"#131211";T.setHeaderColor&&T.setHeaderColor(bg);T.setBackgroundColor&&T.setBackgroundColor(bg);T.setBottomBarColor&&T.setBottomBarColor(bg)}catch(e){}
  const back=()=>{location.hash="#life"};T.BackButton&&T.BackButton.onClick(back);
  const syncBack=()=>{const v=location.hash.slice(1)||"life";try{v==="life"||v==="life-week"?T.BackButton.hide():T.BackButton.show()}catch(e){}};addEventListener("hashchange",syncBack);syncBack();
  const tap=()=>{try{T.HapticFeedback.selectionChanged()}catch(e){}};
  document.addEventListener("click",e=>{if(e.target.closest("button,a"))tap()},true);
  const ok=()=>CS&&T.isVersionAtLeast&&T.isVersionAtLeast("6.9");
  const get=keys=>new Promise(r=>CS.getItems(keys,(e,v)=>r(e?{}:v||{})));
  const set=(k,v)=>new Promise(r=>CS.setItem(k,v,(e)=>r(!e)));
  async function writeChunks(prefix,str){const n=Math.ceil(str.length/4000);for(let i=0;i<n;i++)await set(prefix+i,str.slice(i*4000,(i+1)*4000));await set(prefix+"n",String(n))}
  async function readChunks(prefix){const h=await get([prefix+"n"]);const n=+h[prefix+"n"]||0;if(!n)return null;const ks=[...Array(n).keys()].map(i=>prefix+i);let out="";for(let i=0;i<ks.length;i+=20){const v=await get(ks.slice(i,i+20));ks.slice(i,i+20).forEach(k=>out+=v[k]||"")}return out}
  let busy=false,again=false;
  window.TGS={async push(){if(!ok())return;if(busy){again=true;return}busy=true;try{await writeChunks("s",JSON.stringify(S));$("#sync").textContent="Сохранено в Telegram"}catch(e){}busy=false;if(again){again=false;TGS.push()}}};
  $("#sync").textContent="Синхронизация с Telegram…";
  (async()=>{if(!ok()){$("#sync").textContent="Сохраняю на этом устройстве";return}
    try{const s=await readChunks("s");if(s){const r=JSON.parse(s);if((r.updated||0)>(S.updated||0)){S=fix(r);tidy();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}route()}}else TGS.push();
      $("#sync").textContent="Сохранено в Telegram"}catch(e){$("#sync").textContent="Сохраняю на этом устройстве"}})();
})();
/* данные из папки data рядом с приложением: шахматные задачи и план жизни */
(async()=>{const j=u=>fetch(u+"?v="+TODAY(),{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);
  const [ch,lf,jp]=await Promise.all([j("data/chess.json"),j("data/life.json"),j("data/jp.json")]);jpLoaded(jp);crLoad();
  if(lf&&Array.isArray(lf.marks)&&lf.week&&lf.shiftDay&&lf.weekNorms&&lf.dayDoneAt){LF=lf;if(!$("#v-life").hidden)lifePaint()}
  if(Array.isArray(ch))ch.forEach(p=>{if(p&&p.fen&&p.t&&!POOL.some(q=>q.fen===p.fen))POOL.push({m:+p.m||1,fen:String(p.fen),t:p.t})})})();

}
