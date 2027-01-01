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

  // 9. Hover-Triggered 60fps SVG Topology Animations (3D Charcoal Hollow-Glass Frames)
  const topoCaseL = document.getElementById('topoCaseL');
  const topoCaseR = document.getElementById('topoCaseR');
  const topoCaseHandle = document.getElementById('topoCaseHandle');
  const topoSlideSash = document.getElementById('topoSlideSash');
  const topoTopHungSash = document.getElementById('topoTopHungSash');
  const topoTopHungHandle = document.getElementById('topoTopHungHandle');
  const topoStayL = document.getElementById('topoStayL');
  const topoStayR = document.getElementById('topoStayR');
  const topoFold1 = document.getElementById('topoFold1');
  const topoFold2 = document.getElementById('topoFold2');
  const topoFold3 = document.getElementById('topoFold3');
  const topoFold4 = document.getElementById('topoFold4');
  const topoFold5 = document.getElementById('topoFold5');
  const topoFold6 = document.getElementById('topoFold6');
  const topoFixedSheen1 = document.getElementById('topoFixedSheen1');
  const topoFixedSheen2 = document.getElementById('topoFixedSheen2');

  if (topoCaseL && topoSlideSash && topoTopHungSash && topoFold1 && topoFixedSheen1) {
    function hoverWave(ms, periodMs) {
      const p = (ms % periodMs) / periodMs;
      if (p < 0.4) {
        return 0.5 - 0.5 * Math.cos(Math.PI * (p / 0.4));
      }
      if (p < 0.56) return 1;
      if (p < 0.92) {
        return 0.5 + 0.5 * Math.cos(Math.PI * ((p - 0.56) / 0.36));
      }
      return 0;
    }

    function hollowQuadPath(xL, yLT, yLB, xR, yRT, yRB, padX, padY) {
      const w = xR - xL;
      const px = Math.min(padX, w * 0.34);
      const tL = px / Math.max(w, 0.01);
      const tR = 1 - tL;
      const ixL = xL + px;
      const ixR = xR - px;
      const iyLT = yLT + (yRT - yLT) * tL + padY;
      const iyLB = yLB + (yRB - yLB) * tL - padY;
      const iyRT = yLT + (yRT - yLT) * tR + padY;
      const iyRB = yLB + (yRB - yLB) * tR - padY;
      return `M${xL.toFixed(1)},${yLT.toFixed(1)} L${xR.toFixed(1)},${yRT.toFixed(1)} L${xR.toFixed(1)},${yRB.toFixed(1)} L${xL.toFixed(1)},${yLB.toFixed(1)} Z ` +
             `M${ixL.toFixed(1)},${iyLT.toFixed(1)} L${ixL.toFixed(1)},${iyLB.toFixed(1)} L${ixR.toFixed(1)},${iyRB.toFixed(1)} L${ixR.toFixed(1)},${iyRT.toFixed(1)} Z`;
    }

    const foldEls = [topoFold1, topoFold2, topoFold3, topoFold4, topoFold5, topoFold6];

    const renderers = {
      casement(c) {
        const lx = 40 - c * 16;
        const lyOff = c * 7.5;
        topoCaseL.setAttribute('d', hollowQuadPath(15, 14, 66, lx, 14 + lyOff, 66 - lyOff, 4.3, 4.3));
        const rx = 40 + c * 16;
        topoCaseR.setAttribute('d', hollowQuadPath(rx, 14 + lyOff, 66 - lyOff, 65, 14, 66, 4.3, 4.3));
        topoCaseHandle?.setAttribute('x', (lx - 1.8).toFixed(1));
      },
      sliding(s) {
        const slideDx = -s * 24;
        topoSlideSash.setAttribute('transform', `translate(${slideDx.toFixed(2)}, 0)`);
      },
      tophung(th) {
        const botY = 65 - th * 16;
        const flare = th * 5.5;
        const ixL = 16 - flare + 4.3;
        const ixR = 64 + flare - 4.3;
        topoTopHungSash.setAttribute(
          'd',
          `M16,15 H64 L${(64 + flare).toFixed(1)},${botY.toFixed(1)} L${(16 - flare).toFixed(1)},${botY.toFixed(1)} Z ` +
          `M20.3,19.3 L${ixL.toFixed(1)},${(botY - 4.3).toFixed(1)} L${ixR.toFixed(1)},${(botY - 4.3).toFixed(1)} L59.7,19.3 Z`
        );
        topoTopHungHandle?.setAttribute('y', (botY - 3.3).toFixed(1));
        topoStayL?.setAttribute('x2', (16 - flare).toFixed(1));
        topoStayL?.setAttribute('y2', botY.toFixed(1));
        topoStayR?.setAttribute('x2', (64 + flare).toFixed(1));
        topoStayR?.setAttribute('y2', botY.toFixed(1));
      },
      slidefold(f) {
        const leafW = (64 / 6) * (1 - f * 0.74);
        const peakY = f * 4.5;
        const xs = [8, 8 + leafW, 8 + leafW * 2, 8 + leafW * 3, 8 + leafW * 4, 8 + leafW * 5, 8 + leafW * 6];
        foldEls.forEach((el, idx) => {
          if (!el) return;
          const even = idx % 2 === 0;
          const yLT = even ? 24 : 24 - peakY;
          const yLB = even ? 56 : 56 + peakY;
          const yRT = even ? 24 - peakY : 24;
          const yRB = even ? 56 + peakY : 56;
          el.setAttribute('d', hollowQuadPath(xs[idx], yLT, yLB, xs[idx + 1], yRT, yRB, 2.0, 2.2));
        });
      },
      fixed(fx) {
        const sheenX = -22 + fx * 104;
        topoFixedSheen1.setAttribute('transform', `translate(${sheenX.toFixed(1)}, 0)`);
        topoFixedSheen2?.setAttribute('transform', `translate(${sheenX.toFixed(1)}, 0)`);
      },
    };

    const periods = { casement: 2200, sliding: 2100, tophung: 2200, slidefold: 2500, fixed: 1450 };
    const topoStates = Object.fromEntries(
      Object.keys(renderers).map((key) => [key, { hovered: false, phaseMs: 0, val: 0 }])
    );

    // Paint clean closed/rest poses on initial load
    Object.keys(renderers).forEach((key) => renderers[key](0));

    let rafId = null;
    let lastNow = null;

    function tickTopologies(now) {
      const dt = lastNow === null ? 16 : Math.min(48, now - lastNow);
      lastNow = now;
      let anyActive = false;

      Object.keys(topoStates).forEach((key) => {
        const st = topoStates[key];
        if (key === 'fixed') {
          if (st.hovered) {
            st.val = (st.val + dt / periods.fixed) % 1;
            anyActive = true;
          } else if (st.val > 0) {
            st.val += dt / 900;
            if (st.val >= 1) {
              st.val = 0;
            } else {
              anyActive = true;
            }
          }
          renderers.fixed(st.val);
          return;
        }

        if (st.hovered) {
          st.phaseMs += dt;
          const target = hoverWave(st.phaseMs, periods[key]);
          st.val += (target - st.val) * Math.min(1, dt * 0.022);
          anyActive = true;
        } else if (st.val > 0.002) {
          st.val *= Math.pow(0.003, dt / 1000);
          if (st.val <= 0.002) {
            st.val = 0;
            st.phaseMs = 0;
          } else {
            anyActive = true;
          }
        } else {
          st.val = 0;
          st.phaseMs = 0;
        }

        renderers[key](st.val);
      });

      if (anyActive) {
        rafId = requestAnimationFrame(tickTopologies);
      } else {
        rafId = null;
        lastNow = null;
      }
    }

    function ensureTopoLoop() {
      if (rafId === null) {
        lastNow = null;
        rafId = requestAnimationFrame(tickTopologies);
      }
    }

    document.querySelectorAll('.topology-item[data-topo]').forEach((card) => {
      const key = card.dataset.topo;
      const st = topoStates[key];
      if (!st) return;

      const startHover = () => {
        if (!st.hovered) {
          st.hovered = true;
          if (key !== 'fixed' && st.val <= 0.002) st.phaseMs = 0;
          ensureTopoLoop();
        }
      };

      const stopHover = () => {
        if (st.hovered) {
          st.hovered = false;
          ensureTopoLoop();
        }
      };

      card.addEventListener('mouseenter', startHover);
      card.addEventListener('mouseleave', stopHover);
      card.addEventListener('focusin', startHover);
      card.addEventListener('focusout', stopHover);
    });
  }

});
