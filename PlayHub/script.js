const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICONS={
 home:'<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 gamepad:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 12.5h3M8.5 11v3M15.5 12h.01M18 13.5h.01"/>',
 feed:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h10M7 17h6"/>',
 chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.6A8 8 0 1 1 21 12z"/>',
 trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
 heart:'<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
 send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 star:'<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1z"/>',
 x:'<path d="M18 6L6 18M6 6l12 12"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M22 21a7 7 0 0 0-5-6.7"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
 music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
 pause:'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>',
 prev:'<path d="M19 5L9 12l10 7z" fill="currentColor"/><path d="M5 5v14"/>',
 next:'<path d="M5 5l10 7-10 7z" fill="currentColor"/><path d="M19 5v14"/>',
 volume:'<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'
};
ICONS.spark='<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>';
ICONS.check='<path d="M5 12.5l4.5 4.5L19 7.5"/>';
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const hue=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h};
const av=(name,size=40,dot)=>`<span class="av" style="--s:${size}px;--h:${hue(name)}">${esc(name.split(' ').map(w=>w[0]).slice(0,2).join(''))}${dot?`<i class="dot ${dot}"></i>`:''}</span>`;
const fmtK=n=>(n/1000).toFixed(1)+'k';
const nowT=()=>new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
const state={tab:'games',cat:'All',q:'',coins:2480};

/* ---------- Data ---------- */
const games=[
 {t:'Neon Drift',c:'Racing',p:12400,r:4.8,c1:'#ff4fd8',c2:'#6d28d9'},
 {t:'Block Bloom',c:'Puzzle',p:8100,r:4.6,c1:'#22d3ee',c2:'#2563eb'},
 {t:'Skyforge Arena',c:'Action',p:21700,r:4.7,c1:'#fb923c',c2:'#e11d48'},
 {t:'Tidal Tactics',c:'Strategy',p:5300,r:4.5,c1:'#34e5b0',c2:'#0e7490'},
 {t:'Pocket Pinball',c:'Casual',p:9900,r:4.4,c1:'#ffc857',c2:'#f43f5e'},
 {t:'Orbit Squad',c:'Multiplayer',p:17200,r:4.9,c1:'#a78bfa',c2:'#0ea5e9'},
 {t:'Echo Maze',c:'Puzzle',p:4200,r:4.3,c1:'#f472b6',c2:'#4f46e5'},
 {t:'Rift Raiders',c:'Action',p:14000,r:4.6,c1:'#4ade80',c2:'#7c3aed'},
 {t:'Apex Circuit',c:'Racing',p:6800,r:4.5,c1:'#38bdf8',c2:'#c026d3'},
 {t:'Crown Siege',c:'Strategy',p:7400,r:4.6,c1:'#fbbf24',c2:'#9333ea'},
 {t:'Snack Stack',c:'Casual',p:3900,r:4.2,c1:'#fda4af',c2:'#f97316'},
 {t:'Co-op Crash',c:'Multiplayer',p:10300,r:4.7,c1:'#67e8f9',c2:'#a21caf'}
];
const cats=['All','Action','Puzzle','Racing','Strategy','Casual','Multiplayer'];
const board=[['Luna Park',48210,'Orbit Squad'],['Dex Aurelio',45980,'Neon Drift'],['Mika Reyes',44120,'Orbit Squad'],['Kai Tanaka',41760,'Skyforge Arena'],['Sora Bautista',39440,'Orbit Squad']];
const friends=[['Mika Reyes','online','Playing Neon Drift'],['Dex Aurelio','online','Playing Skyforge Arena'],['Kai Tanaka','online','In Orbit Squad lobby'],['Luna Park','away','Away 12 min'],['Sora Bautista','offline','Last seen 2h ago']];
const trending=[['Orbit Squad','17.2k','+18%'],['Skyforge Arena','21.7k','+11%'],['Neon Drift','12.4k','+9%']];
const tours=[{n:'Weekend Drift Cup',g:'Neon Drift',prize:'5,000 coins',f:64,m:128,j:false},{n:'Squad Showdown',g:'Orbit Squad',prize:'Season badge',f:22,m:32,j:false}];
const stories=['Mika Reyes','Dex Aurelio','Luna Park','Kai Tanaka','Sora Bautista','Rin Okada'];
let posts=[
 {n:'Kai Tanaka',t:'12 min ago',txt:'Finally cleared stage 40 in Echo Maze after three days. No more hints, I promise.',likes:48,cm:9},
 {n:'Luna Park',t:'1 hour ago',txt:'New personal best in Orbit Squad. Thanks to the crew for the callouts.',score:'14 captures in one match',likes:112,cm:21},
 {n:'Dex Aurelio',t:'3 hours ago',txt:'Hosting a Block Bloom speed round on Saturday. Bring a friend and your best opening.',likes:67,cm:14}
];
const convs=[
 {id:'mika',name:'Mika Reyes',online:true,unread:2,rep:['Haha, nice one','Count me in','Give me five minutes','That last lap was close','Send the invite'],msgs:[
   {f:'them',t:'gg on that last race!',m:'9:41 AM'},{f:'me',t:'Your drift on the final lap was unreal',m:'9:42 AM'},{f:'them',t:'Rematch tonight?',m:'9:43 AM'},{f:'them',invite:{game:'Neon Drift',slots:'2 of 4 players joined'},m:'9:43 AM'}]},
 {id:'squad',name:'Orbit Squad',group:true,online:true,unread:0,rep:['Lobby is filling up','Who is on mic?','Loading in now','Same loadout as last time?'],who:['Dex','Kai','Luna'],msgs:[
   {f:'them',s:'Dex',t:'Tournament starts in 20 minutes',m:'8:58 AM'},{f:'them',s:'Kai',t:'Who is on mic?',m:'9:01 AM'},{f:'me',t:'I am. Loading in now.',m:'9:02 AM'}]},
 {id:'dex',name:'Dex Aurelio',online:true,unread:0,rep:['Saturday still works for me','Bring snacks','I will set up the room'],msgs:[{f:'them',t:'Are you coming to the Block Bloom round?',m:'Yesterday'},{f:'me',t:'Yes, saving the date now',m:'Yesterday'}]},
 {id:'luna',name:'Luna Park',online:false,unread:1,rep:['Thanks!','See you in the lobby'],msgs:[{f:'them',t:'Your squad carried that last match',m:'Mon'}]},
 {id:'kai',name:'Kai Tanaka',online:true,unread:0,rep:['Try the left route','Nice find'],msgs:[{f:'me',t:'Any tips for Echo Maze stage 40?',m:'Sun'},{f:'them',t:'Watch the second mirror, it flips the exit',m:'Sun'}]}
];
const EMO=['😀','😂','🔥','🎮','👏','😮','💜','🏆','👀','😎','🙌','✨'];
let cur='mika';

/* ---------- Toasts, modals ---------- */
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;$('#toasts').append(t);setTimeout(()=>t.remove(),2600)}
let lastFocus=null;
function openModal(id){const m=$('#'+id);lastFocus=document.activeElement;m.hidden=false;sfx('open');$('[data-close]',m).focus()}
function closeModal(m){if(!m||m.hidden)return;m.hidden=true;if(m.id==='gameModal')stopGame();if(lastFocus&&lastFocus.focus)lastFocus.focus()}
document.addEventListener('click',e=>{
  const back=e.target.closest('.modal-back');
  if(e.target.classList&&e.target.classList.contains('modal-back'))return closeModal(e.target);
  if(e.target.closest('[data-close]'))closeModal(back);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.modal-back').forEach(closeModal);closePops()}});

/* ---------- Theme ---------- */
const root=document.documentElement;
function setTheme(t){
  if(t==='light')root.setAttribute('data-theme','light');else root.removeAttribute('data-theme');
  $$('.theme-btn').forEach(b=>b.innerHTML=ic(t==='light'?'moon':'sun'));
  try{localStorage.setItem('playhub-theme',t)}catch(e){}
  readStar();
}
function curTheme(){return root.getAttribute('data-theme')==='light'?'light':'dark'}

/* ---------- Stars ---------- */
const cv=$('#stars'),cx=cv.getContext('2d');let W=0,H=0,stars=[],starCol='#fff',starA=1;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function readStar(){const cs=getComputedStyle(root);starCol=cs.getPropertyValue('--star').trim()||'#fff';starA=parseFloat(cs.getPropertyValue('--star-opacity'))||1;if(reduce&&W)drawStars()}
function sizeStars(){const d=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  stars=Array.from({length:Math.min(90,Math.round(W*H/14000))},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,p:Math.random()*6.28,s:Math.random()*.02+.005}));if(reduce)drawStars()}
function drawStars(){cx.clearRect(0,0,W,H);cx.fillStyle=starCol;for(const s of stars){s.p+=s.s;cx.globalAlpha=(.3+.7*Math.abs(Math.sin(s.p)))*starA;cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.283);cx.fill()}cx.globalAlpha=1;if(!reduce)setTimeout(()=>requestAnimationFrame(drawStars),33)}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(sizeStars,200)});

