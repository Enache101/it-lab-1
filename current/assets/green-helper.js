(() => {
  const home = new URL('../', document.currentScript.src);
  const contact = 'https://wa.me/message/24RQC3QXL22PE1';
  const helper = document.createElement('aside');
  helper.className = 'green-helper';
  helper.setAttribute('aria-label', 'Green Helper');
  helper.innerHTML = `
    <div class="helper-panel" id="greenHelperPanel" hidden>
      <div class="helper-title"><strong>Green Helper</strong><button type="button" data-close aria-label="Close Green Helper">✕</button></div>
      <p>How can I help?</p>
      <div class="helper-topics">
        <button type="button" data-topic="navigation">Find my way</button>
        <button type="button" data-topic="release">App updates</button>
        <button type="button" data-topic="suggest">Suggest a feature</button>
        <button type="button" data-topic="stuck">I’m stuck</button>
      </div>
      <form><input id="greenHelperQuestion" name="question" type="search" aria-label="Question for Green Helper" placeholder="Ask about IT Lab" maxlength="160" required><button type="button" class="dictate-button" data-dictate="greenHelperQuestion" aria-label="Dictate a question for Green Helper" aria-describedby="greenHelperQuestionDictateStatus" aria-pressed="false"><span aria-hidden="true">🎙️</span></button><button type="submit">Ask</button><p class="dictate-status" id="greenHelperQuestionDictateStatus" role="status"></p></form>
      <div data-answer role="status"></div>
    </div>
    <button class="helper-launch" type="button" aria-controls="greenHelperPanel" aria-expanded="false"><span aria-hidden="true">🤖</span> Help</button>`;
  document.body.append(helper);

  const panel = helper.querySelector('.helper-panel');
  const launcher = helper.querySelector('.helper-launch');
  const close = helper.querySelector('[data-close]');
  const answer = helper.querySelector('[data-answer]');
  const form = helper.querySelector('form');
  const responses = {
    navigation: 'Use Menu and choose Home (Overview) to return to the front page. Use Smart Search beside Menu to find a topic. In the BM522 guide, use Jump to for lessons or Home to return to the app.',
    release: 'A date for the next release hasn’t been announced. Use Check for update on the homepage to check for a newer release.',
    suggest: 'Tell Florin what you’d like added and how it would help you study. Use the WhatsApp link below to send your idea.',
    stuck: 'Try Home (Overview) to get back to the front page. If a button or page still won’t work, tell Florin which screen you were on and what you tapped.'
  };

  function respond(topic) {
    const message = document.createElement('p');
    message.textContent = responses[topic] || 'I can help with navigation, updates, suggestions and common app problems. Choose one of the buttons above.';
    if (topic === 'release') {
      const release = document.getElementById('studentUpdate')?.dataset.release;
      if (release) message.prepend('This page is on release ' + release + '. ');
    }
    answer.replaceChildren(message);
    const url = topic === 'suggest' || topic === 'stuck' ? contact : home.href;
    if (topic) {
      const link = document.createElement('a');
      link.href = url;
      link.textContent = url === contact ? 'Open WhatsApp to contact IT Lab' : 'Open the IT Lab homepage';
      if (url === contact) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      answer.append(link);
    }
  }

  function setOpen(open) {
    if (!open) helper.querySelector('[data-dictate]').dispatchEvent(new Event('dictationcancel', {bubbles: true}));
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    (open ? close : launcher).focus();
  }

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => setOpen(false));
  helper.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });
  helper.querySelectorAll('[data-topic]').forEach(button => {
    button.addEventListener('click', () => respond(button.dataset.topic));
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const question = form.elements.question.value.toLowerCase();
    const topic = /suggest|feature|idea|feedback/.test(question) ? 'suggest'
      : /release|update|version/.test(question) ? 'release'
      : /stuck|broken|error|can.t|problem|won.t/.test(question) ? 'stuck'
      : /home|menu|search|find|guide|navigate|back|where/.test(question) ? 'navigation'
      : '';
    respond(topic);
  });
})();
