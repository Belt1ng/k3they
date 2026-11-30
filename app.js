{
const W=[
["hola","привет","¡Hola! ¿Qué tal?","Основы"],["gracias","спасибо","Muchas gracias.","Основы"],["por favor","пожалуйста","Agua, por favor.","Основы"],["sí","да","","Основы"],["no","нет","","Основы"],["buenos días","доброе утро","","Основы"],["buenas noches","спокойной ночи","","Основы"],["¿qué tal?","как дела?","","Основы"],["adiós","пока","","Основы"],["perdón","извини","","Основы"],["el amigo","друг","Mi amigo juega bien.","Основы"],["la casa","дом","Estoy en casa.","Основы"],["el agua","вода","","Основы"],["la comida","еда","","Основы"],["hoy","сегодня","Hoy juego al ajedrez.","Основы"],["mañana","завтра","","Основы"],["ayer","вчера","","Основы"],["el tiempo","время; погода","No tengo tiempo.","Основы"],["bien","хорошо","Estoy bien.","Основы"],["mal","плохо","Jugué mal.","Основы"],
["ser","быть (постоянно)","Soy estudiante.","Глаголы"],["estar","быть (состояние, место)","Estoy cansado.","Глаголы"],["tener","иметь","Tengo dos hermanos.","Глаголы"],["hacer","делать","¿Qué haces?","Глаголы"],["ir","идти, ехать","Voy a casa.","Глаголы"],["querer","хотеть","Quiero ganar.","Глаголы"],["poder","мочь","¿Puedes ayudarme?","Глаголы"],["jugar","играть","Juego al Dota.","Глаголы"],["aprender","учить(ся)","Aprendo español.","Глаголы"],["hablar","говорить","Hablo un poco de español.","Глаголы"],["comer","есть","","Глаголы"],["vivir","жить","Vivo en Eslovaquia.","Глаголы"],["ganar","выигрывать","Hoy vamos a ganar.","Глаголы"],["perder","проигрывать","Perdimos la partida.","Глаголы"],["pensar","думать","Pienso que sí.","Глаголы"],["necesitar","нуждаться","Necesito un ward.","Глаголы"],
["el ajedrez","шахматы","Me gusta el ajedrez.","Шахматы"],["el rey","король","","Шахматы"],["la dama","ферзь","","Шахматы"],["la torre","ладья","","Шахматы"],["el alfil","слон","","Шахматы"],["el caballo","конь","","Шахматы"],["el peón","пешка","","Шахматы"],["el tablero","доска","","Шахматы"],["jaque","шах","","Шахматы"],["jaque mate","мат","¡Jaque mate!","Шахматы"],["el enroque","рокировка","","Шахматы"],["la jugada","ход","Buena jugada.","Шахматы"],
["el juego","игра","","Игры"],["el equipo","команда","Mi equipo es bueno.","Игры"],["el enemigo","враг","El enemigo viene.","Игры"],["la partida","партия, матч","","Игры"],["la victoria","победа","","Игры"],["la derrota","поражение","","Игры"],["ayudar","помогать","","Игры"],["atacar","атаковать","¡Vamos a atacar!","Игры"],["defender","защищать","","Игры"],["rápido","быстро","","Игры"],["despacio","медленно","","Игры"],["el mapa","карта","Mira el mapa.","Игры"],["¡cuidado!","осторожно!","","Игры"],
["uno","один","","Числа"],["dos","два","","Числа"],["tres","три","","Числа"],["cuatro","четыре","","Числа"],["cinco","пять","","Числа"],["seis","шесть","","Числа"],["siete","семь","","Числа"],["ocho","восемь","","Числа"],["nueve","девять","","Числа"],["diez","десять","","Числа"]];

const TAGS={all:["Умер без вижена","Плохая позиция в драке","Не смотрел на карту","Тильт / ругань в чате"],
4:["Поздно ушёл ротировать","Ганк без плана и вардов","Не стакал и не пуллил","Не сейвил керри"],
1:["Плохой фарм-паттерн","Поздний ключевой предмет","Не давил после драки","Фармил, пока команда дралась"]};
const CHK={4:["Драфт: беру героя из своего пула (2–3 героя) с контролем или сейвом, которого не хватает команде","Лайн: помогаю оффлейнеру выиграть линию — харас, пуллы, стаки, но не забираю у него опыт","Каждые 5–10 секунд смотрю на миникарту: где мидер и саппорты врага","Перед ротацией пингую цель и проверяю, что лайн без меня выживет","Ставлю обсервер под следующую цель команды, а не просто «куда-нибудь»","Деварды: ношу сентри, чищу вражеские варды на подходах к нашим лесам","В драке захожу не первым, выбираю цель: их керри или ключевой саппорт","Держу сейв-спелл или предмет для своего керри до последнего","После смерти спрашиваю: что я не видел? Записываю ответ ниже"],
1:["Перед сессией 5 минут ласт-хитов в демо, цель — 50+ крипов к 10-й минуте в игре","Фарм-паттерн: линия → лес → линия, никогда не стою без дела","Знаю свой ключевой предмет и минуту, к которой он должен быть","Не вижу 3+ врагов на карте — фармлю безопасную сторону","После выигранной драки сразу тавер или Рошан, а не лес","На лейте держу золото на байбек","Не иду фармить, когда команда начинает драку, к которой я успеваю","Смотрю свой реплей: где я терял время между лагерями"]};
const ROLE={4:"Pos 4",1:"Pos 1"},TITAN=5620;

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dk=(d=new Date())=>{const z=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())};
const addDays=(k,n)=>{const [y,m,d]=k.split("-").map(Number);return dk(new Date(y,m-1,d+n))};
const TODAY=()=>dk();
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const ddmm=k=>k.slice(8)+"."+k.slice(5,7);
const XTRA=typeof EXTRA!=="undefined"?EXTRA:[];

/* ---------- состояние ---------- */
const KEY="prokachka-v1";
const blank=()=>({goals:{es:20,chess:5,dota:1},days:{},matches:[],startMmr:4300,cards:{},custom:[],solved:{},pz:0,chk:{},
  todos:[],big:[],path:{chess:{lvl:1,last:""},es:{lvl:1,last:""},dota:{lvl:1,last:""}},pathSel:"chess",
  xp:{chess:0,es:0,dota:0},skill:"chess",mode:{chess:"endless",es:"cards",dota:"lasthit"},diff:"mix",conjSet:"reg",chat:[],best:{lh:0},life:{days:{},weights:[],weeks:{},saved:0},updated:0});
const fix=o=>{const b=blank(),r=Object.assign(b,o);r.path=Object.assign(blank().path,o.path||{});r.xp=Object.assign(blank().xp,o.xp||{});r.mode=Object.assign(blank().mode,o.mode||{});r.best=Object.assign(blank().best,o.best||{});r.life=Object.assign(blank().life,o.life||{});return r};
let S=blank();
try{const l=localStorage.getItem(KEY);if(l)S=fix(JSON.parse(l))}catch(e){}
const tidy=()=>{const L=S.life=S.life&&typeof S.life==="object"?S.life:{};if(!L.days||typeof L.days!=="object"||Array.isArray(L.days))L.days={};if(!Array.isArray(L.weights))L.weights=[];L.weights=L.weights.filter(x=>x&&typeof x.d==="string"&&+x.kg>0);if(!L.weeks||typeof L.weeks!=="object"||Array.isArray(L.weeks))L.weeks={};L.saved=+L.saved||0;if(!["chess","dota"].includes(S.pathSel))S.pathSel="chess";if(!["chess","dota"].includes(S.skill))S.skill="chess";if(!["lasthit","wards","read"].includes(S.mode.dota))S.mode.dota="lasthit";
  if(!S.tasks){S.tasks=(S.todos||[]).map(t=>({id:String(t.id),t:t.t,start:t.day,end:t.day,prog:t.done?100:0,doneDay:t.done||"",notes:[]}));S.todos=[]}};tidy();
const day=()=>{const k=TODAY();return S.days[k]||(S.days[k]={es:0,chess:0,dota:0,newEs:0})};
let dbRef=null,saveT=null,writing=false,again=false;
function save(){S.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(dbRef){clearTimeout(saveT);saveT=setTimeout(push,1200)}if(window.TGS){clearTimeout(saveT);saveT=setTimeout(()=>TGS.push(),1500)}}
async function push(){if(!dbRef)return;if(writing){again=true;return}writing=true;
  try{await dbRef.set({state:JSON.stringify(S)});$("#sync").textContent="Сохранено в аккаунте"}catch(e){$("#sync").textContent="Сохраняю только в этом браузере"}
  writing=false;if(again){again=false;push()}}

/* ---------- опыт и уровни ---------- */
const SK={chess:{n:"Шахматы",c:"--ch",hex:"#6cb8ff"},dota:{n:"Дота",c:"--do",hex:"#ff6457"}};
const RANKS=["Новичок","Ученик","Любитель","Боец","Знаток","Эксперт","Мастер","Гроссмейстер","Легенда"];
const lvlOf=xp=>Math.floor(Math.sqrt(xp/40))+1,xpAt=l=>40*(l-1)**2;
const rank=l=>RANKS[Math.min(RANKS.length-1,Math.floor((l-1)/2))];
const prog=xp=>{const l=lvlOf(xp),a=xpAt(l),b=xpAt(l+1);return {l,cur:xp-a,need:b-a,p:(xp-a)/(b-a)}};
const total=()=>Object.keys(SK).reduce((a,k)=>a+S.xp[k],0);
const playerLvl=()=>Object.keys(SK).reduce((a,k)=>a+lvlOf(S.xp[k]),0)-1;
let toastT;
function toast(html){const t=$("#toast");t.innerHTML=html;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),1800)}
function gain(k,n){const before=lvlOf(S.xp[k]);S.xp[k]+=n;const after=lvlOf(S.xp[k]);save();
  toast(after>before?`Новый уровень! <b>${SK[k].n}: ${after}</b>`:`<b>+${n} XP</b> ${SK[k].n}`);renderSide()}
