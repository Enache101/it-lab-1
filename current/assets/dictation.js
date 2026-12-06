(() => {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let active;

  document.addEventListener('dictationcancel', event => {
    if (active?.button === event.target) active.recognition.abort();
  });

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-dictate]');
    if (!button) return;
    const input = document.getElementById(button.dataset.dictate);
    const status = document.getElementById(button.getAttribute('aria-describedby'));
    const fallback = () => {
      input.focus();
      status.textContent = 'Use the microphone on your keyboard to dictate, if available.';
    };

    if (active) {
      if (active.button === button) active.recognition.stop();
      else status.textContent = 'Finish the other dictation first.';
      return;
    }
    if (!Recognition) {
      fallback();
      return;
    }

    let recognition;
    try {
      recognition = new Recognition();
      recognition.lang = navigator.language || 'en-GB';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => {
        button.setAttribute('aria-pressed', 'true');
        status.textContent = 'Listening… Tap the microphone again to stop.';
      };
      recognition.onresult = event => {
        const spoken = event.results[event.resultIndex][0].transcript.trim();
        if (!spoken) return;
        input.value = input.maxLength > 0 ? spoken.slice(0, input.maxLength) : spoken;
        input.dispatchEvent(new Event('input', {bubbles: true}));
        status.textContent = 'Dictation added. Review your words before submitting.';
      };
      recognition.onerror = event => {
        if (event.error === 'aborted') return;
        status.textContent = event.error === 'no-speech'
          ? 'No speech detected. Tap the microphone to try again.'
          : 'The app microphone is unavailable. Try the microphone on your keyboard.';
      };
      recognition.onend = () => {
        active = undefined;
        button.setAttribute('aria-pressed', 'false');
        if (status.textContent.startsWith('Listening') || status.textContent === 'Starting microphone…') {
          status.textContent = 'Dictation ended. Tap the microphone to try again.';
        }
      };
      active = {button, recognition};
      status.textContent = 'Starting microphone…';
      recognition.start();
    } catch {
      active = undefined;
      fallback();
    }
  });

  window.addEventListener('pagehide', () => active?.recognition.abort());
})();