/* ---------- Navigation ---------- */
function setNav(n){$$('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.nav===n))}
function showTab(t){
  sfx('tab');
  state.tab=t;
  $$('.panel').forEach(p=>p.hidden=p.id!=='p-'+t);
  $$('.tab').forEach(b=>{const on=b.dataset.tab===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  if(t==='chat')scrollMsgs();
}
const NAV={
  home:()=>{showTab('games');setNav('home');scrollTo({top:0})},
  games:()=>{showTab('games');setNav('games');$('#gamesHead').scrollIntoView()},
  feed:()=>{showTab('feed');setNav('feed')},
  chat:()=>{showTab('chat');setNav('chat')},
  board:()=>{showTab('games');setNav('board');$('#leaderboard').scrollIntoView()},
  profile:()=>user?openModal('profileModal'):openAuth('in')
};
$$('.nav button').forEach(b=>b.onclick=()=>NAV[b.dataset.nav]());
$$('.tab').forEach(b=>b.onclick=()=>{showTab(b.dataset.tab);setNav(b.dataset.tab==='games'?'home':b.dataset.tab)});
$('#meBtn').onclick=()=>openModal('profileModal');
$('#sideMe').onclick=()=>user?openModal('profileModal'):openAuth('in');
$$('.theme-btn').forEach(b=>b.onclick=()=>setTheme(curTheme()==='light'?'dark':'light'));

/* ---------- Games ---------- */
function renderChips(){$('#chips').innerHTML=cats.map(c=>`<button class="chip ${c===state.cat?'on':''}" data-cat="${c}" aria-pressed="${c===state.cat}">${c}</button>`).join('')}
$('#chips').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;state.cat=b.dataset.cat;sfx('click');renderChips();renderGames()};
function card(g){return `<article class="gcard" style="--c1:${g.c1};--c2:${g.c2}"><div class="cover"><span class="tag">${g.c}</span><span class="mono">${esc(g.t.split(' ').map(w=>w[0]).join(''))}</span></div><div class="gbody"><h3>${esc(g.t)}</h3><div class="gmeta"><span>${fmtK(g.p)} playing</span><span><span class="rate" style="--p:${g.r/5*100}%" aria-hidden="true">★★★★★</span> ${g.r}</span></div><button class="btn primary small" data-play="${esc(g.t)}">Play</button></div></article>`}
function renderGames(){
  const q=state.q.trim().toLowerCase();
  const list=games.filter(g=>(state.cat==='All'||g.c===state.cat)&&g.t.toLowerCase().includes(q));
  $('#grid').innerHTML=list.length?list.map(card).join(''):'<p class="empty">No games match that search. Try another category.</p>';
}
$('#q').oninput=e=>{state.q=e.target.value;if(state.tab!=='games'){showTab('games');setNav('games')}renderGames()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-play]');if(b)openGame(b.dataset.play)});
function renderBoard(){$('#lb').innerHTML=board.map((r,i)=>`<div class="lbr"><span class="rank r${i+1}">${i+1}</span>${av(r[0],36)}<div class="nm"><b>${esc(r[0])}</b><small>${esc(r[2])}</small></div><span class="pts">${r[1].toLocaleString('en-US')}</span></div>`).join('')}

/* ---------- Mini game ---------- */
const G={score:0,time:20,best:0,run:false,tm:null,sp:null};
function upd(){$('#gScore').textContent=G.score;$('#gTime').textContent=G.time;$('#gBest').textContent=G.best}
function ov(title,msg,startLabel,share){$('#gMsgTitle').textContent=title;$('#gMsg').textContent=msg;$('#gStart').textContent=startLabel;$('#gShare').hidden=!share;$('#gOverlay').hidden=false}
function stopGame(){clearInterval(G.tm);clearInterval(G.sp);G.run=false}
function clearOrbs(){$$('.orb-t',$('#arena')).forEach(o=>o.remove())}
function openGame(name){
  $('#gameTitle').textContent=name;stopGame();clearOrbs();G.score=0;G.time=20;upd();
  ov('Orb Pop','Pop as many orbs as you can in 20 seconds. Each orb is worth 10 points and 1 coin.','Start',false);
  openModal('gameModal');
}
function spawn(){
  if(!G.run)return;const a=$('#arena');const s=40+Math.random()*28;const o=document.createElement('button');
  o.className='orb-t';o.setAttribute('aria-label','Pop orb');
  o.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*(a.clientWidth-s)}px;top:${Math.random()*(a.clientHeight-s)}px;--h:${Math.random()*360|0}`;
  o.onclick=()=>{if(!G.run||o.classList.contains('pop'))return;G.score+=10;upd();sfx('pop');o.classList.add('pop');setTimeout(()=>o.remove(),170)};
  a.append(o);setTimeout(()=>o.remove(),1500);
}
function startGame(){
  stopGame();clearOrbs();G.score=0;G.time=20;G.run=true;upd();$('#gOverlay').hidden=true;
  G.tm=setInterval(()=>{G.time--;upd();if(G.time<=0)endGame()},1000);
  G.sp=setInterval(spawn,520);spawn();
}
function endGame(){
  stopGame();clearOrbs();G.best=Math.max(G.best,G.score);sfx('win');const earned=G.score/10;state.coins+=earned;$('#coins').textContent=state.coins.toLocaleString('en-US');upd();
  ov('Round over',`You scored ${G.score} and earned ${earned} coins.`,'Play again',true);
}
$('#gStart').onclick=()=>{sfx('click');startGame()};
$('#gShare').onclick=()=>{
  if(!requireAuth('share your score'))return;
  posts.unshift({n:ME().name,t:'Just now',txt:'Quick round of Orb Pop between matches. Come beat it.',score:`${G.score} points in Orb Pop`,likes:0,cm:0});
  renderPosts();closeModal($('#gameModal'));showTab('feed');setNav('feed');toast('Score shared to your feed');
};

/* ---------- Feed ---------- */
function renderStories(){
  $('#stories').innerHTML=`<button class="story" data-story="You"><span class="ring add"><span>${ic('plus')}</span></span>Your story</button>`+
  stories.map(n=>`<button class="story" data-story="${esc(n)}"><span class="ring">${av(n,52)}</span>${esc(n.split(' ')[0])}</button>`).join('');
}
$('#stories').onclick=e=>{const b=e.target.closest('[data-story]');if(!b)return;toast(b.dataset.story==='You'?'Story creator is not part of this preview':`Viewing ${b.dataset.story.split(' ')[0]}'s story`)};
function postHTML(p,i){return `<article class="post glass"><div class="phead">${av(p.n,44)}<div><b>${esc(p.n)}</b><small>${esc(p.t)}</small></div></div><p>${esc(p.txt)}</p>${p.score?`<div class="chip-score">${ic('trophy')}<span>${esc(p.score)}</span></div>`:''}<div class="pact"><button data-like="${i}" class="${p.liked?'liked':''}" aria-pressed="${!!p.liked}" aria-label="Like">${ic('heart')}<span>${p.likes}</span></button><button data-cm="${i}" aria-label="Comments">${ic('chat')}<span>${p.cm}</span></button><button data-sh="${i}">${ic('share')}<span>Share</span></button></div></article>`}
function renderPosts(){$('#posts').innerHTML=posts.map(postHTML).join('')}
$('#posts').onclick=e=>{
  const l=e.target.closest('[data-like]');
  if(l){const i=+l.dataset.like,p=posts[i];p.liked=!p.liked;p.likes+=p.liked?1:-1;renderPosts();if(p.liked){$(`[data-like="${i}"]`).classList.add('burst');sfx('like')}return}
  if(e.target.closest('[data-cm]'))return toast('Comments are not wired up in this preview');
  if(e.target.closest('[data-sh]'))toast('Post shared with your friends');
};
$('#postBtn').onclick=()=>{
  if(!requireAuth('post to the feed'))return;
  const v=$('#postText').value.trim();if(!v)return toast('Write something first');
  posts.unshift({n:ME().name,t:'Just now',txt:v,likes:0,cm:0});$('#postText').value='';renderPosts();sfx('send');toast('Posted');
};
$$('[data-act]').forEach(b=>b.onclick=()=>{
  const a=b.dataset.act,t=$('#postText');
  if(a==='img')toast('Photo upload is not part of this preview');
  if(a==='emoji'){t.value+=EMO[Math.floor(Math.random()*EMO.length)];t.focus()}
  if(a==='score'){if(G.best>0){t.value=`Scored ${G.best} in Orb Pop. Beat me.`;t.focus()}else toast('Play a round first, then share your score')}
});

/* ---------- Chat ---------- */
const conv=()=>convs.find(c=>c.id===cur);
function prev(c){const m=c.msgs[c.msgs.length-1];return m?(m.invite?'Game invite':(m.f==='me'?'You: ':'')+m.t):''}
function renderConvs(){
  $('#convs').innerHTML=convs.map(c=>`<button class="conv ${c.id===cur?'on':''}" data-conv="${c.id}" role="listitem">${av(c.name,42,c.online?'online':'offline')}<span class="ctext"><b>${esc(c.name)}</b><small>${esc(prev(c))}</small></span>${c.unread?`<span class="badge">${c.unread}</span>`:''}</button>`).join('');
}
$('#convs').onclick=e=>{const b=e.target.closest('[data-conv]');if(!b)return;cur=b.dataset.conv;conv().unread=0;$('#emojis').hidden=true;$('#typing').hidden=true;renderConvs();renderChat()};
function msgHTML(m){
  const who=m.s?`<span class="who">${esc(m.s)}</span>`:'';
  const body=m.invite?`<div class="invite"><span class="tag">Game invite</span><b>${esc(m.invite.game)}</b><small>${esc(m.invite.slots)}</small><button class="btn primary small" data-play="${esc(m.invite.game)}">Join my match</button></div>`:`<div class="bub">${esc(m.t)}</div>`;
  return `<div class="msg ${m.f}">${who}${body}<time>${esc(m.m)}</time></div>`;
}
function scrollMsgs(){const m=$('#msgs');m.scrollTop=m.scrollHeight}
function renderChat(){
  const c=conv();
  $('#chead').innerHTML=`${av(c.name,40,c.online?'online':'offline')}<div><b>${esc(c.name)}</b><small style="color:${c.online?'var(--mint)':'var(--faint)'}">${c.group?'3 members online':c.online?'Online':'Offline'}</small></div>`;
  $('#msgList').innerHTML=c.msgs.map(msgHTML).join('');scrollMsgs();
}
function send(){
  const i=$('#msgIn'),v=i.value.trim();if(!v)return;if(!requireAuth('send messages'))return;const c=conv();
  c.msgs.push({f:'me',t:v,m:nowT()});sfx('send');i.value='';$('#emojis').hidden=true;renderChat();renderConvs();
  $('#typing').hidden=false;scrollMsgs();
  setTimeout(()=>{
    $('#typing').hidden=true;
    const r=c.rep[Math.floor(Math.random()*c.rep.length)];
    const m={f:'them',t:r,m:nowT()};if(c.group)m.s=c.who[Math.floor(Math.random()*c.who.length)];
    sfx('recv');c.msgs.push(m);if(c.id!==cur)c.unread++;else renderChat();renderConvs();
  },1300);
}
$('#sendBtn').onclick=send;
$('#msgIn').onkeydown=e=>{if(e.key==='Enter')send()};
$('#gifBtn').onclick=()=>toast('Image and GIF sharing are not part of this preview');
$('#emojiBtn').onclick=()=>{const p=$('#emojis');p.hidden=!p.hidden};
$('#emojis').innerHTML=EMO.map(e=>`<button type="button" aria-label="Insert ${e}">${e}</button>`).join('');
$('#emojis').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=$('#msgIn');i.value+=b.textContent;i.focus()};

/* ---------- Right rail ---------- */
function renderRail(){
  const on=friends.filter(f=>f[1]==='online').length;$('#onCount').textContent=on+' online';
  $('#friends').innerHTML=friends.map(f=>`<div class="rowi">${av(f[0],38,f[1])}<div class="nm"><b>${esc(f[0])}</b><small>${esc(f[2])}</small></div>${f[1]==='online'?`<button class="btn small" data-inv="${esc(f[0])}">Invite</button>`:''}</div>`).join('');
  $('#trending').innerHTML=trending.map((t,i)=>`<button class="rowi trend" data-play="${esc(t[0])}"><span class="num">${i+1}</span><div class="nm"><b>${esc(t[0])}</b><small>${t[1]} players</small></div><span class="up">${t[2]}</span></button>`).join('');
  renderTours();
}
function renderTours(){
  $('#tours').innerHTML=tours.map((t,i)=>`<div class="tour"><b>${esc(t.n)}</b><div class="top2"><span>${esc(t.g)}</span><span>${esc(t.prize)}</span></div><div class="bar"><i style="width:${t.f/t.m*100}%"></i></div><div class="top2"><span>${t.f} of ${t.m} entered</span></div><button class="btn small ${t.j?'':'hot'}" data-tour="${i}">${t.j?'Joined':'Join'}</button></div>`).join('');
}
$('#friends').onclick=e=>{const b=e.target.closest('[data-inv]');if(b){if(!requireAuth('invite friends'))return;b.textContent='Sent';toast(`Invite sent to ${b.dataset.inv.split(' ')[0]}`)}};
$('#tours').onclick=e=>{const b=e.target.closest('[data-tour]');if(!b)return;if(!requireAuth('join tournaments'))return;const t=tours[+b.dataset.tour];t.j=!t.j;t.f+=t.j?1:-1;renderTours();toast(t.j?`You joined ${t.n}`:`You left ${t.n}`)};

/* ---------- Audio: generated music and sound effects (Web Audio, no audio files) ---------- */
const AE={ctx:null,master:null,an:null,noise:null,bus:null,playing:false,idx:0,vol:65,sfxOn:true,step:0,next:0,timer:null};
const hz=m=>440*Math.pow(2,(m-69)/12);
const masterGain=()=>Math.pow(AE.vol/100,2)*.9;
function ensureCtx(){
  if(AE.ctx){if(AE.ctx.state==='suspended')AE.ctx.resume().catch(()=>{});return AE.ctx}
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
  let c;try{c=new C()}catch(e){return null}
  AE.ctx=c;AE.master=c.createGain();AE.master.gain.value=masterGain();
  const comp=c.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=4;comp.attack.value=.01;comp.release.value=.25;
  AE.an=c.createAnalyser();AE.an.fftSize=128;AE.an.smoothingTimeConstant=.8;
  AE.master.connect(comp);comp.connect(AE.an);AE.an.connect(c.destination);
  const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AE.noise=nb;
  if(c.state==='suspended')c.resume().catch(()=>{});
  return c;
}
/* One bus per playback session, so stopping or switching tracks silences everything cleanly */
function newBus(bpm){
  const c=AE.ctx,g=c.createGain(),d=c.createDelay(1),fb=c.createGain(),lp=c.createBiquadFilter(),wet=c.createGain();
  g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(1,c.currentTime+.9);g.connect(AE.master);
  d.delayTime.value=Math.min(.9,60/bpm*.75);fb.gain.value=.38;lp.type='lowpass';lp.frequency.value=2200;wet.gain.value=.45;
  d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(wet);wet.connect(g);
  return {g,d};
}
function dropBus(b){
  if(!b||!AE.ctx)return;const c=AE.ctx;
  b.g.gain.cancelScheduledValues(c.currentTime);b.g.gain.setValueAtTime(b.g.gain.value,c.currentTime);b.g.gain.linearRampToValueAtTime(0,c.currentTime+.4);
  setTimeout(()=>{try{b.g.disconnect()}catch(e){}},900);
}
function voice(f,t,dur,o={}){
  const c=AE.ctx,osc=c.createOscillator(),g=c.createGain(),v=o.vol??.1,a=o.a??.01,r=o.r??.2;
  osc.type=o.type||'sine';osc.frequency.value=f;if(o.detune)osc.detune.value=o.detune;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);
  if(o.pluck)g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  else{g.gain.setValueAtTime(v,t+Math.max(a,dur-r));g.gain.linearRampToValueAtTime(.0001,t+dur)}
  let node=osc;
  if(o.lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;if(o.lpEnv){fl.frequency.setValueAtTime(o.lp*o.lpEnv,t);fl.frequency.exponentialRampToValueAtTime(o.lp,t+.25)}osc.connect(fl);node=fl}
  node.connect(g);g.connect(AE.bus.g);
  if(o.send){const sg=c.createGain();sg.gain.value=o.send;g.connect(sg);sg.connect(AE.bus.d)}
  osc.start(t);osc.stop(t+dur+.05);
}
function kick(t,v=.5){const c=AE.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.connect(g);g.connect(AE.bus.g);o.start(t);o.stop(t+.3)}
function noiseHit(t,o={}){const c=AE.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),v=o.v??.2,d=o.dur??.1;s.buffer=AE.noise;f.type=o.type||'highpass';f.frequency.value=o.hp??6000;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(AE.bus.g);s.start(t,Math.random()*.5);s.stop(t+d+.02)}

