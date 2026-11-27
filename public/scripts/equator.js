/**
 * sanchitalekh.in — Equator Editorial Interactions (Zero Dependencies)
 *
 * 1. Sticky Splash-to-Header Wordmark Morph (--splash-p)
 * 2. Seamless Band-Matched Sticky Header & Homepage Section Nav Highlight
 * 3. Mobile Coral Drawer Menu (accessible focus, Escape close, scroll lock)
 * 4. Story Manifesto Scroll Illumination
 * 5. Lime 5-Pillar Live 1/5–5/5 Counter & Kinetic Emblem Activation
 * 6. Double-Hemisphere Expandable Cards (Capabilities, Work, Resume, Publications)
 * 7. Featured Work Horizontal Carousel Controls
 * 8. Coral Interactive Chapters Stage (Hover / Click / Focus / Scroll Centerline)
 * 9. Publications & Writing Client-Side Filtering
 * 10. Single Clean Top Reading Progress Bar (/blog/[slug]/)
 */

(function initEquatorInteractions() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1 & 2. Splash Morph + Seamless Band-Matched Sticky Header
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const splash = document.getElementById('splash');
  const themedBands = Array.from(document.querySelectorAll('[data-band-theme]'));
  const homeNavLinks = Array.from(document.querySelectorAll('.site-nav__link[data-section-target]'));

  if (splash && !reducedMotion) {
    document.body.classList.add('has-splash-morph');
  }

  let scrollTicking = false;
  function syncHeaderAndSplash() {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // Splash morph progress: 0 at top -> 1 by 48% of splash height
    if (splash && !reducedMotion) {
      const morphRange = Math.max(220, splash.offsetHeight * 0.52);
      const progress = Math.max(0, Math.min(1, scrollY / morphRange));
      document.documentElement.style.setProperty('--splash-p', progress.toFixed(4));
    } else {
      document.documentElement.style.setProperty('--splash-p', '1');
    }

    if (header) {
      const pinnedThreshold = splash ? Math.max(40, splash.offsetHeight * 0.42) : 16;
      header.classList.toggle('is-pinned', scrollY > pinnedThreshold);

      // Detect which chromatic band sits directly behind the header centerline
      const probeY = 36;
      let activeTheme = header.dataset.defaultTheme || 'coral';
      for (const band of themedBands) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          activeTheme = band.dataset.bandTheme || activeTheme;
          break;
        }
      }
      header.dataset.headerTheme = activeTheme;
    }

    // Homepage in-page section active underline (Story / Work)
    if (homeNavLinks.length > 0 && document.body.classList.contains('is-home')) {
      const probeMid = window.innerHeight * 0.35;
      let activeId = '';
      for (const link of homeNavLinks) {
        const target = document.getElementById(link.dataset.sectionTarget);
        if (!target) continue;
        const rect = target.getBoundingClientRect();
        if (rect.top <= probeMid && rect.bottom > probeMid) {
          activeId = link.dataset.sectionTarget;
        }
      }
      for (const link of homeNavLinks) {
        link.classList.toggle('is-active', Boolean(activeId) && link.dataset.sectionTarget === activeId);
      }
    }
  }

  function onScrollOrResize() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(syncHeaderAndSplash);
    }
  }

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  syncHeaderAndSplash();

  /* ------------------------------------------------------------------------
     3. Mobile Coral Drawer Menu
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('drawer-open', open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const next = menuToggle.getAttribute('aria-expanded') !== 'true';
      setDrawerOpen(next);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Story Manifesto Scroll Illumination
     ------------------------------------------------------------------------ */
  const storyBlocks = Array.from(document.querySelectorAll('.story__block[data-reveal]'));
  if (storyBlocks.length > 0 && !reducedMotion && 'IntersectionObserver' in window) {
    storyBlocks.forEach((el) => {
      el.dataset.revealState = 'pending';
    });
    const storyObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.dataset.revealState = 'visible';
            storyObserver.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 }
    );
    storyBlocks.forEach((el) => storyObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Lime 5-Pillar Live Counter & Kinetic Emblems
     ------------------------------------------------------------------------ */
  const pillarSlides = Array.from(document.querySelectorAll('.pillar-slide'));
  const pillarCounter = document.getElementById('pillars-counter');
  const pillarDots = Array.from(document.querySelectorAll('.pillars__dot'));

  function setActivePillar(idx) {
    pillarSlides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === idx);
    });
    pillarDots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === idx);
      dot.setAttribute('aria-current', i === idx ? 'true' : 'false');
    });
    if (pillarCounter) {
      pillarCounter.textContent = `${idx + 1}/${pillarSlides.length}`;
    }
  }

  if (pillarSlides.length > 0) {
    setActivePillar(0);
    pillarDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        pillarSlides[idx]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
        setActivePillar(idx);
      });
    });

    if ('IntersectionObserver' in window) {
      const pillarObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const idx = Number(entry.target.dataset.pillarIndex || 0);
              setActivePillar(idx);
            }
          }
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
      );
      pillarSlides.forEach((slide) => pillarObserver.observe(slide));
    }
  }

  /* ------------------------------------------------------------------------
     6. Double-Hemisphere Expandable Cards (Capabilities, Work, Resume, Pubs)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-expandable-card]').forEach((card) => {
    const trigger = card.querySelector('[data-expand-trigger]');
    const closeBtn = card.querySelector('[data-expand-close]');
    if (!trigger) return;

    function toggleCard(forceState) {
      const next = typeof forceState === 'boolean' ? forceState : !card.classList.contains('is-open');
      card.classList.toggle('is-open', next);
      trigger.setAttribute('aria-expanded', next ? 'true' : 'false');
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleCard();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCard(false);
        trigger.focus();
      });
    }

    // Allow clicking the card chrome / bottom-right half-pill zone directly
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button, summary')) return;
      if (window.getSelection && window.getSelection().toString().length > 0) return;
      const rect = card.getBoundingClientRect();
      const inHalfPillZone = e.clientX >= rect.right - 140 && e.clientY >= rect.bottom - 130;
      if (!card.classList.contains('is-open') || inHalfPillZone) {
        toggleCard();
      }
    });
  });

  // Expand / collapse all toggle for Publications
  const toggleAllPubsBtn = document.getElementById('pub-toggle-all');
  if (toggleAllPubsBtn) {
    toggleAllPubsBtn.addEventListener('click', () => {
      const cards = Array.from(document.querySelectorAll('.pub-card:not([hidden])'));
      const shouldOpen = toggleAllPubsBtn.dataset.state !== 'open';
      cards.forEach((card) => {
        card.classList.toggle('is-open', shouldOpen);
        const trig = card.querySelector('[data-expand-trigger]');
        if (trig) trig.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
      });
      toggleAllPubsBtn.dataset.state = shouldOpen ? 'open' : 'closed';
      toggleAllPubsBtn.textContent = shouldOpen ? 'Collapse abstracts' : 'Expand all abstracts';
    });
  }

  /* ------------------------------------------------------------------------
     7. Featured Work & Speaking Horizontal Carousel Controls
     ------------------------------------------------------------------------ */
  const workTrack = document.getElementById('work-carousel');
  const prevWorkBtn = document.getElementById('work-prev');
  const nextWorkBtn = document.getElementById('work-next');

  if (workTrack && prevWorkBtn && nextWorkBtn) {
    function syncCarouselArrows() {
      const maxScroll = Math.max(0, workTrack.scrollWidth - workTrack.clientWidth - 4);
      prevWorkBtn.disabled = workTrack.scrollLeft <= 4;
      nextWorkBtn.disabled = workTrack.scrollLeft >= maxScroll;
    }

    function scrollByCard(direction) {
      const firstCard = workTrack.querySelector('.work-card');
      const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : workTrack.clientWidth * 0.7;
      workTrack.scrollBy({ left: direction * step, behavior: reducedMotion ? 'auto' : 'smooth' });
    }

    prevWorkBtn.addEventListener('click', () => scrollByCard(-1));
    nextWorkBtn.addEventListener('click', () => scrollByCard(1));
    workTrack.addEventListener('scroll', syncCarouselArrows, { passive: true });
    window.addEventListener('resize', syncCarouselArrows, { passive: true });
    syncCarouselArrows();
  }

  /* ------------------------------------------------------------------------
     8. Coral Interactive Chapters Stage (Hover / Click / Focus / Scroll)
     ------------------------------------------------------------------------ */
  const chapterStage = document.getElementById('chapters');
  if (chapterStage) {
    const buttons = Array.from(chapterStage.querySelectorAll('.chapters__roster-btn'));
    const portraitPhoto = document.getElementById('chapter-photo-portrait');
    const stagePhoto = document.getElementById('chapter-photo-stage');
    const roleLabel = document.getElementById('chapter-role-label');
    const periodEl = document.getElementById('chapter-period');
    const locationEl = document.getElementById('chapter-location');
    const summaryEl = document.getElementById('chapter-summary');
    const actionLink = document.getElementById('chapter-action-pill');
    const actionText = document.getElementById('chapter-action-text');

    let userLockedUntil = 0;

    function activateChapter(btn) {
      if (!btn) return;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      const isMusic = btn.dataset.chapterMedia === 'stage';
      if (portraitPhoto && stagePhoto) {
        portraitPhoto.classList.toggle('is-visible', !isMusic);
        stagePhoto.classList.toggle('is-visible', isMusic);
      }

      if (roleLabel) roleLabel.textContent = btn.dataset.chapterRole || '';
      if (periodEl) periodEl.textContent = btn.dataset.chapterPeriod || '';
      if (locationEl) locationEl.textContent = btn.dataset.chapterLocation || '';
      if (summaryEl) summaryEl.textContent = btn.dataset.chapterSummary || '';
      if (actionLink && btn.dataset.chapterHref) {
        actionLink.setAttribute('href', btn.dataset.chapterHref);
        const isExt = btn.dataset.chapterHref.startsWith('http');
        if (isExt) {
          actionLink.setAttribute('target', '_blank');
          actionLink.setAttribute('rel', 'noopener noreferrer');
        } else {
          actionLink.removeAttribute('target');
          actionLink.removeAttribute('rel');
        }
      }
      if (actionText && btn.dataset.chapterAction) {
        actionText.textContent = btn.dataset.chapterAction;
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        userLockedUntil = Date.now() + 900;
        activateChapter(btn);
      });
      btn.addEventListener('focus', () => {
        userLockedUntil = Date.now() + 900;
        activateChapter(btn);
      });
      btn.addEventListener('click', () => {
        userLockedUntil = Date.now() + 1400;
        activateChapter(btn);
      });
    });

    // Centerline scroll-triggered activation on desktop
    if ('IntersectionObserver' in window && window.innerWidth > 768) {
      const chapterObserver = new IntersectionObserver(
        (entries) => {
          if (Date.now() < userLockedUntil) return;
          for (const entry of entries) {
            if (entry.isIntersecting) {
              activateChapter(entry.target);
            }
          }
        },
        { rootMargin: '-46% 0px -46% 0px', threshold: 0 }
      );
      buttons.forEach((btn) => chapterObserver.observe(btn));
    }
  }

  /* ------------------------------------------------------------------------
     9. Publications & Writing Filter Bars
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-filter-container]').forEach((container) => {
    const filterBtns = Array.from(container.querySelectorAll('[data-filter-value]'));
    const items = Array.from(container.querySelectorAll('[data-filter-item]'));
    const statusEl = container.querySelector('[data-filter-status]');
    const noun = container.dataset.filterNoun || 'items';

    if (filterBtns.length === 0 || items.length === 0) return;

    function applyFilter(value) {
      let visibleCount = 0;
      filterBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.dataset.filterValue === value ? 'true' : 'false');
      });

      items.forEach((item) => {
        const tokens = (item.dataset.filterTokens || '').split('|').filter(Boolean);
        const match = value === 'all' || tokens.includes(value);
        item.hidden = !match;
        if (match) visibleCount++;
      });

      if (statusEl) {
        statusEl.textContent = `Showing ${visibleCount} of ${items.length} ${noun}`;
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filterValue || 'all'));
    });
  });

  /* ------------------------------------------------------------------------
     10. Single Top Reading Progress Bar (/blog/[slug]/)
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('reading-progress-bar');
  const articleEl = document.querySelector('.post-article');

  if (progressBar && articleEl) {
    let progressTick = false;
    function updateReadingProgress() {
      progressTick = false;
      const rect = articleEl.getBoundingClientRect();
      const totalScrollable = Math.max(1, articleEl.offsetHeight - window.innerHeight * 0.55);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.2);
      const ratio = Math.max(0, Math.min(1, passed / totalScrollable));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!progressTick) {
          progressTick = true;
          window.requestAnimationFrame(updateReadingProgress);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateReadingProgress, { passive: true });
    updateReadingProgress();
  }
})();
