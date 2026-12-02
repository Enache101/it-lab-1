'use strict';
// A browser cannot confirm that a downloaded/shared file was saved on the device.
// Record requests automatically; only the student can confirm a saved copy.
(() => {
 const storageKey='itlab-downloads-v1';
 let states={};
 try { const value=JSON.parse(localStorage.getItem(storageKey)||'{}'); if(value&&typeof value==='object'&&!Array.isArray(value))states=value; } catch {}
 const entries=new Map();
 const helpDialog=document.createElement('dialog');
 helpDialog.id='actionHelpDialog';
 helpDialog.className='action-help-dialog';
 helpDialog.setAttribute('aria-labelledby','actionHelpTitle');
 helpDialog.setAttribute('aria-describedby','actionHelpText');
 helpDialog.innerHTML='<h2 id="actionHelpTitle"></h2><div id="actionHelpText"></div><button type="button" class="action-help-close" autofocus>Close information</button>';
 document.body.append(helpDialog);
 let helpFocus;
 helpDialog.querySelector('button').onclick=()=>helpDialog.close();
 helpDialog.addEventListener('close',()=>{if(helpFocus?.isConnected)helpFocus.focus();});
 function infoButton(title,paragraphs){
  const button=document.createElement('button');button.type='button';button.className='action-info';button.textContent='ⓘ';
  button.setAttribute('aria-label',title+' information');button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls',helpDialog.id);
  button.onclick=()=>{
   helpFocus=button;helpDialog.querySelector('h2').textContent=title;
   const text=helpDialog.querySelector('#actionHelpText');text.replaceChildren();
   for(const content of paragraphs){const p=document.createElement('p');p.textContent=content;text.append(p);}
   helpDialog.showModal();
  };
  return button;
 }
 const downloadHelp=['Green = ready. Red = download requested or saved. After saving, tap I saved it to mark a copy Downloaded.','The app cannot check your Files folder. Status stays on this browser only, and Reset status lets you correct it. You can always download again.','On a phone, your browser may open a preview or sharing options. Choose Save to Files or Download, then return to the app.'];
 const pdfHelp=['View PDF opens a reader inside IT Lab 1. Use Previous page and Next page to move through the document, or A− and A+ to change its size.','Back to IT Lab 1 returns to your place in the app. Save PDF copy opens your device’s sharing or download options. If you cancel those options, no saved copy is confirmed.','For a printed copy, save the PDF and use your device’s Print option. PDF check boxes can be edited in a compatible PDF reader; save the file to keep your ticks.'];
 const actionHelp=[
  ['a[data-pdf-view]','View and save a PDF',pdfHelp],
  ['#pdfReaderSave','Save PDF copy',['Choose where to save the PDF using your device’s sharing or download options. On iPhone, choose Save to Files.','Return to the app afterwards. Confirm I saved it beside the matching download only after you have saved the file. Cancelling the sharing options does not confirm a saved copy.']],
  ['#read','Read aloud',['Press Read aloud to hear the current section. Use the same button to pause and resume.','Speech uses your device’s voice service. Available voices and offline support depend on your browser. Keep the written text available alongside the audio.']],
  ['#play','Play with voice',['Press Play with voice to hear the scene dialogue and move through the story. Use the same button to pause. Previous and Next let you move at your own pace.','This uses your device’s speech service. If a voice is unavailable, read the selectable dialogue instead.']],
  ['#play-all','Play the film',['Play whole lesson starts the narrated film. Use the video controls to pause, adjust volume or show captions. Choose a scene to jump to a topic.','Watching here needs internet. Download the MP4 to watch an offline copy in your device’s video player.']],
  ['#bankDownload, #bmDownload','Download your study notes',['This saves your current answer plans or longer-answer notes as a file. Choose a download location if your browser asks.','Your writing also stays on this browser. Keep a study backup if you want to restore your progress later.']],
  ['#prepareAIReview','Prepare an AI review request',['This downloads the reviewer policy, brief and assignment as one text request for an AI service. It does not run AI or transmit the documents.','Review the file and remove personal or client-confidential details before sharing it. Keep the original assignment and choose whether to accept any wording suggestions.']],
  ['#saveDraft','Download draft as text',['This saves the text currently in the draft box as a plain-text file. Check your Downloads or Files folder.','A text file does not keep Word formatting. Open it in your preferred editor if you want to continue writing.']],
  ['#exportProgress','Download a study backup',['Save this backup file somewhere you can find it. It contains study progress and saved draft text from this browser.','To restore it, use Restore a study backup in Settings and select the file. Keep backups private, particularly when using a shared device.']],
  ['#clearData','Clear study data',['This removes the app’s saved study progress and drafts from this browser. Download a study backup first if you want to keep them.','It does not delete documents already saved in your device’s Downloads or Files folder.']],
  ['#print','Print this guide',['This opens your browser’s print options. Choose a printer, or Save as PDF when your device offers it.','Check the preview and paper size before printing.']],
  ['#checkDraft','Review the brief and assignment',['Upload or paste the brief first, confirm its module, assessment and year, then add the student assignment as the second document. Enter the actual word range and requirement phrases from that brief.','Run local checks shows limited text and reference signals. It is not an AI review, source verification, grade or full Word-layout inspection. Use the final checklist for manual checks.']]
 ];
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
  control.before(wrap);
  const row=document.createElement('span');row.className='action-help';
  row.append(control,infoButton('Download colours',downloadHelp));wrap.append(row);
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
 function scan(){
  document.querySelectorAll('a[download]:not([data-download-registered]):not([data-plain-download])').forEach(register);
  for(const [selector,title,paragraphs] of actionHelp){
   document.querySelectorAll(selector).forEach(control=>{
    if(control.dataset.infoRegistered)return;control.dataset.infoRegistered='true';
    const wrap=document.createElement('span');wrap.className='action-help';control.before(wrap);wrap.append(control,infoButton(title,paragraphs));
   });
  }
 }
 document.addEventListener('click',event=>{const a=event.target.closest('a[download]:not([data-plain-download])');if(a&&!event.defaultPrevented&&event.button===0)request(a.href);});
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
    const wrapper=control.closest('.download-control');
    if(wrapper?.classList.contains('download-control'))wrapper.replaceWith(control);
    delete control.dataset.downloadRegistered;delete control.dataset.downloadKey;
   }
  }
  scan();
 }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
})();