/* Each track renders one 16th-note step at a time: play(step, startTime, sixteenthLength) */
const TRACKS=[
 {name:'Aurora Drift',genre:'Ambient',bpm:72,tags:'chill relax ambient sleep focus',c1:'#22d3ee',c2:'#6d28d9',
  prog:[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,64]],
  play(s,t,q){const bar=s>>4,b=s&15,ch=this.prog[bar%4];
   if(b===0){ch.forEach((n,i)=>voice(hz(n),t,16*q,{type:'sine',vol:.05,a:2,r:2.5,send:.3,detune:i*3}));voice(hz(ch[0]-12),t,16*q,{type:'sine',vol:.11,a:.8,r:2})}
   if(b%2===0&&((s>>1)%7!==3)){const arp=[0,2,1,3,2,3,1,0];voice(hz(ch[arp[(s>>1)%8]]+12),t,q*6,{type:'triangle',vol:.05,pluck:true,send:.7,a:.005})}
   if(b===8&&bar%2===1)voice(hz(ch[3]+24),t,q*10,{type:'sine',vol:.035,pluck:true,send:.9})}},
 {name:'Neon Highway',genre:'Synthwave',bpm:104,tags:'gaming party driving retro energy',c1:'#ff4fd8',c2:'#2563eb',
  prog:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],roots:[45,41,48,43],
  play(s,t,q){const bar=s>>4,b=s&15,ch=this.prog[bar%4],root=this.roots[bar%4];
   if(b%4===0)kick(t,.55);
   if(b===4||b===12)noiseHit(t,{v:.3,dur:.2,hp:1500});
   if(b%4===2)noiseHit(t,{v:.07,dur:.05,hp:8000});
   if(b%2===0){const off=[0,0,12,0,0,12,7,0][b/2];voice(hz(root+off),t,q*1.8,{type:'sawtooth',vol:.09,a:.005,r:.05,lp:700,lpEnv:3})}
   if(b===0)ch.forEach((n,i)=>voice(hz(n+12),t,16*q,{type:'sawtooth',vol:.028,a:.3,r:.6,lp:1600,detune:(i-1)*8}));
   if(b%2===0)voice(hz(ch[[0,1,2,1][(b/2)%4]]+24),t,q*2,{type:'square',vol:.03,pluck:true,lp:3000,send:.5})}},
 {name:'Pixel Chill',genre:'Lo-fi',bpm:76,tags:'chill lofi study focus relax',c1:'#ffc857',c2:'#f43f5e',
  prog:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],
  mel:[[2,3,2,1,0],[3,4,3,2,1],[1,2,1,0,1],[2,4,3,2,0]],scale:[72,74,76,79,81,84],
  play(s,t0,q){const bar=s>>4,b=s&15,ch=this.prog[bar%4],t=t0+(b%2?q*.3:0);
   if(b===0||b===10)kick(t,.4);
   if(b===4||b===12)noiseHit(t,{v:.2,dur:.14,hp:1200,type:'bandpass'});
   if(b%2===0)noiseHit(t,{v:.045,dur:.04,hp:7000});
   if(b===0){ch.forEach((n,i)=>voice(hz(n),t,10*q,{type:'triangle',vol:.06,a:.02,r:1.2,lp:1800,detune:i%2?7:-7}));voice(hz(ch[0]-12),t,8*q,{type:'sine',vol:.14,a:.02,r:.5})}
   if(b===6)ch.forEach((n,i)=>voice(hz(n),t,4*q,{type:'triangle',vol:.04,a:.02,r:.5,lp:1500,detune:i%2?7:-7}));
   const k=[2,5,8,11,14].indexOf(b);if(k>=0)voice(hz(this.scale[this.mel[bar%4][k]]),t,q*3,{type:'sine',vol:.05,pluck:true,send:.5});
   if(Math.random()<.25)noiseHit(t+Math.random()*q,{v:.02,dur:.012,hp:5000})}},
 {name:'Arcade Rush',genre:'Chiptune',bpm:132,tags:'gaming party retro chiptune energy',c1:'#4ade80',c2:'#7c3aed',
  prog:[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],roots:[48,43,45,41],lead:[[0,2,4,2],[3,2,1,0],[4,3,2,1],[0,1,2,4]],
  play(s,t,q){const bar=s>>4,b=s&15,ch=this.prog[bar%4],root=this.roots[bar%4];
   if(b%4===0)kick(t,.45);
   if(b===4||b===12)noiseHit(t,{v:.22,dur:.09,hp:2500});
   if(b%2===0)noiseHit(t,{v:.045,dur:.03,hp:9000});
   if(b%2===0)voice(hz(root+(b%4===2?12:0)),t,q*1.7,{type:'square',vol:.05,pluck:true,a:.003,lp:900});
   voice(hz(ch[[0,1,2,1][b%4]]+24),t,q*.9,{type:'square',vol:.026,pluck:true,a:.002,send:.25});
   const li=[0,4,8,12].indexOf(b);if(li>=0)voice(hz(ch[0]+36+[0,2,4,7,9][this.lead[bar%4][li]]),t,q*3,{type:'square',vol:.03,a:.004,r:.08,send:.4})}},
 {name:'Midnight Rain',genre:'Jazz',bpm:68,tags:'chill jazz study relax sleep focus',c1:'#60a5fa',c2:'#1e1b4b',
  prog:[[50,53,57,60],[55,59,62,65],[48,52,55,59],[57,61,64,67]],roots:[38,43,36,45],mel:[[3,2,1,2],[2,3,2,1],[1,2,3,2],[3,1,2,0]],
  play(s,t0,q){const bar=s>>4,b=s&15,ch=this.prog[bar%4],t=t0+(b%2?q*.3:0);
   if(b===0)ch.forEach((n,i)=>voice(hz(n),t,7*q,{type:'triangle',vol:.05,a:.01,r:1,lp:1700,detune:i%2?5:-5}));
   if(b===7||b===11)ch.forEach(n=>voice(hz(n),t,3*q,{type:'triangle',vol:.03,a:.01,r:.3,lp:1500}));
   if(b%4===0)voice(hz(this.roots[bar%4]+[0,7,5,10][b/4]),t,q*3.5,{type:'sine',vol:.13,pluck:true,a:.01});
   if(b===0||b===6||b===8||b===14)noiseHit(t,{v:.05,dur:.1,hp:6000,type:'bandpass'});
   if(b===4||b===12)noiseHit(t,{v:.05,dur:.12,hp:2500,type:'bandpass'});
   const k=[2,6,9,13].indexOf(b);if(k>=0)voice(hz(ch[this.mel[bar%4][k]]+12),t,q*3,{type:'triangle',vol:.05,pluck:true,send:.5})}},
 {name:'Velvet House',genre:'Deep house',bpm:118,tags:'party focus chill house energy',c1:'#f472b6',c2:'#0e7490',
  prog:[[48,51,55,58],[56,60,63,67],[58,62,65],[55,58,62,65]],roots:[36,32,34,31],
  play(s,t,q){const bar=s>>4,b=s&15,ch=this.prog[bar%4],root=this.roots[bar%4];
   if(b%4===0)kick(t,.5);
   if(b%4===2)noiseHit(t,{v:.07,dur:.12,hp:7000});
   if(b===4||b===12)noiseHit(t,{v:.12,dur:.1,hp:1800,type:'bandpass'});
   if(b%4===2)voice(hz(root+12),t,q*3,{type:'sine',vol:.13,a:.01,r:.1});
   if(b===3||b===6||b===10||b===14)ch.forEach(n=>voice(hz(n+12),t,q*1.6,{type:'triangle',vol:.026,a:.005,r:.1,lp:1500,send:.6}))}},
 {name:'Cosmic Dream',genre:'Space ambient',bpm:58,tags:'sleep relax ambient space chill',c1:'#a78bfa',c2:'#0f172a',
  prog:[[52,55,59,62,66],[48,52,55,59,64],[55,59,62,66,69],[50,54,57,59,64]],
  play(s,t,q){const bar=s>>4,b=s&15,ch=this.prog[(bar>>1)%4];
   if(b===0&&bar%2===0){ch.forEach((n,i)=>voice(hz(n),t,32*q,{type:'sine',vol:.04,a:3,r:4,send:.35,detune:(i-2)*4}));voice(hz(ch[0]-24),t,32*q,{type:'sine',vol:.1,a:2.5,r:3.5})}
   if(b%4===0&&((s*5)%9<3))voice(hz(ch[(s>>2)%ch.length]+24),t,q*12,{type:'sine',vol:.03,pluck:true,send:.9,a:.01})}},
 {name:'Boss Battle',genre:'Epic action',bpm:144,tags:'gaming epic energy action',c1:'#ef4444',c2:'#4c1d95',
  prog:[[52,55,59],[48,52,55],[55,59,62],[50,54,57]],roots:[40,36,43,38],lead:[[4,3,2,0],[3,2,0,2],[2,3,4,3],[3,2,1,0]],
  play(s,t,q){const bar=s>>4,b=s&15,ch=this.prog[bar%4],root=this.roots[bar%4];
   if(b%4===0||b===14)kick(t,.5);
   if(b===4||b===12){noiseHit(t,{v:.3,dur:.16,hp:1600});voice(180,t,.1,{type:'triangle',vol:.1,pluck:true})}
   noiseHit(t,{v:b%4===0?.06:.035,dur:.03,hp:8500});
   voice(hz(root),t,q*.9,{type:'sawtooth',vol:.05,pluck:true,a:.003,lp:600,lpEnv:3});
   if(b===0||b===6||b===10)[ch[0],ch[0]+7].forEach(n=>voice(hz(n),t,q*2,{type:'sawtooth',vol:.028,a:.005,r:.1,lp:2200}));
   if(b===0)ch.forEach((n,i)=>voice(hz(n+12),t,16*q,{type:'sawtooth',vol:.016,a:.4,r:.6,lp:1200,detune:(i-1)*9}));
   const li=[0,4,8,12].indexOf(b);if(li>=0)voice(hz(ch[0]+24+[0,3,5,7,10][this.lead[bar%4][li]]),t,q*3.5,{type:'sawtooth',vol:.035,a:.004,r:.1,lp:3200,send:.35});
   if(b===0&&bar%8===0)noiseHit(t,{v:.12,dur:1.2,hp:5000})}}
];
function tick(){
  if(!AE.playing||!AE.bus)return;
  const c=AE.ctx,T=TRACKS[AE.idx],q=60/T.bpm/4;
  while(AE.next<c.currentTime+1.2){T.play(AE.step,AE.next,q);AE.next+=q;AE.step++}
}
function startMusic(){
  const c=ensureCtx();if(!c){toast('Audio is not supported in this browser');return}
  if(TRACKS[AE.idx].url){dropBus(AE.bus);AE.bus=null;clearInterval(AE.timer);playFile(TRACKS[AE.idx],c);return}
  stopFile();
  dropBus(AE.bus);AE.bus=newBus(TRACKS[AE.idx].bpm);
  AE.playing=true;AE.step=0;AE.next=c.currentTime+.1;
  clearInterval(AE.timer);AE.timer=setInterval(tick,100);tick();renderMusic();kickViz();
}
function stopMusic(){AE.playing=false;stopFile();dropBus(AE.bus);AE.bus=null;clearInterval(AE.timer);renderMusic();kickViz()}
function toggleMusic(){AE.playing?stopMusic():startMusic()}
function stepTrack(d){
  const v=visibleIdx(),list=v.length?v:TRACKS.map((t,i)=>i);let p=list.indexOf(AE.idx);
  p=p<0?(d>0?0:list.length-1):(p+d+list.length)%list.length;AE.idx=list[p];
  if(AE.playing)startMusic();else renderMusic();
}
function setVol(v){AE.vol=v;if(AE.master)AE.master.gain.setTargetAtTime(masterGain(),AE.ctx.currentTime,.03);savePrefs()}

