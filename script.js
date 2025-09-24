/* script.js - shared behaviors: mobile nav, scroll animations, form validation */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.mobile-toggle');
  if(toggle){
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }

  // IntersectionObserver for reveal animations
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('show');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -80px 0px" });

  document.querySelectorAll('.card, .hero-right, .feature, .case-thumb, .insight, .device-mock').forEach(el => {
    observer.observe(el);
  });

  // Simple contact form validation (client-only)
  const form = document.querySelector('form[data-validate="contact"]');
  if(form){
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const name = form.querySelector('[name="name"]');
      const email = form.querySelector('[name="email"]');
      const message = form.querySelector('[name="message"]');
      let ok = true;
      [name,email,message].forEach(inp => {
        inp.style.outline = 'none';
        if(!inp.value.trim()){
          ok = false;
          inp.style.outline = '2px solid rgba(255,77,77,0.16)';
        }
      });
      const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(email && !emailRx.test(email.value.trim())){ ok = false; email.style.outline = '2px solid rgba(255,77,77,0.16)'; }

      if(!ok){
        const old = form.querySelector('.form-error');
        if(!old){
          const err = document.createElement('div');
          err.className = 'form-error';
          err.style.color = '#b91c1c';
          err.style.marginTop = '.65rem';
          err.textContent = 'Please fill all fields correctly.';
          form.appendChild(err);
        }
        return;
      }

      // Fake submit + feedback (since no backend). Replace with fetch() to your API.
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      setTimeout(() => {
        submitBtn.textContent = 'Sent ✓';
        submitBtn.style.background = 'linear-gradient(90deg,#2db0ff,#0b84e6)';
        form.reset();
      }, 900);
    });
  }
});