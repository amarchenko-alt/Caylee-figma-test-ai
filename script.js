document.addEventListener('DOMContentLoaded', () => {
  const sendButton = document.querySelector('.send-button');
  const input = document.querySelector('.input-pill span');

  if (sendButton && input) {
    sendButton.addEventListener('click', () => {
      input.textContent = 'Message sent';
      sendButton.textContent = 'Done';
    });
  }
});