function sfx(kind){
  if(!AE.sfxOn)return;
  if(!AE.ctx&&!(navigator.userActivation&&navigator.userActivation.hasBeenActive))return;
  const c=ensureCtx();if(!c)return;const t0=c.currentTime;
  const tone=(f,d,o={})=>{const at=t0+(o.at||0),os=c.createOscillator(),g=c.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,at);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,at+d);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(o.v||.16,at+.01);g.gain.exponentialRampToValueAtTime(.0001,at+d);os.connect(g);g.connect(AE.master);os.start(at);os.stop(at+d+.03)};
  switch(kind){
   case 'pop':tone(520,.14,{to:1100,type:'triangle',v:.2});break;
   case 'click':tone(880,.05,{v:.07});break;
   case 'tab':tone(520,.06,{v:.07,type:'triangle'});break;
   case 'open':tone(380,.16,{to:760,v:.08,type:'triangle'});break;
   case 'send':tone(620,.08,{v:.1});tone(930,.1,{v:.1,at:.07});break;
   case 'recv':tone(820,.09,{v:.1});tone(620,.12,{v:.1,at:.08});break;
   case 'like':tone(700,.16,{to:1500,v:.12,type:'triangle'});break;
   case 'win':[523,659,784,1047].forEach((f,i)=>tone(f,.22,{at:i*.09,v:.12,type:'triangle'}));break;
  }
}

