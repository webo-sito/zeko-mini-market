(()=>{
const C=window.ZEKO_CONFIG||{},$=s=>document.querySelector(s),ok=v=>v&&!/PUT_/.test(v);
const body=document.body,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)};
const unset=(el,name)=>el.addEventListener('click',e=>{e.preventDefault();toast(name+' is not set yet — edit config.js')});
$('#yr').textContent=new Date().getFullYear();
/* cards */
const fb=$('#c-fb'),wa=$('#c-wa');
ok(C.facebook)?fb.href=C.facebook:unset(fb,'Facebook link');
const num=C.whatsapp&&ok(C.whatsapp.number)?C.whatsapp.number.replace(/\D/g,''):'';
num?wa.href='https://wa.me/'+num+'?text='+encodeURIComponent(C.whatsapp.message||''):unset(wa,'WhatsApp number');
const modal=$('#modal'),ip=C.instapay||{};
$('#c-pay').onclick=()=>{
  if(ok(ip.link))return void window.open(ip.link,'_blank','noopener');
  $('#payTxt').textContent=ip.instructions||'Payment details are not set yet.';modal.hidden=false;$('#close').focus();
};
$('#close').onclick=()=>modal.hidden=true;modal.onclick=e=>{if(e.target===modal)modal.hidden=true};
addEventListener('keydown',e=>{if(e.key==='Escape')modal.hidden=true});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#payTxt').textContent);toast('Copied')}catch(e){toast('Press and hold the text to copy')}};
const list=$('#linkList'),links=$('#links'),all=$('#c-all');
(C.social||[]).forEach(s=>{const li=document.createElement('li'),a=document.createElement('a');
  a.innerHTML='<span></span><i>›</i>';a.firstChild.textContent=s.name;a.target='_blank';a.rel='noopener noreferrer';
  ok(s.url)?a.href=s.url:(a.href='#',unset(a,s.name+' link'));li.appendChild(a);list.appendChild(li)});
all.onclick=()=>{const open=links.hidden;links.hidden=!open;all.setAttribute('aria-expanded',open);if(open)setTimeout(()=>links.scrollIntoView({behavior:'smooth',block:'center'}),60)};

/* ---------- canvas fx: smoke + sparks ---------- */
const cv=$('#fx'),cx=cv.getContext('2d'),low=(navigator.hardwareConcurrency||4)<=4;
let W,H,P=[],mode='intro',done=0;
const size=()=>{const d=Math.min(devicePixelRatio||1,low?1:1.5);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
addEventListener('resize',size);size();
const spr=document.createElement('canvas');spr.width=spr.height=64;
{const g=spr.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,.5)');r.addColorStop(.5,'rgba(255,255,255,.16)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}
const R=Math.random,smoke=(x,y,vx,vy,r,L,a)=>P.length<230&&P.push({k:0,x,y,vx,vy,r,g:r*1.7,l:0,L,a});
const spark=(x,y)=>P.push({k:1,x,y,vx:(R()-.5)*30,vy:-25-R()*50,r:1+R()*1.8,l:0,L:1.4+R()*1.8});
const man=$('.man'),mouth=()=>{const b=man.getBoundingClientRect();return[b.left+b.width*.835,b.top+b.height*.535]};
let t0=performance.now(),last=t0;
function loop(now){
  if(done===2)return;
  const dt=Math.min((now-last)/1e3,.05);last=now;
  if(mode==='intro'){const t=(now-t0)/1e3;
    if(t>.3&&t<1.4){const[x,y]=mouth();for(let i=0;i<(low?1:2);i++)smoke(x,y,70+R()*200,-50-R()*90,12+R()*16,1.5+R(),.95)}
    if(t<1.7&&R()<.6)spark(R()*W,H*(.45+R()*.55));
  }else{
    if(R()<dt*.9)smoke(R()*W,H+30,(R()-.5)*14,-14-R()*10,60+R()*50,9+R()*5,.11);
    if(R()<dt*5&&P.length<70)spark(R()*W,H*(.6+R()*.4));
  }
  cx.clearRect(0,0,W,H);
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.l+=dt;if(p.l>=p.L){P.splice(i,1);continue}
    const t=p.l/p.L;p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(!p.k){p.vx*=.99;p.vy*=.99;const s=p.r+p.g*t;cx.globalAlpha=p.a*Math.sin(Math.PI*Math.min(1,t*1.05));cx.drawImage(spr,p.x-s,p.y-s,s*2,s*2)}
    else{cx.globalAlpha=(1-t)*(.55+.45*Math.sin(p.l*12));cx.fillStyle=t<.5?'#ffb347':'#ff6a00';cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill()}}
  cx.globalAlpha=1;requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange',()=>{last=performance.now()});
function finish(){
  if(done)return;done=1;mode='amb';
  const it=$('#intro');it.classList.add('out');body.classList.remove('intro-on');body.classList.add('ready');
  setTimeout(()=>it.remove(),320);
}
if(reduce){finish()}
else{$('#intro').addEventListener('click',finish);setTimeout(finish,1750);requestAnimationFrame(loop)}
})();
