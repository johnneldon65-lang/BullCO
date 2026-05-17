const animatedElements = document.querySelectorAll('.animate-left, .animate-right, .animate-up');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  animatedElements.forEach((element) => observer.observe(element));
} else {
  animatedElements.forEach((element) => element.classList.add('in-view'));
}

const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    const existingMessage = form.querySelector('.success-message');

    button.textContent = 'Message Sent';
    button.disabled = true;

    if (!existingMessage) {
      const confirmation = document.createElement('p');
      confirmation.className = 'success-message';
      confirmation.textContent = 'Thanks. American Bull will get back to you with a quote.';
      form.appendChild(confirmation);
    }
  });
}