let RG=0;function ringSvg(size,stroke,p,color,track){const r=(size-stroke)/2,c=2*Math.PI*r,id="rg"+(RG++),grad=color==="grad";
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">${grad?`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc061"/><stop offset=".55" stop-color="#ff6f61"/><stop offset="1" stop-color="#e0457b"/></linearGradient></defs>`:""}<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${grad?`url(#${id})`:color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.max(.02,Math.min(1,p)))}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`}

/* ---------- навигация ---------- */
const IC={life:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',today:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',path:'<path d="M5 19c3-6 11-2 14-12M17 5h3v3"/><circle cx="5" cy="19" r="1.5"/>',skills:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',tasks:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M8 14h3"/>',journal:'<path d="M6 3h11a1 1 0 0 1 1 1v17l-6-3-6 3V4a1 1 0 0 1 1-1z"/>'};
const NAV=[["life","Жизнь"],["today","Сегодня"],["path","Путь"],["skills","Навыки"],["tasks","Календарь"],["journal","Дота"]];
const icon=k=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
$("#snav").innerHTML=NAV.map(([k,n])=>`<a href="#${k}" data-v="${k}">${icon(k)}${n}</a>`).join("");
$("#tabbar").innerHTML=NAV.map(([k,n])=>`<a href="#${k}" data-v="${k}">${icon(k)}${k==="journal"?"Дота":k==="tasks"?"Задачи":n}</a>`).join("");
function renderSide(){const L=playerLvl(),pr=total();
  $("#pmini").innerHTML=`<div class="ring">${ringSvg(48,5,(pr%200)/200,"grad","#3a1f25")}<div class="c"><b style="font-size:16px;color:#fff">${L}</b></div></div><div><b>Уровень ${L}</b><span>${pr} XP всего</span></div>`;
  $("#mlvl").textContent="Ур. "+L}
const VIEWS=NAV.map(n=>n[0]);
function route(){let v=location.hash.slice(1);if(v==="dota")v="journal";const lwk=v==="life-week";if(lwk)v="life";if(!VIEWS.includes(v))v="life";
  VIEWS.forEach(x=>$("#v-"+x).hidden=x!==v);
  $$(".snav a,.tabbar a").forEach(a=>a.dataset.v===v?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  ({life:renderLife,today:renderToday,tasks:renderTasks,path:renderPath,skills:renderSkills,journal:renderDota})[v]();lwk?$("#lifeWeek").scrollIntoView():window.scrollTo(0,0)}
addEventListener("hashchange",route);

/* ---------- сегодня ---------- */
const CATS=[["chess","Шахматы","задач решено"],["dota","Дота","игр разобрано"]];
function streak(c){let n=0,k=TODAY();const hit=k2=>(S.days[k2]?.[c]||0)>=S.goals[c];if(!hit(k))k=addDays(k,-1);while(hit(k)){n++;k=addDays(k,-1)}return n}
function renderToday(){const d=day(),L=playerLvl(),h=new Date().getHours();
  const hi=h<5?"Доброй ночи":h<12?"Доброе утро":h<18?"Добрый день":"Добрый вечер";
  $("#hero").innerHTML=`<div class="ring big">${ringSvg(220,14,(total()%200)/200,"grad","#3a1f25")}<div class="c"><span>уровень</span><b>${L}</b><span>${rank(Math.max(1,Math.round(L/3)))} · ${total()} XP</span></div></div>
  <div style="position:relative"><div class="greet">${hi}! ${new Date().toLocaleDateString("ru-RU",{day:"numeric",month:"long",weekday:"long"})}</div>
  <h1 style="color:#fff;margin:6px 0 18px">Твой персонаж</h1>
  <div class="orbs">${Object.entries(SK).map(([k,s])=>{const p=prog(S.xp[k]);return `<a class="orb" href="#skills" data-k="${k}" style="--c:${s.hex}">
   <div class="ring">${ringSvg(64,6,p.p,s.hex,"#3a1f25")}<div class="c"><b style="color:#fff">${p.l}</b></div></div>
   <div class="info"><h3>${s.n}</h3><span class="rank">${rank(p.l)}</span><div class="bar" style="--c:${s.hex}"><b style="width:${p.p*100}%"></b></div><span class="greet">${p.cur} / ${p.need} XP до ${p.l+1}</span></div></a>`}).join("")}</div></div>`;
  $("#goals").innerHTML=CATS.map(([c,n,u])=>{const v=d[c]||0,g=S.goals[c],st=streak(c);
    return `<div class="card goal" style="--c:var(${SK[c].c})"><div class="row between"><h3 class="row" style="gap:8px"><span class="dot"></span>${n}</h3><span class="pill">${st?"серия "+st+" дн.":"серия 0"}</span></div>
    <div class="big">${v}<small> / ${g} ${u}</small></div><div class="bar"><b style="width:${Math.min(100,v/g*100)}%"></b></div></div>`}).join("");
  $("#todayPath").innerHTML=Object.entries(TR).map(([k,t])=>`<a href="#path" data-t="${k}" class="pathrow" style="--c:var(${t.c})"><span class="row" style="gap:12px"><span class="dot"></span><span><b>${t.n}</b><br><span class="note">${lvlLabel(k)}</span></span></span>${doneToday(k)?'<span class="status done">Пройдено ✓</span>':'<span class="btn go sm">Пройти</span>'}</a>`).join("");
  let hm="";CATS.forEach(([c,n])=>{hm+=`<span>${n}</span>`;for(let i=13;i>=0;i--){const k=addDays(TODAY(),-i),v=S.days[k]?.[c]||0;
    hm+=`<span class="c ${v>=S.goals[c]?"on":v>0?"half":""}" style="--c:var(${SK[c].c})" title="${k}: ${v}"></span>`}});$("#heat").innerHTML=hm;
  const top=topMistakes(10)[0];
  $("#focus").innerHTML=`<h2>Фокус на игру</h2>`+(top?`<p style="margin:10px 0 0">Чаще всего в последних играх: <b>${esc(top[0])}</b> (отмечено ${top[1]} раз из последних 10 игр). Думай об этом с первой минуты.</p>`:`<p class="muted" style="margin:10px 0 0">Запиши пару игр в дневнике доты, и здесь появится твоя главная ошибка.</p>`)+
   `<div class="row" style="margin-top:14px"><a class="btn ghost sm" href="#journal">Дневник</a><button class="btn ghost sm askC" data-q="Разбери мои ошибки в доте и дай план на следующую игру">Спросить Claude</button></div>`;
  $("#gCh").value=S.goals.chess;$("#gDo").value=S.goals.dota}
$("#hero").addEventListener("click",e=>{const a=e.target.closest(".orb");if(a){S.skill=a.dataset.k;save()}});
$("#todayPath").addEventListener("click",e=>{const a=e.target.closest("a[data-t]");if(a){S.pathSel=a.dataset.t;save()}});
[["#gCh","chess"],["#gDo","dota"]].forEach(([id,c])=>$(id).addEventListener("change",e=>{S.goals[c]=Math.max(1,parseInt(e.target.value)||1);save();renderToday()}));

/* ---------- путь ---------- */
const TR={chess:{n:"Шахматы",c:"--ch",max:LEVELS.length,goal:"40 уровней: от мата в 1 до мата в 3",unit:"Уровень"},
 dota:{n:"Дота: макро pos 4",c:"--do",max:DOTA.length,goal:"30 уроков макро + цель: Титан",unit:"Урок"}};
const doneToday=t=>S.path[t].last===TODAY();
const curLvl=t=>doneToday(t)?S.path[t].lvl-1:S.path[t].lvl;
function complete(t,xp){const p=S.path[t];if(p.last===TODAY())return;p.lvl++;p.last=TODAY();gain(t,xp||50)}
function lvlLabel(t){const l=curLvl(t);return l>TR[t].max?"Повтор":(TR[t].unit+" "+l)}
function renderPath(){renderTracks();renderLesson();renderBig()}
function renderTracks(){$("#tracks").innerHTML=Object.entries(TR).map(([k,t])=>{const done=Math.min(t.max,S.path[k].lvl-1);
  return `<button class="card track" style="--c:var(${t.c})" data-t="${k}" aria-pressed="${S.pathSel===k}"><h3>${t.n}</h3><span class="goaltxt">${t.goal}</span>
  <span class="tlv">${done} <span class="muted" style="font-size:15px;font-family:Inter;font-weight:500">из ${t.max}</span></span><div class="bar"><b style="width:${done/t.max*100}%"></b></div>
  ${doneToday(k)?'<span class="status done">Пройдено. Следующий завтра</span>':`<span class="status">Сегодня: ${lvlLabel(k).toLowerCase()}</span>`}</button>`}).join("")}
$("#tracks").addEventListener("click",e=>{const b=e.target.closest(".track");if(!b)return;S.pathSel=b.dataset.t;save();renderPath()});
function renderLesson(){const t=S.pathSel,el=$("#lesson");el.style.setProperty("--c",`var(${TR[t].c})`);
  if(doneToday(t)&&!el.dataset.review){el.innerHTML=`<h2>${TR[t].n}: на сегодня всё</h2><p class="muted">${lvlLabel(t)} пройден. Завтра откроется следующий, чуть сложнее. А пока можно качаться во вкладке «Навыки».</p>
    <div class="row"><button class="btn ghost" id="lReview">Повторить пройденный</button><button class="btn" id="lFast">Открыть следующий сейчас</button><a class="btn go" href="#skills">В навыки</a></div>`;
    $("#lReview").onclick=()=>{el.dataset.review="1";renderLesson()};$("#lFast").onclick=()=>{S.path[t].last="";save();renderPath()};return}
  el.dataset.review="";({chess:lessonChess,dota:lessonDota})[t](curLvl(t),el)}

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
const TIP={1:"Ищи шахи, которые закрывают королю все клетки. Часто королю мешают его же пешки.",2:"Мат в 2 часто начинается с жертвы или тихого хода, который отрезает короля. Сначала посмотри, какие клетки у короля свободны.",3:"Мат в 3: сначала найди, каким матом всё закончится, потом думай, как заставить короля туда пойти. Шахи и жертвы — первые кандидаты."};

function lessonChess(lvl,el){const max=LEVELS.length,review=lvl>max,i=review?Math.floor(Math.random()*max):lvl-1,p=LEVELS[i];
  el.innerHTML=`<div class="cols bcols"><div class="boardwrap"><div class="board" id="pBoard" aria-label="Доска задачи дня"></div></div>
   <div><span class="pill">${review?"Повтор: уровень "+(i+1):"Уровень "+lvl+" из "+max}</span><h2 style="margin:12px 0 8px;font-size:24px">Задача дня: ${mateTxt(p.m)}</h2>
   <p>Ход ${sideTxt(p)}. ${p.m===1?"Найди ход, который сразу ставит мат.":"Соперник будет защищаться лучшим способом."}</p><div class="theory small">${TIP[p.m]}</div>
   <p class="msg" id="pMsg" aria-live="polite"></p><div class="row"><button class="btn ghost" id="pHint">Подсказка</button><button class="btn ghost" id="pReset">Заново</button><button class="btn ghost askC" data-q="Помоги мне с шахматной задачей дня (${mateTxt(p.m)}), позиция FEN: ${p.fen}. Не говори ответ сразу, дай наводящую подсказку.">Подсказка от Claude</button></div></div></div>`;
  const bd=makeBoard($("#pBoard"),$("#pMsg"),()=>{if(!review&&!doneToday("chess")){day().chess++;complete("chess",30+p.m*10)}
    setTimeout(()=>{$("#pMsg").textContent="Мат! Уровень пройден. Завтра — новый, сложнее.";renderTracks()},300)});
  bd.load(p);$("#pHint").onclick=()=>bd.hint();$("#pReset").onclick=()=>bd.reset()}

/* ---------- дота: уроки ---------- */
let DQ=null;
function lessonDota(lvl,el){const max=DOTA.length,review=lvl>max,i=review?Math.floor(Math.random()*max):lvl-1,d=DOTA[i];
  if(!DQ||DQ.i!==i)DQ={i,opts:shuffle(d.q.slice(1,4)),pick:null};
  const answered=DQ.pick!==null,right=d.q[1],ok=DQ.pick===right,used=d.map?[...new Set(d.map.map(m=>m[2]))]:[];
  el.innerHTML=`<span class="pill">${review?"Повтор: урок "+(i+1):"Урок "+lvl+" из "+max}</span><h2 style="margin:12px 0 10px;font-size:24px">${esc(d.t)}</h2>
  <div class="${d.map?"cols":""}"><div><ul style="padding-left:20px;margin:0 0 14px">${d.b.map(x=>`<li style="margin:6px 0">${esc(x)}</li>`).join("")}</ul>
   <div class="theory"><h3 style="margin-bottom:6px">Ситуация</h3><p style="margin:0">${esc(d.q[0])}</p>
   <div class="opts">${DQ.opts.map((o,k)=>`<button class="opt ${answered?(o===right?"right":o===DQ.pick?"wrong":""):""}" data-k="${k}" ${answered?"disabled":""}>${esc(o)}</button>`).join("")}</div>
   ${answered?`<div class="fb ${ok?"good":"bad"}">${ok?"Верно. ":"Не совсем. "}${esc(d.why)}</div>`:""}
   ${answered&&!ok?`<button class="btn ghost" id="dRetry" style="margin-top:10px">Ответить ещё раз</button>`:""}
   ${answered&&ok?`<div class="fb info"><b>Задание на игры сегодня:</b> ${esc(d.task)}</div><div class="row" style="margin-top:10px"><button class="btn" id="dTodo">Добавить в задачи</button><button class="btn ghost askC" data-q="Расскажи подробнее про тему «${esc(d.t)}» для 4-й позиции в Dota 2: конкретные примеры и ошибки.">Подробнее у Claude</button></div>`:""}</div></div>
   ${d.map?`<div><div class="mapwrap">${lessonMap(d.map,d.a)}</div><ol class="small" style="padding-left:20px;margin:8px 0">${d.map.map(m=>`<li>${esc(m[3])}</li>`).join("")}</ol>
   <div class="legend">${used.map(t=>`<span><i style="background:${LGD[t][0]}"></i>${LGD[t][1]}</span>`).join("")}</div><p class="note">Схема, не точная карта. Ты за Radiant (внизу слева), за Dire всё зеркально.</p></div>`:""}</div>`;
  el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{DQ.pick=DQ.opts[+b.dataset.k];if(DQ.pick===right&&!review&&!doneToday("dota"))complete("dota",50);save();lessonDota(lvl,el);renderTracks()});
  const r=$("#dRetry");if(r)r.onclick=()=>{DQ={i,opts:shuffle(d.q.slice(1,4)),pick:null};lessonDota(lvl,el)};
  const t=$("#dTodo");if(t)t.onclick=()=>{addTodo("Дота: "+d.task);t.textContent="Добавлено ✓";t.disabled=true}}

/* ---------- свои цели ---------- */
function renderBig(){$("#bigList").innerHTML=S.big.length?S.big.map(g=>{const n=g.steps.length,d=g.steps.filter(s=>s.done).length;
  return `<div class="bgoal" data-g="${g.id}"><div class="row between"><b>${esc(g.title)}</b><span class="row"><span class="note">${d}/${n}</span><button class="x" data-act="del" aria-label="Удалить цель">✕</button></span></div>
  <div class="bar" style="margin:8px 0"><b style="width:${n?d/n*100:0}%"></b></div>${g.steps.map((s,k)=>`<label class="step"><input type="checkbox" data-act="step" data-k="${k}" ${s.done?"checked":""}>${esc(s.t)}</label>`).join("")}
  <form class="row" style="flex-wrap:nowrap;margin-top:6px"><input placeholder="Добавить шаг" maxlength="80" style="min-height:38px;padding:6px 10px" aria-label="Новый шаг"><button class="btn sm ghost">+</button></form></div>`}).join(""):`<p class="muted">Пока нет своих целей.</p>`}
$("#bigForm").onsubmit=e=>{e.preventDefault();const v=$("#bigIn").value.trim();if(!v)return;S.big.push({id:Date.now(),title:v.slice(0,80),steps:[]});$("#bigIn").value="";save();renderBig()};
$("#bigList").addEventListener("click",e=>{const b=e.target.closest("[data-act=del]");if(!b)return;const id=+b.closest(".bgoal").dataset.g;S.big=S.big.filter(g=>g.id!==id);save();renderBig()});
$("#bigList").addEventListener("change",e=>{if(e.target.dataset.act!=="step")return;const g=S.big.find(x=>x.id===+e.target.closest(".bgoal").dataset.g);g.steps[+e.target.dataset.k].done=e.target.checked;save();renderBig()});
$("#bigList").addEventListener("submit",e=>{e.preventDefault();const f=e.target,v=f.querySelector("input").value.trim();if(!v)return;const g=S.big.find(x=>x.id===+f.closest(".bgoal").dataset.g);g.steps.push({t:v.slice(0,80),done:false});save();renderBig()});

/* ---------- календарь задач ---------- */
const MON=["январь","февраль","март","апрель","май","июнь","июль","август","сентябрь","октябрь","ноябрь","декабрь"];
const MONg=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
const dlabel=k=>{const [y,m,d]=k.split("-").map(Number);return d+" "+MONg[m-1]};
const range=t=>t.start===t.end?dlabel(t.start):dlabel(t.start)+" – "+dlabel(t.end);
let calSel=TODAY(),calMon=TODAY().slice(0,7),openTask=null;
function addTodo(text,start,end){const s=start||TODAY();S.tasks.push({id:Date.now()+""+Math.floor(Math.random()*1e4),t:String(text).slice(0,160),start:s,end:end&&end>=s?end:s,prog:0,doneDay:"",notes:[]});save()}
const overdue=t=>t.prog<100&&t.end<TODAY();
const inRange=(t,k)=>t.start<=k&&k<=t.end;
const tasksOn=k=>S.tasks.filter(t=>inRange(t,k)||(k===TODAY()&&overdue(t)));
const visibleTodos=()=>tasksOn(TODAY());
function setProg(t,p){t.prog=p;t.doneDay=p>=100?TODAY():"";save()}
function renderTasks(){const list=tasksOn(TODAY()),dn=list.filter(t=>t.prog>=100).length;
  $("#tasksSub").textContent=list.length?`Сегодня готово ${dn} из ${list.length}.${list.some(overdue)?" Просроченные висят на сегодня, пока их не закроешь.":""}`:"Планируй на любой день: выбери дату в календаре и добавь задачу.";
  renderCal();renderDay()}
function renderCal(){const [y,m]=calMon.split("-").map(Number),first=new Date(y,m-1,1),start=(first.getDay()+6)%7;
  $("#calTitle").textContent=MON[m-1][0].toUpperCase()+MON[m-1].slice(1)+" "+y;let h="";
  for(let i=0;i<42;i++){const d=new Date(y,m-1,1-start+i),k=dk(d),inM=d.getMonth()===m-1;if(i===35&&!inM)break;
    const ts=S.tasks.filter(t=>inRange(t,k));
    const bars=ts.slice(0,3).map(t=>`<i class="${t.prog>=100?"done":t.prog>0?"part":k<TODAY()?"late":""}"></i>`).join("");
    h+=`<button class="cday ${inM?"":"out"} ${k===TODAY()?"now":""} ${k===calSel?"sel":""}" data-k="${k}" aria-label="${dlabel(k)}: задач ${ts.length}"><span>${d.getDate()}</span><div class="cbars">${bars}${ts.length>3?`<em>+${ts.length-3}</em>`:""}</div></button>`}
  $("#calGrid").innerHTML=h}
$("#calGrid").addEventListener("click",e=>{const b=e.target.closest(".cday");if(!b)return;calSel=b.dataset.k;calMon=calSel.slice(0,7);openTask=null;renderCal();renderDay()});
$("#calPrev").onclick=()=>{const [y,m]=calMon.split("-").map(Number);calMon=dk(new Date(y,m-2,1)).slice(0,7);renderCal()};
$("#calNext").onclick=()=>{const [y,m]=calMon.split("-").map(Number);calMon=dk(new Date(y,m,1)).slice(0,7);renderCal()};
$("#calToday").onclick=()=>{calSel=TODAY();calMon=calSel.slice(0,7);renderCal();renderDay()};
function ring(p){const c=2*Math.PI*10;return `<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="10" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="14" cy="14" r="10" fill="none" stroke="${p>=100?"var(--xp)":"var(--part)"}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}" transform="rotate(-90 14 14)"/>${p>=100?'<path d="M9 14.5l3.2 3.2L19 11" fill="none" stroke="var(--xp)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>':""}</svg>`}
const plural=n=>n===1?"комментарий":n>1&&n<5?"комментария":"комментариев";
function renderDay(){const k=calSel,isToday=k===TODAY(),list=tasksOn(k);
  $("#dayTitle").textContent=(isToday?"Сегодня, ":"")+dlabel(k);$("#tStart").value=k;$("#tEnd").value="";$("#tEnd").min=k;
  $("#taskList").innerHTML=list.length?list.map(t=>{const o=openTask===t.id;return `<div class="task ${t.prog>=100?"done":""} ${o?"open":""}" data-id="${t.id}">
   <button class="tck" data-a="toggle" aria-label="${t.prog>=100?"Снять отметку":"Отметить выполненной"}">${ring(t.prog)}</button>
   <div class="tb"><button class="tt" data-a="open">${esc(t.t)}</button>
    <div class="tm">${[overdue(t)?`<span class="late">просрочено с ${dlabel(t.end)}</span>`:"",t.start!==t.end?range(t):"",t.prog>0&&t.prog<100?`<span class="partc">${t.prog}%</span>`:"",t.notes.length?`${t.notes.length} ${plural(t.notes.length)}`:""].filter(Boolean).join(" · ")}</div>
    ${o?`<div class="tdet"><div class="seg pseg">${[0,25,50,75,100].map(p=>`<button data-a="prog" data-p="${p}" aria-pressed="${t.prog===p}">${p===0?"Не начато":p===100?"Готово":p+"%"}</button>`).join("")}</div>
     <div class="notes">${t.notes.map((n,i)=>`<div class="note1"><div><span class="nd">${esc(n.at)}</span><span class="nt">${esc(n.t)}</span></div><button class="x" data-a="delnote" data-i="${i}" aria-label="Удалить комментарий">✕</button></div>`).join("")}</div>
     <form class="row nform" style="flex-wrap:nowrap"><input placeholder="Комментарий: что сделано, что осталось" maxlength="300" aria-label="Комментарий"><button class="btn sm">Добавить</button></form>
     <div class="row" style="margin-top:10px"><label class="dl">с <input type="date" data-a="start" value="${t.start}"></label><label class="dl">по <input type="date" data-a="end" value="${t.end}" min="${t.start}"></label><button class="btn ghost sm" data-a="del" style="margin-left:auto">Удалить</button></div></div>`:""}
   </div><button class="x" data-a="open" aria-label="Подробнее">${o?"▴":"▾"}</button></div>`}).join(""):`<div class="empty">На этот день задач нет.</div>`;
  const auto=isToday?[...Object.entries(TR).map(([kk,t])=>[doneToday(kk),`<a href="#path" data-t="${kk}">${t.n}: ${lvlLabel(kk).toLowerCase()}</a>`]),
    [(day().dota||0)>=S.goals.dota,`<a href="#journal">Разобрать игру в дневнике</a>`],[(day().chess||0)>=S.goals.chess,`<a href="#skills" data-s="chess">Шахматные задачи (${day().chess||0}/${S.goals.chess})</a>`]]:[];
  $("#autoBox").innerHTML=auto.length?`<h3 style="margin:20px 0 6px">Из пути и целей</h3>`+auto.map(([d,h])=>`<div class="auto ${d?"done":""}">${ring(d?100:0)}<span>${h}</span></div>`).join(""):""}
$("#taskForm").onsubmit=e=>{e.preventDefault();const v=$("#tIn").value.trim();if(!v)return;addTodo(v,$("#tStart").value||calSel,$("#tEnd").value);$("#tIn").value="";renderTasks()};
$("#taskList").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b||b.tagName==="INPUT")return;const r=b.closest(".task"),t=S.tasks.find(x=>x.id===r.dataset.id);if(!t)return;const a=b.dataset.a;
  if(a==="toggle"){setProg(t,t.prog>=100?0:100);if(t.prog>=100)toast("<b>Готово</b> "+esc(t.t.slice(0,30)))}
  else if(a==="open")openTask=openTask===t.id?null:t.id;
  else if(a==="prog")setProg(t,+b.dataset.p);
  else if(a==="delnote"){t.notes.splice(+b.dataset.i,1);save()}
  else if(a==="del"){S.tasks=S.tasks.filter(x=>x!==t);save()}
  else return;renderTasks()});
$("#taskList").addEventListener("change",e=>{const a=e.target.dataset.a;if(a!=="start"&&a!=="end")return;const t=S.tasks.find(x=>x.id===e.target.closest(".task").dataset.id),v=e.target.value;if(!t||!v)return;
  t[a]=v;if(t.end<t.start)t.end=t.start;save();renderTasks()});