/* ---------- Music player UI ---------- */
function savePrefs(){try{localStorage.setItem('playhub-audio',JSON.stringify({vol:AE.vol,idx:AE.idx,sfx:AE.sfxOn}))}catch(e){}}
function loadPrefs(){try{const p=JSON.parse(localStorage.getItem('playhub-audio')||'{}');if(typeof p.vol==='number')AE.vol=Math.max(0,Math.min(100,p.vol));if(Number.isInteger(p.idx)&&TRACKS[p.idx])AE.idx=p.idx;if(typeof p.sfx==='boolean')AE.sfxOn=p.sfx}catch(e){}}
function renderMusic(){
  const T=TRACKS[AE.idx],mb=$('#musicBtn');
  mb.classList.toggle('playing',AE.playing);
  mb.setAttribute('aria-label',AE.playing?'Music player, playing':'Music player');
  $('#playBtn').innerHTML=ic(AE.playing?'pause':'play');
  $('#playBtn').setAttribute('aria-label',AE.playing?'Pause music':'Play music');
  $('#npState').textContent=AE.playing?'Now playing':'Paused';
  $('#trkName').textContent=T.name;$('#trkMeta').textContent=T.url?'Your music'+(T.dur?', '+fmtT(T.dur):''):T.genre+', '+T.bpm+' BPM';$('#seekRow').hidden=!T.url;
  const art=$('#art');art.style.setProperty('--c1',T.c1);art.style.setProperty('--c2',T.c2);
  renderTracks();
  savePrefs();
}
let musicQ='',musicMood='All';
const MOODS=['All','Chill','Focus','Gaming','Party','Sleep','Yours'];
function matchTrack(t){
  const q=musicQ.trim().toLowerCase(),hay=(t.name+' '+t.genre+' '+t.tags).toLowerCase();
  const okQ=!q||q.split(/\s+/).every(w=>hay.includes(w)),okM=musicMood==='All'||t.tags.includes(musicMood.toLowerCase());
  return okQ&&okM;
}
const visibleIdx=()=>TRACKS.map((t,i)=>i).filter(i=>matchTrack(TRACKS[i]));
function renderMoods(){$('#moods').innerHTML=MOODS.map(m=>`<button class="chip ${m===musicMood?'on':''}" data-mood="${m}" aria-pressed="${m===musicMood}">${m}</button>`).join('')}
function renderTracks(){
  const v=visibleIdx();
  $('#tracks').innerHTML=v.length?v.map(i=>{const t=TRACKS[i];const row=`<button class="tk ${i===AE.idx?'on':''}" data-trk="${i}" aria-pressed="${i===AE.idx}"><span class="sw" style="--c1:${t.c1};--c2:${t.c2}"></span><span class="tt"><b>${esc(t.name)}</b><small>${esc(t.genre)}</small></span><span class="bpm">${t.url?(t.dur?fmtT(t.dur):'Yours'):t.bpm+' BPM'}</span></button>`;return t.url?`<div class="tkw">${row}<button class="rm" data-rm="${i}" aria-label="Remove ${esc(t.name)}">${ic('x')}</button></div>`:row}).join(''):'<p class="none">No tracks match that search. Try chill, focus or gaming, or search online above, or add your own songs.</p>';
}
$('#mq').oninput=e=>{musicQ=e.target.value;renderTracks();renderOnline()};
function renderOnline(){
  const q=encodeURIComponent(musicQ.trim()),on=$('#online');on.hidden=!musicQ.trim();
  $('#lnkYt').href='https://music.youtube.com/search?q='+q;$('#lnkSp').href='https://open.spotify.com/search/'+q;$('#lnkSc').href='https://soundcloud.com/search?q='+q;
}
/* ---- Your own music: local audio files ---- */
const fmtT=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const mineAudio=new Audio();mineAudio.preload='metadata';
function ensureEl(c){if(AE.src)return;try{AE.src=c.createMediaElementSource(mineAudio);AE.src.connect(AE.master)}catch(e){}}
function playFile(T,c){
  ensureEl(c);AE.playing=true;
  if(mineAudio.dataset.u!==T.url){mineAudio.src=T.url;mineAudio.dataset.u=T.url}
  else mineAudio.currentTime=0;
  mineAudio.play().then(()=>{},()=>{AE.playing=false;renderMusic();toast('This file could not be played in your browser')});
  renderMusic();kickViz();
}
function stopFile(){try{mineAudio.pause()}catch(e){}}
mineAudio.onended=()=>{stepTrack(1)};
mineAudio.onerror=()=>{if(mineAudio.dataset.u){AE.playing=false;renderMusic();toast('This file could not be played. Try an MP3, M4A or WAV file.')}};
mineAudio.onloadedmetadata=()=>{const T=TRACKS[AE.idx];if(T&&T.url===mineAudio.dataset.u&&isFinite(mineAudio.duration)){T.dur=mineAudio.duration;renderMusic()}};
mineAudio.ontimeupdate=()=>{const d=mineAudio.duration;if(!isFinite(d)||!d)return;if(!seeking)$('#seek').value=Math.round(mineAudio.currentTime/d*1000);$('#tCur').textContent=fmtT(mineAudio.currentTime);$('#tDur').textContent=fmtT(d)};
let seeking=false;
$('#seek').oninput=e=>{seeking=true;const d=mineAudio.duration;if(isFinite(d))$('#tCur').textContent=fmtT(+e.target.value/1000*d)};
$('#seek').onchange=e=>{const d=mineAudio.duration;if(isFinite(d))mineAudio.currentTime=+e.target.value/1000*d;seeking=false};
function addFiles(files){
  const list=[...files].filter(f=>/^audio\//.test(f.type)||/\.(mp3|m4a|wav|ogg|oga|flac|aac|opus|weba)$/i.test(f.name));
  if(!list.length){toast('Pick audio files such as MP3, M4A or WAV');return}
  const room=40-TRACKS.filter(t=>t.url).length;if(room<=0){toast('You can add up to 40 songs');return}
  const first=TRACKS.length;
  list.slice(0,room).forEach(f=>{
    const name=f.name.replace(/\.[^.]+$/,'').replace(/[_]+/g,' ').trim()||'Untitled';const h=hue(name);
    TRACKS.push({name,genre:'Your music',bpm:0,tags:'yours mine local '+name.toLowerCase(),c1:`hsl(${h} 80% 60%)`,c2:`hsl(${(h+60)%360} 70% 35%)`,url:URL.createObjectURL(f)});
  });
  toast((list.length>room?room:list.length)+' song'+(list.length===1?'':'s')+' added');sfx('like');
  $('#clearMine').hidden=false;musicQ='';$('#mq').value='';renderOnline();musicMood='Yours';renderMoods();AE.idx=first;startMusic();
}
$('#addMine').onclick=()=>$('#mineFile').click();
$('#mineFile').onchange=e=>{addFiles(e.target.files);e.target.value=''};
function removeMine(i){
  const t=TRACKS[i];if(!t||!t.url)return;const cur=AE.idx===i;
  if(cur){stopMusic();mineAudio.removeAttribute('src');delete mineAudio.dataset.u}
  URL.revokeObjectURL(t.url);TRACKS.splice(i,1);
  if(AE.idx>i)AE.idx--;else if(cur)AE.idx=0;
  if(!TRACKS.some(x=>x.url)){$('#clearMine').hidden=true;if(musicMood==='Yours'){musicMood='All';renderMoods()}}
  renderMusic();
}
$('#clearMine').onclick=()=>{for(let i=TRACKS.length-1;i>=0;i--)if(TRACKS[i].url)removeMine(i);toast('Your songs were removed')};
['dragover','dragleave','drop'].forEach(ev=>$('#musicPop').addEventListener(ev,e=>{
  if(!e.dataTransfer||![...(e.dataTransfer.types||[])].includes('Files'))return;e.preventDefault();
  $('#musicPop').classList.toggle('dropping',ev==='dragover');if(ev==='drop')addFiles(e.dataTransfer.files)}));
$('#mq').onkeydown=e=>{if(e.key==='Enter'){const v=visibleIdx();if(v.length){AE.idx=v[0];startMusic()}}};
$('#moods').onclick=e=>{const b=e.target.closest('[data-mood]');if(!b)return;musicMood=b.dataset.mood;sfx('click');renderMoods();renderTracks()};
const vz=$('#viz'),vx=vz.getContext('2d');let vraf=0;
function drawViz(){
  vraf=0;if($('#musicPop').hidden)return;
  const w=vz.width,h=vz.height,n=36,bw=w/n;vx.clearRect(0,0,w,h);
  const data=new Uint8Array(AE.an?AE.an.frequencyBinCount:64);if(AE.an&&AE.playing)AE.an.getByteFrequencyData(data);
  const gr=vx.createLinearGradient(0,h,0,0);gr.addColorStop(0,'#8b5cf6');gr.addColorStop(1,'#22d3ee');vx.fillStyle=gr;
  for(let i=0;i<n;i++){const v=data[Math.min(data.length-1,Math.floor(i*data.length*.75/n))]/255,bh=Math.max(4,v*h*.95);vx.beginPath();if(vx.roundRect)vx.roundRect(i*bw+2,h-bh,bw-4,bh,3);else vx.rect(i*bw+2,h-bh,bw-4,bh);vx.fill()}
  if(AE.playing&&!reduce)vraf=requestAnimationFrame(drawViz);
}
function kickViz(){if(!vraf&&!$('#musicPop').hidden)vraf=requestAnimationFrame(drawViz)}
$('#playBtn').onclick=toggleMusic;
$('#prevBtn').onclick=()=>stepTrack(-1);
$('#nextBtn').onclick=()=>stepTrack(1);
$('#tracks').onclick=e=>{const r=e.target.closest('[data-rm]');if(r){removeMine(+r.dataset.rm);return}const b=e.target.closest('[data-trk]');if(!b)return;const i=+b.dataset.trk;if(i===AE.idx&&AE.playing)return;AE.idx=i;startMusic()};
$('#vol').oninput=e=>setVol(+e.target.value);
$('#sfxToggle').onchange=e=>{AE.sfxOn=e.target.checked;savePrefs();if(AE.sfxOn)sfx('click')};
document.addEventListener('keydown',e=>{
  if(e.key.toLowerCase()!=='m'||e.ctrlKey||e.metaKey||e.altKey)return;
  const tg=(document.activeElement&&document.activeElement.tagName)||'';if(/INPUT|TEXTAREA/.test(tg))return;
  toggleMusic();
});

/* ---------- Notifications ---------- */
const notifs=[
 {n:'Mika Reyes',t:'invited you to a Neon Drift rematch',w:'2 min ago',u:true},
 {n:'Luna Park',t:'liked your post about Orbit Squad',w:'1 hour ago',u:true},
 {n:'Weekend Drift Cup',t:'starts in 3 hours. Your slot is confirmed.',w:'Today',u:true},
 {n:'Dex Aurelio',t:'sent you a friend request',w:'Yesterday',u:false}
];
function renderNotifs(){
  const u=notifs.filter(n=>n.u).length,pip=$('#pip');pip.textContent=u;pip.hidden=!u;
  $('#bell').setAttribute('aria-label',u?`Notifications, ${u} unread`:'Notifications');
  $('#notifList').innerHTML=notifs.map(n=>`<div class="nitem ${n.u?'unread':''}">${av(n.n,36)}<div class="nt"><b>${esc(n.n)}</b> ${esc(n.t)}<br><small>${esc(n.w)}</small></div>${n.u?'<i class="ndot"></i>':''}</div>`).join('');
}
function closePops(){$$('.pop').forEach(p=>p.hidden=true);$('#musicBtn').setAttribute('aria-expanded','false');$('#bell').setAttribute('aria-expanded','false')}
function togglePop(id){
  const el=$('#'+id),open=el.hidden;closePops();
  if(open){el.hidden=false;$(id==='musicPop'?'#musicBtn':'#bell').setAttribute('aria-expanded','true');sfx('click');if(id==='musicPop')kickViz()}
}
$('#musicBtn').onclick=()=>togglePop('musicPop');
$('#bell').onclick=()=>togglePop('notifPop');
$('#markRead').onclick=()=>{notifs.forEach(n=>n.u=false);renderNotifs()};
document.addEventListener('click',e=>{if(!e.target.closest('.pop,#musicBtn,#bell'))closePops()});

/* ---------- Accounts ----------
   REAL ACCOUNTS: paste your Firebase web app settings into FIREBASE_CONFIG below (steps are in SETUP.md).
   Example:  const FIREBASE_CONFIG={apiKey:"AIza...",authDomain:"your-project.firebaseapp.com",projectId:"your-project",appId:"1:123:web:abc"};
   While it is null the page runs in DEMO mode: sample Google and Facebook accounts, nothing leaves this browser. */
const FIREBASE_CONFIG=null;
const FB_VERSION='10.12.5';
let MODE=FIREBASE_CONFIG?'loading':'demo';   /* demo | loading | real | down */
let fbAuth=null,welcomeMsg=null;
let user=null,authBusy=false,socialTimer=0;
const ME=()=>user||{name:'Guest'};
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const slug=n=>(n.toLowerCase().replace(/[^a-z0-9]+/g,'.').replace(/^\.+|\.+$/g,'')||'player');
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const titleCase=t=>t.replace(/[._-]+/g,' ').trim().split(/\s+/).filter(Boolean).map(cap).join(' ')||'Player';
function getAccounts(){try{return JSON.parse(localStorage.getItem('playhub-accounts')||'{}')}catch(e){return {}}}
function saveAccount(email,name){try{const a=getAccounts();a[email.toLowerCase()]=name;localStorage.setItem('playhub-accounts',JSON.stringify(a))}catch(e){}}
function setUser(u,remember){
  user=u;
  try{if(MODE==='demo'){if(u&&remember)localStorage.setItem('playhub-user',JSON.stringify(u));else localStorage.removeItem('playhub-user')}}catch(e){}
  renderAuth();
}
function renderAuth(){
  const n=ME().name,signed=!!user;
  $('#meBtn').hidden=!signed;
  document.body.classList.toggle('locked',!signed);$('#authScreen').hidden=signed;if(!signed)showAuth('in');
  $('#meBtn').innerHTML=av(n,42,'online');
  $('#sideAv').innerHTML=av(n,38,signed?'online':'offline');
  $('#sideName').textContent=n;
  $('#sideSub').textContent=signed?(user.provider==='email'?'Online':'Online via '+cap(user.provider)):'Sign in to save progress';
  $('#postAv').innerHTML=av(n,44);
  $('#postText').placeholder=signed?'What did you play today?':'Sign in to post to the feed';
  $('#profAv').innerHTML=av(n,64,'online');$('#profName').textContent=n;$('#profHandle').textContent='@'+slug(n);
  $('#profProv').textContent=signed?(user.provider==='email'?'Email account'+(MODE==='real'?(user.verified?', verified':', not verified'):''):cap(user.provider)+(MODE==='demo'?' demo account':' account')):'';
  $('#resendBtn').hidden=!(MODE==='real'&&signed&&user.provider==='email'&&!user.verified);
}
function requireAuth(reason){if(user)return true;toast('Sign in to '+reason);openAuth('in');return false}
function clearErrs(){['inErr','upErr'].forEach(id=>$('#'+id).textContent='');$$('#authScreen [aria-invalid]').forEach(i=>i.removeAttribute('aria-invalid'))}
function fail(errId,sel,msg){clearErrs();$('#'+errId).textContent=msg;const f=$(sel);f.setAttribute('aria-invalid','true');f.focus();return false}
const AUTH_MSG={
 'auth/email-already-in-use':'That email already has an account. Try signing in instead.',
 'auth/invalid-credential':'The email or password is incorrect.',
 'auth/wrong-password':'The email or password is incorrect.',
 'auth/user-not-found':'The email or password is incorrect.',
 'auth/invalid-email':'Enter a valid email address, like name@example.com.',
 'auth/weak-password':'Choose a stronger password with at least 6 characters.',
 'auth/too-many-requests':'Too many attempts. Wait a few minutes and try again.',
 'auth/network-request-failed':'Network problem. Check your connection and try again.',
 'auth/popup-blocked':'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.',
 'auth/unauthorized-domain':'This website address is not authorized in your Firebase project yet. Add it under Authentication, Settings, Authorized domains.',
 'auth/operation-not-allowed':'This sign-in method is not turned on in your Firebase project yet.',
 'auth/account-exists-with-different-credential':'An account with this email already exists with a different sign-in method. Sign in with that method instead.',
 'auth/user-disabled':'This account has been disabled.',
 'auth/internal-error':'The sign-in service had a problem. Please try again.'
};
function authErr(err){
  const code=(err&&err.code)||'';
  if(code==='auth/popup-closed-by-user'||code==='auth/cancelled-popup-request')return;
  const id=$('#formIn').hidden?'upErr':'inErr';clearErrs();
  $('#'+id).textContent=AUTH_MSG[code]||'Something went wrong. Please try again.';
}
function serviceReady(){
  if(MODE==='real')return true;
  const id=$('#formIn').hidden?'upErr':'inErr';clearErrs();
  $('#'+id).textContent=MODE==='loading'?'Connecting to the sign-in service. Try again in a moment.':'The sign-in service could not be reached. Check your connection and your Firebase settings.';
  return false;
}
function setBusy(formId,b){const btn=$('#'+formId+' [type=submit]');if(btn)btn.disabled=b}
function resetSocial(){$$('[data-social]').forEach(b=>{if(b._html){b.innerHTML=b._html;b._html=null}b.disabled=false})}
function cancelSocial(){clearTimeout(socialTimer);authBusy=false;resetSocial()}
function authMode(m){
  $$('[data-auth]').forEach(b=>{const on=b.dataset.auth===m;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  $('#formIn').hidden=m!=='in';$('#formUp').hidden=m!=='up';
  $('#authTitle').textContent=m==='in'?'Welcome back':'Create your account';
  clearErrs();
}
function showAuth(mode){
  closePops();cancelSocial();
  ['inEmail','inPass','upName','upEmail','upPass','upPass2'].forEach(id=>{const i=$('#'+id);i.value='';if(id.includes('Pass'))i.type='password'});
  $$('[data-pw]').forEach(b=>{b.textContent='Show';b.setAttribute('aria-label','Show password')});
  $('#upTerms').checked=false;$('#strength').dataset.s=0;$('#strLbl').textContent='Use 8+ characters with a number';
  authMode(mode||'in');
}
function openAuth(mode){showAuth(mode)}
function finishAuth(u,remember,msg){
  if(msg===undefined&&u.provider==='email')msg='Welcome back, '+u.name.split(' ')[0];
  setUser(u,remember);scrollTo(0,0);sfx('like');
  toast(msg||('Welcome back, '+u.name.split(' ')[0]));
}
$$('[data-auth]').forEach(b=>b.onclick=()=>{authMode(b.dataset.auth);const f=$(b.dataset.auth==='up'?'#upName':'#inEmail');if(f)f.focus()});
$('#authScreen').addEventListener('input',e=>{if(e.target.matches('input')){e.target.removeAttribute('aria-invalid');$('#inErr').textContent='';$('#upErr').textContent=''}});
$$('[data-pw]').forEach(b=>b.onclick=()=>{const i=$('#'+b.dataset.pw),show=i.type==='password';i.type=show?'text':'password';b.textContent=show?'Hide':'Show';b.setAttribute('aria-label',(show?'Hide':'Show')+' password')});
$('#forgot').onclick=async()=>{
  if(MODE==='demo')return toast('Password reset is not part of this demo');
  if(!serviceReady())return;
  const email=$('#inEmail').value.trim();
  if(!emailOk(email))return fail('inErr','#inEmail','Enter your email above first, then tap Forgot password.');
  try{await fbAuth.sendPasswordResetEmail(email)}catch(err){if(!err||err.code!=='auth/user-not-found')return authErr(err)}
  toast('If an account exists for that email, a reset link is on its way.');
};
$('#upPass').addEventListener('input',()=>{
  const v=$('#upPass').value;let sc=0;
  if(v.length>=8)sc++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))sc++;if(/\d/.test(v))sc++;if(/[^A-Za-z0-9]/.test(v))sc++;
  $('#strength').dataset.s=v?sc:0;$('#strLbl').textContent=v?['Too weak','Weak','Okay','Good','Strong'][sc]:'Use 8+ characters with a number';
});
$('#formIn').addEventListener('submit',e=>{
  e.preventDefault();
  const email=$('#inEmail').value.trim(),pw=$('#inPass').value;
  if(!emailOk(email))return fail('inErr','#inEmail','Enter a valid email address, like name@example.com.');
  if(pw.length<6)return fail('inErr','#inPass','Your password must be at least 6 characters.');
  if(MODE!=='demo'){realSignIn(email,pw,$('#inRemember').checked);return}
  const name=getAccounts()[email.toLowerCase()]||titleCase(email.split('@')[0]);
  finishAuth({name,email,provider:'email'},$('#inRemember').checked);
});
$('#formUp').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#upName').value.trim(),email=$('#upEmail').value.trim(),pw=$('#upPass').value,pw2=$('#upPass2').value;
  if(name.length<2)return fail('upErr','#upName','Enter a display name with at least 2 characters.');
  if(!emailOk(email))return fail('upErr','#upEmail','Enter a valid email address, like name@example.com.');
  if(pw.length<8||!/\d/.test(pw))return fail('upErr','#upPass','Use at least 8 characters and include a number.');
  if(pw!==pw2)return fail('upErr','#upPass2','The two passwords do not match.');
  if(!$('#upTerms').checked)return fail('upErr','#upTerms','Please accept the Terms of Use to continue.');
  if(MODE!=='demo'){realSignUp(name,email,pw);return}
  saveAccount(email,name);
  finishAuth({name,email,provider:'email'},true,'Account created. Welcome to PlayHub, '+name.split(' ')[0]+'!');
});
const SOCIAL={google:{name:'Alex Rivera',email:'alex.rivera@example.com'},facebook:{name:'Sam Carter',email:'sam.carter@example.com'}};
$$('[data-social]').forEach(b=>b.onclick=()=>{
  if(authBusy)return;const p=b.dataset.social;
  if(MODE!=='demo'){realSocial(p,b);return}
  authBusy=true;
  $$('[data-social]').forEach(x=>x.disabled=true);b._html=b.innerHTML;b.innerHTML='<span class="spin"></span>Connecting';
  socialTimer=setTimeout(()=>{authBusy=false;resetSocial();finishAuth({name:SOCIAL[p].name,email:SOCIAL[p].email,provider:p},true,'Signed in with '+cap(p)+' (demo account)')},900);
});
const fbUser=u=>{
  const pid=(u.providerData&&u.providerData[0]&&u.providerData[0].providerId)||'password';
  return {name:(u.displayName||titleCase((u.email||'').split('@')[0])).slice(0,40),email:u.email||'',provider:pid==='google.com'?'google':pid==='facebook.com'?'facebook':'email',verified:!!u.emailVerified};
};
async function realSignIn(email,pw,remember){
  if(!serviceReady())return;
  setBusy('formIn',true);
  try{
    await fbAuth.setPersistence(remember?firebase.auth.Auth.Persistence.LOCAL:firebase.auth.Auth.Persistence.SESSION);
    welcomeMsg='';await fbAuth.signInWithEmailAndPassword(email,pw);
  }catch(err){welcomeMsg=null;authErr(err)}
  setBusy('formIn',false);
}
async function realSignUp(name,email,pw){
  if(!serviceReady())return;
  setBusy('formUp',true);
  try{
    await fbAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    welcomeMsg='Account created. Welcome to PlayHub, '+name.split(' ')[0]+'! Check your inbox to verify your email.';
    const cred=await fbAuth.createUserWithEmailAndPassword(email,pw);
    await cred.user.updateProfile({displayName:name});
    try{await cred.user.sendEmailVerification()}catch(e){}
    setUser(fbUser(fbAuth.currentUser),false);
  }catch(err){welcomeMsg=null;authErr(err)}
  setBusy('formUp',false);
}
function realSocial(p,btn){
  if(!serviceReady())return;
  const prov=p==='google'?new firebase.auth.GoogleAuthProvider():new firebase.auth.FacebookAuthProvider();
  if(p==='google')prov.setCustomParameters({prompt:'select_account'});
  authBusy=true;$$('[data-social]').forEach(x=>x.disabled=true);btn._html=btn.innerHTML;btn.innerHTML='<span class="spin"></span>Connecting';
  welcomeMsg='Signed in with '+cap(p);
  fbAuth.signInWithPopup(prov).catch(err=>{welcomeMsg=null;authErr(err)}).then(()=>{authBusy=false;resetSocial()});
}
function applyMode(){
  $('#authHint').textContent=MODE==='demo'?'Demo preview: Google and Facebook sign-in are simulated with a sample account, and passwords are never stored or sent anywhere. Connect this page to your own sign-in service to use real accounts.':MODE==='real'?'Accounts are handled by Firebase Authentication. PlayHub never sees or stores your password.':'';
}
async function bootAuth(){
  applyMode();
  if(!FIREBASE_CONFIG)return;
  $('#authScreen').classList.add('wait');
  const loadScript=src=>new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=src;sc.onload=res;sc.onerror=()=>rej(new Error('load failed'));document.head.appendChild(sc)});
  try{
    await loadScript('https://www.gstatic.com/firebasejs/'+FB_VERSION+'/firebase-app-compat.js');
    await loadScript('https://www.gstatic.com/firebasejs/'+FB_VERSION+'/firebase-auth-compat.js');
    firebase.initializeApp(FIREBASE_CONFIG);fbAuth=firebase.auth();MODE='real';
  }catch(e){MODE='down'}
  applyMode();
  if(MODE==='down'){$('#authScreen').classList.remove('wait');return}
  fbAuth.onAuthStateChanged(u=>{
    $('#authScreen').classList.remove('wait');
    if(u){
      const first=!user;
      setUser(fbUser(u),false);
      if(first&&welcomeMsg!==null){scrollTo(0,0);sfx('like');toast(welcomeMsg||('Welcome back, '+user.name.split(' ')[0]));welcomeMsg=null}
    }else if(user){setUser(null,false)}
  });
  setTimeout(()=>$('#authScreen').classList.remove('wait'),4000);
}
$('#signOutBtn').onclick=async()=>{
  if(MODE==='real'){try{await fbAuth.signOut()}catch(e){}}else setUser(null,false);
  closeModal($('#profileModal'));toast('You have signed out');
};
$('#resendBtn').onclick=async()=>{
  if(MODE!=='real'||!fbAuth.currentUser)return;
  try{await fbAuth.currentUser.sendEmailVerification();toast('Verification email sent to '+fbAuth.currentUser.email)}
  catch(err){toast(err&&err.code==='auth/too-many-requests'?'Please wait a few minutes before asking for another email':'Could not send the email. Try again later')}
};

