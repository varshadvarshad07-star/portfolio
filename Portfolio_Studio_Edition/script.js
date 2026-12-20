window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader')?.classList.add('done'),700));

const img=document.getElementById('profile'),fb=document.getElementById('fallback');

if(img){img.onload=()=>fb.style.display='none';
img.onerror=()=>{img.style.display='none';
fb.style.display='block'};
}
const phrases=['Aspiring Software Developer','Creative Problem Solver','Lifelong Learner'];
let p=0,c=0,back=false;
const el=document.getElementById('typed');

function typing(){
if(!el)return;
let s=phrases[p];
el.textContent=s.slice(0,c);

if(!back&&c<s.length)c++;
else 
if(back&&c>0)c--;
else 
if(!back){back=true;
setTimeout(typing,900);
return}else{back=false;
p=(p+1)%phrases.length}setTimeout(typing,back?40:85)}typing();

const obs=new IntersectionObserver(es=>es.forEach(e=>{
if(e.isIntersecting){e.target.classList.add('visible');
obs.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal,.card').forEach(x=>obs.observe(x));

const cv=document.getElementById('particles'),cx=cv?.getContext('2d');
let pts=[];

function size(){
if(!cv)return;
cv.width=innerWidth;
cv.height=innerHeight;
pts=Array.from({length:55},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.4+.4,dx:(Math.random()-.5)*.25,dy:(Math.random()-.5)*.25}))}


function frame(){
if(!cx)return;
cx.clearRect(0,0,cv.width,cv.height);
pts.forEach(q=>{q.x+=q.dx;
q.y+=q.dy;

if(q.x<0||q.x>cv.width)q.dx*=-1;

if(q.y<0||q.y>cv.height)q.dy*=-1;
cx.beginPath();
cx.arc(q.x,q.y,q.r,0,7);
cx.fillStyle='rgba(216,181,109,.5)';
cx.fill()});
requestAnimationFrame(frame)}
if(cv){size();
frame();
addEventListener('resize',size)}