$("#taskList").addEventListener("submit",e=>{e.preventDefault();const f=e.target,v=f.querySelector("input").value.trim();if(!v)return;const t=S.tasks.find(x=>x.id===f.closest(".task").dataset.id);if(!t)return;
  const n=new Date();t.notes.push({t:v.slice(0,300),at:ddmm(dk(n))+" "+String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")});save();renderTasks();const inp=document.querySelector(`.task[data-id="${t.id}"] .nform input`);inp&&inp.focus()});
$("#autoBox").addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;if(a.dataset.t)S.pathSel=a.dataset.t;if(a.dataset.s)S.skill=a.dataset.s;save()});

/* ---------- навыки ---------- */
const MODES={chess:[["endless","Задачи"],["gambits","Гамбиты и ловушки"],["endgame","Эндшпиль"],["cpu","Партия с компьютером"],["coords","Координаты"],["classic","Классика матов"]],dota:[["lasthit","Ласт-хит"],["wards","Варды"],["read","Чтение карты"]]};
let run={streak:0};
function renderSkills(){$("#skillpick").innerHTML=Object.entries(SK).map(([k,s])=>{const p=prog(S.xp[k]);return `<button class="sp" style="--c:var(${s.c})" data-k="${k}" aria-pressed="${S.skill===k}"><span class="lvbadge" style="background:${s.hex}">${p.l}</span><span style="flex:1"><b>${s.n}</b><span>${rank(p.l)} · ${p.cur}/${p.need} XP</span><span class="bar" style="display:block;margin-top:6px;height:6px"><b style="width:${p.p*100}%"></b></span></span></button>`}).join("");
  const k=S.skill,box=$("#skillBox");box.style.setProperty("--c",`var(${SK[k].c})`);run={streak:0};
  box.innerHTML=`<div class="trainhead"><div class="seg" id="modeSeg">${MODES[k].map(([m,n])=>`<button data-m="${m}" aria-pressed="${S.mode[k]===m}">${n}</button>`).join("")}</div><span class="streak" id="streak"></span></div><div id="trainer"></div>`;
  $("#modeSeg").onclick=e=>{const b=e.target.closest("button");if(!b)return;S.mode[k]=b.dataset.m;save();renderSkills()};
  stopLH();({endless:trChess,classic:trClassic,gambits:trGambits,endgame:trEndgame,cpu:trCpu,coords:trCoords,lasthit:trLastHit,wards:trWards,read:trRead})[S.mode[k]]($("#trainer"))}
$("#skillpick").addEventListener("click",e=>{const b=e.target.closest(".sp");if(!b)return;S.skill=b.dataset.k;save();stopLH();renderSkills()});
function setStreak(ok){run.streak=ok?run.streak+1:0;const s=$("#streak");if(s)s.textContent=run.streak>1?`серия ${run.streak}`:""}

/* шахматы: бесконечно */
const POOL=[...LEVELS,...XTRA,...PZ];
function trChess(el){const d=S.diff,pool=POOL.filter(p=>d==="mix"||p.m===+d),p=pick(pool);
  el.innerHTML=`<div class="cols bcols"><div class="boardwrap"><div class="board" id="tBoard" aria-label="Тренировочная доска"></div></div>
  <div><div class="seg" id="diffSeg">${[["1","Мат в 1"],["2","Мат в 2"],["3","Мат в 3"],["mix","Микс"]].map(([v,n])=>`<button data-d="${v}" aria-pressed="${d===v}">${n}</button>`).join("")}</div>
  <h2 style="margin:16px 0 6px;font-size:24px">${mateTxt(p.m)[0].toUpperCase()+mateTxt(p.m).slice(1)}</h2><p>Ход ${sideTxt(p)}. За решение без подсказки: +${p.m*10} XP.</p>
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

/* Карта-иллюстрация (своя схема, не игровая карта) и режимы тренировки доты */
const MAPG=(()=>{
  const RIV=[[-2,2],[18,21],[36,39],[50,50],[64,61],[82,79],[102,98]];
  const TOP=[[12,84],[10,40],[10,18],[13,12],[20,10],[60,10],[84,12]],BOT=[[16,88],[40,90],[80,90],[87,87],[90,80],[90,60],[88,16]],MID=[[16,84],[50,50],[84,16]];
  const dseg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
  const dpoly=(p,L)=>{let m=1e9;for(let i=1;i<L.length;i++)m=Math.min(m,dseg(p,L[i-1],L[i]));return m};
  const smooth=L=>{let d=`M${L[0][0]} ${L[0][1]}`;for(let i=1;i<L.length-1;i++){const m=[(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2];d+=` Q${L[i][0]} ${L[i][1]} ${m[0]} ${m[1]}`}const e=L.at(-1);return d+` L${e[0]} ${e[1]}`};
  let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
  let trees="";const RB=[10,90],DB=[90,10];
  for(let i=0;i<1500;i++){const p=[3+rnd()*94,3+rnd()*94];
    if(dpoly(p,RIV)<6.5||dpoly(p,TOP)<4.2||dpoly(p,BOT)<4.2||dpoly(p,MID)<4.2)continue;
    if(Math.hypot(p[0]-RB[0],p[1]-RB[1])<17||Math.hypot(p[0]-DB[0],p[1]-DB[1])<17)continue;
    if(rnd()<.35)continue;const rad=p[1]>p[0];const r=(1.1+rnd()*1.1).toFixed(2);
    trees+=`<circle cx="${p[0].toFixed(1)}" cy="${(p[1]+.5).toFixed(1)}" r="${r}" fill="#000" opacity=".25"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${rad?(rnd()<.5?"#2b5d2f":"#35703a"):(rnd()<.5?"#3b3d26":"#4a4a2c")}"/>`}
  const tw=(x,y,c)=>`<rect x="${x-1.3}" y="${y-1.3}" width="2.6" height="2.6" rx=".6" fill="${c}" stroke="#0b0f0c" stroke-width=".5"/>`;
  const RT=[[10,30],[10,52],[11,72],[42,58],[33,67],[25,75],[70,90],[50,90],[29,89]];
  const towers=RT.map(([x,y])=>tw(x,y,"#7ff0a8")).join("")+RT.map(([x,y])=>tw(100-x,100-y,"#ff7a63")).join("");
  const radPoly=RIV.map(p=>p.join(" ")).join(" L")+" L102 102 L-2 102Z",direPoly=RIV.map(p=>p.join(" ")).join(" L")+" L102 -2 L-2 -2Z";
  const lane=L=>`<path d="${smooth(L)}" stroke="#5e4a2e" stroke-width="4.6"/><path d="${smooth(L)}" stroke="#c7a46a" stroke-width="3.2"/>`;
  const art=`<defs><linearGradient id="gR" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#3f7a3f"/><stop offset="1" stop-color="#2d5a32"/></linearGradient>
   <linearGradient id="gD" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55443a"/><stop offset="1" stop-color="#3b332b"/></linearGradient>
   <radialGradient id="gV"><stop offset="0" stop-color="#ffe680" stop-opacity=".35"/><stop offset="1" stop-color="#ffe680" stop-opacity=".08"/></radialGradient></defs>
   <path d="M${direPoly}" fill="url(#gD)"/><path d="M${radPoly}" fill="url(#gR)"/>
   <path d="${smooth(RIV)}" stroke="#1f4f74" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="${smooth(RIV)}" stroke="#3d89bd" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="${smooth(RIV)}" stroke="#7cc0e6" stroke-width="1.2" fill="none" opacity=".5" stroke-dasharray="3 4"/>
   ${trees}<g fill="none" stroke-linecap="round" stroke-linejoin="round">${lane(TOP)}${lane(BOT)}${lane(MID)}</g>
   <circle cx="10" cy="90" r="13" fill="#5d9a5a" stroke="#28452a" stroke-width="1"/><circle cx="10" cy="90" r="9" fill="#6fb069"/><path d="M10 84.5 L13.2 90 L10 95.5 L6.8 90Z" fill="#b9ffd0" stroke="#1d5a35" stroke-width=".6"/>
   <circle cx="90" cy="10" r="13" fill="#6d4c3c" stroke="#2c1b14" stroke-width="1"/><circle cx="90" cy="10" r="9" fill="#7d5644"/><path d="M90 4.5 L93.2 10 L90 15.5 L86.8 10Z" fill="#ff8f70" stroke="#5a1d12" stroke-width=".6"/>
   ${towers}`;
  return {art,RIV}})();
let MAPIMG=null;try{const m=JSON.parse(localStorage.getItem("apg-map")||"null");if(m&&String(m.src).startsWith("data:image/"))MAPIMG=m}catch(e){}
function mapLayer(){if(!MAPIMG)return MAPG.art;const s=MAPIMG.s||1,w=100*s,x=50-w/2+(MAPIMG.dx||0),y=50-w/2+(MAPIMG.dy||0);return `<rect width="100" height="100" fill="#0d0a08"/><image href="${MAPIMG.src}" x="${x}" y="${y}" width="${w}" height="${w}" preserveAspectRatio="none"/>`}
function mapBox(inner,cls,label){return `<svg class="map ${cls||""}" viewBox="0 0 100 100" role="img" aria-label="${label||"Карта"}">${mapLayer()}${inner||""}</svg>`}
const wardIcon=(x,y,t,ring)=>`${ring?`<circle cx="${x}" cy="${y}" r="${t==="s"?7:10}" fill="${t==="s"?"#4aa3ff22":"url(#gV)"}" stroke="${t==="s"?"#7cc4ff":"#ffe680"}" stroke-width=".5"/>`:""}<g transform="translate(${x} ${y})"><path d="M0 -3.4 L2.6 0 L0 3.4 L-2.6 0Z" fill="${t==="s"?"#58aef5":"#ffd34d"}" stroke="#141414" stroke-width=".6"/><circle r=".9" fill="#141414"/></g>`;
const LGD={o:["#ffd34d","обсервер"],s:["#58aef5","сентри"],x:["#ff5a4e","цель / враги"],p:["#ffffff","ты / союзники"]};
function lessonMap(m,arrows){const ar=(arrows||[]).map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#fff" stroke-width=".9" stroke-dasharray="2 1.4" marker-end="url(#ah)"/>`).join("");
  const mk=m.map(([x,y,t],k)=>t==="o"||t==="s"?wardIcon(x,y,t,true)+`<text x="${x+3.6}" y="${y-2.6}" font-size="3.4" font-weight="800" fill="#fff" stroke="#000" stroke-width=".6" paint-order="stroke">${k+1}</text>`
    :`<circle cx="${x}" cy="${y}" r="3" fill="${LGD[t][0]}" stroke="#111" stroke-width=".7"/><text x="${x}" y="${y+1.2}" font-size="3.2" text-anchor="middle" font-weight="800" fill="#111">${k+1}</text>`).join("");
  return mapBox(`<defs><marker id="ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L6 3L0 6z" fill="#fff"/></marker></defs>${ar}${mk}`)}

/* ===== Режим 1: ласт-хит на линии ===== */
const CREEP={
 rm:`<svg viewBox="0 0 40 44"><ellipse cx="20" cy="41" rx="12" ry="3" fill="#000" opacity=".35"/><path d="M9 38 L11 20 Q20 8 29 20 L31 38Z" fill="#3e8a4c"/><path d="M11 20 Q20 8 29 20 L27 25 Q20 17 13 25Z" fill="#d9c36a"/><rect x="14" y="24" width="12" height="4" rx="2" fill="#16301c"/><circle cx="17" cy="26" r="1.2" fill="#b9ffd0"/><circle cx="23" cy="26" r="1.2" fill="#b9ffd0"/><path d="M30 22 L37 14" stroke="#cfd6d0" stroke-width="2.6" stroke-linecap="round"/><path d="M8 26 l-4 8" stroke="#2a6036" stroke-width="5" stroke-linecap="round"/></svg>`,
 rr:`<svg viewBox="0 0 40 44"><ellipse cx="20" cy="41" rx="11" ry="3" fill="#000" opacity=".35"/><path d="M10 38 Q12 18 20 12 Q28 18 30 38Z" fill="#2f6d8a"/><circle cx="20" cy="16" r="6" fill="#e6d7b0"/><path d="M14 14 Q20 4 26 14Z" fill="#2f6d8a"/><circle cx="31" cy="20" r="3.4" fill="#8ff0ff"/><circle cx="31" cy="20" r="5.6" fill="#8ff0ff" opacity=".25"/></svg>`,
 dm:`<svg viewBox="0 0 40 44"><ellipse cx="20" cy="41" rx="12" ry="3" fill="#000" opacity=".35"/><path d="M9 38 L11 21 Q20 10 29 21 L31 38Z" fill="#6b2a24"/><path d="M12 18 L8 8 L16 15Z M28 18 L32 8 L24 15Z" fill="#2a1512"/><path d="M11 21 Q20 10 29 21 L27 26 Q20 18 13 26Z" fill="#9c3b2e"/><circle cx="17" cy="26" r="1.4" fill="#ffb15c"/><circle cx="23" cy="26" r="1.4" fill="#ffb15c"/><path d="M10 22 L3 14" stroke="#8d8d86" stroke-width="2.6" stroke-linecap="round"/><path d="M32 26 l4 8" stroke="#55211c" stroke-width="5" stroke-linecap="round"/></svg>`,
 dr:`<svg viewBox="0 0 40 44"><ellipse cx="20" cy="41" rx="11" ry="3" fill="#000" opacity=".35"/><path d="M10 38 Q12 18 20 12 Q28 18 30 38Z" fill="#4a2340"/><circle cx="20" cy="16" r="6" fill="#3b2a26"/><circle cx="18" cy="16" r="1.1" fill="#ff6a4a"/><circle cx="22" cy="16" r="1.1" fill="#ff6a4a"/><path d="M14 14 Q20 3 26 14Z" fill="#4a2340"/><circle cx="9" cy="20" r="3.4" fill="#ff7a3d"/><circle cx="9" cy="20" r="5.6" fill="#ff7a3d" opacity=".25"/></svg>`};
let LH=null;
function stopLH(){if(LH){clearInterval(LH.t);LH.timers.forEach(clearTimeout);LH=null}}
function trLastHit(el){stopLH();
  el.innerHTML=`<div class="lhwrap"><div class="hud"><div class="hstat"><span>Ласт-хиты</span><b id="hLH">0</b></div><div class="hstat"><span>Денаи</span><b id="hDN">0</b></div><div class="hstat"><span>Золото</span><b id="hG" class="gold">0</b></div><div class="hstat"><span>Волна</span><b id="hW">—</b></div><div class="hstat"><span>Рекорд</span><b>${S.best.lh||0}</b></div></div>
  <div class="lane" id="lane"><svg class="lanebg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
   <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5a2f"/><stop offset="1" stop-color="#22442a"/></linearGradient><linearGradient id="dirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8925a"/><stop offset="1" stop-color="#9a7748"/></linearGradient></defs>
   <rect width="160" height="90" fill="url(#lg)"/><path d="M0 30 Q40 24 80 30 T160 28 L160 66 Q120 72 80 64 T0 66Z" fill="url(#dirt)"/><path d="M0 30 Q40 24 80 30 T160 28" stroke="#6e5434" stroke-width="1" fill="none"/><path d="M0 66 Q40 72 80 64 T160 66" stroke="#6e5434" stroke-width="1" fill="none"/>
   ${Array.from({length:26},(_,i)=>{const x=i*6.4+((i*37)%5),y=i%2?8+(i*13)%10:80+(i*7)%8;return `<circle cx="${x}" cy="${y+1}" r="5" fill="#000" opacity=".2"/><circle cx="${x}" cy="${y}" r="5" fill="${i%3?"#24502a":"#2f6234"}"/>`}).join("")}
   <g transform="translate(8 40)"><rect x="-5" y="-12" width="10" height="20" rx="2" fill="#3c6e46"/><path d="M-6 -12 L0 -20 L6 -12Z" fill="#7ff0a8"/></g><g transform="translate(152 40)"><rect x="-5" y="-12" width="10" height="20" rx="2" fill="#6d3a30"/><path d="M-6 -12 L0 -20 L6 -12Z" fill="#ff7a63"/></g></svg>
   <div id="creeps"></div><div class="me" id="me"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#14241b" stroke="#ff7a5c" stroke-width="3"/><path d="M18 40 L30 14 L42 40 L30 34Z" fill="#ff7a5c"/></svg><svg class="cdring" viewBox="0 0 60 60"><circle id="cdc" cx="30" cy="30" r="27" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="170" stroke-dashoffset="170" transform="rotate(-90 30 30)"/></svg></div>
   <div class="lhstart" id="lhStartBox"><h2>Ласт-хит на линии</h2><p>Добивай вражеских крипов последним ударом. Своих можно денаить, когда у них меньше 50% HP. У твоей атаки есть замах 0,35 с: жми чуть раньше, чем HP упадёт ниже урона. Вражеский герой тоже добивает.</p>
   <label class="step"><input type="checkbox" id="lhAssist" checked> Показывать мой урон на полосках HP</label><button class="btn go" id="lhGo">Начать: 3 волны</button></div></div>
  <p class="note" id="lhMsg">Клик по крипу — атака.</p></div>`;
  $("#lhGo").onclick=startLH}
function startLH(){stopLH();LH={wave:0,lh:0,dn:0,miss:0,gold:0,cd:0,creeps:[],timers:[],assist:$("#lhAssist").checked,dmg:[50,58],total:0};$("#lhStartBox").hidden=true;nextWave();
  LH.t=setInterval(tickLH,100)}
function nextWave(){if(!LH)return;LH.wave++;if(LH.wave>3)return endLH();$("#hW").textContent=LH.wave+"/3";
  const mk=(side,type,i)=>({id:side+type+i+LH.wave,side,type,max:type==="m"?550:300,hp:type==="m"?550:300,cd:400+Math.random()*700,x:side==="r"?(type==="m"?42-(i%2)*2:29):(type==="m"?58+(i%2)*2:71),y:type==="m"?[30,50,70][i]:50});
  LH.creeps=[...[0,1,2].map(i=>mk("r","m",i)),mk("r","r",0),...[0,1,2].map(i=>mk("d","m",i)),mk("d","r",0)];LH.total+=4;
  $("#creeps").innerHTML=LH.creeps.map(c=>`<button class="creep ${c.side}" id="c_${c.id}" style="left:${c.x}%;top:${c.y}%" aria-label="${c.side==="d"?"Вражеский":"Свой"} крип"><div class="hpb"><b></b>${LH.assist?"<i></i>":""}</div>${CREEP[c.side+(c.type==="m"?"m":"r")]}</button>`).join("");
  LH.creeps.forEach(c=>{const e=$("#c_"+c.id);e.onclick=()=>attack(c)});drawLHc()}
function tickLH(){if(!LH)return;LH.cd=Math.max(0,LH.cd-100);const alive=LH.creeps.filter(c=>c.hp>0);
  alive.forEach(c=>{c.cd-=100;if(c.cd>0)return;const foes=alive.filter(o=>o.side!==c.side&&o.hp>0);if(!foes.length)return;const t=foes.sort((a,b)=>Math.abs(a.x-c.x)-Math.abs(b.x-c.x))[Math.random()<.7?0:Math.floor(Math.random()*foes.length)];
    t.hp-=c.type==="m"?20+Math.random()*10:24+Math.random()*8;c.cd=900+Math.random()*300;if(t.hp<=0)die(t,"creep")});
  /* вражеский герой */
  if(!LH.ecd||LH.ecd<=0){const cand=alive.filter(c=>c.hp>0&&c.hp<=54&&(c.side==="r"||c.hp<c.max/2));if(cand.length&&Math.random()<.35){const c=cand[0];LH.ecd=1300;LH.timers.push(setTimeout(()=>{if(LH&&c.hp>0&&c.hp<=54)die(c,"enemy")},350))}}else LH.ecd-=100;
  drawLHc();if(LH.creeps.every(c=>c.hp<=0)&&!LH.waiting){LH.waiting=true;LH.timers.push(setTimeout(()=>{if(LH){LH.waiting=false;nextWave()}},1200))}}
function attack(c){if(!LH||c.hp<=0)return;if(LH.cd>0){lhSay("Атака перезаряжается");return}
  if(c.side==="r"&&c.hp>=c.max/2){lhSay("Своего крипа можно добить только ниже 50% HP");return}
  LH.cd=1300;const dmg=LH.dmg[0]+Math.floor(Math.random()*(LH.dmg[1]-LH.dmg[0]+1));const me=$("#me");me.classList.remove("swing");void me.offsetWidth;me.classList.add("swing");
  const lane=$("#lane"),pr=document.createElement("i");pr.className="proj";lane.appendChild(pr);requestAnimationFrame(()=>{pr.style.left=c.x+2.5+"%";pr.style.top=c.y+"%"});
  LH.timers.push(setTimeout(()=>{pr.remove();if(!LH)return;if(c.hp<=0){lhSay("Поздно: крипа уже добили");return}
    if(c.hp<=dmg)die(c,"me");else{c.hp-=dmg;lhSay(c.side==="d"?"Рано: просто снял HP":"Рано для деная");drawLHc()}},350))}
function die(c,by){if(c.hp<=-999)return;c.hp=-1000;const e=$("#c_"+c.id);if(e){e.classList.add("dead");e.disabled=true}
  if(by==="me"){if(c.side==="d"){LH.lh++;const g=36+Math.floor(Math.random()*8);LH.gold+=g;pop(c,"+"+g,"gold")}else{LH.dn++;pop(c,"!","deny")}}
  else if(c.side==="d"&&by==="enemy")pop(c,"забрал","miss");drawLHc()}
function pop(c,t,cls){const p=document.createElement("span");p.className="popup "+cls;p.textContent=t;p.style.left=c.x+"%";p.style.top=c.y-6+"%";$("#lane").appendChild(p);setTimeout(()=>p.remove(),900)}
function lhSay(t){const m=$("#lhMsg");if(m)m.textContent=t}
function drawLHc(){if(!LH)return;LH.creeps.forEach(c=>{const e=$("#c_"+c.id);if(!e)return;const b=e.querySelector(".hpb b");b.style.width=Math.max(0,c.hp/c.max*100)+"%";const i=e.querySelector(".hpb i");if(i)i.style.left=(LH.dmg[0]/c.max*100)+"%";
  e.classList.toggle("low",c.hp>0&&c.hp<=LH.dmg[0])});$("#hLH").textContent=LH.lh;$("#hDN").textContent=LH.dn;$("#hG").textContent=LH.gold;$("#cdc").style.strokeDashoffset=170*(1-LH.cd/1300)}
function endLH(){const r=LH,score=r.lh+r.dn;stopLH();if(score>(S.best.lh||0))S.best.lh=score;
  const x=r.lh*3+r.dn*2;if(x)gain("dota",x);save();
  const b=$("#lhStartBox");b.hidden=false;b.innerHTML=`<h2>${r.lh} из 12 ласт-хитов, ${r.dn} денаев</h2><p>${r.lh>=10?"Сильные руки. Попробуй без подсказки урона.":r.lh>=6?"Хорошо. Следи за замахом: жми, когда HP почти на черте.":"Бей чуть раньше: атака долетает через 0,35 с, а крипов в это время бьют другие."}</p><label class="step"><input type="checkbox" id="lhAssist" ${r.assist?"checked":""}> Показывать мой урон на полосках HP</label><button class="btn go" id="lhGo">Ещё раз</button>`;
  $("#lhGo").onclick=startLH}

/* ===== Режим 2: варды кликом по карте ===== */
const WARDS=[
 {t:"Вы проигрываете. Ваш керри фармит лес Radiant у сейф-линии.",w:"o",z:[[57,64,8],[73,80,7]],why:"Нужен вижн на входах в свой лес со стороны реки: враг идёт ловить керри именно оттуда."},
 {t:"Вы ведёте. Хотите ловить их керри, который фармит у их сейф-линии (верх).",w:"o",z:[[30,20,8],[40,28,7]],why:"Их керри фармит в лесу у своей верхней линии. Вард у входа в этот лес даёт смоук-ганк."},
 {t:"Мидер жалуется на ганки из реки. Поставь вард, чтобы видеть подход.",w:"o",z:[[43,47,6],[57,53,6]],why:"Ганкают через реку рядом с мидом: вард у реки сбоку от мида виден заранее."},
 {t:"Твоего мидера постоянно видят. Где скорее всего стоит вражеский вард?",w:"s",z:[[43,47,6],[57,53,6],[36,39,6]],why:"Вражеские варды против мида обычно у реки рядом с линией. Туда и сентри."},
 {t:"Ты на оффлейне (верх). Хочешь видеть ротации вражеского мидера на вашу линию.",w:"o",z:[[22,24,7]],why:"Мидер идёт на верхнюю линию по реке. Вард на верхнем участке реки покажет это."},
 {t:"Вражеский мидер пропал, ваш керри один на нижней линии.",w:"o",z:[[70,73,7],[78,81,6]],why:"Ротация на сейф-линию идёт через нижний участок реки. Вижн там даёт керри время уйти."},
 {t:"Враг давит вашу базу. Нужно видеть, откуда они заходят на высоту.",w:"o",z:[[22,76,7],[25,86,6],[14,78,6]],why:"При обороне ставь вижн у подходов к своей базе: так вы встретите заход на своих условиях."},
 {t:"Вы пушите нижнюю вышку врага. Откуда к вам может прийти враг?",w:"o",z:[[74,56,8],[80,66,6]],why:"К нижней вышке Dire подходят через их нижний лес и реку. Вард там страхует пуш."},
 {t:"Вы контролируете карту и хотите задушить основной лес Dire.",w:"o",z:[[38,28,8],[46,36,6]],why:"Основной лес Dire между верхней и центральной линией. Вард у его входа — и фарм врага под твоим контролем."},
 {t:"Вашего керри ловят в собственном лесу третий раз подряд.",w:"s",z:[[57,64,7],[64,72,7],[73,80,7]],why:"Враг видит ваш лес: ищи его варды на входах и высоких точках своего леса."}];
function trWards(el){const q=pick(WARDS);let placed=null;
  const verdict=()=>{if(!placed)return null;const d=Math.min(...q.z.map(([x,y,r])=>Math.hypot(placed[0]-x,placed[1]-y)/r));return d<=1?"good":d<=2?"close":"bad"};
  const draw=()=>{const v=verdict(),inner=(placed?wardIcon(placed[0].toFixed(1),placed[1].toFixed(1),q.w,true):"")+(v?q.z.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff7a5c22" stroke="#ff7a5c" stroke-width=".7" stroke-dasharray="2 1.2"/>`).join(""):"");
    el.innerHTML=`<div class="mapmode"><div class="mapstage ${placed?"":"aim"}" id="wStage">${mapBox(inner,"","Карта: нажми, куда поставить вард")}</div>
    <div class="mside"><div class="row" style="gap:8px"><span class="chip ${q.w}">${q.w==="o"?"Обсервер":"Сентри"}</span><span class="note">Ты за Radiant (низ слева)</span></div><h2 style="margin:12px 0 10px;font-size:22px;line-height:1.25">${esc(q.t)}</h2>
    ${v?`<div class="fb ${v==="good"?"good":v==="close"?"info":"bad"}"><b>${v==="good"?"Точно в цель.":v==="close"?"Рядом, но не идеально.":"Мимо."}</b> ${esc(q.why)}</div><p class="note">Зелёные круги — хорошие места.</p><button class="btn go" id="wNext">Следующая ситуация</button>`
      :`<p class="muted">Нажми на карту, куда поставишь ${q.w==="o"?"обсервер":"сентри"}.</p>`}</div></div>`;
    if(!placed)$("#wStage svg").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();placed=[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100];const vv=verdict();setStreak(vv==="good");if(vv==="good")gain("dota",8);else if(vv==="close")gain("dota",3);draw()};
    const n=$("#wNext");if(n)n.onclick=()=>trWards(el)};draw()}