/* ---------- Polish: favorites, sort, welcome, shortcuts ---------- */
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const FAV=new Set(store.get('playhub-fav',[]).filter(x=>games.some(g=>g.t===x)));
let sortBy=store.get('playhub-sort','pop');if(!['pop','rate','az'].includes(sortBy))sortBy='pop';
if(!cats.includes('Favorites'))cats.push('Favorites');
const STEPS=[['play','Play a game','Pop some orbs for coins'],['music','Start the music','Pick a track or mood'],['ai','Ask PlayHub AI','Get a game or song pick'],['fav','Save a favorite','Tap the heart on a game'],['feed','Visit the feed','See what friends posted']];
let done=store.get('playhub-steps',{});let wHidden=store.get('playhub-welcome-hidden',false);
function mark(k){if(done[k])return;done[k]=1;store.set('playhub-steps',done);renderWelcome()}
card=function(g){const f=FAV.has(g.t);return `<article class="gcard" style="--c1:${g.c1};--c2:${g.c2}"><div class="cover"><span class="tag">${g.c}</span><button class="fav ${f?'on':''}" data-fav="${esc(g.t)}" aria-pressed="${f}" aria-label="${f?'Remove':'Add'} ${esc(g.t)} ${f?'from':'to'} favorites">${ic('heart')}</button><span class="mono">${esc(g.t.split(' ').map(w=>w[0]).join(''))}</span></div><div class="gbody"><h3>${esc(g.t)}</h3><div class="gmeta"><span>${fmtK(g.p)} playing</span><span><span class="rate" style="--p:${g.r/5*100}%" aria-hidden="true">★★★★★</span> ${g.r}</span></div><button class="btn primary small" data-play="${esc(g.t)}">Play</button></div></article>`};
renderGames=function(){
  const q=state.q.trim().toLowerCase();
  let list=games.filter(g=>(state.cat==='All'||(state.cat==='Favorites'?FAV.has(g.t):g.c===state.cat))&&g.t.toLowerCase().includes(q));
  list=[...list].sort(sortBy==='rate'?(a,b)=>b.r-a.r||b.p-a.p:sortBy==='az'?(a,b)=>a.t.localeCompare(b.t):(a,b)=>b.p-a.p);
  $('#grid').innerHTML=list.length?list.map(card).join(''):`<p class="empty">${state.cat==='Favorites'&&!q?'No favorites yet. Tap the heart on any game to save it here.':'No games match that search. Try another category.'}</p>`;
};
$('#gamesHead').insertAdjacentHTML('beforeend','<label class="sortl">Sort by <select id="sortSel" aria-label="Sort games"><option value="pop">Most played</option><option value="rate">Top rated</option><option value="az">A to Z</option></select></label>');
$('#sortSel').value=sortBy;
$('#sortSel').onchange=e=>{sortBy=e.target.value;store.set('playhub-sort',sortBy);sfx('click');renderGames()};
$('#grid').addEventListener('click',e=>{
  const b=e.target.closest('[data-fav]');if(!b)return;const n=b.dataset.fav;
  if(FAV.has(n)){FAV.delete(n);toast('Removed from favorites')}else{FAV.add(n);toast(n+' saved to favorites');mark('fav')}
  store.set('playhub-fav',[...FAV]);sfx('like');renderGames();
});
renderChips();
function renderWelcome(){
  const w=$('#welcome');if(!w)return;
  const n=STEPS.filter(s=>done[s[0]]).length;
  w.hidden=wHidden;
  const h=new Date().getHours(),part=h<5?'Still up':h<12?'Good morning':h<18?'Good afternoon':'Good evening';
  const first=(user&&user.name?user.name.split(' ')[0]:'');
  $('#greet').textContent=part+(first?', '+first:'');
  $('#wSub').textContent=n===STEPS.length?'You have tried everything. Enjoy the arena.':'Five quick things to try first.';
  $('#wProg').style.width=(n/STEPS.length*100)+'%';
  $('#wCount').textContent=n+' of '+STEPS.length+' done';
  $('#steps').innerHTML=STEPS.map(s=>`<li><button class="step ${done[s[0]]?'done':''}" data-step="${s[0]}" type="button"><span class="chk2">${done[s[0]]?ic('check'):''}</span><span><span class="t" style="display:block;font-weight:600">${s[1]}</span><small style="color:var(--muted)">${s[2]}</small></span></button></li>`).join('');
}
$('#steps').onclick=e=>{const b=e.target.closest('[data-step]');if(!b)return;sfx('click');const k=b.dataset.step;
  if(k==='play')openGame('Neon Drift');else if(k==='music')$('#musicBtn').click();else if(k==='ai'){NAV.ai()}else if(k==='feed')NAV.feed();
  else{showTab('games');setNav('games');$('#gamesHead').scrollIntoView({behavior:reduce?'auto':'smooth'});toast('Tap a heart on any game card')}};
