'use strict';
const $=id=>document.getElementById(id), key='itlab-public-v1';
let state={briefText:'',draft:'',requirements:'',marks:{},answers:[],theme:'system',size:'100'};
function valid(x){return x&&typeof x==='object'&&(x.briefText===undefined||(typeof x.briefText==='string'&&x.briefText.length<=2000000))&&typeof x.draft==='string'&&x.draft.length<=2000000&&typeof x.requirements==='string'&&x.marks&&typeof x.marks==='object'&&!Array.isArray(x.marks)&&Object.values(x.marks).every(v=>typeof v==='boolean')&&(x.longAnswers===undefined||(x.longAnswers&&typeof x.longAnswers==='object'&&!Array.isArray(x.longAnswers)&&Object.values(x.longAnswers).every(v=>typeof v==='string'&&v.length<=100000)))&&Array.isArray(x.answers)&&x.answers.length<=10000&&x.answers.every(v=>v&&typeof v.id==='string'&&typeof v.correct==='boolean')&&['system','light','dark'].includes(x.theme)&&['100','120','140'].includes(x.size);}
try{const x=JSON.parse(localStorage.getItem(key));if(valid(x))state=x;}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state));$('saveState').textContent='Saved on this browser.';}catch{$('saveState').textContent='Browser saving is unavailable. Download a backup before closing.';}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const n=crypto.getRandomValues(new Uint32Array(1))[0];const j=n%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
let current='home',trail=[];
function show(id,history=true){if(id==='modules')id='assignments';if(!$(id)||$(id).tagName!=='SECTION')return;if(history&&current!==id)trail.push(current);document.querySelectorAll('main>section').forEach(s=>s.hidden=s.id!==id);current=id;$('menu').value=id;updateSectionEndNav();$('back').hidden=id==='home';stopReading();window.scrollTo(0,0);$(id).querySelector('h1').tabIndex=-1;$(id).querySelector('h1').focus();}
const mainMenu = $('menu');
const sectionOptions = Array.from(mainMenu.options);
const endChoice = $('sectionEndChoice');
const endNext = $('sectionEndNext');
for (const option of sectionOptions.slice(1)) endChoice.append(option.cloneNode(true));
function updateSectionEndNav() {
 $('sectionEndNav').hidden = current === 'home';
 endChoice.value = '';
 const next = sectionOptions[mainMenu.selectedIndex + 1];
 endNext.hidden = !next;
 endNext.dataset.section = next?.value || '';
 endNext.textContent = next ? 'Next: '+next.textContent.replace(/^\S+\s+/, '') : '';
}
$('sectionEndHome').onclick = () => {
 show('home');
 mainMenu.focus({preventScroll:true});
};
endNext.onclick = () => show(endNext.dataset.section);
endChoice.onchange = () => { if(endChoice.value)show(endChoice.value); };
$('menu').onchange=e=>show(e.target.value);$('back').onclick=()=>show(trail.pop()||'home',false);$('close').onclick=()=>show('home');document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
function theme(){const dark=state.theme==='dark'||state.theme==='system'&&matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=dark?'dark':'light';document.documentElement.style.setProperty('--itlab-text-size',state.size+'%');}
$('theme').value=state.theme;$('textSize').value=state.size;theme();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',theme);
$('theme').onchange=e=>{state.theme=e.target.value;theme();save();};$('textSize').onchange=e=>{state.size=e.target.value;theme();save();};
let readingRun=0,readingMode='idle',readingUtterance=null;
function readingButton(){const b=$('read');b.textContent=readingMode==='speaking'?'⏸ Pause reading':readingMode==='paused'?'▶ Resume reading':'▶ Read aloud';b.setAttribute('aria-label',readingMode==='speaking'?'Pause reading aloud':readingMode==='paused'?'Resume reading aloud':'Play: read this section aloud');b.setAttribute('aria-pressed',String(readingMode==='speaking'));}
let lessonAudio;
for(const audio of document.querySelectorAll('.park-evidence-lesson audio')){
 audio.addEventListener('play',()=>{
  if(lessonAudio!==audio){stopReading();lessonAudio=audio;}
  readingMode='speaking';readingButton();
 });
 audio.addEventListener('pause',()=>{if(lessonAudio===audio){readingMode='paused';readingButton();}});
 audio.addEventListener('ended',()=>{if(lessonAudio===audio){readingMode='idle';readingButton();}});
 const lesson=audio.closest('details');
 lesson.addEventListener('toggle',()=>{if(!lesson.open&&lessonAudio===audio)stopReading();});
}
function stopReading(){if(lessonAudio){const audio=lessonAudio;lessonAudio=null;audio.pause();audio.currentTime=0;}readingRun++;readingMode='idle';readingUtterance=null;if('speechSynthesis'in window)speechSynthesis.cancel();readingButton();}
$('read').onclick=()=>{
 if(current==='posters'){
  const audio=$('posters').querySelector('.park-evidence-lesson[open] audio');
  if(!audio)return;
  if(!audio.paused)audio.pause();
  else audio.play().catch(()=>{readingMode='idle';readingButton();});
  return;
 }

 if(!('speechSynthesis'in window)){alert('Read aloud is unavailable in this browser.');return;}
 if(readingMode==='speaking'){speechSynthesis.pause();readingMode='paused';readingButton();return;}
 if(readingMode==='paused'){speechSynthesis.resume();readingMode='speaking';readingButton();return;}
 stopReading();const text=$(current).innerText.trim();if(!text)return;
 const chunks=text.match(/[^.!?]+[.!?]*|.+/g)||[text],run=readingRun;let i=0;readingMode='speaking';readingButton();
 function next(){if(run!==readingRun)return;if(i>=chunks.length){readingMode='idle';readingUtterance=null;readingButton();return;}const u=new SpeechSynthesisUtterance(chunks[i++]);readingUtterance=u;u.lang='en-GB';u.onend=()=>{if(run===readingRun)next();};u.onerror=()=>{if(run===readingRun){readingMode='idle';readingUtterance=null;readingButton();}};speechSynthesis.speak(u);}
 next();
};
readingButton();
function download(name,text,type='text/plain'){const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('draft').value=state.draft;$('requirements').value=state.requirements;
for(const [id,field]of[['draft','draft'],['requirements','requirements']])$(id).oninput=e=>{state[field]=e.target.value;save();};
let importRun=0;
$('document').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;const run=++importRun,status=$('documentStatus');
 $('document').disabled=true;$('briefFile').disabled=true;$('prepareAIReview').disabled=true;$('checkDraft').disabled=true;$('review').setAttribute('aria-busy','true');
 status.textContent='Reading '+f.name+' on this device…';
 try{
  const result=await window.ITLabImport.read(f,text=>{if(run===importRun)status.textContent=text;});
  if(run!==importRun)return;
  if($('draft').value.trim()&&$('draft').value!==result.text&&!confirm('Replace the text currently in the assignment box with this file?')){status.textContent='Import cancelled. Your existing text is unchanged.';return;}
  $('draft').value=state.draft=result.text;window.ITLabAssignmentFacts={text:result.text,facts:result.facts||null};save();$('reviewResult').textContent='';$('draft').dispatchEvent(new Event('input',{bubbles:true}));
  status.textContent=f.name+' loaded. '+result.note+' This has not submitted your assignment to the university.';
 }catch(error){status.textContent=(error?.message||'The file could not be read.')+' Your existing text is unchanged.';}
 finally{if(run===importRun){$('document').disabled=false;$('briefFile').disabled=false;$('prepareAIReview').disabled=false;$('checkDraft').disabled=false;$('review').removeAttribute('aria-busy');$('document').value='';}}
};