/* ===== Режим 3: чтение миникарты ===== */
/* герои: [x,y,'a'|'e'|'me'|'q', подпись] */
const READ=[
 {clock:"12:30",h:[[16,22,"me","Ты"],[48,52,"a","Мид"],[84,88,"a","Керри"],[18,12,"a","Офф"],[70,86,"a","5"],[50,46,"q","?"],[40,40,"q","?"],[58,48,"q","?"],[30,12,"e",""],[84,40,"e",""]],q:"Три врага пропали из мида. Твой керри фармит один внизу. Что делаешь?",o:["Пингую опасность и иду к керри, чтобы он отошёл под вышку","Ухожу фармить лес на верх","Иду ставить вард в их лес"],why:"Три пропавших героя у реки почти всегда идут на ближайшую одинокую цель. Керри внизу один — предупреди и помоги ему.",arrow:[[22,30,70,80]]},
 {clock:"07:50",h:[[14,40,"me","Ты"],[49,51,"a","Мид"],[56,46,"e","Мид"],[12,14,"a","Офф"],[22,12,"e",""],[26,11,"e",""],[80,90,"a","Керри"],[74,88,"a","5"],[86,82,"e",""],[88,76,"e",""]],q:"Вражеский мидер без маны, руна в реке появится через 10 секунд. Твой оффлейнер в порядке.",o:["Иду к руне у реки и ганкаю мид вместе с мидером","Остаюсь на линии добивать крипов","Ухожу стакать лагерь"],why:"Руна + мидер без маны = почти гарантированный ганк. Это лучшая ротация 4-ки в начале игры.",arrow:[[16,38,30,30],[30,30,52,48]]},
 {clock:"16:10",h:[[70,88,"me","Ты"],[76,90,"a",""],[82,86,"a",""],[88,70,"a",""],[12,40,"e",""],[10,46,"e",""],[14,52,"e",""],[16,36,"e",""],[10,58,"e",""],[12,26,"a","Офф"]],q:"Вся пятёрка врага давит вашу верхнюю вышку. Вы вчетвером внизу, рядом их нижняя вышка.",o:["Давим их нижнюю вышку, оффлейнер отходит","Все бежим на верх через всю карту","Расходимся фармить"],why:"Пока враг на другой стороне карты, честный размен — взять их вышку. Бежать через всю карту — опоздать и умереть по одному.",arrow:[[78,86,88,68]]},
 {clock:"21:40",h:[[34,22,"me","Ты"],[30,18,"a",""],[38,26,"a",""],[28,24,"a",""],[42,20,"a",""],[60,14,"e",""],[70,10,"e",""]],q:"Вы только что выиграли драку 3 на 0 в их лесу. Двое врагов живы у базы.",o:["Сразу идём на вышку или Рошана","Расходимся фармить лес","Идём на базу лечиться"],why:"Преимущество после драки живёт секунды. Превращай его в вышку или Рошана, пока враги мертвы.",arrow:[[36,22,58,12]]},
 {clock:"27:05",h:[[30,60,"me","Ты"],[34,64,"a",""],[26,66,"a",""],[38,58,"a",""],[40,70,"a",""],[88,58,"e","Керри"],[50,30,"q","?"],[60,26,"q","?"],[70,20,"q","?"],[64,36,"q","?"]],q:"Их керри пушит нижнюю линию один. Остальные четверо пропали. Вижна вокруг нижней линии нет.",o:["Не идём толпой вслепую: ставим вижн и ловушку или давим другую линию","Бежим впятером убить керри","Отправляем туда одного саппорта"],why:"Пропавшие четверо скорее всего ждут рядом. Без вижна поход на сплит-пушера — засада. Сначала вижн, или дави там, где их нет.",arrow:[[32,60,50,82]]},
 {clock:"05:20",h:[[64,82,"me","Ты"],[80,90,"a","Керри"],[12,30,"a","Офф"],[14,22,"e",""],[18,20,"e",""],[50,50,"a","Мид"],[52,48,"e","Мид"],[86,80,"e",""],[88,72,"e",""]],q:"Ваш оффлейнер сверху один против двух и уже на половине HP. У тебя есть TP.",o:["Говорю офу отойти и прихожу на TP к вышке, если враг полезет под неё","Игнорирую и стакаю лагерь","Иду пешком через всю карту"],why:"TP — главный инструмент 4-ки на ранней стадии: спасаешь союзника и часто забираешь убийство под вышкой.",arrow:[[62,80,12,40]]}];
