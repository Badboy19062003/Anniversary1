const $=id=>document.getElementById(id);
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const sc=$("stars"),s=sc.getContext("2d"),fc=$("fx"),f=fc.getContext("2d");
let W,H,stars=[],bits=[],opened=false;
function size(){const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;for(const c of[sc,fc]){c.width=W*d;c.height=H*d;c.getContext("2d").setTransform(d,0,0,d,0,0)}
stars=Array.from({length:Math.min(110,W*H/7000|0)},(_,i)=>({x:Math.random()*W,y:Math.random()*H,r:i%18?Math.random()*1.1+.3:2,p:Math.random()*6,v:i%7?0:.06,glow:!(i%18)}))}
addEventListener("resize",size);size();
function add(e,x,y,vx,vy,size,g,life){bits.push({e,x,y,vx,vy,size,g,life,a:Math.random()-.5,spin:(Math.random()-.5)*.08})}
function burst(x,y,list,n,power){if(calm)n=8;for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*3.6,v=power*(.45+Math.random()*.7);add(list[i%list.length],x,y,Math.cos(a)*v,Math.sin(a)*v,16+Math.random()*18,.13,150+Math.random()*80)}}
// Each emoji is drawn once, then reused as an image
const cache={};
function sprite(e){if(!cache[e]){const c=cache[e]=document.createElement("canvas");c.width=c.height=96;const x=c.getContext("2d");x.font="64px serif";x.textAlign="center";x.textBaseline="middle";x.fillStyle="#fff";if(e==="✨️"){x.shadowColor="#b9a8ff";x.shadowBlur=14}x.fillText(e,48,52)}return cache[e]}
let last=0,shoot=null,next=2500;
function shooting(t,k){if(calm)return;if(!shoot&&t>next){shoot={x:Math.random()*W*.7,y:Math.random()*H*.3,l:1};next=t+3500+Math.random()*4000}
if(!shoot)return;shoot.x+=9*k;shoot.y+=4*k;shoot.l-=.016*k;const g=s.createLinearGradient(shoot.x,shoot.y,shoot.x-90,shoot.y-40);g.addColorStop(0,"#fff");g.addColorStop(1,"#fff0");s.globalAlpha=Math.max(0,shoot.l);s.strokeStyle=g;s.lineWidth=2;s.beginPath();s.moveTo(shoot.x,shoot.y);s.lineTo(shoot.x-90,shoot.y-40);s.stroke();if(shoot.l<=0)shoot=null}
let odd=false;
function loop(t){const k=Math.min((t-last)/16.7,3)||1;last=t;
odd=!odd;if(odd){
s.clearRect(0,0,W,H);
for(const o of stars){o.x=(o.x+o.v*k*2)%W;const dim=.2+.8*Math.abs(Math.sin(t/900+o.p)),mid=Math.abs(o.x-W/2)<W*.25&&Math.abs(o.y-H/2)<H*.25;s.globalAlpha=mid?dim*.35:dim;s.fillStyle="#fff";s.beginPath();s.arc(o.x,o.y,o.r,0,7);s.fill();if(o.glow){s.globalAlpha*=.18;s.beginPath();s.arc(o.x,o.y,o.r*4,0,7);s.fill()}}
shooting(t,k*2);
}
f.clearRect(0,0,W,H);f.textAlign="center";f.textBaseline="middle";
bits=bits.filter(b=>(b.life-=k)>0);
for(const b of bits){b.vy+=b.g*k;if(b.g){b.vx*=.985;if(b.vy>2.4)b.vy=2.4}b.x+=b.vx*k;b.y+=b.vy*k;b.a+=b.spin*k;f.save();f.globalAlpha=Math.min(1,b.life/60);f.translate(b.x,b.y);f.rotate(b.a);const z=b.size*1.5;f.drawImage(sprite(b.e),-z/2,-z/2,z,z);f.restore()}
requestAnimationFrame(loop)}
requestAnimationFrame(loop);
if(!calm)setInterval(()=>{const left=Math.random()<.5;add(["❤️","💫","✨️"][Math.random()*3|0],left?W*.08:W*.92,Math.random()*H,left?.3:-.3,-.4,14,0,160)},2200);

