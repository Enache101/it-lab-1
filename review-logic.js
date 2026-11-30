'use strict';
(() => {
 const norm=s=>String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const count=s=>(s.match(/\S+/g)||[]).length;
 function analyse({brief='',draft='',requirements=[],minimum=null,maximum=null,style='harvard'}){
  const findings=[],add=(level,title,detail,evidence='')=>findings.push({level,title,detail,evidence});
  const wordCount=count(draft);
  if(minimum!==null&&maximum!==null)add(wordCount<minimum||wordCount>maximum?'attention':'signal','Approximate word count',wordCount+' words in all extracted assignment text; entered range '+minimum+'–'+maximum+'. Confirm the brief’s exclusions and the final count in Word. A range match is not a submission-readiness verdict.');
  else add('manual','Word-count basis','Enter the permitted range from this brief. No module-specific word limit has been assumed.');
  for(const requirement of requirements){const present=norm(draft).includes(norm(requirement));add(present?'signal':'attention',present?'Requirement wording found':'Requirement wording not found',present?'The phrase is present. Check that its analysis and evidence meet the actual task.':'It may be missing or expressed differently. Check this requirement against the assignment before deciding.',requirement);}
  if(!requirements.length)add('manual','Brief coverage','Add the brief’s required headings or criteria to check their wording. Local checks cannot decide whether every task is substantively answered.');
  const lines=draft.split(/\r?\n/),refIndex=lines.findIndex(l=>/^\s*(?:\d+[.\s]+)?(?:references|reference list|bibliography)\s*$/i.test(l));
  let body=draft,referenceLines=[];
  if(refIndex>=0){body=lines.slice(0,refIndex).join('\n');referenceLines=lines.slice(refIndex+1);const appendix=referenceLines.findIndex(l=>/^\s*(?:appendices|appendix\s+[A-Z0-9])\b/i.test(l));if(appendix>=0)referenceLines=referenceLines.slice(0,appendix);}
  const refs=[];const refPattern=/^(.{2,160}?)\s*\(((?:19|20)\d{2}[a-z]?|n\.\s*d\.)\)/i;
  for(const line of referenceLines){const m=line.trim().match(refPattern);if(m){const author=m[1].replace(/^\s*\d+[.)]\s*/,''),key=norm(author.split(',')[0].split(/\s+(?:and|&)\s+/i)[0]);refs.push({author,key,year:norm(m[2]).replace(/ /g,''),text:line.trim()});}else if(refs.length&&line.trim())refs[refs.length-1].text+=' '+line.trim();}
  if(style==='harvard'){
   if(refIndex<0)add('attention','Reference list not recognised','No separate References, Reference list or Bibliography heading was recognised. Check whether the brief requires references and whether the heading/extraction is clear.');
   else if(!refs.length)add('manual','Reference entries need manual checking','A reference heading was found, but author–date entries could not be parsed reliably. This can happen with wrapped PDF text or a different reference style.');
   else{
    const disorder=[];for(let i=1;i<refs.length;i++)if(refs[i-1].key.localeCompare(refs[i].key,'en',{sensitivity:'base'})>0)disorder.push(refs[i-1].author+' appears before '+refs[i].author);
    add(disorder.length?'attention':'signal','Reference alphabetical order',disorder.length?'Possible out-of-order entries. Sort by author/organisation according to your Harvard guide, and check wrapped lines.':'Recognised author/organisation names appear alphabetical. Dates, titles, punctuation and source accuracy still need checking.',disorder.slice(0,5).join('\n'));
    const seen=new Set(),duplicates=[];for(const r of refs){const k=norm(r.text);if(seen.has(k))duplicates.push(r.text);seen.add(k);}if(duplicates.length)add('attention','Possible duplicate references','These recognised entries repeat. Confirm whether they are duplicate sources before removing anything.',duplicates.slice(0,3).join('\n'));
   }
   const citations=[];const year='((?:19|20)\\d{2}[a-z]?|n\\.\\s*d\\.)';
   for(const m of body.matchAll(/\(([^()\n]{2,220})\)/g))for(const part of m[1].split(';')){const c=part.trim().match(new RegExp('^(.{2,90}?),?\\s+'+year+'(?:\\b|[,.)])','i'));if(c)citations.push({author:c[1].replace(/,$/,''),year:norm(c[2]).replace(/ /g,''),excerpt:m[0]});}
   const narrative=new RegExp("([A-ZÀ-ÖØ-Þ][A-Za-zÀ-ÖØ-öø-ÿ’'-]+(?:\\s+(?:and|&)\\s+[A-Z][A-Za-z’'-]+)?(?:\\s+et\\s+al\\.)?)\\s*\\("+year+"\\)",'g');
   for(const m of body.matchAll(narrative))citations.push({author:m[1],year:norm(m[2]).replace(/ /g,''),excerpt:m[0]});
   if(!citations.length)add('attention','No author–date citation pattern recognised','A reference list alone does not attribute claims in the main text. Check borrowed claims, theory, data, quotations and visuals. Citation formatting or PDF extraction may also explain this result.');
   else add('signal','In-text citation patterns found',citations.length+' citation patterns recognised. This does not prove that every borrowed claim is cited or that a source supports the claim.');
   const authorKey=a=>norm(a.replace(/\bet\s+al\.?/ig,'').split(/\s+(?:and|&)\s+/i)[0]);
   if(refs.length&&citations.length){
    const unmatched=citations.filter(c=>!refs.some(r=>(r.key===authorKey(c.author)||r.key.split(' ')[0]===authorKey(c.author))&&r.year===c.year));
    if(unmatched.length)add('attention','Possible citations without a matching reference','Check author and year against the full reference list. Organisation abbreviations, multiple authors and extraction errors can create false matches.',[...new Set(unmatched.map(c=>c.excerpt))].slice(0,6).join('\n'));
    const uncited=refs.filter(r=>!citations.some(c=>(r.key===authorKey(c.author)||r.key.split(' ')[0]===authorKey(c.author))&&r.year===c.year));
    if(uncited.length)add('manual','References to check for use in the text','These parsed sources were not matched to a recognised citation. Check abbreviations, co-authors, citation style and whether the source belongs in this list.',uncited.slice(0,6).map(r=>r.author+' ('+r.year+')').join('\n'));
   }
  }else add('manual','Other referencing style selected','Author–date matching and alphabetical Harvard checks are skipped. Follow the referencing style specified by this brief.');
  const unusual=[...draft.matchAll(/[\u200b-\u200d\u2060\ufeff]/g)].length;
  if(unusual)add('manual','Invisible character check',unusual+' zero-width characters found. Inspect these in Word using formatting marks/Find and Replace. They are not proof of AI authorship.');
  if(/\[(?:insert|add|your name|reference needed|citation needed)[^\]]*\]|\b(?:TODO|TBC)\b/i.test(draft))add('attention','Possible drafting placeholder','Check unresolved drafting notes and placeholders before submission. Retain authentic client-only fields when the brief requires them to remain blank.');
  const long=body.split(/\n\s*\n/).filter(p=>count(p)>180).length;
  if(long)add('manual','Readability review',long+' extracted paragraph(s) exceed 180 words. This is a reading aid, not a university rule; PDF extraction may merge paragraphs.');
  if(!brief.trim())add('attention','Brief is missing','Upload or paste the actual current brief before relying on a requirements review.');
  return {wordCount,referenceCount:refs.length,findings};
 }
 const api={analyse,count};if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.ITLabReviewLogic=api;
})();