function trRead(el){const q=pick(READ),opts=shuffle(q.o.map((t,i)=>({t,ok:i===0})));let pk=null;
  const dot=([x,y,t,l])=>t==="q"?`<g opacity=".7"><circle cx="${x}" cy="${y}" r="2.6" fill="#ff5a4e33" stroke="#ff5a4e" stroke-width=".6" stroke-dasharray="1 .8"/><text x="${x}" y="${y+1.1}" font-size="3" text-anchor="middle" fill="#fff" font-weight="800">?</text></g>`
    :`<g><circle cx="${x}" cy="${y}" r="${t==="me"?3.1:2.5}" fill="${t==="e"?"#ff5a4e":"#4fe08a"}" stroke="${t==="me"?"#fff":"#0b0f0c"}" stroke-width="${t==="me"?1:.6}"/>${t==="me"?`<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#fff" stroke-width=".5" class="pulse"/>`:""}${l?`<text x="${x}" y="${y-3.8}" font-size="2.8" text-anchor="middle" fill="#fff" font-weight="700" stroke="#000" stroke-width=".5" paint-order="stroke">${l}</text>`:""}</g>`;
  const draw=()=>{const ar=pk?q.arrow.map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#ffe680" stroke-width="1.1" stroke-dasharray="2.2 1.4" marker-end="url(#ah2)"/>`).join(""):"";
    el.innerHTML=`<div class="mapmode"><div class="mapstage"><div class="clock">${q.clock}</div>${mapBox(`<defs><marker id="ah2" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L6 3L0 6z" fill="#ffe680"/></marker></defs>${q.h.map(dot).join("")}${ar}`,"","Миникарта ситуации")}</div>
    <div class="mside"><div class="legend"><span><i style="background:#4fe08a"></i>союзники</span><span><i style="background:#ff5a4e"></i>враги</span><span><i style="background:#ff5a4e55;border-style:dashed"></i>пропали</span></div>
    <h2 style="margin:12px 0 12px;font-size:21px;line-height:1.3">${esc(q.q)}</h2><div class="answers">${opts.map((o,k)=>`<button class="ans ${pk!==null?(o.ok?"right":k===pk?"wrong":""):""}" data-k="${k}" ${pk!==null?"disabled":""}><span>${"ABC"[k]}</span>${esc(o.t)}</button>`).join("")}</div>
    ${pk!==null?`<div class="fb ${opts[pk].ok?"good":"bad"}">${esc(q.why)}</div><button class="btn go" id="rNext" style="margin-top:12px">Следующая ситуация</button>`:""}</div></div>`;
    el.querySelectorAll(".ans").forEach(b=>b.onclick=()=>{pk=+b.dataset.k;const ok=opts[pk].ok;setStreak(ok);if(ok)gain("dota",8);draw()});const n=$("#rNext");if(n)n.onclick=()=>trRead(el)};draw()}

/* ---------- Дота-хаб: мета, разборы про-матчей, метовые варды ---------- */
let DD=JSON.parse(JSON.stringify(DSEED));
const fmtT=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const itemName=k=>String(k).split("_").map(w=>w==="of"?w:w[0].toUpperCase()+w.slice(1)).join(" ").replace("Aghanims","Aghanim's").replace("Pers","Perseverance");
const DSUB=[["mine","Мои игры"],["meta","Мета pos 4"],["pro","Разборы матчей"],["wards","Варды pos 4"],["diary","Мой дневник"]];
let proSel=null,segSel=0,wPhase="all",wType="all";
function renderDota(){if(!S.dsub)S.dsub="mine";
  $("#dsubSeg").innerHTML=DSUB.map(([k,n])=>`<button data-k="${k}" aria-pressed="${S.dsub===k}">${n}</button>`).join("");
  $("#dUpd").textContent=`Патч ${DD.meta.patch} · данные от ${dlabel(DD.meta.updated)}`;
  DSUB.forEach(([k])=>$("#d_"+k).hidden=S.dsub!==k);
  ({mine:renderMine,meta:renderMeta,pro:renderPro,wards:renderWardMap,diary:renderDiary})[S.dsub]()}
$("#dsubSeg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;S.dsub=b.dataset.k;save();renderDota()});
const mono=n=>n.split(/[\s-]+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
const hueOf=n=>[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%360;
function renderMeta(){const m=DD.meta,hs=m.heroes.slice().sort((a,b)=>b.proG-a.proG),mx=Math.max(...hs.map(h=>h.proG));
  $("#d_meta").innerHTML=`<div class="metahead"><div><span class="pill">Патч ${esc(m.patch)} с ${dlabel(m.patchDate)}</span><h2 style="margin-top:10px">Кого играют на 4-й позиции</h2><p class="note" style="margin:6px 0 0">${esc(m.source)}. Обновлено ${dlabel(m.updated)}.</p></div></div>
  <div class="herotable" role="table">
   <div class="hrow hh" role="row"><span></span><span>Герой</span><span>Про-сцена: игры и победы</span><span class="r">Винрейт про</span><span class="r">Паблики Divine</span><span></span></div>
   ${hs.map((h,i)=>{const wr=h.proG?h.proW/h.proG:0,pw=h.pubG?h.pubW/h.pubG:0;return `<div class="hrow" role="row"><span class="hico" style="--h:${hueOf(h.n)}">${esc(mono(h.n))}</span>
    <span><b>${esc(h.n)}</b><span class="rolec">${esc(h.pos)}</span></span>
    <span class="pbar"><i style="width:${h.proG/mx*100}%"><em style="width:${wr*100}%"></em></i><small>${h.proW} из ${h.proG}</small></span>
    <span class="r big ${wr>=.55?"up":wr<.47?"down":""}">${Math.round(wr*100)}%</span><span class="r">${(pw*100).toFixed(1)}%</span>
    <span class="r">${h.ex?`<button class="btn ghost sm" data-ex="${esc(h.ex)}">Разбор</button>`:""}</span></div>`}).join("")}
  </div><ul class="mnotes">${m.notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>`;
  $("#d_meta").querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>{proSel=b.dataset.ex;segSel=0;S.dsub="pro";renderDota()})}
function renderPro(){const list=DD.pro.slice().sort((a,b)=>(b.date+b.id).localeCompare(a.date+a.id));if(!list.length){$("#d_pro").innerHTML=`<p class="muted">Разборов пока нет.</p>`;return}
  const p=list.find(x=>x.id===proSel)||list[0];proSel=p.id;const seg=p.segs[Math.min(segSel,p.segs.length-1)];
  const won=p.winner===p.side,teamSide=p.side==="radiant"?"Radiant, внизу слева":"Dire, вверху справа";
  const wardsHere=p.wards.filter(w=>w[0]<=seg.to);
  const inner=wardsHere.map(([t,x,y,k])=>{const now=t>=seg.from;return `<g opacity="${now?1:.32}">${wardIcon(x,y,k,now)}${now?`<text x="${x+3.4}" y="${y-2.4}" font-size="3" font-weight="800" fill="#fff" stroke="#000" stroke-width=".55" paint-order="stroke">${fmtT(t)}</text>`:""}<title>${k==="o"?"Обсервер":"Сентри"} ${fmtT(t)}</title></g>`}).join("");
  const itemsNow=p.items.filter(([t])=>t>=seg.from&&t<seg.to),killsNow=p.kills.filter(([t])=>t>=seg.from&&t<seg.to);
  const q=encodeURIComponent(`${p.radiant} vs ${p.dire} ${p.league}`);
  $("#d_pro").innerHTML=`<div class="prolist">${list.map(x=>`<button class="procard ${x.id===p.id?"on":""}" data-id="${esc(x.id)}"><span class="hico sm" style="--h:${hueOf(x.hero)}">${esc(mono(x.hero))}</span><span><b>${esc(x.player)} · ${esc(x.hero)}</b><small>${esc(x.league)} · ${dlabel(x.date)} · ${x.winner===x.side?"победа":"поражение"}</small></span></button>`).join("")}</div>
  <div class="prohead"><div><span class="pill">${esc(p.league)} · ${dlabel(p.date)}</span><h2 class="proname">${esc(p.player)} на ${esc(p.hero)}</h2>
    <p class="muted" style="margin:6px 0 0">${esc(p.team)} (${teamSide}) против ${esc(p.side==="radiant"?p.dire:p.radiant)} · ${won?"победа":"поражение"} за ${fmtT(p.dur)}</p></div>
    <div class="kpis"><div><span>KDA</span><b>${p.kda.join("/")}</b></div><div><span>Обсерверы</span><b>${p.obs}</b></div><div><span>Сентри</span><b>${p.sen}</b></div><div><span>Ценность</span><b>${(p.nw/1000).toFixed(1)}k</b></div></div></div>
  <p class="note" style="margin:4px 0 12px">Союзники: ${esc(p.allies)}. Против: ${esc(p.enemies)}.</p>
  <div class="tline" role="tablist">${p.segs.map((s,i)=>`<button role="tab" aria-selected="${i===segSel}" data-i="${i}" style="flex:${Math.max(1,(s.to-s.from)/60)}"><b>${fmtT(s.from)}–${fmtT(s.to)}</b><span>${esc(s.title)}</span></button>`).join("")}</div>
  <div class="mapmode" style="margin-top:14px"><div class="mapstage"><div class="clock">${fmtT(seg.from)} – ${fmtT(seg.to)}</div>${mapBox(inner,"","Варды игрока в этом отрезке")}</div>
   <div class="mside"><h2 style="font-size:22px;line-height:1.25">${esc(seg.title)}</h2><p style="margin:10px 0 12px">${esc(seg.text)}</p>
    ${(()=>{const ws=p.wards.filter(w=>w[0]>=seg.from&&w[0]<seg.to);return ws.length?`<div class="wlist">${ws.map(([t,x,y,k])=>{const X=p.side==="dire"?100-x:x,Y=p.side==="dire"?100-y:y;return `<div><span class="sn ${k}">${k==="o"?"О":"С"}</span><b>${fmtT(t)}</b><span>${esc(placeTxt(X,Y).replace("Своя половина","Своя половина ("+(p.side==="dire"?"Dire":"Radiant")+")").replace("Чужая половина","Половина врага"))}</span></div>`}).join("")}</div>`:""})()}
    ${killsNow.length?`<div class="evline"><span class="evk">Убийства</span>${killsNow.map(([t,n])=>`<span class="ev">${fmtT(t)} ${esc(n)}</span>`).join("")}</div>`:""}
    ${itemsNow.length?`<div class="evline"><span class="evk">Предметы</span>${itemsNow.map(([t,n])=>`<span class="ev">${fmtT(t)} ${esc(itemName(n))}</span>`).join("")}</div>`:""}
    <div class="row" style="margin-top:14px"><button class="btn ghost sm" id="segPrev" ${segSel?"":"disabled"}>Назад</button><button class="btn go sm" id="segNext" ${segSel<p.segs.length-1?"":"disabled"}>Дальше по матчу</button></div>
    <div class="legend" style="margin-top:12px"><span><i style="background:#ffd34d"></i>обсервер</span><span><i style="background:#58aef5"></i>сентри</span><span>бледные — поставлены раньше</span></div></div></div>
  <div class="grid g2" style="margin-top:16px"><div class="card inset"><h3>Что забрать себе</h3><ul class="mnotes">${p.take.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>
   <div class="card inset"><h3>Посмотреть сам матч</h3><p class="note" style="margin:6px 0 10px">Видео нельзя встроить прямо в приложение, но можно открыть запись и данные по матчу.</p>
    <div class="row"><a class="btn ghost sm" href="https://www.youtube.com/results?search_query=${q}">Запись на YouTube</a><a class="btn ghost sm" href="https://www.opendota.com/matches/${esc(p.id)}/vision">Варды на карте OpenDota</a><a class="btn ghost sm" href="https://www.dotabuff.com/matches/${esc(p.id)}">Dotabuff</a><a class="btn ghost sm" href="https://stratz.com/matches/${esc(p.id)}">Stratz</a></div>
    <button class="btn ghost sm askC" style="margin-top:10px" data-q="Разбери подробнее матч ${esc(p.player)} на ${esc(p.hero)} (${esc(p.league)}, отрезок ${fmtT(seg.from)}–${fmtT(seg.to)}: ${esc(seg.title)}). Что из этого я могу повторить на 4-й позиции в своих играх на 4300 MMR?">Спросить Claude про этот отрезок</button></div></div>`;
  $("#d_pro").querySelectorAll(".procard").forEach(b=>b.onclick=()=>{proSel=b.dataset.id;segSel=0;renderPro()});
  $("#d_pro").querySelectorAll(".tline button").forEach(b=>b.onclick=()=>{segSel=+b.dataset.i;renderPro()});
  $("#segPrev").onclick=()=>{segSel--;renderPro()};$("#segNext").onclick=()=>{segSel++;renderPro()}}
const PH=[["all","Вся игра",0,1e9],["e","0–10 мин",0,600],["m","10–20",600,1200],["l","20–35",1200,2100],["x","35+",2100,1e9]];
function zone(x,y){return y>x+5?"own":y<x-5?"enemy":"river"}
function placeTxt(x,y){const d=y-x,side=Math.abs(d)<=5?"river":d>0?"own":"enemy",t=(x+y)/2;
  const nearTop=(x<24&&y<80)||(y<24&&x>20),nearBot=(y>76&&x>20)||(x>76&&y<80),nearMid=Math.abs(x+y-100)<9;
  if(side==="river")return "Река, "+(t<38?"верхняя часть, у верхней руны":t>62?"нижняя часть, у нижней руны":"у центра, рядом с мидом");
  const half=side==="own"?"Своя половина":"Чужая половина";
  if(side==="own"&&x<26&&y>74)return "У своей базы, подход к высоте";if(side==="enemy"&&x>74&&y<26)return "У вражеской базы, подход к высоте";
  const lane=nearMid?"у центральной линии":nearTop?"у верхней линии":nearBot?"у нижней линии":"";
  const jungle=side==="own"?(x+y<100?"верхний лес (между верхом и мидом)":"основной лес (между мидом и низом)"):(x+y<100?"основной лес врага (между верхом и мидом)":"нижний лес врага (между мидом и низом)");
  return half+", "+(lane||jungle)}
function clusters(sp){const out=[];sp.forEach(s=>{const c=out.find(c=>Math.hypot(c.x-s[1],c.y-s[2])<6&&c.k===s[3]);if(c){c.n++;c.t.push(s[0]);c.x=(c.x*(c.n-1)+s[1])/c.n;c.y=(c.y*(c.n-1)+s[2])/c.n;c.m.add(s[4])}else out.push({x:s[1],y:s[2],k:s[3],n:1,t:[s[0]],m:new Set([s[4]])})});
  return out.sort((a,b)=>b.n-a.n||a.t[0]-b.t[0]).slice(0,8)}
let wSel=-1,calOpen=false;
function renderWardMap(){const ph=PH.find(p=>p[0]===wPhase),sp=DD.wards.spots.filter(s=>s[0]>=ph[2]&&s[0]<ph[3]&&(wType==="all"||s[3]===wType));
  const cl=clusters(sp);if(wSel>=cl.length)wSel=-1;
  const dots=sp.map(s=>`<g opacity="${wSel<0?.9:.35}">${wardIcon(s[1],s[2],s[3],false)}<title>${s[3]==="o"?"Обсервер":"Сентри"} ${fmtT(s[0])} · ${s[5]}</title></g>`).join("");
  const ring=cl.map((c,i)=>`<g class="cl" data-i="${i}" style="cursor:pointer"><circle cx="${c.x}" cy="${c.y}" r="${i===wSel?7.5:5.5}" fill="${c.k==="o"?"#ffd34d":"#58aef5"}" fill-opacity="${i===wSel?.35:.16}" stroke="${i===wSel?"#fff":c.k==="o"?"#ffd34d":"#58aef5"}" stroke-width="${i===wSel?1:.6}"/><circle cx="${c.x+4.6}" cy="${c.y-4.6}" r="2.7" fill="#1a0f12" stroke="#fff" stroke-width=".5"/><text x="${c.x+4.6}" y="${c.y-3.5}" font-size="3.2" text-anchor="middle" font-weight="800" fill="#fff">${i+1}</text></g>`).join("");
  const z={own:0,river:0,enemy:0};sp.forEach(s=>{const d=s[2]-s[1];z[Math.abs(d)<=5?"river":d>0?"own":"enemy"]++});const n=sp.length||1,pc=k=>Math.round(z[k]/n*100);
  const mids=[...new Set(DD.wards.spots.map(s=>s[4]))];
  $("#d_wards").innerHTML=`<div class="mapmode"><div><div class="mapstage" id="wmStage">${mapBox(dots+ring,"","Варды 4-й позиции")}</div>
    <div class="row" style="margin-top:10px"><button class="btn ghost sm" id="calBtn">${MAPIMG?"Настроить карту":"Поставить настоящую карту доты"}</button>${mids.map(id=>`<a class="btn ghost sm" href="https://www.opendota.com/matches/${esc(id)}/vision">Варды матча ${esc(String(id).slice(-4))} на карте OpenDota</a>`).join("")}</div>
    ${calOpen||!MAPIMG?calPanel():""}</div>
   <div class="mside"><h2 style="font-size:22px">Где 4-ка ставит варды</h2><p class="note" style="margin:6px 0 12px">${DD.wards.spots.length} вардов из ${mids.length} про-матчей на патче ${esc(DD.meta.patch)}. Показано за Radiant (база внизу слева), варды игроков Dire отражены.</p>
    <div class="seg" id="phSeg">${PH.map(([k,nm])=>`<button data-k="${k}" aria-pressed="${wPhase===k}">${nm}</button>`).join("")}</div>
    <div class="seg" id="tySeg" style="margin-top:8px">${[["all","Все"],["o","Обсерверы"],["s","Сентри"]].map(([k,nm])=>`<button data-k="${k}" aria-pressed="${wType===k}">${nm}</button>`).join("")}</div>
    <h3 style="margin:16px 0 8px">Самые частые места</h3><div class="spots">${cl.length?cl.map((c,i)=>`<button class="spot ${i===wSel?"on":""}" data-i="${i}"><span class="sn ${c.k}">${i+1}</span><span><b>${esc(placeTxt(c.x,c.y))}</b><small>${c.k==="o"?"Обсервер":"Сентри"} · ${c.n} ${c.n===1?"раз":c.n<5?"раза":"раз"} · обычно на ${fmtT(c.t.sort((a,b)=>a-b)[Math.floor(c.t.length/2)])}</small></span></button>`).join(""):`<p class="muted">В этой фазе вардов нет.</p>`}</div>
    <div class="zbars">${[["own","Своя половина"],["river","Река"],["enemy","Чужая половина"]].map(([k,nm])=>`<div class="zrow"><span>${nm}</span><div class="bar"><b style="width:${pc(k)}%"></b></div><b>${sp.length?pc(k):0}%</b></div>`).join("")}</div></div></div>`;
  $("#phSeg").onclick=e=>{const b=e.target.closest("button");if(b){wPhase=b.dataset.k;wSel=-1;renderWardMap()}};$("#tySeg").onclick=e=>{const b=e.target.closest("button");if(b){wType=b.dataset.k;wSel=-1;renderWardMap()}};
  $("#d_wards").querySelectorAll(".spot,.cl").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;wSel=wSel===i?-1:i;renderWardMap()});
  $("#calBtn").onclick=()=>{calOpen=!calOpen;renderWardMap()};bindCal()}
function calPanel(){const m=MAPIMG||{s:1,dx:0,dy:0};return `<div class="calp"><h3>Настоящая карта доты</h3><p class="note" style="margin:6px 0 10px">Сделай скриншот миникарты (в игре или найди картинку карты) и загрузи сюда. Обрежь его ровно по краям карты — тогда варды встанут точно. Картинка хранится только у тебя.</p>
  <label class="btn go sm" style="display:inline-flex;cursor:pointer">Загрузить картинку<input type="file" id="mapFile" accept="image/*" style="display:none"></label>
  ${MAPIMG?`<div class="calr"><label>Масштаб <input type="range" id="cS" min="0.8" max="1.25" step="0.005" value="${m.s}"></label><label>Сдвиг вбок <input type="range" id="cX" min="-12" max="12" step="0.2" value="${m.dx}"></label><label>Сдвиг вверх-вниз <input type="range" id="cY" min="-12" max="12" step="0.2" value="${m.dy}"></label></div>
  <p class="note">Подгони так, чтобы варды легли на линии и реку как в игре. Нижний левый угол — база Radiant.</p><div class="row"><button class="btn ghost sm" id="cReset">Сбросить подгонку</button><button class="btn ghost sm" id="cDel">Убрать картинку</button></div>`:""}</div>`}
function saveMap(){if(window.TGS)TGS.pushMap();try{MAPIMG?localStorage.setItem("apg-map",JSON.stringify(MAPIMG)):localStorage.removeItem("apg-map")}catch(e){toast("Картинка слишком большая для памяти браузера")}
  if(mapRef)(MAPIMG?mapRef.set(MAPIMG):mapRef.delete()).catch(()=>{})}
let mapRef=null,calT;
function bindCal(){const f=$("#mapFile");if(f)f.onchange=()=>{const file=f.files[0];if(!file)return;const img=new Image();const url=URL.createObjectURL(file);
   img.onload=()=>{const k=Math.min(1,900/Math.max(img.width,img.height)),cv=document.createElement("canvas");cv.width=Math.round(img.width*k);cv.height=Math.round(img.height*k);cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
     MAPIMG={src:cv.toDataURL("image/jpeg",.82),s:1,dx:0,dy:0};URL.revokeObjectURL(url);saveMap();calOpen=true;renderWardMap()};img.src=url};
  [["#cS","s"],["#cX","dx"],["#cY","dy"]].forEach(([id,k])=>{const el=$(id);if(el)el.oninput=()=>{MAPIMG[k]=+el.value;const st=$("#wmStage");st.innerHTML=st.innerHTML.replace(/<image[^>]*>/,mapLayer().replace(/^<rect[^>]*>/,""));clearTimeout(calT);calT=setTimeout(saveMap,500)}});
  const r=$("#cReset");if(r)r.onclick=()=>{Object.assign(MAPIMG,{s:1,dx:0,dy:0});saveMap();renderWardMap()};const d=$("#cDel");if(d)d.onclick=()=>{MAPIMG=null;saveMap();renderWardMap()}}
/* загрузка свежих данных из базы приложения (их пишет ежедневное обновление) */
async function loadShared(db){try{
  const m=await db.doc("meta/current").get();if(m.exists&&m.data().patch)DD.meta=m.data();
  const w=await db.doc("wards/pos4").get();if(w.exists&&Array.isArray(w.data().spots))DD.wards=w.data();
  const pr=await db.collection("pro").get();const got=pr.docs.map(d=>d.data()).filter(x=>x&&x.id&&Array.isArray(x.segs));
  if(got.length){const ids=new Set(got.map(x=>String(x.id)));DD.pro=[...got,...DD.pro.filter(x=>!ids.has(String(x.id)))]}
  const ch=await db.collection("chess").get();ch.docs.forEach(d=>{const ps=d.data().puzzles;if(Array.isArray(ps))ps.forEach(p=>{if(p&&p.fen&&p.t&&!POOL.some(q=>q.fen===p.fen))POOL.push({m:+p.m||1,fen:String(p.fen),t:p.t})})});
  if(!$("#v-journal").hidden)renderDota()}catch(e){}}

/* ---------- дневник доты ---------- */
let role="4",win="1",picked=new Set();
function segs(id,attr,set){$(id).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$$(id+" button").forEach(x=>x.setAttribute("aria-pressed",x===b));set(b.dataset[attr])})}
segs("#roleSeg","r",v=>{role=v;picked.clear();renderTags()});segs("#resSeg","w",v=>win=v);
function renderTags(){$("#tags").innerHTML=[...TAGS[role],...TAGS.all].map(t=>`<button type="button" aria-pressed="${picked.has(t)}" data-t="${esc(t)}">${esc(t)}</button>`).join("")}
$("#tags").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const t=b.dataset.t;picked.has(t)?picked.delete(t):picked.add(t);b.setAttribute("aria-pressed",picked.has(t))});
const mmrNow=()=>S.matches.reduce((a,m)=>a+(m.w?m.d:-m.d),S.startMmr);
$("#saveMatch").onclick=()=>{const d=Math.abs(parseInt($("#delta").value)||0);
  S.matches.push({id:Date.now(),day:TODAY(),role:+role,w:win==="1",d,hero:$("#heroIn").value.trim().slice(0,40),tags:[...picked],note:$("#note").value.trim().slice(0,400)});
  day().dota++;picked.clear();$("#heroIn").value="";$("#note").value="";renderTags();gain("dota",15);renderDota()};
