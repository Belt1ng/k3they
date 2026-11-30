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
const tidy=()=>{const L=S.life=S.life&&typeof S.life==="object"?S.life:{};if(!L.days||typeof L.days!=="object"||Array.isArray(L.days))L.days={};if(!Array.isArray(L.weights))L.weights=[];L.weights=L.weights.filter(x=>x&&typeof x.d==="string"&&+x.kg>0);if(!L.weeks||typeof L.weeks!=="object"||Array.isArray(L.weeks))L.weeks={};L.saved=+L.saved||0;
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
const NAV=[["life","Жизнь","生活"],["chess","Шахматы","チェス"]];
const VIEWS=NAV.map(n=>n[0]);
const OLD={skills:"chess",path:"life",today:"life",tasks:"life",journal:"life",dota:"life"};
const navHtml=NAV.map(([k,n,j])=>`<a href="#${k}" data-v="${k}"><span class="nk" aria-hidden="true">${j}</span><span class="nl">${n}</span></a>`).join("");
$("#snav").innerHTML=navHtml;$("#tabbar").innerHTML=navHtml;
function route(){let v=location.hash.slice(1);const lwk=v==="life-week";if(lwk)v="life";
  if(OLD[v]){location.replace("#"+OLD[v]);return}
  if(!VIEWS.includes(v))v="life";
  VIEWS.forEach(x=>$("#v-"+x).hidden=x!==v);
  $$(".snav a,.tabbar a").forEach(a=>a.dataset.v===v?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  ({life:renderLife,chess:renderChess})[v]();lwk?$("#lifeWeek").scrollIntoView():window.scrollTo(0,0)}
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
  const marks=LF.marks.map(x=>x.type==="count"?`<div class="lm cnt"><span>${esc(x.n)}</span><div class="row" style="flex-wrap:nowrap"><button class="btn ghost sm" data-a="dp" data-k="${x.k}" data-d="-1" aria-label="Минус" ${r.m[x.k]<=0?"disabled":""}>−</button><b>${r.m[x.k]||0} ${lfPl(r.m[x.k]||0,esc(x.unit||""))}</b><button class="btn ghost sm" data-a="dp" data-k="${x.k}" data-d="1" aria-label="Плюс" ${r.m[x.k]>=x.max?"disabled":""}>+</button></div></div>`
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
    <p class="lsum" style="margin:12px 0 8px"><b>${c} из ${n}</b>${lfOk(r)?' <span class="seal" aria-hidden="true">済</span> день засчитан':" · для зачёта нужно "+LF.dayDoneAt}</p>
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
  <div class="card"><h2><span class="kj" aria-hidden="true">歴史</span>История</h2><div class="lhist"><div class="lhr note"><span>Неделя</span><span>Дни</span><span>Диплом</span><span>Смены</span><span>€</span></div>${hist}</div></div>`}
{const V=$("#v-life");
V.addEventListener("click",e=>{const t=e.target.closest("[data-a]");if(!t||t.disabled)return;const a=t.dataset.a,T=TODAY(),r=S.life.days[LD]||lfRec(LD);let sv=true;
  if(a==="nav"){LD=addDays(LD,+t.dataset.n);sv=false}
  else if(a==="shift"){if(r.shift)r.shift=null;else{r.shift={pay:lfPay(LD)||0};lfAuto(r,LF.shiftDay.auto)}}
  else if(a==="mk")r.m[t.dataset.k]=!r.m[t.dataset.k];
  else if(a==="dp"){const x=LF.marks.find(m=>m.k===t.dataset.k);r.m[x.k]=Math.max(0,Math.min(x.max,(r.m[x.k]||0)+ +t.dataset.d))}
  else if(a==="svEdit"){LSE=true;sv=false}
  else if(a==="svOk"){S.life.saved=Math.max(0,+String($("#lfSv").value).replace(",",".")||0);LSE=false}
  else if(a==="lw"){LW=+t.dataset.w;sv=false}
  else if(a==="wt"){const v=parseFloat(String($("#lwIn").value).replace(",","."));if(!(v>=20&&v<=400)){toast("Введи вес в кг");return}const ws=S.life.weights.filter(x=>x.d!==LD);ws.push({d:LD,kg:Math.round(v*10)/10});ws.sort((a,b)=>a.d<b.d?-1:1);S.life.weights=ws.slice(-500);toast("<b>Записано</b> "+lfNum(v)+" кг")}
  else return;
  if(sv)save();lifePaint();if(a==="svEdit"){const i=$("#lfSv");i&&i.focus()}});
V.addEventListener("input",e=>{const t=e.target,a=t.dataset.a;if(a==="note"){lfRec(LD).note=t.value;save()}else if(a==="tt"){lfTopW(lfTopKey())[+t.dataset.i].t=t.value;save()}});
V.addEventListener("change",e=>{const t=e.target,a=t.dataset.a;if(a==="tc"){lfTopW(lfTopKey())[+t.dataset.i].done=t.checked;save()}else if(a==="pay"){const r=lfRec(LD);if(r.shift){r.shift.pay=Math.max(0,+String(t.value).replace(",",".")||0);save();lifePaint()}}})}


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
  const [ch,lf]=await Promise.all([j("data/chess.json"),j("data/life.json")]);
  if(lf&&Array.isArray(lf.marks)&&lf.week&&lf.shiftDay&&lf.weekNorms&&lf.dayDoneAt){LF=lf;if(!$("#v-life").hidden)lifePaint()}
  if(Array.isArray(ch))ch.forEach(p=>{if(p&&p.fen&&p.t&&!POOL.some(q=>q.fen===p.fen))POOL.push({m:+p.m||1,fen:String(p.fen),t:p.t})})})();

}
