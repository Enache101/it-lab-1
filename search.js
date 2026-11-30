'use strict';
(() => {
 const input=document.getElementById('appSearch');
 const results=document.getElementById('appSearchResults');
 const status=document.getElementById('appSearchStatus');
 const clear=document.getElementById('appSearchClear');
 const form=document.getElementById('appSearchForm');
 const modules=[
  {code:'BM522',name:'Project Management',id:2913,tags:'prince2 project planning risk quality change scope governance'},
  {code:'BM533',name:'Contemporary Business Economics',id:2912,tags:'economics behavioural ben jerry business case pestle swot'},
  {code:'BM562',name:'Consulting in Practice',id:2915,tags:'consultancy consulting portfolio reflection skills development cv linkedin'},
  {code:'MG529',name:'Strategic Marketing',id:2914,tags:'marketing strategy segmentation targeting positioning'}
 ];
 const picker=document.getElementById('moduleChoice');
 const moduleContent=document.getElementById('moduleContent');
 let assessments=[],matches=[];
 const normal=s=>String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\b(bm|mg)\s*[- ]?\s*(\d{3})\b/g,'$1$2').replace(/[^a-z0-9]+/g,' ').trim();
 const entries=[];
 const add=(title,words,description,run)=>entries.push({title,words:normal(title+' '+words+' '+description),description,run});
 function navigate(section,target){
  results.hidden=true;status.textContent='';show(section);
  if(target){const node=document.getElementById(target);if(node){node.open=true;node.scrollIntoView({block:'start'});const focus=node.querySelector('summary')||node;focus.tabIndex=-1;focus.focus({preventScroll:true});}}
 }
 function anchor(text,url){const a=document.createElement('a');a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
 function renderModule(){
  const m=modules.find(x=>x.code===picker.value);moduleContent.replaceChildren();if(!m)return;
  const title=document.createElement('h2');title.textContent=m.code+' · '+m.name;moduleContent.append(title);
  const portal=document.createElement('p');portal.append(anchor('Open '+m.code+' course on LSST ↗','https://portal.lsst.ac/course/view.php?id='+m.id));
  moduleContent.append(portal);
  const note=document.createElement('p');note.textContent='University course pages and assignment briefs open separately and may require your LSST sign-in.';moduleContent.append(note);
  if(m.code==='BM522'){
   const p=document.createElement('p');
   for(const [label,section] of [['Open BM522 revision','bm522'],['Open the visual lesson','parkride'],['Open film resources','film']]){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>navigate(section);p.append(b);}
   moduleContent.append(p);
  }else{const p=document.createElement('p');p.textContent='Use the course link for this module’s lecture material. This app currently provides its most extensive revision material for BM522.';moduleContent.append(p);}
  const heading=document.createElement('h3');heading.textContent='Assignment briefs';moduleContent.append(heading);
  const list=document.createElement('ul');
  for(const a of assessments.filter(x=>x.code===m.code)){const item=document.createElement('li');item.append(anchor(a.code+' '+a.assessmentCode+' · '+a.name+' ↗',a.url));list.append(item);}
  if(list.children.length)moduleContent.append(list);
  else{const p=document.createElement('p');p.textContent='Use the LSST course page for its current assessment information.';moduleContent.append(p);}
 }
 for(const m of modules){const option=document.createElement('option');option.value=m.code;option.textContent=m.code+' · '+m.name;picker.append(option);}
 picker.addEventListener('change',renderModule);renderModule();
 const sectionWords={home:'welcome start home',review:'upload import assignment document Word DOCX PDF text file check draft',library:'library libraries libary resources books journals ebooks reading learn',modules:'course courses module code subject',assignments:'homework brief deadline coursework',booking:'presentation booking groups',flashcards:'flash cards memory revise',help:'help instructions support',film:'film video movie transcripts captions companion',parkride:'visual lesson prince2 posters powerpoint pptx',bm522:'BM522 project management mock exam tests revision',quiz:'quiz quizzes practice test questions games',settings:'settings install iphone android home screen backup theme text size',timetable:'timetable teacher lecturer room class schedule'};
 for(const option of document.querySelectorAll('#menu option')){
  add(option.textContent,sectionWords[option.value]||'', 'Page in IT Lab 1',()=>navigate(option.value));
 }
 for(const m of modules)add(m.code+' · '+m.name,m.tags,'Module · course and assignment links',()=>{picker.value=m.code;renderModule();navigate('modules');});
 add('BNU library · student portal','library university books journals ebooks research reading','University link · sign-in may be required',()=>{navigate('library','universityLibrary');});
 for(const detail of document.querySelectorAll('#parkride details[id]')){
  const summary=detail.querySelector('summary');if(summary)add(summary.textContent,detail.textContent,'Visual lesson · explanation and scenario',()=>navigate('parkride',detail.id));
 }
 // Index public resource labels, never a student's drafts, answers or saved notes.
 const resources=new Set();
 for(const a of document.querySelectorAll('main>section a[href]')){
  const href=a.getAttribute('href');if(!/\.(pdf|pptx|txt|mp4|zip)(?:[?#]|$)/i.test(href)||a.hasAttribute('download'))continue;
  const section=a.closest('main>section');const signature=section.id+'|'+href;if(resources.has(signature))continue;resources.add(signature);
  const sectionName=Array.from(document.querySelectorAll('#menu option')).find(x=>x.value===section.id)?.textContent||section.id;
  const heading=a.closest('.pdf-resource')?.querySelector('h2,h3')?.textContent;
  const resourceName=/^\s*📖 View PDF\s*$/.test(a.textContent)&&heading?heading+' PDF':a.textContent;
  add(resourceName+' · '+sectionName,href+' library resources BM522', 'Resource · opens its page in the app',()=>{navigate(section.id);a.scrollIntoView({block:'center'});a.focus({preventScroll:true});});
 }
 function render(){
  const q=normal(input.value);results.replaceChildren();clear.hidden=!input.value;
  if(!q){matches=[];results.hidden=true;status.textContent='';return;}
  const words=q.split(' ');
  matches=entries.filter(e=>words.every(w=>e.words.includes(w))).map(e=>({e,rank:normal(e.title)===q?0:normal(e.title).startsWith(q)?1:normal(e.title).includes(q)?2:3})).sort((a,b)=>a.rank-b.rank).slice(0,10).map(x=>x.e);
  results.hidden=false;
  status.textContent=matches.length?matches.length+' results shown. Choose one, or press Enter for the first result.':'No matching result. Try a module code such as BM533, or library, flashcards, PDF or risk.';
  for(const entry of matches){const li=document.createElement('li'),button=document.createElement('button'),title=document.createElement('strong'),note=document.createElement('span');button.type='button';title.textContent=entry.title;note.textContent=entry.description;button.append(title,note);button.onclick=entry.run;li.append(button);results.append(li);}
 }
 input.addEventListener('input',render);
 input.addEventListener('keydown',event=>{if(event.key==='Escape'){results.hidden=true;status.textContent='';}if(event.key==='ArrowDown'&&matches.length){event.preventDefault();results.hidden=false;results.querySelector('button').focus();}});
 form.addEventListener('submit',event=>{event.preventDefault();if(matches[0])matches[0].run();});
 clear.onclick=()=>{input.value='';render();input.focus();};
 fetch('./assignments.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{
  if(!Array.isArray(data))return;assessments=data;
  for(const a of data)add(a.code+' '+a.assessmentCode+' · '+a.name,'homework assignment brief '+a.code,'Assignment · show in the app',()=>{navigate('assignments');const filter=document.getElementById('assignmentSearch');filter.value=a.code+' '+a.assessmentCode;filter.dispatchEvent(new Event('input',{bubbles:true}));});
  renderModule();if(input.value)render();
 }).catch(()=>{});
 window.ITLabSearch={find(text){const words=normal(text).split(' ').filter(Boolean);return words.length?entries.filter(e=>words.every(w=>e.words.includes(w))).slice(0,8).map(e=>({title:e.title,run:e.run})):[];}};
 const initial=new URLSearchParams(location.search).get('search');
 if(initial){input.value=initial.slice(0,80);render();}
})();