function topMistakes(n){const c={};S.matches.slice(-n).forEach(m=>m.tags.forEach(t=>c[t]=(c[t]||0)+1));return Object.entries(c).sort((a,b)=>b[1]-a[1])}
function renderDiary(){const now=mmrNow(),left=Math.max(0,TITAN-now);
  $("#dotaSub").textContent=left?`Сейчас ${now} MMR. До Титана примерно ${left}, это около ${Math.ceil(left/25)} чистых побед. Записывай каждую игру с одной главной ошибкой.`:`Сейчас ${now} MMR. Ты в Титане!`;
  const st=r=>{const g=S.matches.filter(m=>m.role===r);return g.length?Math.round(g.filter(m=>m.w).length/g.length*100)+"%":"—"};
  $("#dstats").innerHTML=[["Игр",S.matches.length],["Винрейт pos 4",st(4)],["Винрейт pos 1",st(1)]].map(([a,b])=>`<div><div class="note">${a}</div><div class="stat">${b}</div></div>`).join("");
  const tm=topMistakes(20),mx=tm[0]?.[1]||1;
  $("#mistakes").innerHTML=tm.length?`<p class="note" style="margin:0 0 8px">По последним 20 играм</p>`+tm.slice(0,7).map(([t,v])=>`<div class="mist" style="--c:var(--do)"><span>${esc(t)}</span><div class="bar"><b style="width:${v/mx*100}%"></b></div><b>${v}</b></div>`).join("")+`<button class="btn ghost sm askC" data-q="Разбери мои частые ошибки в доте и дай 3 конкретных упражнения." style="margin-top:10px">Разобрать с Claude</button>`:`<p class="muted">Пока пусто. После игры отметь 1–2 ошибки.</p>`;
  $("#matches").innerHTML=S.matches.length?S.matches.slice().reverse().map(m=>`<div class="match"><span class="s" style="background:${m.w?"var(--xp)":"var(--do)"}"></span><div><b>${esc(m.hero||"Без героя")}</b> <span class="muted">· ${ROLE[m.role]} · ${ddmm(m.day)}</span>${m.note?`<div class="muted">${esc(m.note)}</div>`:""}</div>
    <b style="white-space:nowrap;color:${m.w?"var(--xp)":"var(--do)"}">${m.w?"+":"−"}${m.d}</b><button class="x" data-del="${m.id}" aria-label="Удалить игру">✕</button></div>`).join(""):`<p class="muted">Игр ещё нет.</p>`;
  $("#startMmr").value=S.startMmr;
  [4,1].forEach(r=>$("#chk"+r).innerHTML=CHK[r].map((t,i)=>`<li><label><input type="checkbox" data-k="${r}-${i}" ${S.chk[r+"-"+i]?"checked":""}>${esc(t)}</label></li>`).join(""));drawMmr()}
$("#matches").addEventListener("click",e=>{const b=e.target.closest("[data-del]");if(!b)return;S.matches=S.matches.filter(m=>m.id!==+b.dataset.del);save();renderDota()});
$("#startMmr").addEventListener("change",e=>{S.startMmr=parseInt(e.target.value)||0;save();renderDota()});
document.addEventListener("change",e=>{const k=e.target.dataset?.k;if(k&&e.target.closest(".check")){S.chk[k]=e.target.checked;save()}});
const svg=$("#mmrSvg");
function drawMmr(){const Wd=svg.clientWidth,H=svg.clientHeight;if(!Wd)return;let v=S.startMmr;const pts=[v];S.matches.forEach(m=>{v+=m.w?m.d:-m.d;pts.push(v)});
  const lo=Math.min(...pts)-100,hi=Math.max(TITAN+60,...pts),pl=46,pr=12,pt=14,pb=24,x=i=>pl+(pts.length<2?0:i/(pts.length-1))*(Wd-pl-pr),y=val=>pt+(1-(val-lo)/(hi-lo))*(H-pt-pb);
  let g="";const step=Wd<520?500:250;for(let t=Math.ceil(lo/step)*step;t<=hi;t+=step)g+=`<line x1="${pl}" x2="${Wd-pr}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)"/><text x="${pl-6}" y="${y(t)+4}" text-anchor="end" font-size="11" fill="var(--mute)">${t}</text>`;
  g+=`<line x1="${pl}" x2="${Wd-pr}" y1="${y(TITAN)}" y2="${y(TITAN)}" stroke="var(--xp)" stroke-width="2" stroke-dasharray="6 5"/><text x="${Wd-pr}" y="${y(TITAN)-6}" text-anchor="end" font-size="12" font-weight="700" fill="var(--xp)">Титан</text>`;
  const d=pts.map((p,i)=>(i?"L":"M")+x(i).toFixed(1)+" "+y(p).toFixed(1)).join(" ");
  g+=`<path d="${d} L${x(pts.length-1)} ${H-pb} L${pl} ${H-pb}Z" fill="var(--do)" opacity=".12"/><path d="${d}" fill="none" stroke="var(--do)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${x(pts.length-1)}" cy="${y(pts.at(-1))}" r="5" fill="var(--do)"/><text x="${Math.min(x(pts.length-1),Wd-pr-50)}" y="${y(pts.at(-1))+20}" font-size="13" font-weight="700" fill="var(--ink)">${pts.at(-1)}</text>`;
  if(pts.length<2)g+=`<text x="${(Wd+pl)/2}" y="${H-pb-12}" text-anchor="middle" font-size="13" fill="var(--mute)">Запиши первую игру, и здесь появится линия</text>`;svg.innerHTML=g}
const ro=new ResizeObserver(drawMmr);ro.observe(svg);

/* ---------- чат с Claude ---------- */
let sampleFn=null,chatCtl=null,busy=false;
const CHIPS=["Составь план прокачки на неделю","Распиши мне задачи на завтра","Как лучше играть 4-ку в мидгейме?","Объясни идею мата в 2 хода"];
function summary(){const p=k=>`${SK[k].n}: уровень навыка ${lvlOf(S.xp[k])} (${S.xp[k]} XP)`;const wr=S.matches.length?Math.round(S.matches.filter(m=>m.w).length/S.matches.length*100)+"%":"нет игр";
  return [`Дата: ${TODAY()}.`,p("chess")+`; путь — уровень ${curLvl("chess")} из ${LEVELS.length} (${doneToday("chess")?"сегодня пройден":"сегодня не пройден"}).`,
   p("dota")+`; путь — урок ${curLvl("dota")} «${DOTA[Math.min(DOTA.length,curLvl("dota"))-1]?.t||""}»; MMR сейчас ${mmrNow()} (цель Титан ≈5620); записано игр ${S.matches.length}, винрейт ${wr}; частые ошибки: ${topMistakes(20).slice(0,4).map(x=>x[0]+" ×"+x[1]).join(", ")||"пока нет"}.`,
   `Сегодня: шахматы ${day().chess}/${S.goals.chess}, разборы игр ${day().dota}/${S.goals.dota}.`,
   `Задачи на сегодня: ${visibleTodos().map(t=>t.t+" ("+t.prog+"%"+(t.notes.length?", заметка: "+t.notes.at(-1).t:"")+")").slice(0,10).join("; ")||"нет"}. Задачи на ближайшие 7 дней: ${S.tasks.filter(t=>t.start>TODAY()&&t.start<=addDays(TODAY(),7)).map(t=>t.start+": "+t.t).slice(0,10).join("; ")||"нет"}.`].join("\n")}
const RULES=()=>`Ты — Claude, личный тренер внутри приложения «k3they». Человек прокачивает два навыка: шахматы (новичок) и Dota 2 (4-я позиция, иногда керри, цель — ранг Титан ≈5620 MMR). Отвечай по-русски, тепло и по делу, коротко: обычно 3–8 предложений или короткий список. Давай конкретные упражнения и проверяй ответы, если человек их присылает. Не выдумывай патч-специфичные детали доты; если не уверен — скажи. Если человек просит добавить задачи или расписать план — используй инструмент add_task (по одной задаче на вызов, можно указать дату YYYY-MM-DD и дату окончания). Форматирование: только **жирный** и списки через «- ».\n\nПрогресс человека сейчас:\n${summary()}`;
function md(t){return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").split(/\n{2,}/).map(par=>{const ls=par.split("\n");if(ls.every(l=>/^\s*[-•]\s+/.test(l)))return "<ul>"+ls.map(l=>"<li>"+l.replace(/^\s*[-•]\s+/,"")+"</li>").join("")+"</ul>";return "<p>"+ls.join("<br>")+"</p>"}).join("")}
function drawChat(){const m=$("#msgs");m.innerHTML=(S.chat.length?"":`<div class="bub ai"><p>Привет! Я Claude. Вижу твой прогресс по шахматам, испанскому и доте. Спрашивай что угодно: план тренировок, разбор ошибок, упражнения, объяснения.</p></div>`)+
  S.chat.map(c=>`<div class="bub ${c.role==="user"?"me":"ai"}">${c.role==="user"?esc(c.content).replace(/\n/g,"<br>"):md(c.content)}</div>`).join("");m.scrollTop=m.scrollHeight;
  $("#chips").innerHTML=busy?"":CHIPS.map(c=>`<button type="button">${esc(c)}</button>`).join("")}
function openChat(q){$("#chat").hidden=false;drawChat();if(q)send(q);else $("#chatIn").focus()}
$("#chatClose").onclick=()=>{$("#chat").hidden=true};
$("#chips").onclick=e=>{const b=e.target.closest("button");if(b)send(b.textContent)};
$("#chatForm").onsubmit=e=>{e.preventDefault();if(busy){chatCtl?.abort();return}const v=$("#chatIn").value.trim();if(v){$("#chatIn").value="";send(v)}};
$("#chatIn").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#chatForm").requestSubmit()}});
document.addEventListener("click",e=>{const a=e.target.closest(".askC");if(a&&sampleFn)openChat(a.dataset.q)});
const ERR={not_granted:"Доступ к Claude не разрешён для этой страницы.",rate_limited:"Слишком много запросов или закончился лимит. Попробуй чуть позже.",session_expired:"Нужно заново войти в аккаунт.",refused:"Я не могу ответить на это. Попробуй сформулировать иначе."};
async function send(q){if(!sampleFn||busy)return;busy=true;S.chat.push({role:"user",content:q.slice(0,2000)});S.chat=S.chat.slice(-30);drawChat();
  const m=$("#msgs"),b=document.createElement("div");b.className="bub ai";b.textContent="Думаю…";m.appendChild(b);m.scrollTop=m.scrollHeight;$("#chatSend").textContent="Стоп";
  chatCtl=new AbortController();const added=[];
  const opts={cache:false,signal:chatCtl.signal,onText:({text})=>{b.innerHTML=md(text);m.scrollTop=m.scrollHeight}};
  try{const lim=await sampleFn.limits?.().catch(()=>null);if(lim?.tools)opts.tools=[{name:"add_task",description:"Добавляет одну задачу в календарь задач пользователя. Возвращает подтверждение.",inputSchema:{type:"object",properties:{text:{type:"string",description:"Текст задачи, коротко"},date:{type:"string",description:"Дата начала YYYY-MM-DD, по умолчанию сегодня"},end:{type:"string",description:"Дата окончания YYYY-MM-DD для многодневной задачи"}},required:["text"]},
      execute:({text,date,end})=>{const t=String(text||"").trim();if(!t)throw new Error("пустая задача");const ok=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||""));addTodo(t,ok(date)?date:TODAY(),ok(end)?end:"");added.push(t);return "добавлено"}}];
    const turns=[{role:"user",content:RULES()},...S.chat.filter(c=>!c.err).map(c=>({role:c.role,content:c.content}))];
    const {text}=await sampleFn(turns,opts);S.chat.push({role:"assistant",content:text})}
  catch(e){const keep=e?.text;if(keep)S.chat.push({role:"assistant",content:keep});if(e?.code!=="cancelled"){S.chat.push({role:"assistant",err:1,content:ERR[e?.code]||"Не получилось ответить. Попробуй ещё раз."})}
    if(e?.code==="not_granted"||e?.code==="sampling_disabled"){sampleFn=null;showChat(false)}}
  if(added.length)toast(`<b>+${added.length}</b> в календарь задач`);
  busy=false;$("#chatSend").textContent="Отпр.";save();drawChat()}
