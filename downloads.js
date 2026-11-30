'use strict';
// A browser cannot confirm that a downloaded/shared file was saved on the device.
// Record requests automatically; only the student can confirm a saved copy.
(() => {
 const storageKey='itlab-downloads-v1';
 let states={};
 try { const value=JSON.parse(localStorage.getItem(storageKey)||'{}'); if(value&&typeof value==='object'&&!Array.isArray(value))states=value; } catch {}
 const entries=new Map();
 function keyFor(href){try{const u=new URL(href,location.href);return u.origin===location.origin?u.pathname+u.search:null;}catch{return null;}}
 function save(){try{localStorage.setItem(storageKey,JSON.stringify(states));}catch{}}
 function draw(key){
  for(const item of entries.get(key)||[]){
   const state=states[key]?.state;
   item.control.dataset.downloadState=state||'ready';
   item.note.textContent=state==='saved'?'✓ Downloaded · you confirmed a saved copy':state==='requested'?'↓ Download started · check your Downloads or Files':'↓ Ready to download';
   item.confirm.hidden=state!=='requested'; item.reset.hidden=!state;
   item.control.title=state==='saved'?'You confirmed a saved copy. You can download it again.':state==='requested'?'Download requested. Check that you saved the file.':'Download a copy to your device';
  }
 }
 function request(href){const key=keyFor(href);if(!key)return; if(states[key]?.state!=='saved'){states[key]={state:'requested'};save();}draw(key);}
 function register(control){
  if(control.dataset.downloadRegistered)return;
  const key=keyFor(control.dataset.downloadFile||control.href);if(!key)return;
  control.dataset.downloadRegistered='true';control.dataset.downloadKey=key;
  const wrap=document.createElement('span');wrap.className='download-control';
  control.before(wrap);wrap.append(control);
  const note=document.createElement('small');note.className='download-note';note.setAttribute('role','status');
  const actions=document.createElement('span');actions.className='download-actions';
  const confirm=document.createElement('button');confirm.type='button';confirm.textContent='✓ I saved it';
  confirm.setAttribute('aria-label','Confirm you saved '+(control.textContent||'this file').replace(/download/ig,'').trim());
  const reset=document.createElement('button');reset.type='button';reset.textContent='↺ Reset status';
  confirm.onclick=()=>{states[key]={state:'saved'};save();draw(key);};
  reset.onclick=()=>{delete states[key];save();draw(key);};
  actions.append(confirm,reset);wrap.append(note,actions);
  if(!entries.has(key))entries.set(key,[]);
  entries.get(key).push({control,note,confirm,reset});draw(key);
 }
 function scan(){document.querySelectorAll('a[download]:not([data-download-registered])').forEach(register);}
 document.addEventListener('click',event=>{const a=event.target.closest('a[download]');if(a&&!event.defaultPrevented&&event.button===0)request(a.href);});
 document.addEventListener('itlab-download-requested',event=>request(event.detail?.url));
 window.addEventListener('storage',event=>{if(event.key===storageKey){try{states=JSON.parse(event.newValue||'{}')||{};}catch{states={};}entries.forEach((_,key)=>draw(key));}});
 scan();
 new MutationObserver(changes=>{
  // Story controls reuse the same link for different scene images.
  for(const change of changes){
   const control=change.target;
   if(change.type==='attributes'&&control.matches('a[download][data-download-registered]')){
    const old=control.dataset.downloadKey;
    if(old===keyFor(control.href))continue;
    entries.set(old,(entries.get(old)||[]).filter(item=>item.control!==control));
    const wrapper=control.parentElement;
    if(wrapper?.classList.contains('download-control'))wrapper.replaceWith(control);
    delete control.dataset.downloadRegistered;delete control.dataset.downloadKey;
   }
  }
  scan();
 }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
})();
