(() => {
  const records = [];
  function add(title, body, route, category, priority = 0, aliases = '') {
    if (title && body) records.push({title,body,route,category,priority,aliases});
  }
  document.dispatchEvent(new CustomEvent('itlab:public-search-index',{detail:add}));
  studyTopics.forEach(t => add(t.name, [t.guide,t.prompt,...t.diagram].join(' '),
    'learning-guide-' + t.id,'Reading guide',1));
  studyCards.forEach(c => add(c.question,[c.answer,c.example,...(c.diagram || [])].filter(Boolean).join(" "),'learning-card-' + c.id,'Flashcard'));
  originalPrinceBank.forEach(q => add(q.question,[...q.options,q.explanation || q.why || ''].join(' '),
    'learning-quiz-' + q.id,'Practice question'));
  challengeBank.forEach(q => add(q.question,[...q.options,q.why].join(' '),
    'learning-game-' + q.id,'Learning game'));
  const form = document.getElementById('smartSearchForm');
  const input = document.getElementById('smartSearchInput');
  const results = document.getElementById('smartSearchResults');
  const status = document.getElementById('smartSearchStatus');
  const stop = new Set(['a','an','the','of','in','is','are','what','how','do','does','for','to','and','which','types','type']);
  function canonical(word) {
    if (/^(methodology|methodologies|method|methods)$/.test(word)) return 'methodology';
    if (/^(approach|approaches)$/.test(word)) return 'approach';
    return word.length > 4 && word.endsWith('s') ? word.slice(0,-1) : word;
  }
  function words(text) {
    return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).map(canonical);
  }
  function near(a,b) {
    if (a.length < 5 || Math.abs(a.length-b.length)>1) return false;
    if (a.length===b.length) {
      const differences = [...a].map((letter,i)=>letter===b[i]?-1:i).filter(i=>i>=0);
      return differences.length===1 || (differences.length===2 && differences[1]===differences[0]+1 &&
        a[differences[0]]===b[differences[1]] && a[differences[1]]===b[differences[0]]);
    }
    const [short,long] = a.length<b.length?[a,b]:[b,a];
    const i = [...short].findIndex((letter,j)=>letter!==long[j]);
    return i===-1 || short.slice(i)===long.slice(i+1);
  }
  records.forEach(r => {
    r.titleWords = words(r.title);
    r.bodyWords = words(r.body + " " + r.aliases);
  });
  function score(record,tokens,phrase) {
    const matches = tokens.map(word => record.titleWords.includes(word) ? 12 :
      record.bodyWords.includes(word) ? 4 :
      (record.titleWords.some(w=>near(word,w)) ? 2 : record.bodyWords.some(w=>near(word,w)) ? 1 : 0));
    if (!matches.some(Boolean)) return 0;
    return matches.reduce((a,b)=>a+b,0) + (matches.every(Boolean)?4:0) + record.priority +
      (phrase.length>3 && record.title.toLowerCase().includes(phrase)?8:0);
  }
  function snippet(text,tokens) {
    const matches = [...text.matchAll(/[\p{L}\p{N}]+/gu)].filter(m=>tokens.includes(canonical(m[0].toLowerCase())));
    const start = Math.max(0,(matches[0]?.index || 0)-35);
    const end = Math.min(text.length,start+185);
    const p = document.createElement('p');
    let cursor=start;
    if(start) p.append('…');
    for(const m of matches) {
      if(m.index<start || m.index+m[0].length>end) continue;
      const mark=document.createElement('mark');
      mark.textContent=m[0];
      p.append(text.slice(cursor,m.index),mark);
      cursor=m.index+m[0].length;
    }
    p.append(text.slice(cursor,end), end<text.length?'…':'');
    return p;
  }
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const query=input.value.trim().slice(0,160);
    const tokens=[...new Set(words(query).filter(w=>!stop.has(w)))].slice(0,10);
    results.replaceChildren();
    if(!tokens.length){status.textContent='Enter a topic or question to search.';return;}
    const ranked=records.map(record=>({record,score:score(record,tokens,query.toLowerCase())}))
      .filter(item=>item.score>0).sort((a,b)=>b.score-a.score);
    status.textContent=ranked.length ? 'Showing '+Math.min(15,ranked.length)+' of '+ranked.length+' results.' :
      'No matches. Try a shorter search or a related term.';
    ranked.slice(0,15).forEach(({record})=>{
      const item=document.createElement('li');
      const link=document.createElement('a');
      link.href='#'+record.route;
      link.textContent=record.title;
      const category=document.createElement('small');
      category.textContent=record.category;
      item.append(link,category,snippet(record.body,tokens));
      results.append(item);
    });
  });
  function navigate() {
    const hash=location.hash.slice(1);
    if(hash==='smartSearch'){show('smartSearch');return;}
    if(hash.startsWith('learning-guide-')){
      const topic=studyTopics.find(t=>'learning-guide-'+t.id===hash);
      if(!topic)return;
      show('readingLibrary');
      document.getElementById('readingSearch').value=topic.name;
      renderStudyGuides();
    } else if(hash.startsWith('learning-card-')){
      const card=studyCards.find(c=>'learning-card-'+c.id===hash);
      if(!card)return;
      show('flashcards');
      ['flashTopic','flashMode','flashDeck'].forEach(id=>document.getElementById(id).value='all');
      makeFlashPool();
      flashIndex=flashPool.findIndex(item=>item.id===card.id);
      renderFlash();
    } else if(hash.startsWith('learning-quiz-') || hash.startsWith('learning-game-')){
      const quiz=hash.startsWith('learning-quiz-');
      const q=(quiz?originalPrinceBank:challengeBank).find(item=>(quiz?'learning-quiz-':'learning-game-')+item.id===hash);
      if(!q)return;
      show('smartQuestion');
      const title=document.getElementById('smartQuestionTitle');
      title.textContent=q.question;
      const list=document.getElementById('smartQuestionChoices');
      list.replaceChildren(...q.options.map(option=>{const item=document.createElement('li');item.textContent=option;return item;}));
      const answer=document.getElementById('smartQuestionAnswer');
      answer.textContent=[q.options[q.answer ?? q.correct],q.explanation || q.why].filter(Boolean).join(' · ');
      answer.parentElement.open=false;
      title.focus();
    }
  }
  window.addEventListener('hashchange',navigate);
  navigate();
})();