function showChat(on){$("#chatOpen1").style.display=on?"flex":"none";$("#chatOpen2").style.display=on?"inline-flex":"none";$$(".askC").forEach(b=>b.hidden=!on);document.body.classList.toggle("noai",!on)}
$("#chatOpen1").onclick=()=>openChat();$("#chatOpen2").onclick=()=>openChat();
const st0=document.createElement("style");st0.textContent=".noai .askC{display:none}";document.head.appendChild(st0);document.body.classList.add("noai");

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
  return `<svg class="lch" viewBox="0 0 ${W} ${H}" role="img" aria-label="График веса"><polyline points="${pts.join(" ")}" fill="none" style="stroke:var(--acc)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${a.map((x,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(x.kg).toFixed(1)}" r="3" style="fill:var(--acc)"/>`).join("")}<text x="${px}" y="10">${lfNum(mx)}</text><text x="${px}" y="${H-2}">${lfNum(mn)}</text><text x="${W-px}" y="${H-2}" text-anchor="end">${ddmm(a[a.length-1].d)}</text></svg>`}
function lfDelta(ws){if(ws.length<2)return"";const l=ws[ws.length-1],f=ws.find(x=>x.d>=addDays(l.d,-30)),days=Math.round((Date.parse(l.d)-Date.parse(f.d))/864e5);if(!days)return"";const d=Math.round((l.kg-f.kg)*10)/10,s=d===0?"без изменений":(d<0?"−":"+")+lfNum(Math.abs(d))+" кг";return `<b>${s}</b> ${d===0?"":""}${days>=25?"за месяц":"за "+days+" дн."}`}
function renderLife(){LD=TODAY();LW=0;LSE=false;lifePaint()}
function lifePaint(){const T=TODAY(),box=$("#lifeBox");if(!box)return;if(!LD||LD>T)LD=T;if(LD<addDays(T,-7))LD=addDays(T,-7);
  const L=S.life,r=lfRec(LD),dow=LDOW(LD),w=LF.week[dow]||{title:"",fixed:[],plan:[]},src=r.shift?LF.shiftDay:w,wk=lfWeek(LD),c=lfC(r),n=LF.marks.length,isT=LD===T;
  const lbl=isT?"Сегодня":LD===addDays(T,-1)?"Вчера":ddmm(LD),year=LD.slice(0,4);
  const list=(src.fixed||[]).map(([t,x])=>`<div class="lfx"><b>${esc(t)}</b><span>${esc(x)}</span></div>`).join("")+(src.plan||[]).map(x=>`<div class="lfx"><i>•</i><span>${esc(x)}</span></div>`).join("");
  const marks=LF.marks.map(x=>x.type==="count"?`<div class="lm cnt"><span>${esc(x.n)}</span><div class="row" style="flex-wrap:nowrap"><button class="btn ghost sm" data-a="dp" data-k="${x.k}" data-d="-1" aria-label="Минус" ${r.m[x.k]<=0?"disabled":""}>−</button><b>${r.m[x.k]||0} ${lfPl(r.m[x.k]||0,esc(x.unit||""))}</b><button class="btn ghost sm" data-a="dp" data-k="${x.k}" data-d="1" aria-label="Плюс" ${r.m[x.k]>=x.max?"disabled":""}>+</button></div></div>`
    :`<button class="lm" data-a="mk" data-k="${x.k}" aria-pressed="${!!r.m[x.k]}"><span>${esc(x.n)}</span><small>${esc(x.hint||"")}</small></button>`).join("");
  const rows=Object.entries(LF.weekNorms).map(([k,nm])=>{const val=k==="diploma"?wk.dip:k==="shifts"?wk.shifts:wk.c[k]||0,mk=LF.marks.find(x=>x.k===k),ok=val>=nm;return `<div class="lwr"><span>${k==="shifts"?"Смены":esc(mk?mk.n:k)}</span><div class="bar"><b style="width:${Math.min(100,val/nm*100)}%${ok?";--c:var(--ok)":""}"></b></div><b>${val}/${nm}</b></div>`}).join("");
  const tk=lfTopKey(),top=lfTop(tk),sun=LDOW(T)===0&&lfTop(LISO(addDays(LMON(T),7))).every(x=>!x.t);
  const ws=[...L.weights].sort((a,b)=>a.d<b.d?-1:1),cur=ws.find(x=>x.d===LD),dl=lfDelta(ws);
  let hist="";for(let i=0;i<8;i++){const o=lfWeek(addDays(LMON(T),-7*i));hist+=`<div class="lhr"><b>${ddmm(o.mon)}–${ddmm(o.sun)}</b><span>${o.done}/7</span><span>${o.dip}</span><span>${o.shifts}</span><span>${lfNum(o.earn)}</span></div>`}
  box.innerHTML=`<div class="card"><div class="row between"><div><h2>${esc(r.shift?"Смена":w.title)}</h2><div class="note">${r.shift?esc(w.title)+", ":(LD===TODAY()?"Сегодня, ":"")}${ddmm(LD)}.${year}</div></div><button class="btn ghost sm" data-a="shift" aria-pressed="${!!r.shift}">${isT?"Сегодня смена":"Была смена"}</button></div>
    ${r.shift?`<div class="row" style="margin-top:12px"><label for="lfPay" style="margin:0">Оплата, €</label><input id="lfPay" data-a="pay" type="number" min="0" step="1" inputmode="decimal" value="${+r.shift.pay||0}" style="width:110px"></div>`:""}
    <div class="lfl">${list||'<div class="note">Планов нет.</div>'}</div></div>
  <div class="card"><div class="row between"><h2>Отметки дня</h2><div class="row" style="gap:6px"><button class="btn ghost sm" data-a="nav" data-n="-1" aria-label="Предыдущий день" ${LD<=addDays(T,-7)?"disabled":""}>‹</button><b style="min-width:5em;text-align:center">${lbl}</b><button class="btn ghost sm" data-a="nav" data-n="1" aria-label="Следующий день" ${LD>=T?"disabled":""}>›</button></div></div>
    <div class="lmarks" style="margin-top:12px">${marks}</div>
    <p class="lsum" style="margin:12px 0 8px"><b>${c} из ${n}</b>${lfOk(r)?" — день засчитан":" · для зачёта нужно "+LF.dayDoneAt}</p>
    <textarea data-a="note" maxlength="500" placeholder="Заметка дня" aria-label="Заметка дня">${esc(r.note||"")}</textarea></div>
  <div class="card" id="lifeWeek"><div class="row between"><h2>Неделя</h2><span class="note">${ddmm(wk.mon)}–${ddmm(wk.sun)}</span></div><div class="lweek">${rows}</div>
    <div class="lmoney"><div class="row between"><span>Заработано за неделю</span><b>${lfNum(wk.earn)} €</b></div><div class="row between"><span>За месяц</span><b>${lfNum(lfMonth(LD))} €</b></div>
    <div class="row between">${LSE?`<input id="lfSv" type="number" min="0" step="1" inputmode="decimal" value="${+L.saved||0}" aria-label="Отложено, €" style="width:130px"><button class="btn sm" data-a="svOk">Готово</button>`:`<span>Отложено: <b>${lfNum(L.saved)} €</b></span><button class="btn ghost sm" data-a="svEdit">Изменить</button>`}</div>
    <div class="row between"><span>Серия засчитанных дней</span><b>${lfStreak()}</b></div></div></div>
  <div class="card ltop"><div class="row between"><h2>3 задачи недели</h2><div class="row" style="gap:6px"><button class="btn ghost sm" data-a="lw" data-w="0" aria-pressed="${!LW}">Эта</button><button class="btn ghost sm" data-a="lw" data-w="1" aria-pressed="${!!LW}">Следующая</button></div></div>
    ${sun?`<p class="note" style="margin:10px 0 0">Выбери 3 главные задачи на следующую неделю</p>`:""}
    <div class="lt3">${top.map((x,i)=>`<div class="row" style="flex-wrap:nowrap"><input type="checkbox" data-a="tc" data-i="${i}" ${x.done?"checked":""} aria-label="Задача ${i+1} выполнена"><input type="text" data-a="tt" data-i="${i}" maxlength="120" value="${esc(x.t)}" placeholder="Задача ${i+1}" aria-label="Задача ${i+1}"></div>`).join("")}</div></div>
  <div class="card"><h2>Вес</h2><div class="row" style="flex-wrap:nowrap;margin-top:12px"><input id="lwIn" type="number" min="20" max="400" step="0.1" inputmode="decimal" placeholder="кг, ${lbl.toLowerCase()}" value="${cur?cur.kg:""}" aria-label="Вес, кг"><button class="btn" data-a="wt">Записать</button></div>
    <div style="margin-top:12px">${lfChart(ws)}</div>${dl?`<p class="small" style="margin:8px 0 0">${dl}</p>`:""}</div>
  <div class="card"><h2>История</h2><div class="lhist"><div class="lhr note"><span>Неделя</span><span>Дни</span><span>Диплом</span><span>Смены</span><span>€</span></div>${hist}</div></div>`}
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
renderTags();renderSide();route();
(async()=>{try{if(!window.claude?.use)return;const s=await claude.use("sample");if(s){sampleFn=s;showChat(true)}}catch(e){}})();
(async()=>{try{if(!window.claude?.use)return;const db=await claude.use("db"),user=await claude.use("user");if(!db||!user)return;const id=await user.id();if(!id)return;
  loadShared(db);dbRef=db.collection("data/users/"+id).doc("state");mapRef=db.collection("data/users/"+id).doc("map");mapRef.get().then(s=>{const m=s.exists&&s.data();if(m&&String(m.src).startsWith("data:image/")&&!MAPIMG){MAPIMG=m;try{localStorage.setItem("apg-map",JSON.stringify(m))}catch(e){}if(!$("#v-journal").hidden)renderDota()}}).catch(()=>{});const tm=setTimeout(()=>$("#sync").textContent="Аккаунт недоступен, сохраняю в браузере",10000);
  const snap=await dbRef.get();clearTimeout(tm);
  if(snap.exists){const r=JSON.parse(snap.data().state||"{}");if((r.updated||0)>(S.updated||0)){S=fix(r);tidy();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}DQ=null;renderSide();route()}}
  if(!snap.exists||(S.updated||0)>0)push();$("#sync").textContent="Сохранено в аккаунте"}catch(e){$("#sync").textContent="Сохраняю в этом браузере"}})();
(async()=>{try{if(!window.claude?.use)return;const desk=await claude.use("desktop");if(!desk)return;
  if(desk.app?.dock){const cv=document.createElement("canvas");cv.width=cv.height=256;const x=cv.getContext("2d");const gr=x.createLinearGradient(0,0,256,256);gr.addColorStop(0,"#ffc061");gr.addColorStop(.5,"#ff7a5c");gr.addColorStop(1,"#e0457b");x.fillStyle=gr;x.beginPath();x.roundRect(0,0,256,256,64);x.fill();x.fillStyle="#fff";x.beginPath();x.moveTo(128,50);x.lineTo(196,128);x.lineTo(158,128);x.lineTo(158,200);x.lineTo(98,200);x.lineTo(98,128);x.lineTo(60,128);x.closePath();x.fill();desk.app.dock.setIcon(cv.toDataURL("image/png")).catch(()=>{})}
  if(!desk.fs&&(await desk.install?.state())==="available"){const b=$("#install");b.style.display="inline-flex";b.onclick=()=>desk.install.request().then(r=>{if(r==="installed")b.style.display="none"}).catch(()=>{})}}catch(e){}})();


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
  if(!CG)return;CG.busy=false;cpSave();cpOver(el);if(S.skill==="chess"&&S.mode.chess==="cpu")trCpu(el)}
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

/* ---------- Мои игры: разбор собственных матчей через OpenDota ---------- */
const OD="https://api.opendota.com/api/";
const odGet=p=>fetch(OD+p).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json()});
let HEROES=null;
async function loadHeroes(){if(HEROES)return HEROES;try{HEROES=JSON.parse(localStorage.getItem("od-heroes")||"null")}catch(e){}
  if(!HEROES){HEROES=await odGet("constants/heroes");try{localStorage.setItem("od-heroes",JSON.stringify(HEROES))}catch(e){}}return HEROES}
const hName=id=>HEROES&&HEROES[id]?HEROES[id].localized_name:"Герой "+id;
const hNpc=id=>HEROES&&HEROES[id]?HEROES[id].name:"";
const RANKS_D=["","Рекрут","Страж","Рыцарь","Герой","Легенда","Властелин","Божество","Титан"];
const rankTxt=t=>t?(Math.floor(t/10)>=8?"Титан":RANKS_D[Math.floor(t/10)]+" "+(t%10||"")):"без ранга";
function parseSteam(s){s=String(s||"").trim();const m=s.match(/(\d{5,20})/);if(!m)return null;
  try{const n=BigInt(m[1]);const base=76561197960265728n;return String(n>base?n-base:n)}catch(e){return null}}
const MY={list:null,err:"",match:null,mid:null,loading:false,poll:0,wPh:"all"};
function renderMine(){const el=$("#d_mine");
  if(!S.steam){el.innerHTML=`<div class="minesetup"><h2>Разбор твоих игр</h2><p>Укажи свой аккаунт, и я подтяну последние игры из OpenDota. Нажимаешь на матч — получаешь разбор ошибок и сравнение с про-игроками на 4-й позиции.</p>
    <form id="stForm" class="row" style="flex-wrap:nowrap;max-width:560px"><input id="stIn" placeholder="Friend ID, ссылка на Steam, Dotabuff или OpenDota" autocomplete="off" aria-label="Steam ID"><button class="btn go">Подключить</button></form>
    <div class="howto"><b>Где взять:</b> в Steam → Друзья → Добавить друга → «Ваш код для друзей» (это и есть ID). Или ссылка вида steamcommunity.com/profiles/7656…, dotabuff.com/players/…<br>
    <b>Важно:</b> в Доте открой Настройки → Параметры → Социальное и включи «Делиться данными о матчах» (Expose Public Match Data), иначе матчи не будут видны.</div></div>`;
    $("#stForm").onsubmit=e=>{e.preventDefault();const id=parseSteam($("#stIn").value);if(!id){toast("Не вижу ID: нужна ссылка с цифрами или код для друзей");return}S.steam=id;save();MY.list=null;renderMine()};return}
  if(!MY.list&&!MY.loading&&!MY.err){loadMine();}
  const head=MY.prof?`<div class="myprof">${MY.prof.avatar?`<img src="${esc(MY.prof.avatar)}" alt="" width="44" height="44">`:""}<div><b>${esc(MY.prof.name)}</b><span>${esc(rankTxt(MY.prof.rank))} · ID ${esc(S.steam)}</span></div><button class="btn ghost sm" id="stChange">Сменить</button><button class="btn ghost sm" id="stReload">Обновить</button></div>`:"";
  el.innerHTML=`${head}${MY.err?`<div class="fb bad">${esc(MY.err)}</div><button class="btn ghost sm" id="stChange2" style="margin-top:8px">Указать другой ID</button>`:""}
   ${MY.loading&&!MY.list?`<p class="muted">Загружаю игры…</p>`:""}
   ${MY.list?`<div class="mylist">${MY.list.map(m=>{const rad=m.player_slot<128,won=rad===m.radiant_win;return `<button class="mym ${m.match_id==MY.mid?"on":""} ${won?"w":"l"}" data-id="${m.match_id}"><span class="hico sm" style="--h:${hueOf(hName(m.hero_id))}">${esc(mono(hName(m.hero_id)))}</span><span><b>${esc(hName(m.hero_id))}</b><small>${won?"Победа":"Поражение"} · ${m.kills}/${m.deaths}/${m.assists} · ${fmtT(m.duration)}${m.version?"":" · не разобран"}</small><small>${new Date(m.start_time*1000).toLocaleDateString("ru-RU",{day:"numeric",month:"short"})}</small></span></button>`}).join("")}</div>`:""}
   <div id="myAn"></div>`;
  const ch=$("#stChange")||$("#stChange2");if(ch)ch.onclick=()=>{S.steam="";MY.list=null;MY.err="";MY.prof=null;save();renderMine()};
  const rl=$("#stReload");if(rl)rl.onclick=()=>{MY.list=null;MY.err="";renderMine()};
  el.querySelectorAll(".mym").forEach(b=>b.onclick=()=>openMyMatch(b.dataset.id));
  if(MY.match)renderAnalysis()}
async function loadMine(){MY.loading=true;MY.err="";try{await loadHeroes();
  const [p,list]=await Promise.all([odGet("players/"+S.steam),odGet("players/"+S.steam+"/recentMatches")]);
  MY.prof={name:p.profile?.personaname||"Игрок",avatar:p.profile?.avatarmedium||"",rank:p.rank_tier};
  MY.list=(list||[]).slice(0,20);if(!MY.list.length)MY.err="Матчей не видно. Проверь, что в Доте включено «Делиться данными о матчах», и сыграй хотя бы одну игру после этого.";}
  catch(e){MY.err="Не получилось загрузить данные OpenDota ("+e.message+"). Проверь ID и интернет."}
  MY.loading=false;if(S.dsub==="mine")renderMine()}
async function openMyMatch(id){MY.mid=id;MY.match=null;$("#myAn").innerHTML=`<p class="muted">Загружаю матч…</p>`;renderMineListOnly();
  try{const m=await odGet("matches/"+id);MY.match=m;renderAnalysis()}catch(e){$("#myAn").innerHTML=`<div class="fb bad">Матч не загрузился (${esc(e.message)}).</div>`}}
function renderMineListOnly(){document.querySelectorAll(".mym").forEach(b=>b.classList.toggle("on",b.dataset.id==MY.mid))}
async function requestParse(id){const box=$("#myAn");try{const r=await fetch(OD+"request/"+id,{method:"POST"}).then(r=>r.json());const job=r.job&&r.job.jobId;
  box.innerHTML=`<div class="fb info">OpenDota разбирает запись матча. Обычно это занимает 1–5 минут, страница обновится сама.</div>`;let n=0;
  clearInterval(MY.poll);MY.poll=setInterval(async()=>{n++;try{const st=job?await odGet("request/"+job):null;if(!st||n>=30){clearInterval(MY.poll);const m=await odGet("matches/"+id);MY.match=m;renderAnalysis()}}catch(e){}},10000)}
  catch(e){box.innerHTML=`<div class="fb bad">Не получилось запросить разбор: ${esc(e.message)}</div>`}}
/* базовые значения про-4к из разобранных матчей */
function proBase(){const ps=DD.pro.filter(p=>p.dur>0);if(!ps.length)return {obs:2.1,sen:3,first:314};
  const avg=f=>ps.reduce((a,p)=>a+f(p),0)/ps.length;
  return {obs:avg(p=>p.obs/(p.dur/600)),sen:avg(p=>p.sen/(p.dur/600)),first:avg(p=>{const o=p.wards.filter(w=>w[3]==="o")[0];return o?o[0]:600})}}
function analyze(m){const me=m.players.find(p=>String(p.account_id)===String(S.steam));if(!me)return {err:"В этом матче не нашёл твой аккаунт."};
  const rad=me.player_slot<128,team=m.players.filter(p=>(p.player_slot<128)===rad),foe=m.players.filter(p=>(p.player_slot<128)!==rad);
  const won=rad===m.radiant_win,dur=m.duration,tens=dur/600,parsed=!!(m.version||me.obs_log);
  const rank=team.slice().sort((a,b)=>b.net_worth-a.net_worth).indexOf(me)+1,sup=rank>=4;
  const pos=sup?(me.lane_role===3?4:me.lane_role===1?5:(rank===4?4:5)):(me.lane_role||rank);
  const npc=hNpc(me.hero_id),deaths=[];foe.forEach(p=>(p.kills_log||[]).forEach(k=>{if(k.key===npc)deaths.push(k.time)}));deaths.sort((a,b)=>a-b);
  const teamK=team.reduce((a,p)=>a+p.kills,0),kp=teamK?(me.kills+me.assists)/teamK:0;
  const obsL=(me.obs_log||[]).map(w=>[w.time,...(w.x!=null?[Math.round((w.x-64)/128*1000)/10,Math.round((100-(w.y-64)/128*100)*10)/10]:[50,50]),"o"]);
  const senL=(me.sen_log||[]).map(w=>[w.time,...(w.x!=null?[Math.round((w.x-64)/128*1000)/10,Math.round((100-(w.y-64)/128*100)*10)/10]:[50,50]),"s"]);
  const wards=[...obsL,...senL].sort((a,b)=>a[0]-b[0]);
  const pur=me.purchase||{},plog=me.purchase_log||[],bootT=(plog.find(x=>/boots|arcane_boots|tranquil/.test(x.key))||{}).time;
  const adv=(m.radiant_gold_adv||[]).map(v=>rad?v:-v);
  const laneMine=team.filter(p=>p.lane_role===me.lane_role),opp={1:3,3:1,2:2}[me.lane_role],laneFoe=foe.filter(p=>p.lane_role===opp);
  const g10=ps=>ps.reduce((a,p)=>a+((p.gold_t||[])[10]||0),0),laneDiff=laneMine.length&&laneFoe.length&&me.gold_t?g10(laneMine)-g10(laneFoe):null;
  const B=proBase(),C=[];const add=(sev,t,txt,fix)=>C.push({sev,t,txt,fix});
  const early=deaths.filter(t=>t<600).length;
  if(early>=2)add("bad",`${early} смерти до 10 минуты`,`Ранние смерти отдают врагу опыт и золото и выключают тебя из ротаций.`,`Стой на линии так, чтобы между тобой и врагом были крипы, и не заходи в туман без вижна.`);
  const dead=me.life_state_dead||0;if(dead/dur>.15)add("bad",`Мёртв ${Math.round(dead/dur*100)}% игры (${fmtT(dead)})`,`Всё это время у команды не было твоего вижна и контроля.`,`Перед каждым шагом в туман смотри миникарту: если 2+ врага не видны — отходи.`);
  else if(deaths.length/tens>2.5)add("warn",`${deaths.length} смертей — много для ${fmtT(dur)}`,`Чаще чем раз в 4 минуты.`,`После каждой смерти задай себе вопрос «что я не видел?» и запиши ответ в дневник.`);
  if(sup){if(kp<.5)add("bad",`Участие в убийствах ${Math.round(kp*100)}%`,`4-ка должна быть почти в каждой драке: у про-игроков обычно 60–75%.`,`Держи ТП и иди к команде, когда видишь начало драки на карте.`);
    else if(kp>=.65)add("good",`Участие в убийствах ${Math.round(kp*100)}%`,`Ты был в большинстве драк — так и надо.`,"");}
  if(sup&&parsed){const o10=me.obs_placed/tens,s10=me.sen_placed/tens;
    if(o10<B.obs*.6)add("bad",`Мало обсерверов: ${me.obs_placed} за игру`,`Это ${o10.toFixed(1)} за 10 минут, у про-4к около ${B.obs.toFixed(1)}.`,`Покупай обсервер каждый раз, когда он есть в лавке, и ставь под план команды.`);
    else if(o10>=B.obs*.9)add("good",`Обсерверов достаточно: ${me.obs_placed}`,`На уровне про-игроков.`,"");
    if(s10<B.sen*.5)add("warn",`Мало сентри: ${me.sen_placed}`,`У про-4к около ${B.sen.toFixed(1)} за 10 минут: они снимают вражеский вижн и блокируют лагеря.`,`Носи 1–2 сентри всегда, особенно перед смоком и Рошаном.`);
    const fo=obsL[0];if(!fo||fo[0]>540)add("warn",fo?`Первый обсервер только на ${fmtT(fo[0])}`:`За игру ни одного обсервера`,`Про-4ки ставят первый обсервер в среднем к ${fmtT(B.first)}.`,`Ставь вард под линию и реку в первые 5 минут — это защита от ротаций.`);
    if(me.observer_kills===0&&me.sen_placed>=3)add("warn","Ни одного снятого обсервера врага",`Сентри стояли, но вражеских вардов не нашли — значит, ставишь их не там, где враг держит вижн.`,`Ставь сентри на высоких точках и входах в свой лес — там чаще всего вражеские варды.`);
    else if((me.observer_kills||0)>=4)add("good",`Снял ${me.observer_kills} вардов врага`,`Отличная работа с вижном.`,"");}
  if(sup&&dur>1500&&(me.camps_stacked||0)===0)add("warn","Ни одного стака",`Стак на xx:53–xx:55 — бесплатное золото для керри и мидера.`,`Сделай минимум 2 стака до 10-й минуты.`);
  if(sup&&(pur.smoke_of_deceit||0)===0&&dur>1200)add("warn","Ни одного смока",`Смок — главный инструмент 4-ки для ганков в мидгейме.`,`Покупай смок после 10 минуты и предлагай команде ганк.`);
  const tp=pur.tpscroll||0;if(tp<dur/480)add("warn",`Мало ТП: ${tp} за игру`,`Без ТП не успеваешь на драки и защиту вышек.`,`Всегда держи ТП в слоте — это 1 кнопка, которая спасает игры.`);
  if(sup&&bootT&&bootT>480)add("warn",`Ботинки только на ${fmtT(bootT)}`,`4-ке нужна скорость для ротаций с первых минут.`,`Собирай ботинки до 5–6 минуты.`);
  if(laneDiff!=null){if(laneDiff<-1500)add("bad",`Линия проиграна: −${Math.round(-laneDiff)} золота к 10 минуте`,`Твоя линия против их линии по сумме золота героев.`,`Харась вражеского керри, когда он добивает крипа, и блокируй их пулл сентри.`);
    else if(laneDiff>1500)add("good",`Линия выиграна: +${Math.round(laneDiff)} золота к 10 минуте`,`Хорошая работа на линии.`,"");}
  const bm=me.benchmarks||{};const lowB=Object.entries({gold_per_min:"золото в минуту",xp_per_min:"опыт в минуту",hero_damage_per_min:"урон по героям",hero_healing_per_min:"лечение"}).filter(([k])=>bm[k]&&bm[k].pct!=null).map(([k,n])=>[n,Math.round(bm[k].pct*100)]);
  const order={bad:0,warn:1,good:2};C.sort((a,b)=>order[a.sev]-order[b.sev]);
  const score=Math.max(10,Math.min(100,96-C.filter(c=>c.sev==="bad").length*12-C.filter(c=>c.sev==="warn").length*5+C.filter(c=>c.sev==="good").length*4));
  return {me,rad,won,dur,pos,sup,deaths,kp,wards,adv,checks:C,score,parsed,bench:lowB,hero:hName(me.hero_id),team,foe}}
function renderAnalysis(){const m=MY.match,box=$("#myAn");if(!m||!box)return;const A=analyze(m);
  if(A.err){box.innerHTML=`<div class="fb bad">${esc(A.err)}</div>`;return}
  const ph={all:[0,1e9],e:[0,600],m:[600,1200],l:[1200,2100],x:[2100,1e9]}[MY.wPh];
  const wp=A.wards.filter(w=>w[0]>=ph[0]&&w[0]<ph[1]);const mineMap=wp.map(([t,x,y,k])=>`<g>${wardIcon(x,y,k,true)}<text x="${x+3.4}" y="${y-2.4}" font-size="3" font-weight="800" fill="#fff" stroke="#000" stroke-width=".55" paint-order="stroke">${fmtT(t)}</text></g>`).join("");
  const proC=clusters(DD.wards.spots.map(s=>A.rad?s:[s[0],100-s[1],100-s[2],s[3],s[4],s[5]])).map(c=>`<circle cx="${c.x}" cy="${c.y}" r="5.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".5" stroke-dasharray="1.4 1"/>`).join("");
  const W=640,H=170,adv=A.adv,mx=Math.max(1000,...adv.map(Math.abs)),X=i=>i/(Math.max(1,adv.length-1))*W,Y=v=>H/2-v/mx*(H/2-12);
  const path=adv.length?adv.map((v,i)=>(i?"L":"M")+X(i).toFixed(1)+" "+Y(v).toFixed(1)).join(" "):"";
  const dm=A.deaths.map(t=>{const x=t/60/(Math.max(1,adv.length-1))*W;return `<line x1="${x}" x2="${x}" y1="6" y2="${H-6}" stroke="#ff5f57" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="${x}" cy="10" r="4" fill="#ff5f57"/>`}).join("");
  box.innerHTML=`<div class="anhead ${A.won?"w":"l"}"><div><span class="pill">${A.won?"Победа":"Поражение"} · ${fmtT(A.dur)} · позиция ${A.pos}${A.sup?" (саппорт)":""}</span><h2 class="proname">${esc(A.hero)}</h2><p class="muted" style="margin:4px 0 0">${A.me.kills}/${A.me.deaths}/${A.me.assists} · участие ${Math.round(A.kp*100)}% · обсерверов ${A.me.obs_placed??"—"} · сентри ${A.me.sen_placed??"—"}</p></div>
   <div class="scorering">${ringSvg(110,10,A.score/100,"grad","#3a1f25")}<div class="c"><b>${A.score}</b><span>оценка</span></div></div></div>
   ${A.parsed?"":`<div class="fb info" style="margin-top:12px">Запись этого матча ещё не разобрана OpenDota: без неё не видно вардов, смертей по минутам и покупок. <button class="btn go sm" id="reqParse">Запросить разбор</button></div>`}
   <h3 style="margin:18px 0 8px">Что исправить</h3><div class="checks">${A.checks.length?A.checks.map(c=>`<div class="chk ${c.sev}"><span class="cdot"></span><div><b>${esc(c.t)}</b><p>${esc(c.txt)}</p>${c.fix?`<p class="fix">→ ${esc(c.fix)}</p>`:""}</div></div>`).join(""):`<p class="muted">Явных ошибок не нашёл. Хорошая игра!</p>`}</div>
   ${A.bench.length?`<div class="bench">${A.bench.map(([n,p])=>`<div><span>${esc(n)}</span><b class="${p<25?"down":p>65?"up":""}">${p}%</b><small>лучше, чем у ${p}% игроков на этом герое</small></div>`).join("")}</div>`:""}
   ${adv.length?`<h3 style="margin:18px 0 8px">Преимущество команды по золоту и твои смерти</h3><div class="advbox"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="advsvg" role="img" aria-label="График преимущества"><line x1="0" x2="${W}" y1="${H/2}" y2="${H/2}" stroke="var(--line)"/><path d="${path} L${W} ${H/2} L0 ${H/2}Z" fill="url(#advg)" opacity=".35"/><defs><linearGradient id="advg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6a0"/><stop offset=".5" stop-color="#8fd6a0" stop-opacity="0"/><stop offset=".5" stop-color="#ff5f57" stop-opacity="0"/><stop offset="1" stop-color="#ff5f57"/></linearGradient></defs><path d="${path}" fill="none" stroke="var(--ink)" stroke-width="2"/>${dm}</svg><div class="advlbl"><span>0:00</span><span>красные линии — твои смерти</span><span>${fmtT(A.dur)}</span></div></div>`:""}
   ${A.wards.length?`<h3 style="margin:18px 0 8px">Твои варды</h3><div class="mapmode"><div class="mapstage">${mapBox(proC+mineMap,"","Твои варды")}</div><div class="mside"><div class="seg" id="myPh">${[["all","Вся игра"],["e","0–10"],["m","10–20"],["l","20–35"],["x","35+"]].map(([k,n])=>`<button data-k="${k}" aria-pressed="${MY.wPh===k}">${n}</button>`).join("")}</div>
     <p class="note" style="margin-top:10px">Жёлтые — обсерверы, синие — сентри, с минутой установки. Белые пунктирные круги — частые места про-4к на этом патче.</p>
     <div class="wlist">${wp.map(([t,x,y,k])=>`<div><span class="sn ${k}">${k==="o"?"О":"С"}</span><b>${fmtT(t)}</b><span>${esc(placeTxt(A.rad?x:100-x,A.rad?y:100-y))}</span></div>`).join("")}</div></div></div>`:""}
   <div class="row" style="margin-top:16px"><button class="btn go" id="myTodo">Добавить исправления в задачи на завтра</button><button class="btn ghost" id="myDiary">Записать в дневник</button><button class="btn ghost" id="myCopy">Скопировать разбор для Claude</button><a class="btn ghost" href="https://www.opendota.com/matches/${m.match_id}">Открыть в OpenDota</a></div>`;
  const rp=$("#reqParse");if(rp)rp.onclick=()=>requestParse(m.match_id);
  const ph2=$("#myPh");if(ph2)ph2.onclick=e=>{const b=e.target.closest("button");if(b){MY.wPh=b.dataset.k;renderAnalysis()}};
  $("#myTodo").onclick=()=>{const fx=A.checks.filter(c=>c.fix).slice(0,3);if(!fx.length){toast("Исправлять нечего");return}fx.forEach(c=>addTodo("Дота: "+c.fix,addDays(TODAY(),1)));toast(`<b>+${fx.length}</b> задачи на завтра`)};
  $("#myDiary").onclick=()=>{S.matches.push({id:Date.now(),day:TODAY(),role:A.pos===1?1:4,w:A.won,d:25,hero:A.hero,tags:[],note:A.checks.filter(c=>c.sev!=="good").slice(0,3).map(c=>c.t).join("; ").slice(0,400)});day().dota++;gain("dota",15);save();toast("<b>Записано</b> в дневник")};
  $("#myCopy").onclick=async()=>{const txt=`Разбери мою игру в Dota 2. Я играю на ~4300 MMR, позиция ${A.pos}.\nГерой: ${A.hero}, ${A.won?"победа":"поражение"}, ${fmtT(A.dur)}, KDA ${A.me.kills}/${A.me.deaths}/${A.me.assists}, участие в убийствах ${Math.round(A.kp*100)}%.\nОбсерверы: ${A.me.obs_placed}, сентри: ${A.me.sen_placed}, стаки: ${A.me.camps_stacked||0}, смоки: ${(A.me.purchase||{}).smoke_of_deceit||0}, ТП: ${(A.me.purchase||{}).tpscroll||0}.\nСмерти на минутах: ${A.deaths.map(fmtT).join(", ")||"нет"}.\nВарды: ${A.wards.map(([t,x,y,k])=>`${fmtT(t)} ${k==="o"?"обс":"сен"} — ${placeTxt(A.rad?x:100-x,A.rad?y:100-y)}`).join("; ")||"нет данных"}.\nЧто нашёл анализатор: ${A.checks.map(c=>c.t).join("; ")}.\nМатч: https://www.opendota.com/matches/${m.match_id}\nЧто мне делать по-другому?`;
    try{await navigator.clipboard.writeText(txt);toast("<b>Скопировано</b> вставь в чат с Claude")}catch(e){const ta=document.createElement("textarea");ta.value=txt;ta.style.cssText="width:100%;min-height:140px;margin-top:10px";$("#myAn").appendChild(ta);ta.select();toast("Выдели текст и скопируй")}}}

