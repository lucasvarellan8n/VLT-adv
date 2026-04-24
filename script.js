document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  
  // Header scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply animations to sections and cards
  const animatedElements = document.querySelectorAll('.section-header, .feature-card, .area-card, .testimonial-card, .hero-content, .hero-visual');
  
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });

  // Add a helper class for visibility
  const style = document.createElement('style');
  style.textContent = `
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

  // WhatsApp Form Integration
  const contactForm = document.getElementById('whatsappForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const interest = document.getElementById('form-interest').value;
      const message = document.getElementById('form-message').value;
      
      const whatsappNumber = '553534217305';
      const text = `Ol%C3%A1%2C%20meu%20nome%20%C3%A9%20*${encodeURIComponent(name)}*%0A%0A*E-mail%3A*%20${encodeURIComponent(email)}%0A*Interesse%3A*%20${encodeURIComponent(interest)}%0A*Mensagem%3A*%20${encodeURIComponent(message)}`;
      
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${text}`;
      
      // Visual feedback
      const btn = contactForm.querySelector('button');
      const originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Redirecionando...';
      
      setTimeout(() => {
        const newWindow = window.open(whatsappUrl, '_blank');
        if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
          // Fallback if popup is blocked
          window.location.href = whatsappUrl;
        }
        btn.textContent = 'Mensagem Enviada!';
        btn.style.background = '#1e6a42';
        btn.style.color = 'white';
        contactForm.reset();
        
        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = originalText;
          btn.style.background = '';
          btn.style.color = '';
        }, 3000);
      }, 1000);
    });
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
});
