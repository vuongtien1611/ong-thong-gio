/**
 * PAGE: CHI TIẾT SẢN PHẨM (9 TRANG)
 * File: assets/js/pages/chi-tiet-san-pham.js
 * Công ty TNHH Phúc Thịnh KG – Xưởng sản xuất ống gió An Giang
 */
(function () {
  'use strict';

  // 1. PRODUCT GALLERY CONTROLLER
  function initProductGallery() {
    const mainBox = document.getElementById('gallery-main-box');
    const mainImg = document.getElementById('gallery-main-img');
    const prevBtn = document.getElementById('gallery-prev-btn');
    const nextBtn = document.getElementById('gallery-next-btn');
    const counterEl = document.getElementById('gallery-counter');
    const thumbBtns = Array.from(document.querySelectorAll('.thumb-btn'));
    const lightboxTriggers = Array.from(document.querySelectorAll('[data-lightbox="sp"]'));

    if (!mainBox || !mainImg || !thumbBtns.length) return;

    let currentIndex = 0;
    const totalImages = lightboxTriggers.length || thumbBtns.length;

    function setSlide(index) {
      if (index < 0) index = totalImages - 1;
      if (index >= totalImages) index = 0;
      currentIndex = index;

      // Update main image source and alt from lightbox triggers or thumb
      if (lightboxTriggers[currentIndex]) {
        const targetSrc = lightboxTriggers[currentIndex].getAttribute('data-src') || lightboxTriggers[currentIndex].querySelector('img')?.src;
        const targetAlt = lightboxTriggers[currentIndex].getAttribute('data-caption') || lightboxTriggers[currentIndex].querySelector('img')?.alt || '';
        if (targetSrc) mainImg.src = targetSrc;
        if (targetAlt) mainImg.alt = targetAlt;
      }

      // Update counter
      if (counterEl) {
        counterEl.textContent = `${currentIndex + 1} / ${totalImages}`;
      }

      // Update active thumbnail
      thumbBtns.forEach((btn, idx) => {
        const isActive = idx === currentIndex || (idx === 4 && currentIndex >= 4);
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    }

    // Previous & Next button clicks
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setSlide(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setSlide(currentIndex + 1);
      });
    }

    // Thumbnail button clicks
    thumbBtns.forEach((btn, idx) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        // If clicking 5th thumb with "+n" overlay and current index is >= 4, open lightbox directly at index 4
        if (idx === 4 && btn.querySelector('.thumb-more-overlay')) {
          if (lightboxTriggers[4]) {
            lightboxTriggers[4].click();
            return;
          }
        }
        setSlide(idx);
      });
    });

    // Clicking main image opens lightbox at currentIndex
    mainBox.addEventListener('click', () => {
      if (lightboxTriggers[currentIndex]) {
        lightboxTriggers[currentIndex].click();
      }
    });

    // Mobile touch swipe gestures
    let touchStartX = 0;
    let touchStartY = 0;
    mainBox.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    mainBox.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;

      // Ensure horizontal swipe
      if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX < 0) {
          // Swiped left -> next
          setSlide(currentIndex + 1);
        } else {
          // Swiped right -> prev
          setSlide(currentIndex - 1);
        }
      }
    }, { passive: true });

    // Initial setup
    setSlide(0);
  }

  // 2. TABS & ACCORDION (#chi-tiet)
  function initDetailsTabsAndStacked() {
    const container = document.getElementById('chi-tiet-container');
    if (!container) return;

    const tabTriggers = Array.from(container.querySelectorAll('.tab-trigger'));
    const tabPanels = Array.from(container.querySelectorAll('.tab-panel'));
    const stackedSections = Array.from(container.querySelectorAll('.stacked-section'));
    const mediaQuery = window.matchMedia('(min-width: 1024px)');

    // Desktop Tab Switching
    function activateTab(targetId) {
      tabTriggers.forEach(t => {
        const isMatch = t.getAttribute('data-tab-target') === targetId;
        t.classList.toggle('is-active', isMatch);
        t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });

      tabPanels.forEach(p => {
        const isMatch = p.id === targetId;
        p.classList.toggle('is-active', isMatch);
      });
    }

    tabTriggers.forEach((trigger, idx) => {
      trigger.addEventListener('click', () => {
        const targetId = trigger.getAttribute('data-tab-target');
        activateTab(targetId);
      });

      // Keyboard navigation (ArrowLeft / ArrowRight)
      trigger.addEventListener('keydown', (e) => {
        let targetIdx = -1;
        if (e.key === 'ArrowRight') {
          targetIdx = (idx + 1) % tabTriggers.length;
        } else if (e.key === 'ArrowLeft') {
          targetIdx = (idx - 1 + tabTriggers.length) % tabTriggers.length;
        }
        if (targetIdx !== -1) {
          e.preventDefault();
          tabTriggers[targetIdx].focus();
          const targetId = tabTriggers[targetIdx].getAttribute('data-tab-target');
          activateTab(targetId);
        }
      });
    });

    // Mobile Stacked Read-more/Read-less Logic
    function checkStackedHeights() {
      if (mediaQuery.matches) return; // Desktop doesn't need collapse

      stackedSections.forEach(sec => {
        const contentBox = sec.querySelector('.stacked-content');
        const toggleWrap = sec.querySelector('.stacked-toggle-wrap');
        const toggleBtn = sec.querySelector('.stacked-toggle-btn');
        const fadeEl = sec.querySelector('.stacked-fade');

        if (!contentBox || !toggleWrap || !toggleBtn) return;

        // If content height is shorter than 320px, hide toggle
        if (contentBox.scrollHeight <= 320) {
          toggleWrap.style.display = 'none';
          if (fadeEl) fadeEl.style.display = 'none';
          contentBox.classList.add('is-expanded');
        } else {
          toggleWrap.style.display = 'block';
          if (fadeEl) fadeEl.style.display = 'block';
        }
      });
    }

    stackedSections.forEach(sec => {
      const contentBox = sec.querySelector('.stacked-content');
      const toggleBtn = sec.querySelector('.stacked-toggle-btn');
      const toggleText = sec.querySelector('.stacked-toggle-text');
      const toggleIcon = sec.querySelector('.stacked-toggle-icon');

      if (!contentBox || !toggleBtn) return;

      toggleBtn.addEventListener('click', () => {
        const isExpanded = contentBox.classList.contains('is-expanded');
        if (isExpanded) {
          contentBox.classList.remove('is-expanded');
          toggleBtn.setAttribute('aria-expanded', 'false');
          if (toggleText) toggleText.textContent = 'Xem thêm';
          if (toggleIcon) toggleIcon.textContent = '▾';
          // Smooth scroll to top of section if closing from below
          const secTop = sec.getBoundingClientRect().top + window.pageYOffset - 110;
          if (window.pageYOffset > secTop) {
            window.scrollTo({ top: secTop, behavior: 'smooth' });
          }
        } else {
          contentBox.classList.add('is-expanded');
          toggleBtn.setAttribute('aria-expanded', 'true');
          if (toggleText) toggleText.textContent = 'Thu gọn';
          if (toggleIcon) toggleIcon.textContent = '▴';
        }
      });
    });

    // Handle responsive resize switch
    function handleModeChange() {
      if (mediaQuery.matches) {
        // Desktop: Ensure at least one tab panel is active
        const hasActive = tabPanels.some(p => p.classList.contains('is-active'));
        if (!hasActive && tabPanels[0]) {
          activateTab(tabPanels[0].id);
        }
      } else {
        // Mobile: Check content heights
        checkStackedHeights();
      }
    }

    mediaQuery.addEventListener('change', handleModeChange);
    handleModeChange();
    // Re-check heights once window is fully loaded
    window.addEventListener('load', checkStackedHeights);
  }

  // 3. RELATED PRODUCTS RAIL (D3)
  function initRelatedRail() {
    const railWrap = document.querySelector('.rail-wrap');
    if (!railWrap) return;

    const rail = railWrap.querySelector('.rail');
    const prevBtn = railWrap.querySelector('[data-rail-prev]');
    const nextBtn = railWrap.querySelector('[data-rail-next]');
    if (!rail || !prevBtn || !nextBtn) return;

    function updateNavState() {
      const scrollLeft = rail.scrollLeft;
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      prevBtn.disabled = scrollLeft <= 4;
      nextBtn.disabled = scrollLeft >= maxScroll - 4;
    }

    function scrollRail(direction) {
      const firstItem = rail.querySelector(':scope > *');
      const itemWidth = firstItem ? firstItem.offsetWidth : 280;
      const gap = 16;
      const scrollAmount = (itemWidth + gap) * direction;

      rail.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }

    prevBtn.addEventListener('click', () => scrollRail(-1));
    nextBtn.addEventListener('click', () => scrollRail(1));
    rail.addEventListener('scroll', updateNavState, { passive: true });

    // Keyboard support for rail buttons
    rail.setAttribute('tabindex', '0');
    rail.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollRail(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollRail(1);
      }
    });

    updateNavState();
    window.addEventListener('resize', updateNavState, { passive: true });
  }

  // Initialize all modules on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    initProductGallery();
    initDetailsTabsAndStacked();
    initRelatedRail();
  });

})();
