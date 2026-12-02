'use strict';
// Optional decoration: failure must never disable the existing text helper.
(() => {
 const launch=document.getElementById('askITLab');
 if(!launch)return;
 const visual=document.createElement('span');visual.className='itlab-helper-avatar';visual.setAttribute('aria-hidden','true');
 const fallback=document.createElement('span');fallback.className='itlab-helper-fallback';fallback.textContent='🤖';visual.append(fallback);launch.prepend(visual);
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=false,animation,ready=false;
 try{paused=localStorage.getItem('itlab-helper-motion')==='paused';}catch{}
 const panel=document.getElementById('itlabBotDialog');
 const control=document.createElement('button');control.type='button';control.className='itlab-helper-motion';control.setAttribute('aria-label','Pause helper animation');
 const intro=panel?.querySelector('.itlab-bot-intro');
 if(intro)intro.after(control);
 function updateControl(){
  control.disabled=media.matches;
  control.textContent=media.matches?'Motion reduced by device setting':paused?'▶ Enable helper motion':'Ⅱ Pause helper motion';
  control.setAttribute('aria-label',control.textContent);
  control.setAttribute('aria-pressed',String(paused||media.matches));
 }
 function still(){if(ready)animation.goToAndStop(0,true);}
 function replay(){if(ready&&!paused&&!media.matches&&!document.hidden&&!panel?.open)animation.goToAndPlay(0,true);}
 function apply(){updateControl();if(paused||media.matches||document.hidden||panel?.open)still();else replay();}
 control.onclick=()=>{paused=!paused;try{localStorage.setItem('itlab-helper-motion',paused?'paused':'play');}catch{}apply();};
 media.addEventListener('change',apply);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)still();});
 launch.addEventListener('pointerenter',replay);launch.addEventListener('focus',replay);
 launch.addEventListener('click',still);
 panel?.addEventListener('close',()=>{if(ready)animation.goToAndStop(0,true);});
 updateControl();
 function initialise(){
  if(!window.lottie)return;
  try{
   const canvas=document.createElement('span');canvas.className='itlab-helper-render';visual.append(canvas);
   animation=window.lottie.loadAnimation({container:canvas,renderer:'svg',loop:false,autoplay:false,path:'./assets/helper/green-helper.json?v=2',rendererSettings:{preserveAspectRatio:'xMidYMid meet'}});
   animation.addEventListener('DOMLoaded',()=>{ready=true;fallback.hidden=true;visual.classList.add('is-ready');apply();});
   animation.addEventListener('data_failed',()=>{canvas.remove();fallback.hidden=false;});
  }catch{fallback.hidden=false;}
 }
 if(window.lottie)initialise();
 else{
  const script=document.createElement('script');script.src='./vendor/lottie/lottie-svg-5.13.0.min.js';script.onload=initialise;document.head.append(script);
 }
})();