// Music
const audio=$("song");let playing=false;
function ui(on){playing=on;$("music").classList.toggle("playing",on);$("mLabel").textContent=on?"Pause music":"Play music"}
function play(){audio.play().then(()=>ui(true),()=>ui(false))}
function pause(){audio.pause();ui(false)}
$("music").onclick=()=>playing?pause():play();
audio.onpause=()=>ui(false);audio.onplaying=()=>ui(true);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&playing)pause()});

function reveal(){const p=$("letter").querySelector("p");p.innerHTML=p.textContent.trim().split(" ").map((w,i)=>`<span class="w" style="animation-delay:${(2+i*.05).toFixed(2)}s">${w}</span>`).join(" ");
if(!calm)setInterval(()=>{if(!document.hidden)add(["❤️","👽","👾","✨️"][Math.random()*4|0],Math.random()<.5?14:W-14,H*(.4+Math.random()*.6),0,-.7,13+Math.random()*9,0,200)},450)}
// Emojis that stay around the edge of the letter, clear of the words
function frame(letter){
  const w=letter.offsetWidth,h=letter.offsetHeight,nx=Math.round(w/44),ny=Math.round(h/44),spots=[];
  for(let i=0;i<nx;i++)spots.push([i/nx,0]);
  for(let i=0;i<ny;i++)spots.push([1,i/ny]);
  for(let i=0;i<nx;i++)spots.push([1-i/nx,1]);
  for(let i=0;i<ny;i++)spots.push([0,1-i/ny]);
  spots.forEach(([x,y],i)=>{const e=document.createElement("span");e.className="ring";e.setAttribute("aria-hidden","true");e.textContent=["❤️","👽","👾","✨️"][i%4];e.style.cssText=`left:${x*100}%;top:${y*100}%;animation-delay:${i*.04}s`;letter.appendChild(e)});
}
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
const move=(el,frames,ms,ease)=>el.animate(frames,{duration:calm?1:ms,easing:ease||"cubic-bezier(.45,.05,.25,1)",fill:"both"});

async function open(){
  if(opened)return;opened=true;play();
  $("music").style.display="flex";
  const float=$("float"),env=$("env"),paper=env.querySelector(".paper"),intro=$("intro"),letter=$("letter");
  // lay the letter out now, while nothing is moving, so there is no stutter later
  const top=intro.offsetTop;
  letter.style.visibility="hidden";letter.style.display="block";reveal();
  intro.style.translate="0 "+(top-intro.offsetTop)+"px";
  // glide the floating envelope to rest instead of snapping
  const now=getComputedStyle(float).transform;
  float.classList.remove("float");
  move(float,[{transform:now},{transform:"none"}],400);
  env.classList.add("open");

  // 1. the letter slides up out of the envelope
  await wait(650);
  move(paper,[{transform:"translateY(0)"},{transform:"translateY(-88%)"}],1200);
  await wait(500);
  const r=env.getBoundingClientRect();
  burst(r.left+r.width/2,r.top,["❤️","👽","👾","✨️"],calm?8:70,10);
  await wait(700);

  // 2. one continuous glide from the envelope to the middle
  const from=paper.getBoundingClientRect(),to=letter.getBoundingClientRect();
  const x=from.left+from.width/2-(to.left+to.width/2),y=from.top+from.height/2-(to.top+to.height/2);
  const sx=from.width/to.width,sy=from.height/to.height;
  const path=Array.from({length:61},(_,i)=>{const p=i/60,e=p*p*p*(p*(p*6-15)+10),lift=40*Math.sin(Math.PI*p)**2;
    return{transform:`translate(${x*(1-e)}px,${y*(1-e)-lift}px) scale(${sx+(1-sx)*e},${sy+(1-sy)*e})`}});
  const fall=move(letter,path,2800,"linear");
  letter.style.visibility="visible";letter.classList.add("go");paper.style.visibility="hidden";
  for(const el of letter.children)move(el,[{opacity:0},{opacity:0,offset:.6},{opacity:1}],2800,"linear");
  for(const ms of[500,1100,1700])setTimeout(()=>{const l=letter.getBoundingClientRect();burst(l.left+l.width/2,l.top,["✨️"],calm?0:5,4)},ms);
  move(intro,[{opacity:1,transform:"none"},{opacity:0,transform:"translateY(140px)"}],1100);
  await fall.finished;
  intro.style.display="none";
  $("fx").style.zIndex=1; // falling confetti now passes behind the letter
  frame(letter);
  // tapping anywhere now sends a little burst of love from that spot
  letter.insertAdjacentHTML("beforeend",'<span class="tap">Tap anywhere to send some love ❤️</span>');
  let back;
  document.addEventListener("click",e=>{if(e.target.closest("#music")||!e.detail)return;$("fx").style.zIndex=5;clearTimeout(back);back=setTimeout(()=>$("fx").style.zIndex=1,2500);burst(e.clientX,e.clientY,["❤️","💕","✨️"],12,6)});
  letter.querySelector("h1").focus({preventScroll:true});
  burst(W/2,H*.55,["❤️","👽","👾","✨️"],45,11);
  setTimeout(()=>burst(W/2,H*.4,["❤️","👽","👾","✨️"],35,9),900);
}
$("env").onclick=open;

