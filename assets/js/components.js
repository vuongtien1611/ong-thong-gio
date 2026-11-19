/**
 * ==========================================================================
 * ASSETS/JS/COMPONENTS.JS
 * Dự án: Xưởng Sản Xuất Ống Gió An Giang (CÔNG TY TNHH PHÚC THỊNH KG)
 * Tổng hợp các UI Component Controller dùng chung toàn site (Chuẩn D1 - D7)
 * ==========================================================================
 */
(function () {
  'use strict';

  // Namespace toàn cục cho các helper của dự án
  window.PTKG = window.PTKG || {};

  /* ==========================================================================
     HELPER: TOAST NOTIFICATION
     ========================================================================== */
  function showToast(message) {
    if (typeof window.showToast === 'function') {
      window.showToast(message);
      return;
    }

    let toast = document.getElementById('global-toast');
    let toastMsg = document.getElementById('global-toast-message');

    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.className = 'glass-dark text-white text-xs sm:text-sm px-5 py-3 rounded-full flex items-center gap-3 shadow-2xl fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] transition-all duration-300 opacity-0 pointer-events-none translate-y-4';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.innerHTML = '<span class="w-2.5 h-2.5 rounded-full bg-aqua animate-ping shrink-0"></span><span id="global-toast-message"></span>';
      document.body.appendChild(toast);
      toastMsg = document.getElementById('global-toast-message');
    }

    if (toastMsg) {
      toastMsg.textContent = message;
    }

    toast.classList.add('show');
    toast.style.opacity = '1';
    toast.style.pointerEvents = 'auto';
    toast.style.transform = 'translate(-50%, 0)';

    if (window.ptkgToastTimer) {
      clearTimeout(window.ptkgToastTimer);
    }

    window.ptkgToastTimer = setTimeout(function () {
      toast.classList.remove('show');
      toast.style.opacity = '0';
      toast.style.pointerEvents = 'none';
      toast.style.transform = 'translate(-50%, 16px)';
    }, 3200);
  }
  window.PTKG.showToast = showToast;

  /* ==========================================================================
     HELPER: SLUGIFY (Chuẩn tiếng Việt không dấu cho mục lục TOC)
     ========================================================================== */
  function slugify(text) {
    let str = (text || '').toLowerCase().trim();
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
    str = str.replace(/ò|ó|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
    str = str.replace(/đ/g, 'd');
    str = str.replace(/[^a-z0-9\s-]/g, '');
    str = str.replace(/[\s-]+/g, '-').replace(/^-+|-+$/g, '');
    return str || 'muc';
  }
  window.PTKG.slugify = slugify;

  /* ==========================================================================
     MODULE: TABLE OF CONTENTS (TOC - Spec D6)
     ========================================================================== */
  function initTOC() {
    const article = document.querySelector('.prose-pt');
    if (!article) return;

    const desktopNav = document.getElementById('toc-desktop-nav') || document.querySelector('.toc-desktop-nav');
    const mobileNav = document.getElementById('toc-mobile-nav') || document.querySelector('.toc-mobile-nav');
    if (!desktopNav && !mobileNav) return;

    const headings = Array.from(article.querySelectorAll('h2, h3')).filter(h => !h.closest('.not-prose'));
    if (!headings.length) return;

    const seenSlugs = {};
    const tocItems = [];

    headings.forEach((heading) => {
      let id = heading.id;
      if (!id) {
        let baseSlug = slugify(heading.textContent);
        if (!seenSlugs[baseSlug]) {
          seenSlugs[baseSlug] = 1;
          id = baseSlug;
        } else {
          seenSlugs[baseSlug]++;
          id = `${baseSlug}-${seenSlugs[baseSlug]}`;
        }
        heading.id = id;
      }

      tocItems.push({
        id: id,
        text: heading.textContent.trim(),
        level: heading.tagName.toLowerCase(),
        element: heading
      });
    });

    if (!tocItems.length) return;

    function buildList() {
      const ul = document.createElement('ul');
      ul.className = 'toc-list';
      tocItems.forEach((item) => {
        const li = document.createElement('li');
        li.className = item.level === 'h3' ? 'toc-item-h3' : 'toc-item-h2';
        const a = document.createElement('a');
        a.href = '#' + item.id;
        a.className = 'toc-link';
        a.textContent = item.text;
        a.setAttribute('data-target-id', item.id);
        a.addEventListener('click', (e) => {
          e.preventDefault();
          const target = document.getElementById(item.id);
          if (target) {
            const headerOffset = 96;
            const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
            window.scrollTo({ top, behavior: 'smooth' });
            history.replaceState(null, '', '#' + item.id);
          }
        });
        li.appendChild(a);
        ul.appendChild(li);
      });
      return ul;
    }

    if (desktopNav) {
      desktopNav.innerHTML = '';
      desktopNav.appendChild(buildList());
    }
    if (mobileNav) {
      mobileNav.innerHTML = '';
      mobileNav.appendChild(buildList());
    }

    const allLinks = document.querySelectorAll('.toc-link');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            allLinks.forEach((link) => {
              if (link.getAttribute('data-target-id') === id) {
                link.classList.add('is-active');
              } else {
                link.classList.remove('is-active');
              }
            });
          }
        });
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0
      }
    );

    tocItems.forEach((item) => {
      observer.observe(item.element);
    });
  }

  /* ==========================================================================
     MODULE: CARD RAIL CONTROLLER (Spec D3)
     ========================================================================== */
  function initRail() {
    const rails = document.querySelectorAll('.rail-wrap');
    if (!rails.length) return;

    rails.forEach((wrap) => {
      // Tránh gán đúp
      if (wrap.dataset.railInitialized === 'true') return;
      wrap.dataset.railInitialized = 'true';

      const track = wrap.querySelector('.rail');
      if (!track) return;

      const prevBtn = wrap.querySelector('.rail-btn-prev, [data-rail-prev], .rail-prev');
      const nextBtn = wrap.querySelector('.rail-btn-next, [data-rail-next], .rail-next');

      function updateBtns() {
        const scrollLeft = track.scrollLeft;
        const maxScroll = track.scrollWidth - track.clientWidth - 5;
        if (prevBtn) {
          prevBtn.disabled = scrollLeft <= 5;
        }
        if (nextBtn) {
          nextBtn.disabled = scrollLeft >= maxScroll;
        }
      }

      function getStep() {
        const firstItem = track.querySelector(':scope > *');
        return firstItem ? firstItem.offsetWidth + 16 : 300;
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          track.scrollBy({ left: -getStep(), behavior: 'smooth' });
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          track.scrollBy({ left: getStep(), behavior: 'smooth' });
        });
      }

      track.addEventListener('scroll', updateBtns, { passive: true });
      window.addEventListener('resize', updateBtns, { passive: true });

      // Keyboard navigation
      track.setAttribute('tabindex', '0');
      track.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          track.scrollBy({ left: -getStep(), behavior: 'smooth' });
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          track.scrollBy({ left: getStep(), behavior: 'smooth' });
        }
      });

      updateBtns();
    });
  }
  window.PTKG.initRail = initRail;

  /* ==========================================================================
     MODULE: READING TIME ESTIMATOR
     ========================================================================== */
  function initReadingTime() {
    const article = document.querySelector('.prose-pt');
    const readTimeEl = document.getElementById('reading-time-val') || document.querySelector('[data-reading-time]');
    if (!article || !readTimeEl) return;

    const text = article.innerText || article.textContent || '';
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 220));
    readTimeEl.textContent = `${minutes} phút đọc`;
  }

  /* ==========================================================================
     MODULE: SOCIAL SHARE BUTTONS
     ========================================================================== */
  function initShareButtons() {
    const shareBtns = document.querySelectorAll('.share-btn, [data-share]');
    if (!shareBtns.length) return;

    function fallbackCopy(text) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
      }
      return new Promise((resolve, reject) => {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
          document.execCommand('copy');
          textArea.remove();
          resolve();
        } catch (err) {
          textArea.remove();
          reject(err);
        }
      });
    }

    shareBtns.forEach((btn) => {
      // Tránh gán đúp
      if (btn.dataset.shareInitialized === 'true') return;
      btn.dataset.shareInitialized = 'true';

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const action = btn.getAttribute('data-share') || (btn.classList.contains('share-copy') ? 'copy' : '');
        const currentUrl = window.location.href;
        const pageTitle = document.title;

        if (action === 'facebook') {
          const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
          window.open(shareUrl, '_blank', 'width=600,height=400,noopener,noreferrer');
        } else if (action === 'zalo') {
          const shareUrl = `https://sp.zalo.me/plugins/share?url=${encodeURIComponent(currentUrl)}`;
          window.open(shareUrl, '_blank', 'width=600,height=400,noopener,noreferrer');
        } else if (action === 'native' && navigator.share) {
          navigator.share({
            title: pageTitle,
            url: currentUrl
          }).catch(() => {});
        } else {
          // Mặc định copy link
          fallbackCopy(currentUrl)
            .then(() => {
              showToast('Đã sao chép liên kết vào bộ nhớ tạm!');
            })
            .catch(() => {
              showToast('Không thể sao chép liên kết, vui lòng copy từ thanh địa chỉ.');
            });
        }
      });
    });
  }

  /* ==========================================================================
     MODULE: PAGER RENDER HELPER (Spec D5)
     window.PTKG.renderPager(container, totalPages, currentPage, onPageChange)
     ========================================================================== */
  function renderPager(container, totalPages, currentPage, onPageChange) {
    if (!container) return;
    if (totalPages <= 1) {
      container.innerHTML = '';
      return;
    }

    const isFirstDisabled = currentPage <= 1;
    const isLastDisabled = currentPage >= totalPages;

    let html = '';

    // Nút Đầu « (ẩn trên mobile <400px bằng class .pager-btn-edge)
    html += `
      <button type="button" class="pager-btn pager-btn-edge" data-page="1" ${isFirstDisabled ? 'disabled' : ''} aria-label="Trang đầu">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/></svg>
      </button>
    `;

    // Nút Trước ‹
    html += `
      <button type="button" class="pager-btn" data-page="${currentPage - 1}" ${isFirstDisabled ? 'disabled' : ''} aria-label="Trang trước">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
      </button>
    `;

    // Tính toán dãy trang có rút gọn: 1 … curr-1 curr curr+1 … total
    const pages = [];
    const delta = 1;
    const range = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      range.unshift('...');
    }
    if (currentPage + delta < totalPages - 1) {
      range.push('...');
    }

    pages.push(1);
    if (totalPages > 1) {
      pages.push(...range);
      pages.push(totalPages);
    }

    pages.forEach((p) => {
      if (p === '...') {
        html += `<span class="pager-ellipsis" aria-hidden="true">…</span>`;
      } else {
        const isCurrent = p === currentPage;
        html += `
          <button type="button" class="pager-btn ${isCurrent ? 'is-active' : ''}" data-page="${p}" ${isCurrent ? 'aria-current="page"' : ''} aria-label="Trang ${p}">
            ${p}
          </button>
        `;
      }
    });

    // Nút Sau ›
    html += `
      <button type="button" class="pager-btn" data-page="${currentPage + 1}" ${isLastDisabled ? 'disabled' : ''} aria-label="Trang sau">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
      </button>
    `;

    // Nút Cuối » (ẩn trên mobile <400px bằng class .pager-btn-edge)
    html += `
      <button type="button" class="pager-btn pager-btn-edge" data-page="${totalPages}" ${isLastDisabled ? 'disabled' : ''} aria-label="Trang cuối">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7"/></svg>
      </button>
    `;

    container.innerHTML = html;

    // Gán event listeners
    if (typeof onPageChange === 'function') {
      const btns = container.querySelectorAll('.pager-btn:not(:disabled)');
      btns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const targetPage = parseInt(btn.getAttribute('data-page'), 10);
          if (!isNaN(targetPage) && targetPage !== currentPage) {
            onPageChange(targetPage);
          }
        });
      });
    }
  }
  window.PTKG.renderPager = renderPager;

  /* ==========================================================================
     MODULE: TABS CONTROLLER (Phím mũi tên & Accessible Tabs)
     ========================================================================== */
  function initTabs() {
    const tabTriggers = Array.from(document.querySelectorAll('.tab-trigger'));
    const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));
    if (!tabTriggers.length || !tabPanels.length) return;

    function activateTab(targetId) {
      tabTriggers.forEach((t) => {
        const isMatch = t.getAttribute('data-tab-target') === targetId;
        t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        if (isMatch) {
          t.classList.add('is-active', 'border-ocean', 'text-ocean');
          t.classList.remove('border-transparent', 'text-ink/60');
        } else {
          t.classList.remove('is-active', 'border-ocean', 'text-ocean');
          t.classList.add('border-transparent', 'text-ink/60');
        }
      });

      tabPanels.forEach((p) => {
        if (p.id === targetId) {
          p.classList.remove('hidden');
          p.classList.add('is-active');
        } else {
          p.classList.add('hidden');
          p.classList.remove('is-active');
        }
      });
    }

    tabTriggers.forEach((trigger, idx) => {
      // Tránh gán đúp
      if (trigger.dataset.tabInitialized === 'true') return;
      trigger.dataset.tabInitialized = 'true';

      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = trigger.getAttribute('data-tab-target');
        activateTab(targetId);
      });

      trigger.addEventListener('keydown', (e) => {
        let targetIdx = idx;
        if (e.key === 'ArrowRight') {
          targetIdx = (idx + 1) % tabTriggers.length;
        } else if (e.key === 'ArrowLeft') {
          targetIdx = (idx - 1 + tabTriggers.length) % tabTriggers.length;
        } else if (e.key === 'Home') {
          targetIdx = 0;
        } else if (e.key === 'End') {
          targetIdx = tabTriggers.length - 1;
        } else {
          return;
        }
        e.preventDefault();
        tabTriggers[targetIdx].focus();
        const targetId = tabTriggers[targetIdx].getAttribute('data-tab-target');
        activateTab(targetId);
      });
    });
  }
  window.PTKG.initTabs = initTabs;

  /* ==========================================================================
     TỰ ĐỘNG KHỞI TẠO TẤT CẢ MODULES KHI DOM SẴN SÀNG
     ========================================================================== */
  function initAllComponents() {
    initTOC();
    initRail();
    initReadingTime();
    initShareButtons();
    initTabs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllComponents);
  } else {
    initAllComponents();
  }
})();