$('saveDraft').onclick=()=>download('IT_lab_1_draft.txt',$('draft').value);
$('exportProgress').onclick=()=>download('IT_lab_1_backup.json',JSON.stringify({version:1,savedAt:new Date().toISOString(),state},null,2),'application/json');
$('restoreProgress').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>15000000)throw Error();const x=JSON.parse(await f.text());if(x.version!==1||!valid(x.state))throw Error();if(!confirm('Replace the study data on this browser with this backup?'))return;state=x.state;save();location.reload();}catch{alert('This is not a supported IT lab 1 study backup.');}};
$('clearData').onclick=()=>{if(confirm('Clear this browser’s saved progress and draft? Download a backup first if needed.')){try{localStorage.removeItem(key);}catch{}location.reload();}};
const classes=[{"campus": "Aston", "classCode": "(0124/BNU-BMFL5/2W-TH)A/963/66", "code": "BM533", "name": "Contemporary Business Economics", "dates": "28 Sep 2026 - 24 Jan 2027", "day": "Wednesday", "time": "09:30 - 12:30", "room": "E-IT Lab -1", "lecturer": "Mrs. Dallendyshe Lashi"}, {"campus": "Aston", "classCode": "(0124/BNU-BMFL5/2W-TH)A/961/66", "code": "MG529", "name": "Strategic Marketing", "dates": "28 Sep 2026 - 24 Jan 2027", "day": "Wednesday", "time": "13:30 - 16:30", "room": "E-IT Lab -1", "lecturer": "Mrs. Lina Du"}, {"campus": "Aston", "classCode": "(0124/BNU-BMFL5/2W-TH)A/1013/66", "code": "BM562", "name": "Consulting in practice", "dates": "28 Sep 2026 - 24 Jan 2027", "day": "Thursday", "time": "09:30 - 12:30", "room": "E-IT Lab -1", "lecturer": "Mrs. Saranya Geethu Mohan"}, {"campus": "Aston", "classCode": "(0124/BNU-BMFL5/2W-TH)A/962/66", "code": "BM522", "name": "Project Management", "dates": "28 Sep 2026 - 24 Jan 2027", "day": "Thursday", "time": "13:30 - 16:30", "room": "E-IT Lab -1", "lecturer": "Mrs. Saranya Geethu Mohan"}];
$('classList').innerHTML=classes.map(x=>'<article><h2>'+esc(x.day+' · '+x.time)+'</h2><h3>'+esc(x.code+' · '+x.name)+'</h3><dl class="class-details">'+[['Campus',x.campus],['Class code',x.classCode],['From - To Date',x.dates],['Classroom',x.room],['Lecturer',x.lecturer]].map(([label,value])=>'<dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd>').join('')+'</dl></article>').join('');
let questions=[],cards=[],assignments=[],deck=[],cardIndex=0,session=[],position=0,results=[],checked=false,deadline=0,interval;
const entry=[{id:'entry-1',level:'entry',topic:'Risk',question:'A possible future supplier delay is a risk, even if it has not happened.',options:['True','False'],answer:0,why:'Risk concerns uncertainty. Assess its likelihood and potential impact, and plan a response.'},{id:'entry-2',level:'entry',topic:'Planning',question:'A project plan should never be reviewed after work begins.',options:['True','False'],answer:1,why:'Monitor actual performance against the approved plan and manage changes through suitable controls.'},{id:'entry-3',level:'entry',topic:'Quality',question:'Completing a product on time automatically proves it meets the agreed quality requirements.',options:['True','False'],answer:1,why:'Time and quality are separate performance aspects. Check the agreed acceptance and quality criteria.'},{id:'entry-4',level:'entry',topic:'Stakeholders',question:'People affected by a project can be stakeholders even if they are outside the project team.',options:['True','False'],answer:0,why:'Stakeholders include people or groups who affect, or are affected by, the project.'},{id:'entry-5',level:'entry',topic:'Business case',question:'A project’s expected benefits should be compared with costs and risks when judging whether it remains justified.',options:['True','False'],answer:0,why:'Continuing the project should remain worthwhile as circumstances and evidence change.'}];
function summary(){const n=state.answers.length,c=state.answers.filter(x=>x.correct).length;$('studySummary').textContent=n?`Practice accuracy: ${Math.round(c/n*100)}% across ${n} answers. This is not an exam-readiness guarantee.`:'';}
function renderCard(){
 const count=cards.filter(c=>state.marks['flash-reviewed-'+c.id]).length,pct=cards.length?Math.round(count/cards.length*100):0;
 $('flashProgress').value=pct;$('flashPercent').textContent=pct+'% reviewed ('+count+'/'+cards.length+'). Reviewing is not an exam-readiness score.';
 $('again').disabled=!deck.length;
 if(cardIndex>=deck.length){$('flashCard').innerHTML='<h2>Flashcard session complete</h2><p>You reached the end of this deck. Choose Start over to practise it again. Saved progress is kept.</p>';$('reveal').disabled=$('know').disabled=true;return;}
 const c=deck[cardIndex];if(!c)return;
 $('flashCard').innerHTML='<p>Flashcard '+(cardIndex+1)+' of '+deck.length+'</p><h2>'+esc(c.question)+'</h2><div id="cardAnswer" hidden><p>'+esc(c.answer)+'</p>'+(c.example?'<p>Example: '+esc(c.example)+'</p>':'')+'</div>';
 $('reveal').disabled=false;$('know').disabled=true;
}
$('reveal').onclick=()=>{const answer=$('cardAnswer');if(!answer)return;stopReading();answer.hidden=false;$('reveal').disabled=true;$('know').disabled=false;};
$('know').onclick=()=>{const c=deck[cardIndex],answer=$('cardAnswer');if(!c||!answer||answer.hidden)return;stopReading();state.marks['flash-reviewed-'+c.id]=true;cardIndex++;save();renderCard();};
$('again').onclick=()=>{if(!deck.length)return;stopReading();cardIndex=0;renderCard();};
function finish(reason){clearInterval(interval);deadline=0;$('choices').replaceChildren();$('question').textContent='Session complete';$('nextQuestion').hidden=true;const good=results.filter(x=>x.correct).length;$('feedback').className='';$('feedback').textContent=`${reason} ${good} correct from ${results.length} answered (${session.length} in the session). Review explanations and try a new shuffled session.`;$('timer').textContent='';summary();}
function tick(){const seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));$('timer').textContent=`Time remaining ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;if(!seconds)finish('60 minutes elapsed.');}
function renderQuestion(){if(position>=session.length){finish('All questions answered.');return;}checked=false;const q=session[position];$('quizProgress').textContent=`Question ${position+1} of ${session.length}`;$('question').innerHTML='<h2>'+esc(q.question)+'</h2>';$('feedback').textContent='';$('feedback').className='';$('nextQuestion').hidden=true;$('choices').replaceChildren();shuffle(q.options.map((text,index)=>({text,index}))).forEach(o=>{const b=document.createElement('button');b.textContent=o.text;b.onclick=()=>{if(checked||!deadline)return;if(Date.now()>=deadline){finish('60 minutes elapsed.');return;}checked=true;const correct=o.index===q.answer;b.className=correct?'correct':'wrong';$('choices').querySelectorAll('button').forEach(x=>x.disabled=true);$('feedback').className=correct?'correct':'wrong';$('feedback').textContent=(correct?'Correct. ':'Incorrect. Correct answer: '+q.options[q.answer]+'. ')+q.why;const record={id:q.id,correct};results.push(record);state.answers.push(record);state.answers=state.answers.slice(-10000);save();$('nextQuestion').hidden=false;summary();};$('choices').append(b);});}
$('startQuiz').onclick=()=>{if(deadline&&!confirm('End the current session and start a new one?'))return;clearInterval(interval);const level=$('level').value;session=shuffle(questions.filter(q=>level==='all'||q.level===level));position=0;results=[];deadline=Date.now()+3600000;renderQuestion();tick();interval=setInterval(tick,500);};$('nextQuestion').onclick=()=>{if(!checked)return;position++;renderQuestion();};document.addEventListener('visibilitychange',()=>{if(deadline)tick();});
function renderAssignments(){const q=$('assignmentSearch').value.toLowerCase();$('assignmentList').innerHTML=assignments.filter(a=>q.split(/\s+/).filter(Boolean).every(term=>(a.code+' '+a.name+' '+a.assessmentCode).toLowerCase().includes(term))).map(a=>{const due=new Date(a.due+'T14:00:00Z'),days=Math.ceil((due-Date.now())/86400000);return '<article><h2>'+esc(a.code+' · '+a.assessmentCode+' · '+a.name)+'</h2><p>Deadline: '+esc(a.due)+' before 14:00 UK time · '+(days<0?'Deadline passed':days===0?'Due today':days+' days remaining')+'</p><a href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer">Open assignment brief ↗</a></article>';}).join('')||'<p>No matching assignments.</p>';}$('assignmentSearch').oninput=renderAssignments;
const loopStudent = $('loopStudent');
const studentScene = document.querySelector('.itlab-student-scene');
const studentMotion = matchMedia('(prefers-reduced-motion: reduce)');
let studentLoopEnabled = true;
try { studentLoopEnabled = localStorage.getItem('itlab-student-loop') !== 'off'; } catch {}
function updateStudentLoop() {
 const enabled = studentLoopEnabled && !studentMotion.matches;
 studentScene.toggleAttribute('data-loop', enabled);
 loopStudent.checked = enabled;
 loopStudent.disabled = studentMotion.matches;
}
loopStudent.onchange = () => {
 studentLoopEnabled = loopStudent.checked;
 try { localStorage.setItem('itlab-student-loop', studentLoopEnabled ? 'on' : 'off'); } catch {}
 updateStudentLoop();
};
studentMotion.addEventListener('change', updateStudentLoop);
updateStudentLoop();

const downloadBarcode = $('downloadBarcode');
downloadBarcode.addEventListener('click', event => {
 if (event.defaultPrevented) return;
 downloadBarcode.setAttribute('data-requested', '');
 downloadBarcode.setAttribute('aria-label', 'Download barcode again');
 downloadBarcode.title = 'Download requested. Tap to download again.';
});

const updateAppButton = $('updateAppNow');
const updateAppMessage = $('appUpdateMessage');
const currentRelease = document.documentElement.dataset.release;
const pendingReleaseKey = 'itlab-pending-release';
const updateLabels = {
 idle: 'Update the app',
 checking: 'Checking…',
 ready: 'Please update',
 updating: 'Updating…',
 updated: 'Update ✓',
 current: 'Update ✓',
 offline: 'No service',
 error: 'Try again'
};
let availableRelease;
let checkingForUpdate = false;

function showUpdateStatus(state, message, status = updateAppMessage) {
 updateAppButton.dataset.state = state;
 updateAppButton.textContent = updateLabels[state];
 if (state === 'updated') updateAppButton.setAttribute('aria-label', 'App updated. Check for updates');
 else if (state === 'current') updateAppButton.setAttribute('aria-label', 'App is up to date. Check again');
 else updateAppButton.removeAttribute('aria-label');
 status.textContent = message;
 status.hidden = false;
}

try {
 const pendingRelease = sessionStorage.getItem(pendingReleaseKey);
 if (pendingRelease) {
  sessionStorage.removeItem(pendingReleaseKey);
  if (pendingRelease === currentRelease) showUpdateStatus('updated', 'IT Lab has been updated.');
  else {
   availableRelease = pendingRelease;
   showUpdateStatus('error', 'The update did not load. Please try again.');
  }
 }
} catch {}

async function checkForAppUpdate(status) {
 if (checkingForUpdate) return;
 if (!navigator.onLine) {
  showUpdateStatus('offline', 'No internet connection. Reconnect to check for updates.', status);
  return;
 }
 checkingForUpdate = true;
 showUpdateStatus('checking', 'Checking for a new version of IT Lab.', status);
 let reloading = false;
 try {
  const url = new URL('./index.html', location.href);
  url.searchParams.set('check-update', '');
  const response = await fetch(url, {cache:'no-store', signal:AbortSignal.timeout(8000)});
  if (!response.ok) throw Error('Update check failed');
  const release = new DOMParser().parseFromString(await response.text(), 'text/html').documentElement.dataset.release;
  if (!release) throw Error('Release information missing');
  if (release === currentRelease) {
   availableRelease = undefined;
   showUpdateStatus('current', 'Your app is up to date.', status);
   return;
  }
  availableRelease = release;
  try { sessionStorage.setItem(pendingReleaseKey, release); } catch {}
  showUpdateStatus('updating', 'Loading the new version of IT Lab.', status);
  location.reload();
  reloading = true;
 } catch {
  showUpdateStatus(navigator.onLine ? 'error' : 'offline', 'Could not check for updates. Please try again when online.', status);
 } finally {
  if (!reloading) checkingForUpdate = false;
 }
}

$('refreshApp').onclick = () => checkForAppUpdate($('refreshAppStatus'));
updateAppButton.onclick = () => checkForAppUpdate(updateAppMessage);
addEventListener('online', () => {
 if (updateAppButton.dataset.state === 'offline') {
  showUpdateStatus(availableRelease ? 'ready' : 'idle', availableRelease ? 'A new version of IT Lab is ready.' : '');
 }
});

function watchForAppUpdates(registration) {
 const worker = navigator.serviceWorker;
 worker.addEventListener('controllerchange', () => {
  worker.controller?.postMessage('itlab-release');
 });
 worker.addEventListener('message', ({source,data}) => {
  if (source === worker.controller && data?.type === 'itlab-release' &&
      typeof data.release === 'string' && data.release !== document.documentElement.dataset.release) {
   availableRelease = data.release;
   if (!checkingForUpdate) showUpdateStatus('ready', 'A new version of IT Lab is ready. Please update.');
  }
 });
 function check() {
  if (navigator.onLine && !document.hidden) registration.update().catch(() => {});
 }
 document.addEventListener('visibilitychange', check);
 addEventListener('online', check);
 setInterval(check, 5 * 60 * 1000);
}
function connection(){const status=$('connection');status.hidden=navigator.onLine;status.textContent=navigator.onLine?'':'Offline';}addEventListener('online',connection);addEventListener('offline',connection);connection();summary();
Promise.all(['questions','flashcards','assignments'].map(n=>fetch('./'+n+'.json').then(r=>{if(!r.ok)throw Error(n);return r.json();}))).then(([q,c,a])=>{questions=[...entry,...q];cards=[...c,...questions.map(q=>({id:'question-'+q.id,question:q.question,answer:q.options[q.answer]+' '+q.why}))];assignments=a;deck=shuffle(cards);renderCard();renderAssignments();}).catch(()=>{$('offlineState').textContent='Learning files could not load. Reconnect and reload to complete the first download.';$('startQuiz').disabled=true;});
if('serviceWorker'in navigator){navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(async reg=>{watchForAppUpdates(reg);const worker=reg.installing||reg.waiting;if(worker)await new Promise((resolve,reject)=>{worker.addEventListener('statechange',()=>{if(worker.state==='activated')resolve();if(worker.state==='redundant')reject();});});await navigator.serviceWorker.ready;$('offlineState').textContent='Ready for offline use.';}).catch(()=>{$('offlineState').textContent='Offline installation is unavailable. Keep using the website online.';});}else $('offlineState').textContent='This browser does not support offline installation.';


const posterViewer = $('posterViewer');
const posterLinks = [...document.querySelectorAll('[data-poster-view]')];
let posterIndex = 0;
let posterOpener;
function showPoster(index) {
 posterIndex = index;
 const link = posterLinks[index];
 const title = link.closest('.park-evidence-lesson').querySelector('summary').textContent;
 const image = $('posterImage');
 image.alt = link.closest('figure').querySelector('img').alt;
 image.src = link.href;
 $('posterViewerTitle').textContent = title;
 $('posterPosition').textContent = `Poster ${index + 1} of ${posterLinks.length}`;
 // Keep focus on the navigation controls when the first or last poster is reached.
 $('posterPrevious').setAttribute('aria-disabled', String(index === 0));
 $('posterNext').setAttribute('aria-disabled', String(index === posterLinks.length - 1));
}
posterLinks.forEach((link,index)=>link.addEventListener('click',event=>{
 if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
 event.preventDefault();
 posterOpener = link;
 showPoster(index);
 posterViewer.showModal();
}));
$('posterBack').onclick = () => posterViewer.close();
$('posterPrevious').onclick = () => { if (posterIndex > 0) showPoster(posterIndex - 1); };
$('posterNext').onclick = () => { if (posterIndex + 1 < posterLinks.length) showPoster(posterIndex + 1); };
posterViewer.addEventListener('close', () => posterOpener?.focus());
