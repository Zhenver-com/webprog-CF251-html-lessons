const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);

let soundOn=false, audio;
function beep(){
  if(!soundOn) return;
  audio=audio||new AudioContext();
  const o=audio.createOscillator(), g=audio.createGain();
  o.type='square'; o.frequency.value=660; g.gain.value=.03;
  o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime+.08);
}
$('#sound').onclick=e=>{
  soundOn=!soundOn; const b=e.currentTarget;
  b.textContent=soundOn?'🔊':'🔇';
  b.setAttribute('aria-pressed',soundOn); b.setAttribute('aria-label',soundOn?'Turn sound off':'Turn sound on'); beep();
};
document.addEventListener('click',e=>{ if(e.target.closest('.btn,.foot button')) beep(); });

function tick(){ $('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}); }
tick(); setInterval(tick,5000);

function wanted(){
  const max=document.documentElement.scrollHeight-innerHeight;
  const n=1+Math.round(4*(max>0?scrollY/max:0));
  $$('#wanted i').forEach((s,i)=>s.classList.toggle('on',i<n));
}
addEventListener('scroll',wanted,{passive:true});

const stats=[['Hardware exploration',65,'green'],['Hands-on troubleshooting',60,'gold'],['Teamwork & squad co-op',60,'cyan'],['Web programming',40,'pink'],['UI / UX design',35,'cyan'],['OutSystems & low-code',30,'gold']];
function drawStats(boost){
  $('#stats').innerHTML=stats.map(([n,v,c])=>{const x=boost?100:v;return `<div class="stat" style="--k:var(--${c})"><div class="row"><span>${n}</span><b>${x} / 100</b></div><div class="meter"><i style="width:${x}%"></i></div></div>`}).join('');
}
let boosted=false; drawStats(false);
$('#boost').onclick=e=>{ boosted=!boosted; drawStats(boosted); e.currentTarget.textContent=boosted?'↺ Reset stats':'⚡ Boost stats'; };

let timer;
function toast(t){ const el=$('#toast'); el.textContent=t; el.hidden=false; clearTimeout(timer); timer=setTimeout(()=>el.hidden=true,2200); }
$$('[data-msg]').forEach(b=>b.onclick=()=>toast(b.dataset.msg));

// Swap / add photo: preview only, resets on reload
$$('.swap input').forEach(input=>input.onchange=()=>{
  const f=input.files[0]; if(!f) return;
  const url=URL.createObjectURL(f);
  if(input.id==='swapMe'){ $('#me').src=url; return; }
  const shot=input.closest('.shot');
  let img=shot.querySelector('img');
  if(!img){ img=document.createElement('img'); img.alt=''; img.style.cssText='position:absolute;inset:0'; shot.prepend(img); }
  img.src=url;
});

const intel={
  thrift:['RE-THRIFT mission intel',['Type: UI/UX final project (group)','Concept: curated vintage fashion store','Highlights: split-screen layout, warm-vs-navy colors, member log-in flow']],
  fsm:['Field Service Manager mission intel',['Type: OutSystems mobile app by OS Squad','Purpose: technician dispatch and work-order tracking','Highlights: low-code build with a high-contrast interface']]
};
$$('[data-intel]').forEach(b=>b.onclick=()=>{
  const [title,items]=intel[b.dataset.intel];
  $('#intelTitle').textContent=title;
  $('#intelList').replaceChildren(...items.map(t=>Object.assign(document.createElement('li'),{textContent:t})));
  $('#intel').showModal();
});

const motos=['images/moto.jpg','images/bikes.jpg'];
let m=0;
$('#flip').onclick=()=>{ m=1-m; const i=$('#moto'); i.src=motos[m]; i.alt=m?'Four motorcycles parked in front of a red gate':'Krissh standing beside a black motorcycle'; i.style.objectPosition=m?'50% 70%':'22% 50%'; };