/* ---------- Telegram Mini App ---------- */
(()=>{const T=window.Telegram&&Telegram.WebApp;if(!T||!T.initData)return;const CS=T.CloudStorage;
  try{T.ready();T.expand();T.disableVerticalSwipes&&T.disableVerticalSwipes();document.documentElement.dataset.theme=T.colorScheme==="light"?"light":"dark";
    T.setHeaderColor&&T.setHeaderColor(T.colorScheme==="light"?"#fff3ea":"#1a0e12");T.setBackgroundColor&&T.setBackgroundColor(T.colorScheme==="light"?"#fff3ea":"#1a0e12")}catch(e){}
  const back=()=>{location.hash="#life"};T.BackButton&&T.BackButton.onClick(back);
  const syncBack=()=>{const v=location.hash.slice(1)||"life";try{v==="life"||v==="life-week"?T.BackButton.hide():T.BackButton.show()}catch(e){}};addEventListener("hashchange",syncBack);syncBack();
  const hap=t=>{try{T.HapticFeedback.notificationOccurred(t)}catch(e){}};const tap=()=>{try{T.HapticFeedback.selectionChanged()}catch(e){}};
  document.addEventListener("click",e=>{if(e.target.closest("button,a"))tap()},true);
  const oldToast=toast;toast=h=>{oldToast(h);if(/уровень/i.test(h))hap("success")};
  const ok=()=>CS&&T.isVersionAtLeast&&T.isVersionAtLeast("6.9");
  const get=keys=>new Promise(r=>CS.getItems(keys,(e,v)=>r(e?{}:v||{})));
  const set=(k,v)=>new Promise(r=>CS.setItem(k,v,(e)=>r(!e)));
  async function writeChunks(prefix,str){const n=Math.ceil(str.length/4000);for(let i=0;i<n;i++)await set(prefix+i,str.slice(i*4000,(i+1)*4000));await set(prefix+"n",String(n))}
  async function readChunks(prefix){const h=await get([prefix+"n"]);const n=+h[prefix+"n"]||0;if(!n)return null;const ks=[...Array(n).keys()].map(i=>prefix+i);let out="";for(let i=0;i<ks.length;i+=20){const v=await get(ks.slice(i,i+20));ks.slice(i,i+20).forEach(k=>out+=v[k]||"")}return out}
  let busy=false,again=false;
  window.TGS={async push(){if(!ok())return;if(busy){again=true;return}busy=true;try{await writeChunks("s",JSON.stringify(S));$("#sync").textContent="Сохранено в Telegram"}catch(e){}busy=false;if(again){again=false;TGS.push()}},
    async pushMap(){if(!ok())return;try{if(MAPIMG)await writeChunks("m",JSON.stringify(MAPIMG));else await set("mn","0")}catch(e){}}};
  $("#sync").textContent="Синхронизация с Telegram…";
  (async()=>{if(!ok()){$("#sync").textContent="Сохраняю на этом устройстве";return}
    try{const s=await readChunks("s");if(s){const r=JSON.parse(s);if((r.updated||0)>(S.updated||0)){S=fix(r);tidy();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}DQ=null;renderSide();route()}}else TGS.push();
      if(!MAPIMG){const m=await readChunks("m");if(m){const v=JSON.parse(m);if(String(v.src).startsWith("data:image/")){MAPIMG=v;try{localStorage.setItem("apg-map",m)}catch(e){}}}}
      $("#sync").textContent="Сохранено в Telegram"}catch(e){$("#sync").textContent="Сохраняю на этом устройстве"}})();
})();
/* общие данные: мета, разборы, варды, шахматы — из папки data рядом с приложением */
(async()=>{const j=u=>fetch(u+"?v="+TODAY(),{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);
  const [m,w,pr,ch,lf]=await Promise.all([j("data/meta.json"),j("data/wards.json"),j("data/pro.json"),j("data/chess.json"),j("data/life.json")]);
  if(lf&&Array.isArray(lf.marks)&&lf.week&&lf.shiftDay&&lf.weekNorms&&lf.dayDoneAt){LF=lf;if(!$("#v-life").hidden)lifePaint()}
  if(m&&m.patch)DD.meta=m;if(w&&Array.isArray(w.spots))DD.wards=w;
  if(Array.isArray(pr)){const got=pr.filter(x=>x&&x.id&&Array.isArray(x.segs)),ids=new Set(got.map(x=>String(x.id)));DD.pro=[...got,...DD.pro.filter(x=>!ids.has(String(x.id)))]}
  if(Array.isArray(ch))ch.forEach(p=>{if(p&&p.fen&&p.t&&!POOL.some(q=>q.fen===p.fen))POOL.push({m:+p.m||1,fen:String(p.fen),t:p.t})});
  if(!$("#v-journal").hidden)renderDota()})();
/* перенос прогресса */
window.openTransferTG=openTransfer;function openTransfer(){const box=document.createElement("div");box.className="chat";box.style.cssText="top:auto;height:auto;max-height:80%";
  box.innerHTML=`<div class="chathead"><div><b>Перенос прогресса</b><span>из версии в Claude</span></div><button class="x" aria-label="Закрыть">✕</button></div><div style="padding:16px;display:grid;gap:10px"><p class="note" style="margin:0">В версии в Claude открой «Сегодня» → «Скопировать прогресс» и вставь код сюда. Текущий прогресс здесь заменится.</p><textarea id="trIn" placeholder="Вставь код" style="min-height:120px"></textarea><button class="btn go" id="trGo">Перенести</button></div>`;
  document.body.appendChild(box);box.querySelector(".x").onclick=()=>box.remove();
  box.querySelector("#trGo").onclick=()=>{try{const r=JSON.parse(decodeURIComponent(escape(atob(box.querySelector("#trIn").value.trim()))));if(!r||!r.days)throw 0;S=fix(r);tidy();S.updated=Date.now();save();box.remove();renderSide();route();toast("<b>Готово</b> прогресс перенесён")}catch(e){toast("Код не подошёл")}}}

}
