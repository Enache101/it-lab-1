'use strict';
(() => {
 const quiz=[{"q": "Which item is a PRINCE2 principle?", "options": ["Risk", "Manage by exception", "Closing a Project", "Quality"], "answer": 1, "why": "Manage by exception is a principle. Risk and Quality are themes in the supplied course terminology. Closing a Project is a process."}, {"q": "In which process does the PM develop the PID?", "options": ["Starting up a Project", "Directing a Project", "Initiating a Project", "Controlling a Stage"], "answer": 2, "why": "Initiating a Project establishes the foundations recorded in the Project Initiation Documentation."}, {"q": "Which theme manages uncertainty, including threats and opportunities?", "options": ["Change", "Risk", "Progress", "Quality"], "answer": 1, "why": "Risk addresses uncertainty. An event that has already happened needs issue management."}, {"q": "The stage permits up to two weeks of delay. Priya forecasts three weeks. What comes next?", "options": ["Wait until the deadline is missed", "Quietly change the baseline", "Escalate with an Exception Report", "Ask the team to approve a new tolerance"], "answer": 2, "why": "Escalate a forecast breach before it occurs. The Board considers options and may request an Exception Plan. It cannot exceed its own project authority."}, {"q": "What does the illustrative £60,000 annual hire figure represent?", "options": ["Guaranteed profit", "Revenue before operating costs", "The project budget", "A verified council result"], "answer": 1, "why": "It is a fictional revenue assumption. Operating costs and other effects must be assessed before making a commercial judgement."}];
 let at=0,score=0,answered=false;
 const el=id=>document.getElementById(id);
 function render(){
  answered=false;el('parkQuizChoices').replaceChildren();el('parkQuizFeedback').textContent='';el('parkQuizFeedback').className='';el('parkQuizNext').hidden=true;
  if(at>=quiz.length){el('parkQuizPosition').textContent='Practice complete';el('parkQuizQuestion').textContent=score+' of '+quiz.length+' correct. Review the examples and try again.';return;}
  const q=quiz[at];el('parkQuizPosition').textContent='Question '+(at+1)+' of '+quiz.length;el('parkQuizQuestion').textContent=q.q;
  q.options.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=String.fromCharCode(65+i)+'. '+o;b.onclick=()=>{
   if(answered)return;answered=true;const correct=i===q.answer;if(correct)score++;
   [...el('parkQuizChoices').children].forEach(x=>x.disabled=true);b.className=correct?'correct':'wrong';
   const result=el('parkQuizFeedback');result.className=correct?'correct':'wrong';result.textContent=(correct?'Correct. ':'Incorrect. Correct answer: '+q.options[q.answer]+'. ')+q.why;el('parkQuizNext').hidden=false;
  };el('parkQuizChoices').append(b);});
 }
 el('parkQuizNext').onclick=()=>{if(!answered)return;at++;render();el('parkQuizQuestion').tabIndex=-1;el('parkQuizQuestion').focus();};
 el('parkQuizRestart').onclick=()=>{at=0;score=0;render();};render();
 if(new URLSearchParams(location.search).get('lesson')==='parkride')show('parkride');
})();
