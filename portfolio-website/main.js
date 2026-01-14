// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Animate tech tags when project card is visible
      if (entry.target.classList.contains('project-card')) {
        const techTags = entry.target.querySelectorAll('.tech-tag');
        techTags.forEach(tag => tag.classList.add('visible'));
      }
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
  // Observe section titles
  const sectionTitles = document.querySelectorAll('.section-title');
  sectionTitles.forEach(title => observer.observe(title));
  
  // Observe project cards
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => observer.observe(card));
  
  // Observe contact section
  const contactContent = document.querySelector('.contact-content');
  if (contactContent) {
    observer.observe(contactContent);
  }
  
  // Handle project card hover effects with dynamic colors
  projectCards.forEach(card => {
    const color = card.getAttribute('data-color');
    
    // Set CSS custom properties for each card
    card.style.setProperty('--card-color', `linear-gradient(135deg, ${color}, ${color}cc)`);
    card.style.setProperty('--card-border-color', `${color}88`);
    card.style.setProperty('--card-shadow', `${color}66`);
    card.style.setProperty('--card-glow-color', `${color}44`);
    
    // Mouse move effect for 3D tilt
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.background = '#1a1a2e';
      card.style.transform = '';
    });
  });
  
  // Smooth scroll for in-page navigation links (hash links only)
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      const isHashLink = href.startsWith('#');
      
      if (isHashLink) {
        e.preventDefault();
        const targetSection = document.querySelector(href);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      // For non-hash links (e.g., /contact.html), allow default navigation
    });
  });
  
  // CTA button scroll to projects
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', () => {
      const projectsSection = document.querySelector('#projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  }
  
  // Contact button -> navigate to contact page
  const contactButton = document.querySelector('.contact-button');
  if (contactButton) {
    contactButton.addEventListener('click', () => {
      window.location.href = 'contact.html';
    });
  }
});
