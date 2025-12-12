// Navigation Scroll Effect
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Active Navigation Link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
  const scrollPosition = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);

// Appointment Form Submission
const appointmentForm = document.getElementById('appointmentForm');
if (appointmentForm) {
  appointmentForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;

    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
    submitButton.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      alert('¡Gracias! Tu solicitud de cita ha sido enviada. Te contactaremos dentro de 24 horas para confirmar.');
      this.reset();
      submitButton.innerHTML = originalText;
      submitButton.disabled = false;

      // Close modal
      const modal = bootstrap.Modal.getInstance(document.getElementById('appointmentModal'));
      modal.hide();
    }, 2000);
  });
}

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;

    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
    submitButton.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      alert('¡Mensaje enviado con éxito! Te responderemos lo antes posible.');
      this.reset();
      submitButton.innerHTML = originalText;
      submitButton.disabled = false;
    }, 2000);
  });
}

// Store Button Interactions
document.querySelectorAll('.store-category .btn').forEach(button => {
  button.addEventListener('click', function (e) {
    e.preventDefault();

    const categoryTitle = this.closest('.store-category').querySelector('h5').textContent;
    alert(`Redirigiendo a la sección: ${categoryTitle}`);

    // In a real implementation, you would redirect to the e-commerce page
    // window.location.href = `/store/${categoryTitle.toLowerCase().replace(/\s+/g, '-')}`;
  });
});

// Therapy Modal
const therapyModal = document.getElementById('therapyModal');
if (therapyModal) {
  therapyModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    const therapy = button.getAttribute('data-therapy');
    const modalTitle = therapyModal.querySelector('.modal-title');
    const modalBody = therapyModal.querySelector('.modal-body');

    // Set content based on therapy
    const therapies = {
      'biomagnetismo': {
        title: 'Biomagnetismo Avanzado',
        description: 'Descripción detallada del biomagnetismo avanzado...',
        duration: '90 minutos',
        price: '$120 USD'
      },
      'par-psicoemocional': {
        title: 'Par Psicoemocional Copcylé',
        description: 'Descripción detallada de la técnica Copcylé...',
        duration: '120 minutos',
        price: '$150 USD'
      },
      'vibracion-bacteriana': {
        title: 'Vibración Bacteriana',
        description: 'Descripción detallada de la vibración bacteriana...',
        duration: '75 minutos',
        price: '$100 USD'
      },
      'orden-cromosomico': {
        title: 'Orden Cromosómico Celular',
        description: 'Descripción detallada del orden cromosómico...',
        duration: '180 minutos',
        price: '$200 USD'
      }
    };

    if (therapies[therapy]) {
      modalTitle.textContent = therapies[therapy].title;
      modalBody.innerHTML = `
        <p>${therapies[therapy].description}</p>
        <div class="therapy-details mt-4">
          <div class="detail-item mb-2">
            <strong><i class="fas fa-clock me-2"></i>Duración:</strong> ${therapies[therapy].duration}
          </div>
          <div class="detail-item mb-2">
            <strong><i class="fas fa-dollar-sign me-2"></i>Inversión:</strong> ${therapies[therapy].price}
          </div>
          <div class="detail-item">
            <strong><i class="fas fa-calendar-check me-2"></i>Sesiones Recomendadas:</strong> 4-6 sesiones
          </div>
        </div>
        <div class="mt-4">
          <button class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#appointmentModal" data-bs-dismiss="modal">
            <i class="fas fa-calendar-check me-2"></i>Programar Sesión
          </button>
        </div>
      `;
    }
  });
}

// Blog Read More Interactions
document.querySelectorAll('.read-more').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    alert('En una implementación real, esto llevaría a la página completa del artículo del blog.');
  });
});

// Image Lazy Loading
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.classList.remove('lazy');
        }
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
  // Testimonial Auto Rotation (Optional)
  let currentTestimonial = 0;
  const testimonials = document.querySelectorAll('.testimonial-card');

  function rotateTestimonials() {
    if (testimonials.length > 1) {
      testimonials.forEach((testimonial, index) => {
        testimonial.style.opacity = index === currentTestimonial ? '1' : '0.7';
        testimonial.style.transform = index === currentTestimonial ? 'scale(1.05)' : 'scale(1)';
      });

      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    }
  }

  // Start rotation if there are multiple testimonials
  if (testimonials.length > 1) {
    setInterval(rotateTestimonials, 5000);
  }

  // Update active nav link on page load
  updateActiveNavLink();
});