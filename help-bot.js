'use strict';
(() => {
 const SUPPORT='https://www.lsst.ac/support-and-facilities/student-support/';
 const PORTAL='https://portal.lsst.ac/';
 const action=(label,section)=>({label,section});
 const external=(label,url)=>({label,url});
 function answer(question){
  const q=String(question).normalize('NFKC').toLowerCase().trim();
  const usageTopic=/\b(?:groq|ai usage|fair usage|usage limit|rate limit|free api|api key|free allowance|ai quota|ai quotas)\b/;
  const asksAboutAllowance=/\b(?:how many|limit(?:ed|s)?|allowance|run out|runs out|use more|uses more|share equally|divide equally|divide all the usage)\b/;
  const chatOrStudent=/\b(?:ai|chat|chatbot|helper|ask|students?|class|usage)\b/;
  if(usageTopic.test(q)||(asksAboutAllowance.test(q)&&chatOrStudent.test(q)))return {
   title:'AI usage limits and fair access',
   text:'Student online AI chat is planned. When it opens, your individual IT Lab sign-in will let IT Lab count your online AI requests. Classmates have their own allowances, so one student cannot spend another student’s share. All online AI requests, including homework and general questions, draw on the class’s shared free allowance. The online chat will show your own limit and how many questions you have left. The exact limit has yet to be set. If online AI reaches its limit, the built-in IT Lab helper and local assignment checks will still work and use none of that allowance.',
   actions:[]
  };
  if(/\b(christmas|xmas|holiday|holidays|calendar|easter|term dates|semester dates|winter break|summer break|bank holiday|closed|closure)\b/.test(q))return {title:'🎄 Holidays and term dates',text:'I do not have a verified LSST holiday calendar for your course yet. Tell Student Support your campus, course, intake and academic year, and ask for the last teaching day and return date. A UK bank holiday or another university’s calendar does not confirm your LSST teaching break. Use the LSST portal link, sign in and check your course announcements. If the dates are not shown, use the Student Support link to ask. The Aston email button is only for Aston students.',actions:[external('Check LSST portal ↗',PORTAL),external('Ask LSST Student Support ↗',SUPPORT),external('Email Aston Student Support','mailto:astonsupport@lsst.ac')],source:'Official LSST Student Support lists semester dates among its services. Holiday dates are not confirmed here.'};
  if(/\b(deadline|due date|hand in|hand-in|submit|submission|exam date|when.*exam|when.*class|timetable|teacher|lecturer)\b/.test(q))return {title:'📅 Dates, deadlines and classes',text:'Use the current assignment brief or your LSST timetable and announcements for confirmed dates. The app’s assignment list is a revision aid and can become outdated. I cannot confirm your attendance, submission status, timetable changes or exam arrangements.',actions:[action('View assignment links','assignments'),action('Open timetable page','timetable'),external('Check official LSST portal ↗',PORTAL)]};
  if(/\b(library|libary|libraries|journal|journals|books|ebook|ebooks|research sources)\b/.test(q))return {title:'📚 Find the library',text:'Open Learning library for university library links and the app’s revision resources. University books and journals may need your own university sign-in.',actions:[action('Open Learning library','library')]};
  if(/\b(upload|uploading|word document|docx|assignment check|reviewer|check my|check assignment|pdf.*accept|accept.*pdf)\b/.test(q))return {title:'📄 Upload and check an assignment',text:'Go to Assignment check. Upload the assignment brief first and your own work second. Supported files are Word (.docx), selectable-text PDF, TXT and Markdown, up to 10 MB each. Scanned PDFs need text recognition first. Local checks run on your device. This does not submit work to LSST. The AI section reviewer is still an owner-only pilot.',actions:[action('Open Assignment check','review')]};
  if(/\b(install|iphone|android|home screen|homescreen|ipad|windows|macbook|add to home)\b/.test(q))return {title:'📱 Add IT Lab to your device',text:'Open Settings, choose your device and use the Add to Home Screen information button for its instructions. Browser menus differ between iPhone, Android and laptops. The app cannot install itself without your device’s confirmation.',actions:[action('Open Settings','settings')]};
  if(/\b(download|downloaded|red button|green button|save pdf|back.*pdf|pdf.*back|print|poster|powerpoint|pptx)\b/.test(q))return {title:'📥 PDFs and downloads',text:'Use Read or View PDF to read inside the app, then Back to return. Download saves a separate copy. Green means ready; red records a download request or your saved status, not proof of a file in your Files folder. Use the ⓘ beside a download for details. Posters and PowerPoint are in the visual lesson.',actions:[action('Open visual lesson resources','parkride'),action('Open Learning library','library')]};
  if(/\b(prince2|prince 2|risk|scope|swot|pestle|pestel|methodolog(?:y|ies)|stakeholder|business case|quality|change control|project board|processes|principles|themes)\b/.test(q))return {title:'🚲 Understand project management',text:'Try the ParkRide visual lesson for plain-English explanations, scenarios and dialogue. The film and question companion cover more questions. Use the people guide to understand who does what. Check the PRINCE2 edition used by your lecturer.',actions:[action('Open visual lesson','parkride'),action('Open film and companion','film'),{label:'Open people and roles',url:'./people.html'}]};
  if(/\b(quiz|mock|moc|flashcard|flashcards|revise|revision|practice|practise)\b/.test(q))return {title:'🎯 Choose a way to practise',text:'Use quizzes for questions, flashcards for recall, or BM522 revision for long-answer practice. These are learning materials, not confirmed future exam questions.',actions:[action('Start quiz practice','quiz'),action('Open flashcards','flashcards'),action('Open BM522 revision','bm522')]};
  if(/\b(password|login|log in|sign in|account|support|contact|help me)\b/.test(q))return {title:'🤝 Account and college support',text:'I cannot see your university account, reset passwords or access private records. Use LSST’s official portal or Student Support. Never type passwords, access codes, student IDs or private assignment text into this chat.',actions:[external('Open LSST portal ↗',PORTAL),external('Contact Student Support ↗',SUPPORT)]};
  if(/^(hi|hello|hey|help|start)[!. ]*$/.test(q))return {title:'👋 Hello! What do you need?',text:'I can help you find app resources, explain uploads and downloads, and point you to official college information. Try “Where is the library?” or “When is the Christmas holiday?” I am a local guide, not an open-ended AI chatbot.',actions:[]};
  return null;
 }
 if(typeof module!=='undefined'&&module.exports)module.exports={answer};
 if(typeof document==='undefined')return;
 const button=document.createElement('button');button.type='button';button.className='itlab-bot-launch';button.id='askITLab';button.textContent='Ask IT Lab';button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','itlabBotDialog');
 const dialog=document.createElement('dialog');dialog.id='itlabBotDialog';dialog.className='itlab-bot';dialog.setAttribute('aria-labelledby','itlabBotTitle');
 const header=document.createElement('header'),heading=document.createElement('h2'),close=document.createElement('button');heading.id='itlabBotTitle';heading.textContent='IT Lab helper';close.type='button';close.textContent='Close ✕';close.setAttribute('aria-label','Close Ask IT Lab');header.append(heading,close);
 const intro=document.createElement('p');intro.className='itlab-bot-intro';intro.textContent='Local app guide · no AI calls. Chat stays on this page and clears when you close it. Do not share private details.';
 const log=document.createElement('div');log.className='itlab-bot-log';log.setAttribute('role','log');log.setAttribute('aria-live','polite');log.setAttribute('aria-relevant','additions');log.setAttribute('aria-label','Conversation with IT Lab guide');
 const quick=document.createElement('div');quick.className='itlab-bot-quick';quick.setAttribute('aria-label','Example questions');
 const form=document.createElement('form'),label=document.createElement('label'),input=document.createElement('input'),send=document.createElement('button');label.htmlFor='itlabBotQuestion';label.textContent='Your question';input.id='itlabBotQuestion';input.type='text';input.maxLength=300;input.autocomplete='off';input.placeholder='For example: Where is the library?';input.required=true;send.type='submit';send.textContent='Ask →';form.append(label,input,send);
 const info=document.createElement('details');info.className='itlab-bot-info';const infoTitle=document.createElement('summary');infoTitle.textContent='ⓘ Help & animation settings';info.append(infoTitle,intro);
 const body=document.createElement('div');body.className='itlab-bot-body';
 body.append(info,log,quick);dialog.append(header,body,form);document.body.append(button,dialog);
 const viewport=window.visualViewport;
 function fitVisibleViewport(){
  if(!viewport||viewport.scale!==1){
   delete dialog.dataset.visualViewport;
   dialog.style.removeProperty('--itlab-visible-height');
   dialog.style.removeProperty('--itlab-visible-centre');
   return;
  }
  dialog.dataset.visualViewport='';
  dialog.style.setProperty('--itlab-visible-height',viewport.height+'px');
  dialog.style.setProperty('--itlab-visible-centre',(viewport.offsetTop+viewport.height/2)+'px');
 }
 function navigate(section){dialog.close();if(typeof show==='function'&&document.getElementById(section))show(section);else location.href='./?helpPage='+encodeURIComponent(section);}
 function linkOrButton(a){let node;if(a.section){node=document.createElement('button');node.type='button';node.onclick=()=>navigate(a.section);}else{node=document.createElement('a');node.href=a.url;if(/^https:/.test(a.url)){node.target='_blank';node.rel='noopener noreferrer';}}node.textContent=a.label;return node;}
 function append(text,fromBot){const article=document.createElement('article');article.className=fromBot?'itlab-bot-reply':'itlab-bot-question';const p=document.createElement('p');p.textContent=text;article.append(p);log.append(article);while(log.children.length>20)log.firstElementChild.remove();return article;}
 function respond(question){
  append('You: '+question,false);let reply=answer(question);
  const moduleCode=question.match(/\b(?:BM|MG)\s*[- ]?\s*\d{3}\b/i);
  const tokens=moduleCode?moduleCode[0].replace(/[ -]/g,''):question.toLowerCase().replace(/\b(where|what|how|can|i|is|the|a|an|do|does|find|please|to|for|my|me|it|on|in|of|want|looking|look|get|tell|you)\b/g,' ').replace(/\s+/g,' ').trim();
  const found=!reply&&window.ITLabSearch?window.ITLabSearch.find(tokens||question).slice(0,4):[];
  if(!reply)reply=found.length?{title:'🔎 Related app pages',text:'These app pages may help. I have not generated a new answer or searched the internet.',actions:found.map(e=>({label:e.title,run:e.run}))}:{title:'I do not have a confirmed answer yet',text:'Try a module code, library, uploads, downloads, flashcards or holidays. For a college question, check the official portal or ask Student Support. I cannot answer every question yet.',actions:[{label:'Search the app',url:'./'},external('Ask LSST Student Support ↗',SUPPORT)]};
  const article=append(reply.title,true);const p=document.createElement('p');p.textContent=reply.text;article.append(p);if(reply.source){const small=document.createElement('p');small.className='itlab-bot-source';small.textContent=reply.source;article.append(small);}
  for(const a of reply.actions||[]){if(a.run){const b=document.createElement('button');b.type='button';b.textContent=a.label;b.onclick=()=>{dialog.close();a.run();};article.append(b);}else article.append(linkOrButton(a));}
  body.scrollTop+=article.getBoundingClientRect().top-body.getBoundingClientRect().top;
 }
 for(const [title,q] of [['Library','Where is the library?'],['Assignment help','Upload my assignment'],['AI usage limits','How do AI usage limits work?']]){const b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=()=>respond(q);quick.append(b);}
 function open(){if(dialog.open)return;fitVisibleViewport();dialog.showModal();viewport?.addEventListener('resize',fitVisibleViewport);viewport?.addEventListener('scroll',fitVisibleViewport);info.open=false;body.scrollTop=0;button.setAttribute('aria-expanded','true');if(!log.children.length){const hour=new Date().getHours();const greeting=hour<12?'Good morning':hour<18?'Good afternoon':'Good evening';append(greeting+'! How can I help you?',true);}if(matchMedia('(pointer:coarse)').matches)close.focus();else input.focus();}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.open){e.preventDefault();e.stopPropagation();dialog.close();}},true);
 button.onclick=open;close.onclick=()=>dialog.close();dialog.addEventListener('close',()=>{viewport?.removeEventListener('resize',fitVisibleViewport);viewport?.removeEventListener('scroll',fitVisibleViewport);log.replaceChildren();input.value='';button.setAttribute('aria-expanded','false');button.focus();});
 form.onsubmit=e=>{e.preventDefault();const q=input.value.trim();if(q){respond(q);input.value='';input.focus();}};
 const requestedPage=new URLSearchParams(location.search).get('helpPage');
 const allowedPages=['home','library','modules','review','assignments','booking','flashcards','help','film','parkride','bm522','quiz','settings','timetable'];
 if(requestedPage&&allowedPages.includes(requestedPage)&&typeof show==='function')show(requestedPage);
 const credit=document.createElement('p');credit.className='itlab-helper-credit';
 const artist=document.createElement('a');artist.href='https://lottiefiles.com/free-animation/robot-says-hello-iUyDAnJFQ3';artist.target='_blank';artist.rel='noopener noreferrer';artist.textContent='Robot artwork: Mikhail Voloshin';
 const licence=document.createElement('a');licence.href='https://lottiefiles.com/page/license';licence.target='_blank';licence.rel='noopener noreferrer';licence.textContent='Lottie Simple License';credit.append(artist,' · ',licence);info.append(credit);
 const avatarScript=document.createElement('script');avatarScript.src='./helper-avatar.js?v=20261202-robot';document.head.append(avatarScript);
 window.ITLabBot={open};
})();
