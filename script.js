document.addEventListener('DOMContentLoaded', () => {
  const sendButton = document.querySelector('.send-button');
  const input = document.querySelector('.composer-input');

  if (sendButton && input) {
    const resetState = () => {
      sendButton.textContent = 'Send';
      sendButton.classList.remove('is-sent');
      input.placeholder = 'Enter message';
    };

    sendButton.addEventListener('click', () => {
      const value = input.value.trim();

      if (!value) {
        input.focus();
        return;
      }

      sendButton.textContent = 'Done';
      sendButton.classList.add('is-sent');
      input.value = '';
      input.placeholder = 'Message sent';

      window.setTimeout(resetState, 1400);
    });

    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        sendButton.click();
      }
    });
  }
});
