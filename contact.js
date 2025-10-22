document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const error = document.getElementById('error');
  const success = document.getElementById('success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    error.textContent = '';
    success.textContent = '';

    if (!name || !email || !subject || !message) {
      error.textContent = 'Please fill out all fields.';
      return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
      error.textContent = 'Please enter a valid email address.';
      return;
    }

    // If validation passes
    success.textContent = 'Your message has been sent successfully!';
    form.reset();
  });
});