$('#wDismiss').onclick=()=>{wHidden=true;store.set('playhub-welcome-hidden',true);renderWelcome();toast('Getting started hidden')};
new MutationObserver(renderWelcome).observe(document.body,{attributes:true,attributeFilter:['class']});
{const _og=openGame;openGame=function(n){mark('play');_og(n)};
 const _st=startMusic;startMusic=function(){mark('music');_st()};
 const _sh=showTab;showTab=function(t){if(t==='feed')mark('feed');_sh(t);if(t==='ai')setTimeout(()=>{const i=$('#aiIn');if(i&&!matchMedia('(max-width:720px)').matches)i.focus()},50)}}
NAV.ai=()=>{showTab('ai');setNav('ai')};
renderWelcome();

/* Shortcuts */
$('#kbBtn').onclick=()=>openModal('kbModal');
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||document.body.classList.contains('locked'))return;
  const t=e.target,typing=t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable);
  if(typing||$$('.modal-back').some(m=>!m.hidden))return;
  const k=e.key.toLowerCase();
  if(k==='/'){e.preventDefault();if(state.tab!=='games'){showTab('games');setNav('games')}$('#q').focus()}
  else if(k==='?'){e.preventDefault();openModal('kbModal')}
  else if(k==='g')NAV.games();else if(k==='f')NAV.feed();else if(k==='c')NAV.chat();else if(k==='a'){e.preventDefault();NAV.ai()}
});
$('.skip').onclick=e=>{e.preventDefault();$('#mainc').focus()};