// Opening sequence: volume message, countdown, then the envelope arrives
(async()=>{
  const c=$("count"),pause=ms=>new Promise(r=>setTimeout(r,ms));
  const say=async(text,ms,num)=>{c.textContent=text;c.classList.toggle("num",!!num);
    move(c,[{opacity:0,transform:"scale(.7)"},{opacity:1,transform:"scale(1)",offset:.25},{opacity:1,offset:.8},{opacity:0,transform:"scale(1.1)"}],ms);await pause(ms)};
  const countdown=async()=>{for(const n of[3,2,1,0])await say(n,1000,true)};

  // wait for a touch: it also lets phones play the video with sound
  const video=$("video"),clip=$("clip");
  c.textContent="Touch anywhere to start ✨";c.tabIndex=0;
  await new Promise(done=>{
    const go=()=>{document.removeEventListener("click",go);document.removeEventListener("keydown",go);
      video.play().catch(()=>{});video.pause();done()};
    document.addEventListener("click",go);document.addEventListener("keydown",go);
  });
  document.body.classList.remove("start");

  await say("Turn up your volume 🔊",2800);
  await say("Are you ready to see your surprise?",2800);
  await say("Here we go 🚀",1800);
  await countdown();

  // the "surprise": 5 seconds of video
  c.style.display="none";clip.style.display="grid";
  video.currentTime=0;
  video.play().catch(()=>{video.muted=true;video.play().catch(()=>{})});
  await pause(5000);
  video.pause();clip.remove();c.style.display="";

  await say("Oops! Wrong surprise 😂",2800);
  await say("Let’s do that again",2200);
  await countdown();
  c.remove();document.body.classList.remove("wait");
  // rocket flight: a trail of shooting stars, then a burst when it lands
  document.body.classList.add("flying");
  const env=$("env"),centre=()=>{const r=env.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width]};
  burst(W*.95,H*.05,["🚀","🌠","⭐"],6,6);
  // spiral in: a wide, gliding swirl that slows into a soft landing
  move(document.querySelector(".enter"),Array.from({length:181},(_,i)=>{
    const p=i/180,e=(1-Math.cos(Math.PI*p))/2,left=1-e,turn=left*Math.PI*3-Math.PI/2;
    const x=Math.cos(turn)*W*.46*left,y=Math.sin(turn)*H*.4*left;
    const pop=p>.82?.08*Math.sin(Math.PI*(p-.82)/.18):0;
    return{transform:`translate(${x}px,${y}px) perspective(900px) rotateY(${Math.sin(turn)*40*left}deg) rotate(${Math.cos(turn)*24*left}deg) scale(${.05+.95*e+pop})`};
  }),3800,"linear");
  const trail=setInterval(()=>{const[x,y,w]=centre();for(const e of["💫","⭐","✨️"])add(e,x+(Math.random()-.5)*w*.5,y+(Math.random()-.5)*w*.3,(Math.random()-.5)*2,-Math.random(),10+w/18,0,45)},calm?600:75);
  setTimeout(()=>{clearInterval(trail);document.body.classList.remove("flying");const[x,y]=centre();burst(x,y,["💫","🌠","⭐","❤️"],40,10)},calm?10:3600);
})();
