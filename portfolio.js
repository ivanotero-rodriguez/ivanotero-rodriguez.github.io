'use strict';
const $=q=>document.querySelector(q);
const menu=$('#menu'), trigger=$('#mobile');
function openMenu(open){menu.classList.toggle('open',open);trigger.setAttribute('aria-expanded',String(open))}
trigger.onclick=()=>openMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!trigger.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){openMenu(false);trigger.focus()}});
const links=Array.from(menu.querySelectorAll('a'));
function scrollSpy(){
  let current=links.filter(link=>$(link.hash).getBoundingClientRect().top<innerHeight*.34).pop() || links[0];
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)current=null;
  links.forEach(l=>{if(l===current) l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')})
}
scrollSpy();addEventListener('scroll',scrollSpy,{passive:true});
let copyTimer;
$('#copyEmail').onclick=async()=>{
  try{await navigator.clipboard.writeText($('.address a').textContent);$('#copied').textContent='Correo copiado'}
  catch{const rng=document.createRange();rng.selectNodeContents($('.address a'));getSelection().removeAllRanges();getSelection().addRange(rng);$('#copied').textContent='Correo seleccionado para copiar'}
  clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('#copied').textContent='',2500)
};
// Surface of projected points. All geometry is generated locally.
(()=>{
  const canvas=$('#wave'),ctx=canvas.getContext('2d'),toggle=$('.motion'),pref=matchMedia('(prefers-reduced-motion: reduce)');
  let W,H,scale,frame=0,last=0,phase=0,visible=false,paused=pref.matches;
  let px=.6,py=.5,tx=.6,ty=.5;
  const {sin,cos,exp,PI}=Math;
  const palette=Array.from({length:24},(_,i)=>'rgba(20,66,252,'+((i+1)/24)+')');
  function paint(){
    ctx.clearRect(0,0,W,H);
    const cols=Math.floor(W/(W>540?5.4:4.15)),rows=W>540?88:69;
    let t=phase,off=(px-.6)*.18,up=(py-.5)*.11;
    for(let j=0;j<=rows;j++){
      const v=j/rows, depth=v-.5;
      const opacity=.32+.68*Math.pow(sin(PI*v),.55);
      const start=.14-.16*v;
      const squeeze=.98+.36*v;
      const crest=.55+.19*cos(v*5.7+t*.4)+off;
      const a=sin(5.1*v+.55*t), b=sin(7*v-t*.46);
      const freq=6.9+cos(4*v+t*.4);
      const size=(.78+.84*v)*(W>540?1:.76);
      for(let i=0;i<cols;i++){
        const u=i/cols;
        const x=start+squeeze*u+.052*sin(6.6*v+u*5+t*.34);
        if(x<0||x>1.01)continue;
        const theta=(x-crest)*freq;
        const mound=exp(-theta*theta*.54);
        const y=.57+depth*.46-(.27+.11*a)*mound+(.105+.044*b)*sin(x*7.9+5.9*v+.5*t)+.07*cos(13.5*x-4*v-.57*t)+up*sin(x*3.1)+.07*(.5-x);
        const fade=Math.min(1,Math.max(0,(x-.016)/.32));
        const level=opacity*fade*(.91+.09*cos(theta));
        if(level<.04)continue;
        ctx.fillStyle=palette[Math.min(23,Math.floor(level*24))];
        ctx.beginPath();ctx.arc((x*.96+.04)*W,(.5+.73*(y-.47))*H,size*(.58+.42*fade),0,2*PI);ctx.fill()
      }
    }
  }
  function anim(now){
    if(!visible||paused||document.hidden){frame=0;last=0;return}
    if(!last||now-last>39){phase+=Math.min(.08,(now-(last||now))/1000)*.62;last=now;px+=(tx-px)*.075;py+=(ty-py)*.075;paint()}
    frame=requestAnimationFrame(anim)
  }
  function run(){if(!frame&&visible&&!paused)frame=requestAnimationFrame(anim)}
  function resize(){W=canvas.clientWidth;H=canvas.clientHeight;scale=Math.min(devicePixelRatio,2);canvas.width=W*scale;canvas.height=H*scale;ctx.setTransform(scale,0,0,scale,0,0);paint()}
  function label(){toggle.title=paused?'Reproducir animación':'Pausar animación';toggle.setAttribute('aria-label',toggle.title);toggle.querySelector('use').setAttribute('href',paused?'#play':'#pause')}
  toggle.onclick=()=>{paused=!paused;label();run()};
  canvas.onpointermove=e=>{tx=e.offsetX/W;ty=e.offsetY/H};
  canvas.onpointerleave=()=>{tx=.6;ty=.5};
  label();resize();new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(canvas);
  document.addEventListener('visibilitychange',run);
})();
