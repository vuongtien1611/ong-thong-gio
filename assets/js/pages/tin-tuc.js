/**
 * TIN-TUC.JS – LOGIC XỬ LÝ TRANG TIN TỨC & KIẾN THỨC (DANH SÁCH)
 * CTY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang
 */
(function () {
  'use strict';

  // 1. Kiểm tra tồn tại thành phần chính
  var postsDataEl = document.getElementById('posts-data');
  var tatCaSection = document.getElementById('tat-ca');
  if (!postsDataEl || !tatCaSection) return;

  // 2. Parse dữ liệu 12 bài viết
  var allPosts = [];
  try {
    allPosts = JSON.parse(postsDataEl.textContent);
  } catch (err) {
    console.error('[tin-tuc] Lỗi phân tích cú pháp dữ liệu bài viết:', err);
    return;
  }

  // 3. Cấu hình hằng số
  var PAGE_SIZE = 6;
  var CATEGORIES = [
    { id: 'tat-ca', name: 'Tất cả' },
    { id: 'kien-thuc', name: 'Kiến thức' },
    { id: 'huong-dan', name: 'Hướng dẫn' },
    { id: 'bao-gia', name: 'Báo giá' },
    { id: 'tin-xuong', name: 'Tin xưởng' }
  ];

  // 4. Các phần tử DOM
  var docNhieuSection = document.getElementById('doc-nhieu');
  var docNhieuRail = document.getElementById('doc-nhieu-rail');
  var railPrevBtn = document.querySelector('.rail-prev');
  var railNextBtn = document.querySelector('.rail-next');

  var searchForm = document.getElementById('hero-search-form');
  var searchInput = document.getElementById('hero-search-input');
  var searchClearBtn = document.getElementById('hero-search-clear');

  var tatCaHeading = document.getElementById('tat-ca-heading');
  var postsCountEl = document.getElementById('posts-count');
  var filterActiveInfo = document.getElementById('filter-active-info');
  var filterActiveText = document.getElementById('filter-active-text');
  var btnClearFilters = document.getElementById('btn-clear-filters');
  var sortSelect = document.getElementById('sort-select');

  var postsListEl = document.getElementById('posts-list');
  var postsEmptyEl = document.getElementById('posts-empty');
  var btnResetSearch = document.getElementById('btn-reset-search');
  var postsPagerEl = document.getElementById('posts-pager');
  var paginationContainer = document.getElementById('pagination-container');

  var desktopCategoryList = document.getElementById('desktop-category-list');
  var mobileCategoryChips = document.getElementById('mobile-category-chips');

  // 5. Trạng thái ứng dụng
  var state = {
    q: '',
    cm: 'tat-ca',
    sx: 'moi-nhat',
    p: 1
  };

  // 6. Hàm chuẩn hóa chuỗi tiếng Việt (bỏ dấu, chuyển đ->d, chữ thường)
  function normalizeStr(str) {
    if (!str) return '';
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'd')
      .trim();
  }

  // 7. Hàm chuẩn hóa danh mục từ URL hoặc chuỗi
  function normalizeCategory(raw) {
    if (!raw) return 'tat-ca';
    var norm = normalizeStr(raw);
    if (norm === 'tat-ca' || norm === 'tat ca' || norm === 'all') return 'tat-ca';
    if (norm === 'kien-thuc' || norm === 'kien thuc') return 'kien-thuc';
    if (norm === 'huong-dan' || norm === 'huong dan') return 'huong-dan';
    if (norm === 'bao-gia' || norm === 'bao gia') return 'bao-gia';
    if (norm === 'tin-xuong' || norm === 'tin xuong') return 'tin-xuong';
    return 'tat-ca';
  }

  // Lấy tên hiển thị chuyên mục từ ID
  function getCategoryNameById(catId) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === catId) return CATEGORIES[i].name;
    }
    return 'Tất cả';
  }

  // Format ngày YYYY-MM-DD sang DD/MM/YYYY
  function formatDate(dateStr) {
    if (!dateStr) return '';
    var parts = dateStr.split('-');
    if (parts.length === 3) {
      return parts[2] + '/' + parts[1] + '/' + parts[0];
    }
    return dateStr;
  }

  // Escape HTML cơ bản để phòng ngừa XSS
  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // 8. Đọc trạng thái từ URL
  function readStateFromUrl() {
    var search = window.location.search;
    if (!search) return;
    var params = new URLSearchParams(search);

    if (params.has('q')) {
      state.q = (params.get('q') || '').trim();
    }
    if (params.has('cm')) {
      state.cm = normalizeCategory(params.get('cm'));
    }
    if (params.has('sx')) {
      var sx = params.get('sx');
      if (sx === 'cu-nhat' || sx === 'moi-nhat') {
        state.sx = sx;
      }
    }
    if (params.has('p')) {
      var p = parseInt(params.get('p'), 10);
      if (!isNaN(p) && p > 0) {
        state.p = p;
      }
    }
  }

  // 9. Đồng bộ trạng thái vào URL bằng history.replaceState
  function syncStateToUrl() {
    var isDefault = (!state.q && state.cm === 'tat-ca' && state.sx === 'moi-nhat' && state.p === 1);
    var newUrl = window.location.pathname;

    if (!isDefault) {
      var params = new URLSearchParams();
      if (state.q) params.set('q', state.q);
      if (state.cm && state.cm !== 'tat-ca') {
        params.set('cm', getCategoryNameById(state.cm));
      }
      if (state.sx && state.sx !== 'moi-nhat') {
        params.set('sx', state.sx);
      }
      if (state.p > 1) {
        params.set('p', state.p.toString());
      }
      var queryString = params.toString();
      if (queryString) {
        newUrl += '?' + queryString;
      }
    }

    try {
      window.history.replaceState(null, '', newUrl);
    } catch (e) {
      // Bỏ qua nếu môi trường hạn chế
    }
  }

  // 10. Kiểm tra trạng thái mặc định
  function isDefaultState() {
    return (!state.q && state.cm === 'tat-ca' && state.p === 1);
  }

  // 11. Cuộn mượt tới đầu #tat-ca và chuyển focus về H2
  function scrollToTatCa() {
    if (tatCaSection) {
      tatCaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (tatCaHeading) {
      try {
        tatCaHeading.focus({ preventScroll: true });
      } catch (e) {
        tatCaHeading.focus();
      }
    }
  }

  // 12. Dựng thanh chuyên mục (Desktop & Mobile)
  function buildCategoriesUI() {
    // Đếm số bài theo từng chuyên mục
    var counts = { 'tat-ca': allPosts.length };
    CATEGORIES.forEach(function (cat) {
      if (cat.id !== 'tat-ca') {
        counts[cat.id] = 0;
      }
    });

    allPosts.forEach(function (post) {
      var catId = normalizeCategory(post.chuyenMuc);
      if (counts[catId] !== undefined) {
        counts[catId]++;
      }
    });

    // Render Desktop Category List
    if (desktopCategoryList) {
      desktopCategoryList.innerHTML = CATEGORIES.map(function (cat) {
        var count = counts[cat.id] || 0;
        var isActive = state.cm === cat.id;
        return (
          '<button type="button" class="category-btn w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm text-ink/80 hover:bg-slate-50 hover:text-navy transition-colors text-left border border-transparent font-medium" data-category="' +
          cat.id +
          '" aria-pressed="' +
          (isActive ? 'true' : 'false') +
          '">' +
          '<span>' +
          escapeHtml(cat.name) +
          '</span>' +
          '<span class="category-count text-xs text-ink/45 px-2 py-0.5 rounded-md bg-slate-100 transition-colors">' +
          count +
          '</span>' +
          '</button>'
        );
      }).join('');
    }

    // Render Mobile Category Chips
    if (mobileCategoryChips) {
      mobileCategoryChips.innerHTML = CATEGORIES.map(function (cat) {
        var count = counts[cat.id] || 0;
        var isActive = state.cm === cat.id;
        return (
          '<button type="button" class="chip-btn shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all" data-category="' +
          cat.id +
          '" aria-pressed="' +
          (isActive ? 'true' : 'false') +
          '">' +
          escapeHtml(cat.name) +
          ' (' +
          count +
          ')' +
          '</button>'
        );
      }).join('');
    }
  }

  // Cập nhật trạng thái active của buttons chuyên mục
  function updateCategoriesActiveState() {
    if (desktopCategoryList) {
      var dButtons = desktopCategoryList.querySelectorAll('.category-btn');
      dButtons.forEach(function (btn) {
        var cat = btn.getAttribute('data-category');
        var isActive = cat === state.cm;
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    }

    if (mobileCategoryChips) {
      var mButtons = mobileCategoryChips.querySelectorAll('.chip-btn');
      mButtons.forEach(function (btn) {
        var cat = btn.getAttribute('data-category');
        var isActive = cat === state.cm;
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    }
  }

  // 13. Khởi tạo Card Rail D3 (#doc-nhieu)
  function initDocNhieuRail() {
    if (!docNhieuRail) return;

    var docNhieuPosts = allPosts.filter(function (post) {
      return post.docNhieu === true;
    });

    // Render 4 thẻ dọc cho rail
    docNhieuRail.innerHTML = docNhieuPosts
      .map(function (post) {
        var dateFormatted = formatDate(post.ngay);
        return (
          '<article class="rail-item group flex flex-col h-full bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-ocean/40 hover:shadow-sm transition-all">' +
          '<a href="' +
          escapeHtml(post.url) +
          '" class="block overflow-hidden aspect-[16/10] relative bg-slate-100" aria-label="' +
          escapeHtml(post.tieuDe) +
          '">' +
          '<img src="' +
          escapeHtml(post.anh) +
          '" alt="' +
          escapeHtml(post.tieuDe) +
          '" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width="400" height="250" loading="lazy">' +
          '</a>' +
          '<div class="p-4 sm:p-5 flex flex-col flex-1">' +
          '<div class="flex items-center justify-between text-xs mb-2">' +
          '<span class="font-bold text-ocean">' +
          escapeHtml(post.chuyenMuc) +
          '</span>' +
          '<time datetime="' +
          escapeHtml(post.ngay) +
          '" class="text-ink/55">' +
          dateFormatted +
          '</time>' +
          '</div>' +
          '<h3 class="text-base font-bold text-navy group-hover:text-ocean transition-colors line-clamp-2 leading-snug">' +
          '<a href="' +
          escapeHtml(post.url) +
          '">' +
          escapeHtml(post.tieuDe) +
          '</a>' +
          '</h3>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    // Xử lý nút cuộn Rail
    function updateRailButtonsState() {
      if (!railPrevBtn || !railNextBtn) return;
      var scrollLeft = docNhieuRail.scrollLeft;
      var maxScroll = docNhieuRail.scrollWidth - docNhieuRail.clientWidth;
      railPrevBtn.disabled = scrollLeft <= 4;
      railNextBtn.disabled = scrollLeft >= maxScroll - 4;
    }

    if (railPrevBtn) {
      railPrevBtn.addEventListener('click', function () {
        var item = docNhieuRail.querySelector('.rail-item');
        var step = item ? item.offsetWidth + 16 : 320;
        docNhieuRail.scrollBy({ left: -step, behavior: 'smooth' });
      });
    }

    if (railNextBtn) {
      railNextBtn.addEventListener('click', function () {
        var item = docNhieuRail.querySelector('.rail-item');
        var step = item ? item.offsetWidth + 16 : 320;
        docNhieuRail.scrollBy({ left: step, behavior: 'smooth' });
      });
    }

    docNhieuRail.addEventListener('scroll', function () {
      updateRailButtonsState();
    }, { passive: true });

    // Hỗ trợ bàn phím điều hướng rail khi focus
    docNhieuRail.addEventListener('keydown', function (e) {
      var item = docNhieuRail.querySelector('.rail-item');
      var step = item ? item.offsetWidth + 16 : 320;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        docNhieuRail.scrollBy({ left: -step, behavior: 'smooth' });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        docNhieuRail.scrollBy({ left: step, behavior: 'smooth' });
      }
    });

    window.addEventListener('resize', updateRailButtonsState, { passive: true });
    updateRailButtonsState();
  }

  // 14. Lọc và sắp xếp danh sách bài viết
  function getFilteredAndSortedPosts() {
    var filtered = allPosts.slice();

    // Lọc theo chuyên mục
    if (state.cm && state.cm !== 'tat-ca') {
      filtered = filtered.filter(function (post) {
        return normalizeCategory(post.chuyenMuc) === state.cm;
      });
    }

    // Lọc theo từ khóa tìm kiếm (tiêu đề + tóm tắt)
    if (state.q) {
      var qNorm = normalizeStr(state.q);
      filtered = filtered.filter(function (post) {
        var titleNorm = normalizeStr(post.tieuDe);
        var sumNorm = normalizeStr(post.tomTat);
        return titleNorm.indexOf(qNorm) !== -1 || sumNorm.indexOf(qNorm) !== -1;
      });
    }

    // Sắp xếp
    if (state.sx === 'cu-nhat') {
      filtered.sort(function (a, b) {
        return new Date(a.ngay) - new Date(b.ngay);
      });
    } else {
      // Mặc định: moi-nhat
      filtered.sort(function (a, b) {
        return new Date(b.ngay) - new Date(a.ngay);
      });
    }

    return filtered;
  }

  // 15. Dựng danh sách thẻ nằm ngang (6 thẻ/trang)
  function renderPostsList(postsForPage) {
    if (!postsListEl) return;

    postsListEl.innerHTML = postsForPage
      .map(function (post) {
        var dateFormatted = formatDate(post.ngay);
        return (
          '<article class="group py-5 sm:py-6 first:pt-0 last:pb-0">' +
          '<a href="' +
          escapeHtml(post.url) +
          '" class="flex gap-4 sm:gap-6 items-start" aria-label="' +
          escapeHtml(post.tieuDe) +
          '">' +
          '<div class="shrink-0 w-28 sm:w-52 aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 relative bg-slate-50">' +
          '<img src="' +
          escapeHtml(post.anh) +
          '" alt="' +
          escapeHtml(post.tieuDe) +
          '" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width="300" height="225" loading="lazy">' +
          '</div>' +
          '<div class="min-w-0 flex-1 flex flex-col justify-center">' +
          '<div class="flex items-center gap-2.5 text-xs mb-1.5 sm:mb-2">' +
          '<span class="font-bold text-ocean uppercase tracking-wider">' +
          escapeHtml(post.chuyenMuc) +
          '</span>' +
          '<span class="text-slate-300">•</span>' +
          '<time datetime="' +
          escapeHtml(post.ngay) +
          '" class="text-ink/55">' +
          dateFormatted +
          '</time>' +
          '</div>' +
          '<h3 class="text-base sm:text-lg font-bold text-navy group-hover:text-ocean transition-colors line-clamp-2 leading-snug">' +
          escapeHtml(post.tieuDe) +
          '</h3>' +
          '<p class="text-sm text-ink/70 line-clamp-2 mt-2 leading-relaxed hidden sm:block">' +
          escapeHtml(post.tomTat) +
          '</p>' +
          '</div>' +
          '</a>' +
          '</article>'
        );
      })
      .join('');
  }

  // 16. Dựng Phân trang D5
  function renderPager(totalPages) {
    if (!postsPagerEl || !paginationContainer) return;

    if (totalPages <= 1) {
      paginationContainer.classList.add('hidden');
      postsPagerEl.innerHTML = '';
      return;
    }

    paginationContainer.classList.remove('hidden');

    var current = state.p;
    var html = '';

    // Nút « (đầu trang) - ẩn trên mobile < 400px
    var firstDisabled = current === 1 ? ' disabled' : '';
    html +=
      '<button type="button" class="pager-btn pager-edge" data-page="1"' +
      firstDisabled +
      ' aria-label="Trang đầu">«</button>';

    // Nút ‹ (trang trước)
    var prevDisabled = current === 1 ? ' disabled' : '';
    html +=
      '<button type="button" class="pager-btn" data-page="' +
      (current - 1) +
      '"' +
      prevDisabled +
      ' aria-label="Trang trước">‹</button>';

    // Tạo các số trang có rút gọn '…'
    var pages = [];
    if (totalPages <= 6) {
      for (var i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (current > 3) {
        pages.push('…');
      }
      var start = Math.max(2, current - 1);
      var end = Math.min(totalPages - 1, current + 1);
      for (var j = start; j <= end; j++) {
        pages.push(j);
      }
      if (current < totalPages - 2) {
        pages.push('…');
      }
      pages.push(totalPages);
    }

    pages.forEach(function (item) {
      if (item === '…') {
        html += '<span class="pager-ellipsis" aria-hidden="true">…</span>';
      } else {
        var isCurrent = item === current;
        var ariaCurrent = isCurrent ? ' aria-current="page"' : '';
        html +=
          '<button type="button" class="pager-btn" data-page="' +
          item +
          '"' +
          ariaCurrent +
          ' aria-label="Trang ' +
          item +
          '">' +
          item +
          '</button>';
      }
    });

    // Nút › (trang sau)
    var nextDisabled = current === totalPages ? ' disabled' : '';
    html +=
      '<button type="button" class="pager-btn" data-page="' +
      (current + 1) +
      '"' +
      nextDisabled +
      ' aria-label="Trang sau">›</button>';

    // Nút » (trang cuối) - ẩn trên mobile < 400px
    var lastDisabled = current === totalPages ? ' disabled' : '';
    html +=
      '<button type="button" class="pager-btn pager-edge" data-page="' +
      totalPages +
      '"' +
      lastDisabled +
      ' aria-label="Trang cuối">»</button>';

    postsPagerEl.innerHTML = html;
  }

  // 17. Cập nhật giao diện toàn diện theo state
  function render(options) {
    var triggerScroll = options && options.triggerScroll;
    var filteredPosts = getFilteredAndSortedPosts();
    var totalCount = filteredPosts.length;
    var totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

    // Đảm bảo trang nằm trong khoảng hợp lệ
    if (state.p > totalPages) {
      state.p = totalPages;
    }
    if (state.p < 1) {
      state.p = 1;
    }

    // Cập nhật số đếm bài viết
    if (postsCountEl) {
      postsCountEl.textContent = '(' + totalCount + ')';
    }

    // Cập nhật dòng thông tin bộ lọc đang kích hoạt
    var isFiltered = (state.cm !== 'tat-ca' || !!state.q);
    if (filterActiveInfo && filterActiveText) {
      if (isFiltered) {
        var infoText = [];
        if (state.cm !== 'tat-ca') {
          infoText.push('Chuyên mục: <strong class="text-navy font-semibold">' + escapeHtml(getCategoryNameById(state.cm)) + '</strong>');
        }
        if (state.q) {
          infoText.push('Từ khóa: "<strong class="text-navy font-semibold">' + escapeHtml(state.q) + '</strong>"');
        }
        filterActiveText.innerHTML = infoText.join(' · ');
        filterActiveInfo.classList.remove('hidden');
      } else {
        filterActiveInfo.classList.add('hidden');
        filterActiveText.innerHTML = '';
      }
    }

    // Xử lý hiển thị Hàng 1 (#doc-nhieu):
    // Đang ở trạng thái mặc định (không q, cm = tất cả, p = 1): HIỆN hàng 1.
    // Khi đang lọc / tìm kiếm / trang > 1: ẨN hàng 1.
    if (docNhieuSection) {
      if (isDefaultState()) {
        docNhieuSection.classList.remove('hidden');
      } else {
        docNhieuSection.classList.add('hidden');
      }
    }

    // Cắt danh sách bài cho trang hiện tại
    var startIndex = (state.p - 1) * PAGE_SIZE;
    var pagePosts = filteredPosts.slice(startIndex, startIndex + PAGE_SIZE);

    if (totalCount === 0) {
      if (postsListEl) postsListEl.classList.add('hidden');
      if (postsEmptyEl) postsEmptyEl.classList.remove('hidden');
      if (paginationContainer) paginationContainer.classList.add('hidden');
    } else {
      if (postsListEl) postsListEl.classList.remove('hidden');
      if (postsEmptyEl) postsEmptyEl.classList.add('hidden');
      renderPostsList(pagePosts);
      renderPager(totalPages);
    }

    // Cập nhật trạng thái chuyên mục
    updateCategoriesActiveState();

    // Cập nhật giá trị Sort dropdown
    if (sortSelect) {
      sortSelect.value = state.sx;
    }

    // Cập nhật giá trị thanh Search Hero & nút Clear (×)
    if (searchInput && searchInput.value !== state.q) {
      searchInput.value = state.q;
    }
    if (searchClearBtn) {
      if (state.q && state.q.length > 0) {
        searchClearBtn.classList.remove('hidden');
        searchClearBtn.classList.add('flex');
      } else {
        searchClearBtn.classList.add('hidden');
        searchClearBtn.classList.remove('flex');
      }
    }

    // Đồng bộ URL
    syncStateToUrl();

    // Cuộn mượt tới #tat-ca và chuyển focus nếu do tương tác người dùng
    if (triggerScroll) {
      scrollToTatCa();
    }
  }

  // 18. Gắn sự kiện tương tác
  function bindEvents() {
    // 18.1. Tìm kiếm trong Hero
    var searchDebounceTimer = null;

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        var val = searchInput.value;
        if (searchClearBtn) {
          if (val.length > 0) {
            searchClearBtn.classList.remove('hidden');
            searchClearBtn.classList.add('flex');
          } else {
            searchClearBtn.classList.add('hidden');
            searchClearBtn.classList.remove('flex');
          }
        }

        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(function () {
          var newQ = val.trim();
          if (state.q !== newQ) {
            state.q = newQ;
            state.p = 1;
            // Khi đang gõ phím: lọc trực tiếp danh sách nhưng KHÔNG giật cuộn trang để không làm mất focus của ô nhập
            render({ triggerScroll: false });
          }
        }, 250);
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', function () {
        clearTimeout(searchDebounceTimer);
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        searchClearBtn.classList.add('hidden');
        searchClearBtn.classList.remove('flex');

        if (state.q !== '') {
          state.q = '';
          state.p = 1;
          render({ triggerScroll: true });
        }
      });
    }

    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        clearTimeout(searchDebounceTimer);
        if (searchInput) {
          var newQ = searchInput.value.trim();
          state.q = newQ;
          state.p = 1;
          render({ triggerScroll: true });
        }
      });
    }

    // 18.2. Dropdown sắp xếp
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sx = sortSelect.value;
        state.p = 1;
        render({ triggerScroll: true });
      });
    }

    // 18.3. Bấm chuyên mục Desktop
    if (desktopCategoryList) {
      desktopCategoryList.addEventListener('click', function (e) {
        var btn = e.target.closest('.category-btn');
        if (!btn) return;
        var catId = btn.getAttribute('data-category');
        if (catId && state.cm !== catId) {
          state.cm = catId;
          state.p = 1;
          render({ triggerScroll: true });
        }
      });
    }

    // 18.4. Bấm chip chuyên mục Mobile
    if (mobileCategoryChips) {
      mobileCategoryChips.addEventListener('click', function (e) {
        var btn = e.target.closest('.chip-btn');
        if (!btn) return;
        var catId = btn.getAttribute('data-category');
        if (catId && state.cm !== catId) {
          state.cm = catId;
          state.p = 1;
          render({ triggerScroll: true });
        }
      });
    }

    // 18.5. Nút xóa lọc
    if (btnClearFilters) {
      btnClearFilters.addEventListener('click', function () {
        state.q = '';
        state.cm = 'tat-ca';
        state.p = 1;
        if (searchInput) searchInput.value = '';
        render({ triggerScroll: true });
      });
    }

    // 18.6. Nút reset tìm kiếm trong hộp rỗng
    if (btnResetSearch) {
      btnResetSearch.addEventListener('click', function () {
        state.q = '';
        state.cm = 'tat-ca';
        state.p = 1;
        if (searchInput) searchInput.value = '';
        render({ triggerScroll: true });
      });
    }

    // 18.7. Phân trang D5
    if (postsPagerEl) {
      postsPagerEl.addEventListener('click', function (e) {
        var btn = e.target.closest('.pager-btn');
        if (!btn || btn.disabled) return;
        var targetPage = parseInt(btn.getAttribute('data-page'), 10);
        if (!isNaN(targetPage) && targetPage !== state.p) {
          state.p = targetPage;
          render({ triggerScroll: true });
        }
      });
    }
  }

  // 19. Khởi chạy
  function init() {
    readStateFromUrl();
    buildCategoriesUI();
    initDocNhieuRail();
    bindEvents();
    // Render ban đầu không force-scroll
    render({ triggerScroll: false });
  }

  // Khởi động khi DOM đã tải xong
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
