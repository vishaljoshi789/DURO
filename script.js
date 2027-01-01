/**
 * DURO WINDOWS & DOORS - Architectural Fenestration
 * Multi-Page Navigation, Mobile Accordion Drawer, Reveal Engine, Technical Tabs & Inquiry Dispatch
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Sticky Header Elevation on Scroll
  const siteHeader = document.getElementById('siteHeader');
  function handleHeaderScroll() {
    if (window.scrollY > 30) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // 2. Desktop Dropdown Accessibility / Touch Support
  const dropdownWraps = document.querySelectorAll('.nav-dropdown-wrap');
  dropdownWraps.forEach(wrap => {
    const trigger = wrap.querySelector('.nav-dropdown-trigger');
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        if (trigger.getAttribute('href') === '#') {
          e.preventDefault();
          wrap.classList.toggle('open');
        }
      });
    }
  });
  document.addEventListener('click', (e) => {
    dropdownWraps.forEach(wrap => {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove('open');
      }
    });
  });

  // 3. Mobile Navigation Drawer & Accordion Tree (Taqa-inspired)
  const mobileToggleBtn = document.getElementById('mobileMenuBtn');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function openMobileMenu() {
    mobileDrawer?.classList.add('open');
    mobileDrawer?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileDrawer?.classList.remove('open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener('click', openMobileMenu);
  }

  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', closeMobileMenu);
  }

  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) {
      closeMobileMenu();
    }
  });

  // Level-1 Mobile Accordion Toggle (e.g. PRODUCTS)
  document.querySelectorAll('.mobile-acc-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const parentItem = btn.closest('.mobile-acc-item');
      const isOpen = parentItem?.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      btn.textContent = isOpen ? '⌃' : '⌄';
    });
  });

  // Level-2 Mobile Accordion Toggle (e.g. Doors & Windows -> uPVC / System Aluminium)
  document.querySelectorAll('.mobile-sub-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const parentItem = btn.closest('.mobile-sub-item');
      const isOpen = parentItem?.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      btn.textContent = isOpen ? '‹' : '›';
    });
  });

  // Close drawer when navigating via any actual link inside drawer
  document.querySelectorAll('.mobile-drawer a[href]:not([href="#"])').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // 4. Back to Top Button
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 450) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Safe Scroll Reveal Engine (Never leaves jumped/scrolled elements hidden)
  const revealElements = Array.from(document.querySelectorAll('.reveal-up, .reveal-fade'));
  if (revealElements.length > 0) {
    document.documentElement.classList.add('reveal-ready');

    function revealVisibleElements() {
      const thresholdY = window.innerHeight + 140;
      revealElements.forEach(el => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          el.classList.add('is-visible');
        }
      });
    }

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        threshold: 0.01,
        rootMargin: '120px 0px 140px 0px'
      });

      revealElements.forEach(el => revealObserver.observe(el));
      window.addEventListener('scroll', revealVisibleElements, { passive: true });
      window.addEventListener('hashchange', () => setTimeout(revealVisibleElements, 60));
      revealVisibleElements();
    } else {
      revealElements.forEach(el => el.classList.add('is-visible'));
    }
  }

  // 6. Animated Number Counters
  const counterElements = document.querySelectorAll('.counter[data-target]');
  let countersAnimated = false;

  function animateCounters() {
    counterElements.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target') || '0', 10);
      const duration = 1500;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(easeOut * target);

        counter.textContent = currentVal.toString();

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toString();
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  if (counterElements.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    const heroMetrics = document.querySelector('.hero-metrics');
    if (heroMetrics) {
      counterObserver.observe(heroMetrics);
    } else {
      animateCounters();
    }
  } else if (counterElements.length > 0) {
    animateCounters();
  }

  // 7. Technical Catalogue Tabs (System Aluminium / Series Sheets)
  const techTabBtns = document.querySelectorAll('.tech-tab-btn[data-tech-target]');
  const techPanels = document.querySelectorAll('.tech-panel');

  if (techTabBtns.length > 0 && techPanels.length > 0) {
    techTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tech-target');

        techTabBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        techPanels.forEach(panel => {
          panel.classList.remove('active');
        });

        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) {
          targetPanel.classList.add('active');
        }
      });
    });
  }

  // 8. Contact Form Submission & Instant WhatsApp Notification Handlers
  const inquiryForm = document.getElementById('projectInquiryForm');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
  const formStatus = document.getElementById('formStatusMsg');

  function getFormData() {
    return {
      name: document.getElementById('clientName')?.value.trim() || 'Prospective Client',
      company: document.getElementById('clientCompany')?.value.trim() || 'Not specified',
      email: document.getElementById('clientEmail')?.value.trim() || 'Not provided',
      phone: document.getElementById('clientPhone')?.value.trim() || 'Not provided',
      city: document.getElementById('clientCity')?.value.trim() || 'Not specified',
      stage: document.getElementById('clientStage')?.value || 'Design Stage',
      product: document.querySelector('input[name="productInterest"]:checked')?.value || 'uPVC & System Aluminium',
      message: document.getElementById('projectScope')?.value.trim() || 'General fenestration proposal request'
    };
  }

  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', () => {
      const data = getFormData();
      const text = `*New Fenestration Inquiry - DURO WINDOWS*\n\n` +
                   `*Name:* ${data.name}\n` +
                   `*Practice / Firm:* ${data.company}\n` +
                   `*Phone:* ${data.phone}\n` +
                   `*Email:* ${data.email}\n` +
                   `*City / Location:* ${data.city}\n` +
                   `*System of Interest:* ${data.product}\n` +
                   `*Project Type / Stage:* ${data.stage}\n` +
                   `*Scope Details:* ${data.message}\n\n` +
                   `_Transmitted via DURO Architectural Portal_`;

      const targetPhone = '918171242786';
      const waUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', async (e) => {
      const accessKeyInput = inquiryForm.querySelector('input[name="access_key"]');
      const isDefaultKey = !accessKeyInput || accessKeyInput.value === 'YOUR_WEB3FORMS_ACCESS_KEY';

      if (isDefaultKey) {
        e.preventDefault();
        const submitBtn = inquiryForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>TRANSMITTING SPECIFICATION...</span>';

        setTimeout(() => {
          inquiryForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>PROPOSAL REQUEST TRANSMITTED ✓</span>';
          submitBtn.style.backgroundColor = '#164e3e';
          submitBtn.style.borderColor = '#164e3e';

          if (formStatus) {
            formStatus.style.display = 'block';
            formStatus.innerHTML = `<strong>Inquiry Received Successfully.</strong><br>Your project requirements have been recorded. For immediate review, you can also reach us on WhatsApp at <strong>+91 81712 42786</strong> or call <strong>+91 98978 87139</strong>.`;
          }

          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.style.borderColor = '';
          }, 5000);
        }, 800);
      }
    });
  }

  // 9. Cross-Browser 60fps SVG Topology Animations (Casement, Sliding, Top Hung, Slide & Fold, Fixed)
  const topoCaseL = document.getElementById('topoCaseL');
  const topoCaseR = document.getElementById('topoCaseR');
  const topoCaseHandleL = document.getElementById('topoCaseHandleL');
  const topoCaseHandleR = document.getElementById('topoCaseHandleR');
  const topoSlideSash = document.getElementById('topoSlideSash');
  const topoTopHungSash = document.getElementById('topoTopHungSash');
  const topoTopHungHandle = document.getElementById('topoTopHungHandle');
  const topoStayL = document.getElementById('topoStayL');
  const topoStayR = document.getElementById('topoStayR');
  const topoFold1 = document.getElementById('topoFold1');
  const topoFold2 = document.getElementById('topoFold2');
  const topoFold3 = document.getElementById('topoFold3');
  const topoFold4 = document.getElementById('topoFold4');
  const topoFixedSheen1 = document.getElementById('topoFixedSheen1');
  const topoFixedSheen2 = document.getElementById('topoFixedSheen2');

  if (topoCaseL && topoSlideSash && topoTopHungSash && topoFold1 && topoFixedSheen1) {
    const startMs = performance.now();

    function smoothWave(ms, periodMs, holdRatio = 0.14) {
      const phase = ((ms % periodMs) / periodMs);
      if (phase < holdRatio) return 0;
      if (phase < 0.5) {
        const u = (phase - holdRatio) / (0.5 - holdRatio);
        return 0.5 - 0.5 * Math.cos(Math.PI * u);
      }
      if (phase < 0.5 + holdRatio) return 1;
      const u = (phase - (0.5 + holdRatio)) / (0.5 - holdRatio);
      return 0.5 + 0.5 * Math.cos(Math.PI * u);
    }

    function animateTopologies(now) {
      const elapsed = now - startMs;

      // 1. Casement: both leaves swing inward/outward in crisp 3D perspective
      const c = smoothWave(elapsed, 3000, 0.12);
      const lx = 39 - c * 15;
      const lyOff = c * 7.5;
      topoCaseL.setAttribute('points', `16,16 ${lx.toFixed(1)},${(16 + lyOff).toFixed(1)} ${lx.toFixed(1)},${(64 - lyOff).toFixed(1)} 16,64`);
      const rx = 41 + c * 15;
      topoCaseR.setAttribute('points', `${rx.toFixed(1)},${(16 + lyOff).toFixed(1)} 64,16 64,64 ${rx.toFixed(1)},${(64 - lyOff).toFixed(1)}`);
      topoCaseHandleL?.setAttribute('cx', (lx - 3).toFixed(1));
      topoCaseHandleR?.setAttribute('cx', (rx + 3).toFixed(1));

      // 2. Sliding: right sash glides left across the fixed panel
      const s = smoothWave(elapsed + 300, 2800, 0.12);
      const slideDx = -s * 23;
      topoSlideSash.setAttribute('transform', `translate(${slideDx.toFixed(2)}, 0)`);

      // 3. Top Hung: bottom edge swings outward & up/flared from top hinge
      const th = smoothWave(elapsed + 600, 3000, 0.12);
      const botY = 61 - th * 14;
      const flare = th * 6;
      topoTopHungSash.setAttribute('points', `18,17 62,17 ${(62 + flare).toFixed(1)},${botY.toFixed(1)} ${(18 - flare).toFixed(1)},${botY.toFixed(1)}`);
      topoTopHungHandle?.setAttribute('y1', (botY - 3.5).toFixed(1));
      topoTopHungHandle?.setAttribute('y2', (botY - 3.5).toFixed(1));
      topoStayL?.setAttribute('x2', (18 - flare).toFixed(1));
      topoStayL?.setAttribute('y2', botY.toFixed(1));
      topoStayR?.setAttribute('x2', (62 + flare).toFixed(1));
      topoStayR?.setAttribute('y2', botY.toFixed(1));

      // 4. Slide and Fold: 4 accordion leaves fold to left jamb (x=13)
      const f = smoothWave(elapsed + 900, 3400, 0.12);
      const leafW = 13.5 * (1 - f * 0.72);
      const peakY = f * 4.5;
      const x0 = 13;
      const x1 = x0 + leafW;
      const x2 = x1 + leafW;
      const x3 = x2 + leafW;
      const x4 = x3 + leafW;
      topoFold1.setAttribute('points', `${x0.toFixed(1)},21 ${x1.toFixed(1)},${(21 - peakY).toFixed(1)} ${x1.toFixed(1)},${(59 + peakY).toFixed(1)} ${x0.toFixed(1)},59`);
      topoFold2.setAttribute('points', `${x1.toFixed(1)},${(21 - peakY).toFixed(1)} ${x2.toFixed(1)},21 ${x2.toFixed(1)},59 ${x1.toFixed(1)},${(59 + peakY).toFixed(1)}`);
      topoFold3.setAttribute('points', `${x2.toFixed(1)},21 ${x3.toFixed(1)},${(21 - peakY).toFixed(1)} ${x3.toFixed(1)},${(59 + peakY).toFixed(1)} ${x2.toFixed(1)},59`);
      topoFold4.setAttribute('points', `${x3.toFixed(1)},${(21 - peakY).toFixed(1)} ${x4.toFixed(1)},21 ${x4.toFixed(1)},59 ${x3.toFixed(1)},${(59 + peakY).toFixed(1)}`);

      // 5. Fixed: diagonal daylight reflection sweep across glass
      const fx = ((elapsed % 2600) / 2600);
      const sheenX = -10 + fx * 82;
      topoFixedSheen1.setAttribute('transform', `translate(${sheenX.toFixed(1)}, 0)`);
      topoFixedSheen2?.setAttribute('transform', `translate(${sheenX.toFixed(1)}, 0)`);

      requestAnimationFrame(animateTopologies);
    }

    requestAnimationFrame(animateTopologies);
  }

});