/* ---------- PlayHub AI ---------- */
const AI={sample:undefined,tools:false,hist:[],busy:false,ctl:null,off:false};
const QUICK=['Recommend a game for 10 minutes','Suggest music to focus','Write a post about my score','Give me squad name ideas','What can I do here?'];
$('#aiQuick').innerHTML=QUICK.map(q=>`<button class="chip" type="button">${esc(q)}</button>`).join('');
function aiStatus(){
  const s=$('#aiStatus');
  s.textContent=AI.sample===undefined?'Connecting':AI.sample&&!AI.off?'Powered by Claude':'Offline guide, limited answers';
  $('#aiFoot').textContent=AI.sample&&!AI.off?'AI answers can be wrong. Check anything important.':'Not connected to an AI model, so replies come from a built-in guide.';
}
(async()=>{try{if(window.claude&&claude.use){AI.sample=await claude.use('sample');if(AI.sample&&AI.sample.limits){try{const l=await AI.sample.limits();AI.tools=!!(l&&l.tools)}catch(e){}}}else AI.sample=null}catch(e){AI.sample=null}aiStatus()})();
aiStatus();
function md(s){
  const out=[];let list=null;
  for(const raw of String(s).split('\n')){
    const line=esc(raw.trim()).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*\*/g,'');
    const m=/^(?:[-*•]|\d+[.)])\s+(.*)$/.exec(line);
    if(m){if(!list){list=[];out.push(list)}list.push(m[1])}
    else{list=null;if(line)out.push(line)}
  }
  return out.map(x=>Array.isArray(x)?'<ul>'+x.map(i=>'<li>'+i+'</li>').join('')+'</ul>':'<p>'+x+'</p>').join('');
}
function addMsg(role){
  $('#aiWelcome').hidden=true;
  const d=document.createElement('div');d.className='aim '+(role==='user'?'me':'bot');
  d.innerHTML=(role==='user'?'':`<span class="mini">${ic('spark')}</span>`)+'<div class="aic"><div class="bub glass"></div></div>';
  if(role==='user')d.querySelector('.bub').className='bub';
  $('#aiList').append(d);return d;
}
function aiScroll(){const b=$('#aiBody');b.scrollTop=b.scrollHeight}
function setBusy(v){AI.busy=v;$('#aiStop').hidden=!v;$('#aiSend').hidden=v;$('#aiIn').disabled=v;if(!v&&!matchMedia('(max-width:720px)').matches)$('#aiIn').focus()}
function playByName(n){const i=TRACKS.findIndex(t=>t.name.toLowerCase()===String(n).toLowerCase());if(i<0)return false;AE.idx=i;if(AE.playing)startMusic();else toggleMusic();renderMusic();return TRACKS[i].name}
function postText(txt){if(!requireAuth('post to the feed'))return;posts.unshift({n:ME().name,t:'Just now',txt,likes:0,cm:0});renderPosts();sfx('send');toast('Posted to your feed')}
/* Offline guide */
function guide(q){
  const s=q.toLowerCase(),acts=[];let text;
  const has=(...w)=>w.some(x=>s.includes(x));
  if(has('music','song','track','playlist','listen','focus','chill','sleep','study','party','energy','mood')){
    const mood=has('sleep')?'sleep':has('focus','study','work')?'focus':has('party','dance','energy')?'party':has('gaming','game')?'gaming':'chill';
    const pick=TRACKS.find(t=>t.tags.split(' ').includes(mood))||TRACKS[0];
    text=`For a ${mood} mood, try **${pick.name}** (${pick.genre}, ${pick.bpm} BPM).\nThe music button in the top bar also lets you search by genre or mood.`;
    acts.push({l:'Play '+pick.name,f:()=>{mark('music');playByName(pick.name)}});
  }else if(has('score','post','share','brag','tweet','caption')){
    const t='Just wrapped a round on PlayHub and I am not done yet. Who wants to challenge me?';
    text=`Here is a post you can use:\n${t}\nTip: finish a round of Orb Pop, then use Share score to attach your points.`;
    acts.push({l:'Post it',f:()=>postText(t)});
  }else if(has('squad','team','name','clan','guild')){
    text='Squad name ideas:\n- Orbit Outlaws\n- Neon Wolves\n- Pixel Storm\n- Late Night Lap\n- The Quiet Combo';
  }else if(has('game','play','recommend','bored','quick','minutes','race','racing','puzzle','strategy','friends','together','co-op')){
    let list=[...games];
    if(has('puzzle','think','brain'))list=list.filter(g=>g.c==='Puzzle');
    else if(has('race','racing','drive','speed'))list=list.filter(g=>g.c==='Racing');
    else if(has('strategy','plan'))list=list.filter(g=>g.c==='Strategy');
    else if(has('friends','together','squad','team','multiplayer','co-op'))list=list.filter(g=>g.c==='Multiplayer');
    else if(has('quick','minutes','short','casual','relax'))list=list.filter(g=>g.c==='Casual');
    list.sort((a,b)=>b.r-a.r);const g=list[0]||games[0];
    text=`I would pick **${g.t}** (${g.c}, rated ${g.r}, ${fmtK(g.p)} playing now).\nFor something instant, the Orb Pop demo round takes 20 seconds.`;
    acts.push({l:'Play '+g.t,f:()=>openGame(g.t)});
  }else if(has('coin','reward','earn','money')){
    text='You earn 1 coin for each orb you pop in a round. Your balance is shown at the top of the page.';
  }else if(has('chat','message','friend','invite')){
    text='Open Chat to message friends or the Orbit Squad group. In a conversation, the image button sends a picture and the emoji button opens reactions.';
    acts.push({l:'Open chat',f:()=>NAV.chat()});
  }else{
    text='I can help with:\n- Picking a game for your time or mood\n- Choosing music to match what you are doing\n- Writing a post about your score\n- Squad name ideas\n- Finding your way around PlayHub\nTry one of the suggestions below.';
  }
  return {text,acts};
}
async function reveal(el,text,signal){
  const words=text.split(/(\s+)/);let cur='';
  for(const w of words){if(signal.aborted)return false;cur+=w;el.innerHTML=md(cur);aiScroll();await new Promise(r=>setTimeout(r,w.trim()?22:0))}
  return true;
}
function addActs(msg,acts){
  if(!acts||!acts.length)return;const box=document.createElement('div');box.className='acts';
  acts.forEach(a=>{const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent=a.l;b.onclick=()=>{sfx('click');a.f()};box.append(b)});
  msg.querySelector('.aic').append(box);
}
function aiRules(){
  return 'You are PlayHub AI, the friendly assistant inside PlayHub, a gaming and social web app. Reply in plain text under 110 words. Use short lines starting with "- " for lists. No headings, tables or markdown bold. Be warm and specific. '+
  'Games available: '+games.map(g=>`${g.t} (${g.c}, rated ${g.r})`).join('; ')+'. '+
  'Music tracks (generated in the app): '+TRACKS.map(t=>`${t.name} (${t.genre}, ${t.tags})`).join('; ')+'. '+
  'App features: game library with a 20 second Orb Pop demo round, coins, social feed, chat with friends, leaderboard, music player with search, keyboard shortcuts (press ? to see them). '+
  (AI.tools?'You can start a track with play_track or open a game with open_game when the person asks you to; say what you did. ':'')+
  'Do not claim features that are not listed. The person is '+(user&&user.name?user.name:'a player')+'.';
}
async function ask(text){
  text=text.trim();if(!text||AI.busy)return;
  mark('ai');sfx('send');
  addMsg('user').querySelector('.bub').textContent=text;
  AI.hist.push({role:'user',content:text});if(AI.hist.length>12)AI.hist=AI.hist.slice(-12);
  while(AI.hist.length&&AI.hist[0].role!=='user')AI.hist.shift();
  const m=addMsg('bot'),bub=m.querySelector('.bub');bub.innerHTML='<span class="dots" aria-label="Thinking"><i></i><i></i><i></i></span>';aiScroll();
  setBusy(true);const ctl=AI.ctl=new AbortController();let reply='',acts=[];
  const offline=async()=>{const g=guide(text);acts=g.acts;const ok=await reveal(bub,g.text,ctl.signal);reply=g.text;if(ok)addActs(m,acts)};
  try{
    if(AI.sample&&!AI.off){
      const turns=[{role:'user',content:aiRules()},{role:'assistant',content:'Understood. I am ready to help.'},...AI.hist];
      const opts={cache:false,signal:ctl.signal,modelTier:'quick',onText:({text:t})=>{reply=t;bub.innerHTML=md(t);aiScroll()}};
      if(AI.tools){delete opts.cache;opts.tools=[
        {name:'play_track',description:'Start playing one of the PlayHub music tracks by exact name.',inputSchema:{type:'object',properties:{name:{type:'string'}},required:['name']},execute:async i=>{const r=playByName(i&&i.name);if(!r)throw new Error('No track with that name');mark('music');return 'Playing '+r}},
        {name:'open_game',description:'Open the demo round for one PlayHub game by exact title.',inputSchema:{type:'object',properties:{name:{type:'string'}},required:['name']},execute:async i=>{const g=games.find(x=>x.t.toLowerCase()===String(i&&i.name).toLowerCase());if(!g)throw new Error('No game with that title');openGame(g.t);return 'Opened '+g.t}}]}
      const r=await AI.sample(turns,opts);reply=(r&&r.text)||reply;bub.innerHTML=md(reply||'I could not think of a reply. Try rephrasing.');
    }else await offline();
  }catch(err){
    const c=err&&err.code;
    if(c==='cancelled'||ctl.signal.aborted){if(reply)bub.innerHTML=md(reply)+'<p><small style="color:var(--muted)">Stopped</small></p>';else bub.innerHTML='<p style="color:var(--muted)">Stopped</p>'}
    else if(c==='not_granted'||c==='sampling_disabled'||c==='not_declared'){AI.off=true;aiStatus();toast('AI access was not allowed. Using the offline guide.');await offline()}
    else if(c==='rate_limited'){bub.classList.add('err');bub.innerHTML='<p>You are sending messages quickly. Wait a moment and try again.</p>'}
    else{bub.classList.add('err');bub.innerHTML='<p>The assistant could not answer just now.</p>';const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent='Try again';b.onclick=()=>{AI.hist.pop();m.remove();ask(text)};const box=document.createElement('div');box.className='acts';box.append(b);m.querySelector('.aic').append(box);reply=''}
  }
  if(reply)AI.hist.push({role:'assistant',content:reply});else AI.hist.pop();
  AI.ctl=null;setBusy(false);aiScroll();
}
$('#aiForm').onsubmit=e=>{e.preventDefault();const i=$('#aiIn');const v=i.value;i.value='';i.style.height='';ask(v)};
$('#aiIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#aiForm').requestSubmit()}});
$('#aiIn').addEventListener('input',e=>{const t=e.target;t.style.height='auto';t.style.height=Math.min(140,t.scrollHeight)+'px'});
$('#aiQuick').onclick=e=>{const b=e.target.closest('.chip');if(b)ask(b.textContent)};
$('#aiStop').onclick=()=>{if(AI.ctl)AI.ctl.abort()};
$('#aiClear').onclick=()=>{if(AI.ctl)AI.ctl.abort();AI.hist=[];$('#aiList').innerHTML='';$('#aiWelcome').hidden=false;setBusy(false);sfx('click')};

/* ---------- Init ---------- */
$$('[data-ic]').forEach(el=>el.insertAdjacentHTML('afterbegin',ic(el.dataset.ic)));
if(MODE==='demo')try{const su=JSON.parse(localStorage.getItem('playhub-user')||'null');if(su&&su.name)user={name:String(su.name).slice(0,40),email:String(su.email||''),provider:['email','google','facebook'].includes(su.provider)?su.provider:'email'}}catch(e){}
renderAuth();bootAuth();
loadPrefs();$('#vol').value=AE.vol;$('#sfxToggle').checked=AE.sfxOn;
renderChips();renderBoard();renderStories();renderPosts();renderConvs();renderChat();renderRail();upd();renderMoods();renderMusic();renderNotifs();
$('#grid').innerHTML=Array.from({length:8},()=>'<div class="sk"></div>').join('');
setTimeout(renderGames,700);
let saved='dark';try{saved=localStorage.getItem('playhub-theme')||'dark'}catch(e){}
setTheme(saved);sizeStars();if(!reduce)drawStars();
setTimeout(()=>{if(user&&!AE.playing)toast('Tap the music button to start the soundtrack')},2800);