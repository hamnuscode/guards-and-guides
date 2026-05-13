  // ---- Page Routing ----
  function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    const page = document.getElementById('page-' + pageId);
    if (page) {
      page.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const navMap = { home: 0, about: 1, services: 2, why: 3, contact: 4 };
    const links = document.querySelectorAll('.nav-link');
    if (navMap[pageId] !== undefined && links[navMap[pageId]]) {
      links[navMap[pageId]].classList.add('active');
    }

    // Trigger reveal animations after page switch
    setTimeout(() => initReveal(), 100);
  }

  // ---- Scroll-based Nav shadow & Floating CTA ----
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    document.getElementById('navbar').classList.toggle('scrolled', scrollY > 20);
    
    // Show floating CTA after scrolling down 400px (past hero)
    const floatingCta = document.getElementById('floating-cta');
    if (floatingCta) {
      floatingCta.classList.toggle('show', scrollY > 400);
    }
  });

  // ---- Intersection Observer for reveal animations ----
  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.page.active .reveal').forEach(el => {
      if (!el.classList.contains('visible')) {
        observer.observe(el);
      }
    });
  }

  // ---- Mobile Nav ----
  function toggleMobileNav() {
    const nav = document.getElementById('mobile-nav');
    const burger = document.getElementById('hamburger');
    nav.classList.toggle('open');
    burger.classList.toggle('open');
  }
  function closeMobileNav() {
    document.getElementById('mobile-nav').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
  }

  // ---- Form Submit ----
  function handleFormSubmit() {
    const btn = document.querySelector('.form-submit');
    btn.textContent = '✓ REQUEST SENT — WE\'LL CONTACT YOU SHORTLY';
    btn.style.background = '#1A1F2E';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'SEND REQUEST →';
      btn.style.background = '';
      btn.disabled = false;
    }, 4000);
  }

  // ---- Stat Counter Animation ----
  function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
      const target = el.textContent;
      const isNum = /^\d+/.test(target);
      if (!isNum) return;

      const num = parseInt(target);
      const suffix = target.replace(/^\d+/, '');
      let current = 0;
      const step = Math.ceil(num / 40);
      const timer = setInterval(() => {
        current = Math.min(current + step, num);
        el.textContent = current + suffix;
        if (current >= num) clearInterval(timer);
      }, 35);
    });
  }

  // ---- Sidebar active on services page ----
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', function() {
      document.querySelectorAll('.sidebar-item').forEach(s => s.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // ---- Init ----
  document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    setTimeout(animateCounters, 600);
  });
