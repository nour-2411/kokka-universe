(() => {
const C = window.UNIVERSE || {};
const $ = id => document.getElementById(id);
let current = 0, discovered = new Set(), soundOn = false, audioCtx = null, reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const chapters = [...document.querySelectorAll(".chapter")];
const labels = ["PROLOGUE","01 / MOMENTS","02 / THE POEM","03 / CONSTELLATION","04 / TIME CAPSULE","05 / 365 DAYS","06 / THE REVEAL"];
const wishes = C.dayWishes?.length ? C.dayWishes : ["Every beautiful thing begins somewhere."];
function showChapter(n){current=Math.max(0,Math.min(chapters.length-1,n));chapters.forEach((c,i)=>c.classList.toggle("active",i===current));$("chapterLabel").textContent=labels[current];$("prevBtn").style.opacity=current===0?".25":"1";$("nextBtn").style.opacity=current===chapters.length-1?".25":"1";document.querySelectorAll(".progress-stars button").forEach((b,i)=>b.classList.toggle("current",i===current));if(current===5)drawYear();}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function modal(title,text,eyebrow,index){$("modalTitle").textContent=title;$("modalText").textContent=text;$("modalEyebrow").textContent=eyebrow;$("modalIndex").textContent=index;$("modal").classList.add("show");$("modalClose").focus()}
function closeModal(){$("modal").classList.remove("show")}
$("modalClose").onclick=closeModal;$("modal").onclick=e=>{if(e.target===$("modal"))closeModal()};document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();if(e.key==="ArrowRight"&&current<chapters.length-1)showChapter(current+1);if(e.key==="ArrowLeft"&&current>0)showChapter(current-1)});
for(let i=0;i<chapters.length;i++){let b=document.createElement("button");b.setAttribute("aria-label","Chapter "+(i+1));b.onclick=()=>showChapter(i);$("progressStars").append(b)}
$("beginBtn").onclick=()=>{showChapter(1);tone(440)};
$("prevBtn").onclick=()=>showChapter(current-1);$("nextBtn").onclick=()=>showChapter(current+1);
(C.memories||[]).forEach((m,i)=>{let b=document.createElement("button");b.className="memory";b.innerHTML=`<span>0${i+1}</span><small>${m.date||"A MEMORY"}</small>`;b.setAttribute("aria-label",m.title);b.onclick=()=>modal(m.title,m.text,"A MESSAGE FROM ANOTHER TIME",`FRAGMENT 0${i+1} / 05`);$("memoryField").append(b)});
const points=[[100,180],[260,80],[405,205],[570,90],[700,240]];
points.forEach((p,i)=>{let g=document.createElementNS("http://www.w3.org/2000/svg","g");g.setAttribute("class","star-node");g.setAttribute("tabindex","0");g.setAttribute("role","button");g.setAttribute("aria-label","Star "+(i+1));g.innerHTML=`<circle class="star-ring" cx="${p[0]}" cy="${p[1]}" r="17"/><circle cx="${p[0]}" cy="${p[1]}" r="4"/><text x="${p[0]}" y="${p[1]+31}">0${i+1}</text>`;g.onclick=()=>discover(i,g);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();discover(i,g)}};$("starNodes").append(g)});
function discover(i,g){if(discovered.has(i))return;discovered.add(i);g.classList.add("discovered");if(i>0||discovered.has(0)){for(let j=0;j<points.length-1;j++){if(discovered.has(j)&&discovered.has(j+1)){let a=points[j],b=points[j+1],l=document.createElementNS("http://www.w3.org/2000/svg","line");l.setAttribute("x1",a[0]);l.setAttribute("y1",a[1]);l.setAttribute("x2",b[0]);l.setAttribute("y2",b[1]);l.setAttribute("class","star-line");$("starLines").append(l)}}}let m=C.constellation?.[i]||{title:"A light",text:"A little reminder for the road ahead."};$("starCount").textContent=`${discovered.size} / 5 DISCOVERED`;$("constellationMessage").innerHTML=`<span class="eyebrow">STAR 0${i+1} / UNLOCKED</span><p>${escapeHtml(m.title)}</p>`;modal(m.title,m.text,"A NOTE IN THE SKY",`STAR 0${i+1} / 05`);tone(520+i*65);if(discovered.size===5){setTimeout(()=>{modal("The constellation is complete","Every star has found its place. May the year ahead bring people, places, and days that shine with the same quiet light.","ALL LIGHTS CONNECTED","A UNIVERSE MADE FOR ONE PERSON");},450)}}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
let capsuleOpened=false;$("capsuleBtn").onclick=()=>{if(capsuleOpened)return;capsuleOpened=true;$("capsuleBtn").classList.add("open");$("capsuleCaption").textContent="THE CAPSULE IS OPEN — FIVE NOTES INSIDE";(C.capsule||[]).forEach((m,i)=>{let b=document.createElement("button");b.className="capsule-note";b.textContent=m.title;b.onclick=()=>modal(m.title,m.text,"PRESERVED FOR THE FUTURE",`NOTE 0${i+1} / 05`);$("capsuleNotes").append(b)});tone(660)};
const canvas=$("yearCanvas"),ctx=canvas.getContext("2d");let daySelected=1, coords=[];
function drawYear(){ctx.clearRect(0,0,760,760);coords=[];let cx=380,cy=380;for(let i=0;i<365;i++){let a=(i/365)*Math.PI*2-Math.PI/2;let r=245+Math.sin(a*3)*14+Math.cos(a*7)*5;let x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;coords.push([x,y]);let selected=i+1===daySelected;ctx.beginPath();ctx.arc(x,y,selected?4.8:((i%7===0)?2.5:1.7),0,Math.PI*2);ctx.fillStyle=selected?"#fff0c8":(i%7===0?"#c9a875":"rgba(186,143,133,.55)");ctx.shadowColor=selected?"#f0c47e":"transparent";ctx.shadowBlur=selected?16:0;ctx.fill();ctx.shadowBlur=0;}for(let ring=0;ring<3;ring++){ctx.beginPath();ctx.arc(cx,cy,175+ring*42,0,Math.PI*2);ctx.strokeStyle="rgba(201,168,117,.07)";ctx.lineWidth=1;ctx.stroke()}}
function chooseDay(n){daySelected=Math.max(1,Math.min(365,n));$("dayNumber").textContent=String(daySelected).padStart(3,"0");$("dayWish").textContent=wishes[(daySelected-1)%wishes.length];drawYear();tone(390+(daySelected%5)*55)}
function pointerDay(e){let rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width*760,y=(e.clientY-rect.top)/rect.height*760,best=Infinity,idx=0;coords.forEach((p,i)=>{let d=Math.hypot(p[0]-x,p[1]-y);if(d<best){best=d;idx=i}});if(best<48)chooseDay(idx+1)}
canvas.addEventListener("click",pointerDay);canvas.addEventListener("keydown",e=>{if(e.key==="ArrowRight")chooseDay(daySelected%365+1);if(e.key==="ArrowLeft")chooseDay((daySelected+363)%365+1)});
function tone(freq){if(!soundOn)return;try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq;o.type="sine";g.gain.setValueAtTime(.0001,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.035,audioCtx.currentTime+.04);g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.6);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.62)}catch(e){}}
const songPlayer=$("songPlayer"),songAudio=$("songAudio");
function closeSong(){
  songAudio.pause();
  songPlayer.hidden=true;
  $("soundBtn").querySelector("small").textContent="PLAY SONG";
  $("soundBtn").setAttribute("aria-pressed","false");
}
$("soundBtn").onclick=async()=>{
  if(!songPlayer.hidden){
    if(songAudio.paused){
      try{await songAudio.play();$("soundBtn").querySelector("small").textContent="PAUSE SONG"}
      catch(e){toast("Tap play in the music controls to start the song")}
    }else{
      songAudio.pause();
      $("soundBtn").querySelector("small").textContent="PLAY SONG";
    }
    return;
  }
  songPlayer.hidden=false;
  $("soundBtn").querySelector("small").textContent="PLAYING";
  $("soundBtn").setAttribute("aria-pressed","true");
  try{await songAudio.play();$("soundBtn").querySelector("small").textContent="PAUSE SONG"}
  catch(e){$("soundBtn").querySelector("small").textContent="PLAY SONG";toast("Tap play in the music controls to start the song")}
};
songAudio.addEventListener("play",()=>{$("soundBtn").querySelector("small").textContent="PAUSE SONG";$("soundBtn").setAttribute("aria-pressed","true")});
songAudio.addEventListener("pause",()=>{if(!songPlayer.hidden){$("soundBtn").querySelector("small").textContent="PLAY SONG";$("soundBtn").setAttribute("aria-pressed","false")}});
songAudio.addEventListener("ended",()=>{$("soundBtn").querySelector("small").textContent="PLAY SONG";$("soundBtn").setAttribute("aria-pressed","false")});
$("closeSong").onclick=closeSong;
$("motionBtn").onclick=()=>{reduced=!reduced;document.body.classList.toggle("reduce-motion",reduced);toast(reduced?"Reduced motion enabled":"Motion enabled")};
$("finalWish").textContent=C.finalMessage||"May the year ahead be kind to you."; $("finalFrom").textContent=`WITH CARE / ${C.senderName||"[YOUR NAME]"} → ${C.recipientName||"[RECIPIENT]"}`;
$("replayBtn").onclick=()=>{discovered.clear();$("starCount").textContent="0 / 5 DISCOVERED";$("starLines").innerHTML="";document.querySelectorAll(".star-node").forEach(n=>n.classList.remove("discovered"));capsuleOpened=false;$("capsuleBtn").classList.remove("open");$("capsuleNotes").innerHTML="";$("capsuleCaption").textContent="A MESSAGE, PRESERVED OUTSIDE OF TIME";showChapter(0)};
document.addEventListener("mousemove",e=>{if(!reduced){$("cursorGlow").style.left=e.clientX+"px";$("cursorGlow").style.top=e.clientY+"px"}});
if(C.language==="en"){document.documentElement.lang="en";document.documentElement.dir="ltr"}
showChapter(0);drawYear();chooseDay(1);
})();