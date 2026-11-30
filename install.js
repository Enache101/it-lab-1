'use strict';
(() => {
 const buttons=[...document.querySelectorAll('[data-install]')];
 const dialog=document.getElementById('installDialog');
 const action=document.getElementById('installConfirm');
 const status=document.getElementById('installStatus');
 const choice=document.getElementById('installDevice');
 const row=document.getElementById('installChoiceActions');
 const info=document.getElementById('installInfo');
 const hint=document.getElementById('installDetected');
 const displayMode=window.matchMedia('(display-mode: standalone)');
 const names={ios:'iPhone or iPad',android:'Android',desktop:'Windows or Chromebook',mac:'Mac'};
 let pendingPrompt=null,installedThisVisit=false,busy=false,opener=null;
 const ua=navigator.userAgent,system=navigator.userAgentData?.platform||navigator.platform||'';
 const actualPlatform=/iPad|iPhone|iPod/.test(ua)||(/Macintosh|MacIntel/.test(ua+' '+system)&&navigator.maxTouchPoints>1)?'ios':/Android/i.test(ua+' '+system)?'android':/Macintosh|MacIntel|macOS/i.test(ua+' '+system)?'mac':'desktop';
 const standalone=()=>displayMode.matches||navigator.standalone===true;
 const canPrompt=()=>pendingPrompt&&choice.value===actualPlatform&&choice.value!=='ios'&&!standalone()&&!installedThisVisit;
 function refresh(){
  row.hidden=!names[choice.value];
  action.hidden=!canPrompt();action.disabled=busy;
  buttons.forEach(button=>{button.disabled=busy;button.textContent=standalone()||installedThisVisit?'✓ App added · Instructions':'📲 Add to Home Screen';});
  if(!names[choice.value]){hint.textContent='Choose your device to see the button and its instructions.';return;}
  info.setAttribute('aria-label',names[choice.value]+' Home Screen instructions');
  hint.textContent=standalone()||installedThisVisit?'IT Lab 1 is open as an app or has just been added on this device.':'Tap ⓘ for '+names[choice.value]+' instructions. Your browser may require you to add the app from its own menu.';
  dialog.querySelectorAll('[data-platform]').forEach(item=>{item.hidden=item.dataset.platform!==choice.value;item.open=item.dataset.platform===choice.value;});
  document.getElementById('installTitle').textContent='Add IT Lab 1 · '+names[choice.value];
 }
 function showInstructions(button){
  if(!names[choice.value]){choice.focus();return;}
  opener=button===action?info:button;refresh();if(!dialog.open)dialog.showModal();
 }
 async function install(button){
  if(!canPrompt()){showInstructions(button);return;}
  if(busy)return;
  const prompt=pendingPrompt;pendingPrompt=null;busy=true;refresh();
  try{
   const result=await prompt.prompt();const outcome=result||await prompt.userChoice;
   status.textContent=outcome?.outcome==='accepted'?'Installation requested. Follow your browser’s confirmation.':'Nothing was added. You can follow the browser-menu steps below or try later.';
  }catch{status.textContent='The install prompt could not open. Use the steps below.';}
  finally{busy=false;showInstructions(button);}
 }
 choice.addEventListener('change',()=>{status.textContent='';refresh();});
 info.addEventListener('click',()=>showInstructions(info));
 buttons.forEach(button=>button.addEventListener('click',()=>install(button)));
 action.addEventListener('click',()=>install(action));
 document.getElementById('installClose').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{if(opener?.isConnected&&!opener.hidden)opener.focus();});
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();pendingPrompt=event;refresh();});
 window.addEventListener('appinstalled',()=>{installedThisVisit=true;pendingPrompt=null;status.textContent='IT Lab 1 was added on this device.';refresh();});
 displayMode.addEventListener?.('change',refresh);
 refresh();
})();
