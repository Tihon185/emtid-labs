(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

  // Progressive scroll reveal: content remains visible when JS or observers are unavailable.
  const revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  }


  // Scroll-driven manifesto: words fill in reading order with a restrained three-word feather.
  const manifesto = document.querySelector('[data-word-reveal]');
  const manifestoWords = manifesto ? Array.from(manifesto.querySelectorAll('.manifesto-word')) : [];
  if (manifestoWords.length) {
    if (reduceMotion) {
      manifestoWords.forEach(word => word.style.setProperty('--word-fill', '100%'));
    } else {
      let manifestoFrame = 0;
      const clamp01 = value => Math.max(0, Math.min(1, value));
      const smooth01 = value => { const t=clamp01(value); return t*t*(3-2*t); };
      const updateManifesto = () => {
        manifestoFrame = 0;
        const rect = manifesto.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const start = vh * .78;
        const end = vh * .18 - rect.height * .95;
        const progress = clamp01((start - rect.top) / (start - end));
        const cursor = progress * (manifestoWords.length + 2) - 1;
        manifestoWords.forEach((word,index) => {
          const fill = smooth01((cursor - index + 1) / 3);
          word.style.setProperty('--word-fill', `${(fill*100).toFixed(1)}%`);
        });
      };
      const scheduleManifesto = () => {
        if (!manifestoFrame) manifestoFrame = requestAnimationFrame(updateManifesto);
      };
      window.addEventListener('scroll', scheduleManifesto, { passive:true });
      window.addEventListener('resize', scheduleManifesto, { passive:true });
      scheduleManifesto();
    }
  }

  // Count genuine studio facts once when the snapshot enters the viewport.
  const countNodes = Array.from(document.querySelectorAll('[data-count]'));
  if (countNodes.length) {
    const finishCounts = () => countNodes.forEach(node => {
      const target = Number(node.dataset.count || 0);
      node.textContent = `${target}${node.dataset.suffix || ''}`;
    });
    if (reduceMotion || !('IntersectionObserver' in window)) {
      finishCounts();
    } else {
      countNodes.forEach(node => { node.textContent = `0${node.dataset.suffix || ''}`; });
      const statsPanel = document.querySelector('.snapshot-panel');
      if (!statsPanel) finishCounts();
      else {
        const countObserver = new IntersectionObserver(entries => {
          if (!entries.some(entry => entry.isIntersecting)) return;
          countObserver.disconnect();
          const started = performance.now();
          const duration = 1150;
          const targets = countNodes.map(node => ({
            node,
            target:Number(node.dataset.count || 0),
            suffix:node.dataset.suffix || ''
          }));
          const tick = now => {
            const progress = Math.max(0,Math.min(1,(now-started)/duration));
            const eased = 1-Math.pow(1-progress,4);
            targets.forEach(({node,target,suffix}) => {
              node.textContent = `${Math.round(target*eased)}${suffix}`;
            });
            if(progress<1) requestAnimationFrame(tick);
            else finishCounts();
          };
          requestAnimationFrame(tick);
        }, { threshold:.24 });
        countObserver.observe(statsPanel);
      }
    }
  }

  // Header and progress indicator.
  const header = document.getElementById('header');
  const progress = document.getElementById('scroll-progress');
  let scrollPending = false;
  const updateScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min(100, window.scrollY / max * 100) : 0}%`;
    }
    scrollPending = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollPending) {
      window.requestAnimationFrame(updateScroll);
      scrollPending = true;
    }
  }, { passive: true });
  updateScroll();

  // Mobile navigation. The CTA is visible in the header at all times; menu text is never hover-revealed.
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const menuOpenIcon = document.getElementById('menu-open-icon');
  const menuCloseIcon = document.getElementById('menu-close-icon');
  const setMenuOpen = open => {
    if (!menuToggle || !mobileNav) return;
    mobileNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (menuOpenIcon) menuOpenIcon.hidden = open;
    if (menuCloseIcon) menuCloseIcon.hidden = !open;
  };
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => setMenuOpen(!mobileNav.classList.contains('open')));
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenuOpen(false); });
    document.addEventListener('click', event => {
      if (mobileNav.classList.contains('open') && !mobileNav.contains(event.target) && !menuToggle.contains(event.target)) setMenuOpen(false);
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 760) setMenuOpen(false); });
  }

  // Restrained local light and a very small desktop-only tilt on project artwork.
  if (!coarsePointer && !reduceMotion) {
    document.querySelectorAll('.project-visual, .work-feature-visual, .work-secondary-visual, .project-hero-art, .studio-art, .amp-console-frame, .zenith-field-stage, .vitalis-atlas-shell').forEach(visual => {
      visual.addEventListener('pointermove', event => {
        const rect = visual.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        visual.style.setProperty('--pointer-x', `${x / rect.width * 100}%`);
        visual.style.setProperty('--pointer-y', `${y / rect.height * 100}%`);
        visual.style.setProperty('--tilt-x', `${(x / rect.width - .5) * 1.05}deg`);
        visual.style.setProperty('--tilt-y', `${(.5 - y / rect.height) * 1.05}deg`);
      }, { passive: true });
      visual.addEventListener('pointerleave', () => {
        visual.style.setProperty('--pointer-x', '50%');
        visual.style.setProperty('--pointer-y', '50%');
        visual.style.setProperty('--tilt-x', '0deg');
        visual.style.setProperty('--tilt-y', '0deg');
      });
    });
  }

  // Ambient cursor light on fine pointers only.
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow && !coarsePointer && !reduceMotion) {
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    window.addEventListener('mousemove', event => {
      x = event.clientX; y = event.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        cursorGlow.style.left = `${x}px`;
        cursorGlow.style.top = `${y}px`;
        raf = 0;
      });
    }, { passive: true });
  }

  // Scroll parallax on visual artwork: a few pixels of depth, not a distracting scene move.
  const parallaxImages = Array.from(document.querySelectorAll('.project-visual img, .work-feature-visual img, .work-secondary-visual img, .project-hero-art img, .studio-art img, .home-product-thumb img'));
  if (parallaxImages.length && !reduceMotion) {
    let parallaxFrame = 0;
    const updateParallax = () => {
      parallaxFrame = 0;
      const vh = window.innerHeight || 1;
      parallaxImages.forEach(image => {
        const rect = image.parentElement.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const center = rect.top + rect.height / 2;
        const shift = Math.max(-13, Math.min(13, (vh / 2 - center) / vh * 22));
        image.style.setProperty('--parallax-y', `${shift.toFixed(1)}px`);
      });
    };
    const scheduleParallax = () => {
      if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateParallax);
    };
    window.addEventListener('scroll', scheduleParallax, { passive: true });
    window.addEventListener('resize', scheduleParallax, { passive: true });
    scheduleParallax();
  }

  // Tiny magnetic response for primary actions on precise pointers only.
  if (!coarsePointer && !reduceMotion) {
    document.querySelectorAll('.button-primary, .nav-cta, .project-arrow').forEach(control => {
      control.addEventListener('pointermove', event => {
        const rect = control.getBoundingClientRect();
        const dx = (event.clientX - rect.left - rect.width / 2) / Math.max(rect.width, 1);
        const dy = (event.clientY - rect.top - rect.height / 2) / Math.max(rect.height, 1);
        control.style.translate = `${(dx * 4).toFixed(1)}px ${(dy * 3).toFixed(1)}px`;
      }, { passive: true });
      control.addEventListener('pointerleave', () => { control.style.translate = '0 0'; });
    });
  }

  // Scroll-linked page chapter progress on the capability process rail.
  const processLine = document.querySelector('.process-line');
  if (processLine && 'IntersectionObserver' in window) {
    const processObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) processLine.classList.add('process-visible');
      });
    }, { threshold: .2 });
    processObserver.observe(processLine);
  }

  // Expand one FAQ answer at a time for a calmer contact-page rhythm.
  const faqItems = Array.from(document.querySelectorAll('.contact-faq'));
  faqItems.forEach(item => item.addEventListener('toggle', () => {
    if (!item.open) return;
    faqItems.forEach(other => { if (other !== item) other.open = false; });
  }));

  // Contact form opens the visitor's email app with the message prefilled; it does not pretend to send server-side.
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const data = new FormData(contactForm);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      const subject = encodeURIComponent(`Project enquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:hello@emtidlabs.com?subject=${subject}&body=${body}`;
    });
  }



  // Segmented navigation indicator: follows hover/focus, returns to the current page on exit.

})();
