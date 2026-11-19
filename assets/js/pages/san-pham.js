/**
 * PAGE: SẢN PHẨM (DANH SÁCH)
 * File: assets/js/pages/san-pham.js
 * Công ty TNHH Phúc Thịnh KG – Xưởng sản xuất ống gió An Giang
 */
(function () {
  'use strict';

  const dataScript = document.getElementById('products-data');
  const sectionDanhSach = document.getElementById('danh-sach');
  if (!dataScript || !sectionDanhSach) return;

  let rawProducts = [];
  try {
    rawProducts = JSON.parse(dataScript.textContent);
  } catch (err) {
    console.error('Không thể đọc dữ liệu sản phẩm #products-data', err);
    return;
  }

  // DOM Elements
  const gridEl = document.getElementById('products-grid');
  const statusEl = document.getElementById('products-status');
  const pagerEl = document.getElementById('products-pager');
  const searchInput = document.getElementById('product-search-input');
  const sortSelect = document.getElementById('product-sort-select');
  const emptyStateEl = document.getElementById('products-empty-state');
  const resetEmptyBtn = document.getElementById('reset-empty-btn');

  // Sidebar Desktop Category Buttons
  const catButtons = document.querySelectorAll('[data-cat-btn]');

  // Mobile Filter Drawer Elements
  const mobileFilterOpenBtn = document.getElementById('mobile-filter-open-btn');
  const mobileFilterCloseBtn = document.getElementById('mobile-filter-close-btn');
  const mobileFilterDrawer = document.getElementById('mobile-filter-drawer');
  const mobileFilterBackdrop = document.getElementById('mobile-filter-backdrop');
  const mobileFilterPanel = document.getElementById('mobile-filter-panel');
  const mobileFilterResetBtn = document.getElementById('mobile-filter-reset-btn');
  const mobileFilterApplyBtn = document.getElementById('mobile-filter-apply-btn');
  const mobileFilterApplyCount = document.getElementById('mobile-filter-apply-count');
  const mobileCatRadios = document.querySelectorAll('input[name="mobile-cat"]');

  const ITEMS_PER_PAGE = 6;

  // State
  const state = {
    q: '',
    nhom: '',
    sx: 'moi-nhat',
    p: 1
  };

  // Helper: Normalize Vietnamese string for searching
  function removeVietnameseTones(str) {
    if (!str) return '';
    str = str.toLowerCase();
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
    str = str.replace(/đ/g, 'd');
    str = str.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, '');
    str = str.replace(/\u02C6|\u0306|\u031B/g, '');
    return str.trim();
  }

  // Parse URL search parameters on init
  function parseUrlParams() {
    const params = new URLSearchParams(window.location.search);
    state.q = (params.get('q') || '').trim();
    state.nhom = (params.get('nhom') || '').trim();
    const sxParam = params.get('sx');
    if (sxParam && ['moi-nhat', 'cu-nhat', 'az', 'za'].includes(sxParam)) {
      state.sx = sxParam;
    } else {
      state.sx = 'moi-nhat';
    }
    const pageNum = parseInt(params.get('p'), 10);
    state.p = !isNaN(pageNum) && pageNum > 0 ? pageNum : 1;
  }

  // Update URL state via history.replaceState
  function syncUrl() {
    const params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.nhom) params.set('nhom', state.nhom);
    if (state.sx && state.sx !== 'moi-nhat') params.set('sx', state.sx);
    if (state.p > 1) params.set('p', String(state.p));

    const newQuery = params.toString();
    const newUrl = newQuery ? `${window.location.pathname}?${newQuery}` : window.location.pathname;
    window.history.replaceState(null, '', newUrl);
  }

  // Filter & Sort Products
  function getFilteredAndSortedProducts() {
    let result = rawProducts.slice();

    // 1. Filter by category
    if (state.nhom) {
      result = result.filter(item => item.nhom === state.nhom);
    }

    // 2. Filter by search keyword
    if (state.q) {
      const normQ = removeVietnameseTones(state.q);
      result = result.filter(item => {
        const normName = removeVietnameseTones(item.ten);
        const normDesc = removeVietnameseTones(item.moTaNgan || '');
        const normGroup = removeVietnameseTones(item.nhom || '');
        return normName.includes(normQ) || normDesc.includes(normQ) || normGroup.includes(normQ);
      });
    }

    // 3. Sort
    if (state.sx === 'cu-nhat') {
      result.sort((a, b) => (b.thuTu || 0) - (a.thuTu || 0));
    } else if (state.sx === 'az') {
      result.sort((a, b) => a.ten.localeCompare(b.ten, 'vi'));
    } else if (state.sx === 'za') {
      result.sort((a, b) => b.ten.localeCompare(a.ten, 'vi'));
    } else {
      // moi-nhat (default)
      result.sort((a, b) => (a.thuTu || 0) - (b.thuTu || 0));
    }

    return result;
  }

  // Render Product Card HTML
  function renderCard(item) {
    const detailUrl = `../san-pham/${item.slug}/`;
    const quoteUrl = `../lien-he/?sp=${encodeURIComponent(item.slug)}#bao-gia`;
    return `
      <article class="pt-product-card bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col group min-w-0" data-slug="${item.slug}">
        <a href="${detailUrl}" class="card-img-box block aspect-square bg-white p-4 border-b border-slate-100 relative overflow-hidden" aria-label="Xem chi tiết ${item.ten}">
          <img src="${item.anh}" alt="${item.ten} - Xưởng Phúc Thịnh KG An Giang" width="300" height="300" loading="lazy" class="w-full h-full object-contain mx-auto">
        </a>
        <div class="p-4 flex flex-col flex-1 min-w-0">
          <p class="text-xs text-ink/55 font-medium mb-1 truncate">${item.nhom}</p>
          <h3 class="text-[15px] md:text-[17px] font-bold text-navy line-clamp-2 mb-1.5 leading-snug">
            <a href="${detailUrl}" class="hover:text-ocean transition-colors">${item.ten}</a>
          </h3>
          <p class="text-xs text-ink/45 mb-2 font-mono">Mã: [Đang cập nhật]</p>
          <p class="text-sm text-ink/70 line-clamp-2 hidden sm:block mb-3 leading-relaxed">
            ${item.moTaNgan || ''}
          </p>
          <div class="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <a href="${detailUrl}" class="text-sm font-semibold text-ocean hover:underline whitespace-nowrap inline-flex items-center gap-1">
              <span>Xem chi tiết</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
            <a href="${quoteUrl}" data-quote-product="${item.slug}" class="w-10 h-10 rounded-xl border border-slate-200 hover:border-ocean hover:bg-ocean/10 text-ink/70 hover:text-ocean flex items-center justify-center transition-colors shrink-0" aria-label="Báo giá ${item.ten}" title="Báo giá ${item.ten}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  // Render Pager D5
  function renderPager(totalPages, currentPage) {
    if (totalPages <= 1) {
      pagerEl.innerHTML = '';
      return;
    }

    let html = `<nav aria-label="Phân trang" class="pager">`;

    // First button «
    html += `
      <button type="button" class="pager-btn pager-btn-edge" data-page="1" ${currentPage === 1 ? 'disabled aria-disabled="true"' : ''} aria-label="Trang đầu">
        «
      </button>
    `;

    // Prev button ‹
    html += `
      <button type="button" class="pager-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled aria-disabled="true"' : ''} aria-label="Trang trước">
        ‹
      </button>
    `;

    // Page numbers with ellipsis
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
        pages.push(i);
      }
    }

    let prevPage = 0;
    for (const p of pages) {
      if (prevPage && p - prevPage > 1) {
        html += `<span class="pager-ellipsis" aria-hidden="true">…</span>`;
      }
      if (p === currentPage) {
        html += `<button type="button" class="pager-btn is-active" data-page="${p}" aria-current="page">${p}</button>`;
      } else {
        html += `<button type="button" class="pager-btn" data-page="${p}">${p}</button>`;
      }
      prevPage = p;
    }

    // Next button ›
    html += `
      <button type="button" class="pager-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled aria-disabled="true"' : ''} aria-label="Trang tiếp theo">
        ›
      </button>
    `;

    // Last button »
    html += `
      <button type="button" class="pager-btn pager-btn-edge" data-page="${totalPages}" ${currentPage === totalPages ? 'disabled aria-disabled="true"' : ''} aria-label="Trang cuối">
        »
      </button>
    `;

    html += `</nav>`;
    pagerEl.innerHTML = html;

    // Attach click events
    pagerEl.querySelectorAll('.pager-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const targetPage = parseInt(btn.getAttribute('data-page'), 10);
        if (targetPage && targetPage !== state.p) {
          state.p = targetPage;
          render();
          scrollToSection();
        }
      });
    });
  }

  // Smooth scroll to #danh-sach with header offset
  function scrollToSection() {
    const headerOffset = 96;
    const elementPosition = sectionDanhSach.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }

  // Render Status Line & Active Filter Chips
  function renderStatus(filteredCount, totalCount) {
    if (filteredCount === 0) {
      statusEl.innerHTML = `<span>Không tìm thấy sản phẩm nào</span>`;
      return;
    }

    const startIdx = (state.p - 1) * ITEMS_PER_PAGE + 1;
    const endIdx = Math.min(state.p * ITEMS_PER_PAGE, filteredCount);

    let statusText = `<span>Hiển thị <strong class="text-navy font-semibold">${startIdx}–${endIdx}</strong> trên <strong class="text-navy font-semibold">${filteredCount}</strong> sản phẩm</span>`;

    let chipsHtml = '';
    if (state.nhom) {
      chipsHtml += `
        <span class="filter-chip">
          <span>Nhóm: ${state.nhom}</span>
          <button type="button" data-clear-filter="nhom" aria-label="Bỏ lọc nhóm ${state.nhom}">×</button>
        </span>
      `;
    }
    if (state.q) {
      chipsHtml += `
        <span class="filter-chip">
          <span>Từ khóa: "${state.q}"</span>
          <button type="button" data-clear-filter="q" aria-label="Bỏ tìm kiếm từ khóa">×</button>
        </span>
      `;
    }

    if (chipsHtml) {
      statusEl.innerHTML = `
        <div class="flex items-center gap-2 flex-wrap">
          ${statusText}
          <div class="inline-flex items-center gap-1.5 flex-wrap ml-1">
            ${chipsHtml}
          </div>
        </div>
      `;

      // Event listener for chip close buttons
      statusEl.querySelectorAll('[data-clear-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          const type = btn.getAttribute('data-clear-filter');
          if (type === 'nhom') {
            state.nhom = '';
          } else if (type === 'q') {
            state.q = '';
            if (searchInput) searchInput.value = '';
          }
          state.p = 1;
          render();
        });
      });
    } else {
      statusEl.innerHTML = statusText;
    }
  }

  // Synchronize Controls with State
  function syncControls() {
    // 1. Search Input
    if (searchInput && searchInput.value !== state.q) {
      searchInput.value = state.q;
    }

    // 2. Sort Select
    if (sortSelect && sortSelect.value !== state.sx) {
      sortSelect.value = state.sx;
    }

    // 3. Desktop Category Buttons
    catButtons.forEach(btn => {
      const catVal = btn.getAttribute('data-cat-btn') || '';
      const isActive = catVal === state.nhom;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // 4. Mobile Category Radios
    mobileCatRadios.forEach(radio => {
      radio.checked = (radio.value === state.nhom);
    });
  }

  // Main Render Function
  function render() {
    syncControls();
    syncUrl();

    const filtered = getFilteredAndSortedProducts();
    const totalCount = rawProducts.length;
    const filteredCount = filtered.length;
    const totalPages = Math.ceil(filteredCount / ITEMS_PER_PAGE);

    // Guard page overflow
    if (state.p > totalPages && totalPages > 0) {
      state.p = totalPages;
    }
    if (state.p < 1) state.p = 1;

    renderStatus(filteredCount, totalCount);

    if (filteredCount === 0) {
      gridEl.innerHTML = '';
      gridEl.classList.add('hidden');
      pagerEl.innerHTML = '';
      if (emptyStateEl) emptyStateEl.classList.remove('hidden');
    } else {
      if (emptyStateEl) emptyStateEl.classList.add('hidden');
      gridEl.classList.remove('hidden');

      const startIdx = (state.p - 1) * ITEMS_PER_PAGE;
      const pageItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);
      gridEl.innerHTML = pageItems.map(renderCard).join('');

      renderPager(totalPages, state.p);
    }
  }

  // Initialize Desktop Category Clicks
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const catVal = btn.getAttribute('data-cat-btn') || '';
      state.nhom = catVal;
      state.p = 1;
      render();
    });
  });

  // Search Input Handler (Debounced)
  let searchTimer = null;
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.q = e.target.value.trim();
        state.p = 1;
        render();
      }, 250);
    });

    // Handle pressing Enter or Esc in search
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        clearTimeout(searchTimer);
        state.q = searchInput.value.trim();
        state.p = 1;
        render();
      } else if (e.key === 'Escape') {
        if (searchInput.value) {
          searchInput.value = '';
          state.q = '';
          state.p = 1;
          render();
        }
      }
    });
  }

  // Sort Select Handler
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sx = e.target.value;
      state.p = 1;
      render();
    });
  }

  // Reset Button in Empty State
  if (resetEmptyBtn) {
    resetEmptyBtn.addEventListener('click', () => {
      state.q = '';
      state.nhom = '';
      state.sx = 'moi-nhat';
      state.p = 1;
      if (searchInput) searchInput.value = '';
      render();
    });
  }

  // Mobile Slide-Over Filter Panel Controller
  let lastActiveElementBeforeFilter = null;

  function openMobileFilter() {
    lastActiveElementBeforeFilter = document.activeElement;
    if (!mobileFilterDrawer) return;

    mobileFilterDrawer.classList.remove('hidden');
    // Force reflow
    void mobileFilterDrawer.offsetWidth;

    mobileFilterBackdrop.classList.add('is-open');
    mobileFilterPanel.classList.add('is-open');
    mobileFilterOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Update pending count
    updateMobileApplyCount();

    if (mobileFilterCloseBtn) mobileFilterCloseBtn.focus();
    document.addEventListener('keydown', handleFilterKeydown);
  }

  function closeMobileFilter() {
    if (!mobileFilterDrawer) return;

    mobileFilterBackdrop.classList.remove('is-open');
    mobileFilterPanel.classList.remove('is-open');
    mobileFilterOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    document.removeEventListener('keydown', handleFilterKeydown);

    setTimeout(() => {
      mobileFilterDrawer.classList.add('hidden');
      if (lastActiveElementBeforeFilter && typeof lastActiveElementBeforeFilter.focus === 'function') {
        lastActiveElementBeforeFilter.focus();
      }
    }, 260);
  }

  function handleFilterKeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeMobileFilter();
      return;
    }

    // Focus trap inside drawer
    if (e.key === 'Tab') {
      const focusables = mobileFilterPanel.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function getSelectedMobileCat() {
    const checked = document.querySelector('input[name="mobile-cat"]:checked');
    return checked ? checked.value : '';
  }

  function updateMobileApplyCount() {
    if (!mobileFilterApplyCount) return;
    const cat = getSelectedMobileCat();
    let count = rawProducts.length;
    if (cat) {
      count = rawProducts.filter(p => p.nhom === cat).length;
    }
    mobileFilterApplyCount.textContent = `(${count})`;
  }

  mobileCatRadios.forEach(radio => {
    radio.addEventListener('change', updateMobileApplyCount);
  });

  if (mobileFilterOpenBtn) {
    mobileFilterOpenBtn.addEventListener('click', openMobileFilter);
  }
  if (mobileFilterCloseBtn) {
    mobileFilterCloseBtn.addEventListener('click', closeMobileFilter);
  }
  if (mobileFilterBackdrop) {
    mobileFilterBackdrop.addEventListener('click', closeMobileFilter);
  }

  if (mobileFilterResetBtn) {
    mobileFilterResetBtn.addEventListener('click', () => {
      mobileCatRadios.forEach(radio => {
        radio.checked = (radio.value === '');
      });
      updateMobileApplyCount();
    });
  }

  if (mobileFilterApplyBtn) {
    mobileFilterApplyBtn.addEventListener('click', () => {
      state.nhom = getSelectedMobileCat();
      state.p = 1;
      render();
      closeMobileFilter();
    });
  }

  // Initialize
  parseUrlParams();
  render();

})();
