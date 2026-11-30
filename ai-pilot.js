'use strict';
(() => {
 const el=id=>document.getElementById(id), endpoint='https://it-lab-reviewer.florin001122.workers.dev/review';
 const brief=el('aiBriefPreview'), draft=el('aiDraftPreview'), consent=el('aiConsent'), status=el('aiPilotStatus'), result=el('aiPilotResult');
 const previewIds=['aiBriefPreview','aiDraftPreview','aiMode'];
 let controller=null,revision=0,lastReview='';
 function bytes(){return new TextEncoder().encode(brief.value+draft.value).length;}
 function changed(){revision++;consent.checked=false;el('aiPreviewSize').textContent=bytes().toLocaleString()+' / 10,000 bytes selected · no text is automatically shortened.';if(lastReview)status.textContent='Preview changed. Previous feedback refers to the earlier text.';}
 for(const id of previewIds)el(id).addEventListener('input',changed);
 function localCopy(target,source){
  if(!el('briefConfirmed').checked){status.textContent='First confirm the correct brief, assessment and academic year above.';return;}
  if(!source.value.trim()){status.textContent='The source text is empty. Upload or paste it above first.';return;}
  if(target.value.trim()&&!confirm('Replace this AI preview with the complete source text?'))return;
  target.value=source.value;changed();status.textContent='Copied on your device only. Select the relevant requirements and one draft section, then remove personal/client details.';
 }
 el('aiCopyBrief').onclick=()=>localCopy(brief,el('briefText'));
 el('aiCopyDraft').onclick=()=>localCopy(draft,el('draft'));
 el('aiLoadSample').onclick=()=>{
  if((brief.value.trim()||draft.value.trim())&&!confirm('Replace only the AI preview boxes with fictional test text? Your uploaded documents stay unchanged.'))return;
  brief.value='Fictional practice brief: In 200 words, explain SWOT and apply one strength and one threat to a fictional bicycle-hire business. Compare two practical responses. Cite sources if external claims are used.';
  draft.value='Fictional student practice paragraph: ParkRide hire bicycles. It has helpful staff. SWOT mean strengths, weaknesses, opportunities and threats. There might be other bicycle hire company nearby. The company should do more advertising because advertising is good.';
  changed();status.textContent='Fictional sample loaded. Check the preview and consent before sending. Your uploaded brief and assignment are unchanged.';
 };
 el('aiForgetCode').onclick=()=>{el('aiAccessCode').value='';status.textContent='Owner access code cleared from this page.';};
 el('aiCancelReview').onclick=()=>{controller?.abort();};
 function busy(value){
  for(const id of ['aiBriefPreview','aiDraftPreview','aiMode','aiConsent','aiAccessCode','aiCopyBrief','aiCopyDraft','aiLoadSample','aiForgetCode','aiSendReview'])el(id).disabled=value;
  el('aiCancelReview').hidden=!value;
 }
 el('aiSendReview').onclick=async()=>{
  if(controller)return;
  try{
   if(!brief.value.trim()||!draft.value.trim())throw Error('Add both brief requirements and a draft section to the preview boxes.');
   if(bytes()>10000)throw Error('Preview is too large for this pilot. Select a smaller section with its relevant brief requirements. Nothing has been sent.');
   const code=el('aiAccessCode').value;
   if(code.length<32||code.length>256)throw Error('Enter the separate private owner access code. Never enter a Groq API key here.');
   if(/^gsk_/i.test(code))throw Error('That looks like a Groq API key. Clear it here and keep it only in Cloudflare’s encrypted secret field.');
   if(!consent.checked)throw Error('Review the exact text and tick the consent box before sending.');
   const snapshot=revision,mode=el('aiMode').value;
   controller=new AbortController();busy(true);status.textContent='Sending only the preview text through Cloudflare to Groq. Leave this page open. This uses one pilot request.';
   const timer=setTimeout(()=>controller?.abort(),55000);
   let response;try{response=await fetch(endpoint,{method:'POST',cache:'no-store',credentials:'omit',headers:{'Content-Type':'application/json','Authorization':'Bearer '+code},signal:controller.signal,body:JSON.stringify({consent:true,scope:'section',mode,brief:brief.value,draft:draft.value})});}finally{clearTimeout(timer);}
   const data=await response.json();
   if(!response.ok)throw Error(typeof data.error==='string'?data.error:'The reviewer could not complete this request.');
   if(typeof data.review!=='string'||!data.review.trim())throw Error('No usable feedback returned.');
   result.replaceChildren();
   const h=document.createElement('h3');h.textContent=(mode==='brief'?'Brief and structure':'Writing and grammar')+' · section feedback';
   const note=document.createElement('p');note.textContent='AI-generated suggestions for the selected section only. This does not establish whole-assignment completeness, source accuracy or correct Word/PDF formatting.';
   const text=document.createElement('div');text.className='ai-review-text';text.textContent=data.review;
   result.append(h,note,text);lastReview=h.textContent+'\n\n'+note.textContent+'\n\n'+data.review;
   if(data.incomplete){const warning=document.createElement('p');warning.className='notice';warning.textContent='The response ended before completion. Do not treat it as a finished review. Try a smaller section later.';result.prepend(warning);lastReview='INCOMPLETE RESPONSE\n'+lastReview;}
   status.textContent='Section feedback received. '+(Number.isInteger(data.remainingToday)?data.remainingToday+' pilot request(s) left today. ':'')+'Wait at least one minute before another request.'+(snapshot!==revision?' The preview changed, so this result relates to the earlier text.':'');
   el('aiDownloadReview').hidden=false;result.scrollIntoView({block:'nearest'});
  }catch(error){status.textContent=error.name==='AbortError'?'Stopped waiting. A request already sent may still count towards the daily limit.':'Review not completed: '+error.message;}
  finally{controller=null;busy(false);consent.checked=false;}
 };
 el('aiDownloadReview').onclick=()=>{if(lastReview)download('IT_Lab_Section_Feedback.txt',lastReview);};
 window.addEventListener('pagehide',()=>{controller?.abort();el('aiAccessCode').value='';});
 changed();
})();
