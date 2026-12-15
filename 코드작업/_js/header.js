$(document).ready(function () {
  // ============ 상단 이동 기능 ============
  const $topBtn = $('.fltWdg__top');

  $topBtn.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 150);
  });

  $(window).on('scroll', function () {
    $topBtn.toggleClass('isShow', $(this).scrollTop() > 50);
  }).trigger('scroll');

  // ============ 바로가기 퀵 메뉴 ============
  const fltWdg__qckGrp = document.querySelector('.fltWdg__qckGrp');
  const fltWdg__qckTog = document.querySelector('.fltWdg__qckTog');
  const fltWdg__qckMenu = document.getElementById('qckMenu');

  if (fltWdg__qckGrp && fltWdg__qckTog && fltWdg__qckMenu) {
    // 퀵 메뉴 닫기 및 웹 접근성(ARIA) 상태 초기화
    const closeMenu = () => {
      fltWdg__qckTog.setAttribute('aria-expanded', 'false');
      fltWdg__qckTog.setAttribute('aria-label', '퀵 메뉴 열기');
      fltWdg__qckMenu.classList.remove('qckMenuIsOn');
    };

    // 토글 버튼 클릭 시 메뉴 상태(열림/닫힘)
    fltWdg__qckTog.addEventListener('click', () => {
      const nextState = !fltWdg__qckMenu.classList.contains('qckMenuIsOn');

      fltWdg__qckTog.setAttribute('aria-expanded', nextState);
      fltWdg__qckTog.setAttribute('aria-label', nextState ? '퀵 메뉴 닫기' : '퀵 메뉴 열기');
      fltWdg__qckMenu.classList.toggle('qckMenuIsOn', nextState);
    });

    // 퀵 메뉴 외부 영역 클릭 시 메뉴 닫기
    document.addEventListener('click', (e) => {
      if (fltWdg__qckMenu.classList.contains('qckMenuIsOn') && !fltWdg__qckGrp.contains(e.target)) {
        closeMenu();
      }
    });
  }
  // ========================================================================

  // ============ 데스크탑 헤더 메뉴 기능 ============
  const $allMenu = $('.allMnuPcBg');
  const $allMenuBtn = $('.hdrMnuPcBott__allOnBtn');

  // 서브메뉴 전체 비활성화
  const closeSubMenu = () => {
    $('.hdrMnuPcBott__crsSbMnuBg').removeClass('pcMnuOn');
    $('.hdrMnuPcBott__crsTit[aria-haspopup]').attr('aria-expanded', 'false');
  };

  // PC 전체 메뉴 닫기, 버튼 상태 초기화
  const closeAllMenu = () => {
    $allMenu.removeClass('on').attr('hidden', true);

    $allMenuBtn
      .removeClass('on')
      .attr({'aria-expanded': 'false', 'aria-label': '전체 메뉴 열기'});
  };

  // 전체 메뉴 버튼 클릭 시 토글
  $allMenuBtn.on('click', function () {
    const isOpen = !$allMenu.hasClass('on');

    $allMenu
      .toggleClass('on', isOpen)
      .attr('hidden', !isOpen);

    $allMenuBtn
      .toggleClass('on', isOpen)
      .attr({'aria-expanded': isOpen, 'aria-label': isOpen ? '전체 메뉴 닫기' : '전체 메뉴 열기'});

    if (isOpen) closeSubMenu(); // 전체 메뉴가 열릴 때 기존 호버 메뉴 간섭 방지를 위해 서브메뉴 비활성화
  });

  // 전체 메뉴의 배경 클릭 시 메뉴 전체 닫기
  $allMenu.on('click', function (e) {
    if ($(e.target).is('.allMnuPcBg')) closeAllMenu();
  });

  // 키보드 Escape(ESC) 키 입력 시 메뉴 닫기
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $allMenu.hasClass('on')) closeAllMenu();
  });

  // PC 검색창 영역에 키보드 포커스가 진입하면 열려있던 전체 메뉴 자동 닫기 (접근성)
  $('#hdrSrch_pc, #hdrSrchBtn_pc').on('focus', function () {
    if ($allMenu.hasClass('on')) closeAllMenu();
  });

  // --- PC GNB 서브메뉴 마우스 호버 제어 ---
  const menuSelector = '.hdrMnuPcBott__crsTit, .hdrMnuPcBott__crsSbMnu';
  const isAllMenuOpen = () => $allMenu.hasClass('on');

  // 서브메뉴 존재 여부 판별 후 스크린 리더용 ARIA 속성 동적 부여
  $('.hdrMnuPcBott__crsSbMnuBg').each(function () {
    const $menu = $(this);
    const $title = $menu.prev('.hdrMnuPcBott__crsTit');
    const hasItems = $menu.find('[role="menuitem"]').length > 0;

    $menu.hide();

    if (hasItems) {
      $title.attr({'aria-haspopup': 'true', 'aria-expanded': 'false'});
    } else {
      $title.removeAttr('aria-haspopup aria-expanded');
    }
  });


  // 태블릿/터치 환경에서 GNB 서브메뉴 클릭 제어 
  // (메뉴 1 터치 → 서브 메뉴 오픈 / 메뉴 2 터치 → a 태그 이동)
  let lastPointerType = 'mouse';

  $('.hdrMnuPcBott__crsTit').on('pointerdown', function (e) {
    lastPointerType = e.originalEvent.pointerType;
  });

  $('.hdrMnuPcBott__crsTit').on('click', function (e) {
    if (lastPointerType !== 'touch') return;

    const $title = $(this);
    const $list = $title.closest('.hdrMnuPcBott__crsLst');
    const $menu = $list.find('.hdrMnuPcBott__crsSbMnuBg');

    // 서브메뉴가 없으면 기존 링크 이동
    if (!$menu.find('[role="menuitem"]').length) return;

    // 서브메뉴가 닫혀 있으면 첫 터치는 메뉴 열기
    if (!$menu.hasClass('pcMnuOn')) {
      e.preventDefault();

      $('.hdrMnuPcBott__crsSbMnuBg')
        .removeClass('pcMnuOn')
        .prev('.hdrMnuPcBott__crsTit')
        .attr('aria-expanded', 'false');

      $menu
        .addClass('pcMnuOn')
        .prev('.hdrMnuPcBott__crsTit')
        .attr('aria-expanded', 'true');
    }
  });


  $(menuSelector).on('mouseenter', function () {
    if (isAllMenuOpen()) return; // 전체 메뉴 팝업이 열려 있다면 호버느 스킵

    const $list = $(this).closest('.hdrMnuPcBott__crsLst');
    const $menu = $list.find('.hdrMnuPcBott__crsSbMnuBg');

    if (!$menu.find('[role="menuitem"]').length) return;

    // 다른 열려있던 서브메뉴들을 초기화
    $('.hdrMnuPcBott__crsSbMnuBg')
      .removeClass('pcMnuOn')
      .prev('.hdrMnuPcBott__crsTit')
      .attr('aria-expanded', 'false');

    // 현재 대상 메뉴 노출
    $menu
      .addClass('pcMnuOn')
      .prev('.hdrMnuPcBott__crsTit')
      .attr('aria-expanded', 'true');
    
    const $wrap = $menu.find('.hdrMnuPcBott__crsSbMnuWrap');

    $wrap.removeClass('hdrMnuPcBott__crsSbMnuWrap--scroll');

    if (
      $wrap.length &&
      $wrap[0].scrollHeight > $wrap[0].clientHeight
    ) {
      $wrap.addClass('hdrMnuPcBott__crsSbMnuWrap--scroll');
    }
  });

  // 메인 메뉴 및 서브메뉴 영역을 완전히 벗어날 때 닫기 처리
  $(menuSelector).on('mouseleave', function (e) {
    if (isAllMenuOpen()) return;

    const $list = $(this).closest('.hdrMnuPcBott__crsLst');
    const nextTarget = e.relatedTarget; // 마우스 커서가 새로 진입한 대상 요소

    // 마우스가 내부 레이어 안에서 이동한 것이라면 닫지 않고 상태 유지
    if (
      nextTarget &&
      $(nextTarget).closest('.hdrMnuPcBott__crsLst')[0] === $list[0] &&
      !$(nextTarget).hasClass('hdrMnuPcBott__crsSbMnuBg')
    ) {
      return;
    }

    // 마우스가 완전히 외부 영역으로 빠져나가면 서브메뉴 비활성화
    $list.find('.hdrMnuPcBott__crsSbMnuBg')
      .removeClass('pcMnuOn')
      .prev('.hdrMnuPcBott__crsTit')
      .attr('aria-expanded', 'false');

    // 닫힐 때 스크롤 잠금 해제 (html:has(--scroll) overflow hidden)
    $list.find('.hdrMnuPcBott__crsSbMnuWrap').removeClass('hdrMnuPcBott__crsSbMnuWrap--scroll');
  });


  // ========================================================================

  // ============ 모바일 & 중간 데스크탑 헤더 팝업 기능 ============
  // 모바일 전체 메뉴
  const $mbAllMenu = $('#mainMenu_mb');
  const $mbAllMenuBtn = $('#allMenuBtn');


  // 모바일 & 중간 데스크탑 공통 검색 팝업
  const $searchPopup = $('#comHdrSrchPop');
  const $searchOpenBtns = $('.comHdrSrchOnBtn');

  // 모바일 & 중간 데스크탑 공통 지점 선택 팝업
  const $campPopup = $('#comHdrCampPop');
  const $campOpenBtns = $('.comHdrCampOnBtn');

  let isScrollLocked = false;    // 스크롤 잠금 여부 상태 변수
  let savedScrollTop = 0;        // 열기 직전 스크롤 위치 저장 변수
  let lastFocusedElement = null;   // 열기 직전 포커스되었던 HTML 요소 백업용 변수

  // 모바일 화면 스크롤 fixed 고정 (뒷배경 스크롤 방지)
  const lockScroll = () => {
    if (isScrollLocked) return;

    savedScrollTop = window.pageYOffset || document.documentElement.scrollTop;

    document.documentElement.style.position = 'fixed';
    document.documentElement.style.top = `-${savedScrollTop}px`;
    document.documentElement.style.width = '100%';

    isScrollLocked = true;
  };

  // 모바일 화면 fixed 고정 해제 및 이전 스크롤 위치값 복원
  const unlockScroll = () => {
    if (!isScrollLocked) return;

    document.documentElement.style.position = '';
    document.documentElement.style.top = '';
    document.documentElement.style.width = '';

    isScrollLocked = false;

    requestAnimationFrame(() => window.scrollTo(0, savedScrollTop));
  };

  // 공통 팝업 열기
  const openPopup = ($popup, $button) => {
    closeMbAllMenu(false, false);
    closeSearchPopup(false, false);
    closeCampPopup(false, false);

    if ($allMenu.hasClass('on')) {
      closeAllMenu();
    }

    lastFocusedElement = document.activeElement; // 접근성 처리를 위한 현재 포커스 요소 저장

    $popup.removeAttr('hidden').addClass('isOpen');

    if ($button && $button.length) {
      $button.addClass('isOpen').attr('aria-expanded', 'true');
    }

    lockScroll();
  };

  // 공통 팝업 닫기
  const closePopup = ($popup, $buttons, unlock = true, restoreFocus = true) => {
    if (!$popup.hasClass('isOpen')) return;

    $popup.removeClass('isOpen').attr('hidden', true);

    if ($buttons && $buttons.length) {
      $buttons.removeClass('isOpen').attr('aria-expanded', 'false');
    }

    if (unlock) unlockScroll();

    // 팝업이 닫힌 뒤 사용자가 이전에 누른 버튼으로 키보드 포커스 강제 이동 (접근성)
    if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  // --- 모바일 팝업 1 : 전체 메뉴 ---
  const openMbAllMenu = () => {
    openPopup($mbAllMenu, $mbAllMenuBtn);
    $mbAllMenuBtn.attr('aria-label', '모바일 전체 메뉴 닫기');

    requestAnimationFrame(() => {
      updateHorzScrollClass($('.allMnuMb__qckLst'), $('.allMnuMb__qckLst'));
    });
  };

  const closeMbAllMenu = (unlock = true, restoreFocus = true) => {
    closePopup($mbAllMenu, $mbAllMenuBtn, unlock, restoreFocus);
    $mbAllMenuBtn.attr('aria-label', '모바일 전체 메뉴 열기');
  };

  // --- 모바일 팝업 1 : 검색 영역 ---
  const openSearchPopup = ($button) => {
    openPopup($searchPopup, $button);

    $searchOpenBtns
      .removeClass('isOpen')
      .attr({'aria-expanded': 'false', 'aria-label': '검색 영역 열기'});

    $button
      .addClass('isOpen')
      .attr({'aria-expanded': 'true', 'aria-label': '검색 영역 닫기'});

    setTimeout(() => {$('#comHdrSrchInput').trigger('focus');}, 150);
  };

  const closeSearchPopup = (unlock = true, restoreFocus = true) => {
    closePopup($searchPopup, $searchOpenBtns, unlock, restoreFocus);

    $searchOpenBtns
      .removeClass('isOpen')
      .attr({'aria-expanded': 'false', 'aria-label': '검색 영역 열기'});
  };

  // ----- 공통 지점 선택 팝업 -----
  const openCampPopup = ($button) => {
    openPopup($campPopup, $button);

    $campOpenBtns
      .removeClass('isOpen')
      .attr({'aria-expanded': 'false', 'aria-label': '지점 선택 열기'});

    $button
      .addClass('isOpen')
      .attr({'aria-expanded': 'true', 'aria-label': '지점 선택 닫기'});

    const $locList = $campPopup.find('.comHdrCampPop__locLst');

    $locList
      .find('button[data-region="all"]')
      .first()
      .trigger('click');

    $locList.scrollLeft(0);

    requestAnimationFrame(() => {
      updateHorzScrollClass($locList, $locList);

      const $campListWrap = $campPopup.find('.comHdrCampPop__campLstWrap');
      const $currentCamp = $campPopup.find('.comHdrCampPop__campLst[data-current]');

      $campListWrap.scrollTop(
        $currentCamp.length
          ? $currentCamp.offset().top - $campListWrap.offset().top + $campListWrap.scrollTop()
          : 0
      );
    });
  };

  const closeCampPopup = (unlock = true, restoreFocus = true) => {
    closePopup($campPopup, $campOpenBtns, unlock, restoreFocus);

    $campOpenBtns
      .removeClass('isOpen')
      .attr({'aria-expanded': 'false', 'aria-label': '지점 선택 열기'});
  };

  // --- 모바일 지점 선택 팝업 : 지역 버튼 클릭 시 지점 리스트 필터링 ---
  const $campLocBtns = $campPopup.find('.comHdrCampPop__locLst button');

  // 스크린 리더용 토글 상태 초기값 부여 (활성 클래스가 있는 버튼만 true)
  $campLocBtns.attr('aria-pressed', function () {
    return $(this).hasClass('comHdrCampPop__locLst--black') ? 'true' : 'false';
  });

  $campLocBtns.on('click', function () {
    const $button = $(this);
    const region = $(this).data('region');

    // 활성 버튼 표시 이동
    $campLocBtns.removeClass('comHdrCampPop__locLst--black').attr('aria-pressed', 'false');
    $button.addClass('comHdrCampPop__locLst--black').attr('aria-pressed', 'true');

    // data-region 있는 지점 li만 필터 대상 (공식 홈페이지 항목은 항상 노출)
    $campPopup.find('.comHdrCampPop__campLst[data-region]').each(function () {
      $(this).toggle(region === 'all' || $(this).data('region') === region);
    });
  });

  // ----- 팝업 열기 버튼 이벤트 -----
  // 모바일 전체 메뉴 버튼
  $mbAllMenuBtn.on('click', function () {
    $mbAllMenu.hasClass('isOpen') ? closeMbAllMenu() : openMbAllMenu();
  });

  // 검색 팝업 열기 버튼
  $searchOpenBtns.on('click', function () {
    const $button = $(this);

    if (
      $searchPopup.hasClass('isOpen') &&
      $button.hasClass('isOpen')
    ) {
      closeSearchPopup();
    } else {
      openSearchPopup($button);
    }
  });

  $campOpenBtns.on('click', function () {
    const $button = $(this);

    if (
      $campPopup.hasClass('isOpen') &&
      $button.hasClass('isOpen')
    ) {
      closeCampPopup();
    } else {
      openCampPopup($button);
    }
  });

  // 팝업 본문 내부의 공통 닫기 버튼('.popClose') 클릭 시 data-popup 속성별 분기 폐쇄
  $(document).on('click', '.popClose', function (e) {
    e.preventDefault();

    const type = $(this).data('popup');

    if (type === 'search') closeSearchPopup();
    if (type === 'camp') closeCampPopup();
    if (type === 'allmenu') closeMbAllMenu();
  });

  // --- 모바일 검색 팝업 : 최근 검색어 (localStorage) ---
  const HIST_KEY = 'hdrSearchHistory';
  const HIST_MAX = 10;
  const $histArea = $('.comHdrSrchPop__histGrp');
  const $histList = $('.comHdrSrchPop__histLst');
  const $histInfo = $('.comHdrSrchPop__info');

  const getHistory = () => {
    try {
      const list = JSON.parse(localStorage.getItem(HIST_KEY));
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  };

  // 저장된 검색어 목록
  const renderHistory = () => {
    const list = getHistory();

    $histArea.toggleClass('dpNone', list.length === 0);
    $histInfo.toggleClass('dpNone', list.length > 0);

    $histList.empty();
    list.forEach((term) => {
      const $txt = $('<div>', { class: 'comHdrSrchPop__histTxt', 'data-term': term })
        .append('<figure><img src="../_img/com/history.svg" alt="" aria-hidden="true"></figure>')
        .append($('<p>').text(term));
      const $del = $('<button>', { type: 'button', class: 'comHdrSrchPop__histDel', 'aria-label': '검색어 삭제', 'data-term': term })
        .append('<img src="../_img/com/close_thin.svg" alt="" aria-hidden="true">');

      $histList.append($('<li>').append($txt, $del));
    });
  };

  const setHistory = (list) => {
    try {
      localStorage.setItem(HIST_KEY, JSON.stringify(list));
    } catch (e) {} // localStorage 사용 불가 환경(시크릿 모드 등)에서는 저장 없이 통과
    renderHistory();
  };

  // 검색 실행 시 검색어 저장 (중복 검색어는 최신으로 끌어올림, 최대 HIST_MAX개 유지)
  const saveHistory = (term) => {
    const list = getHistory().filter((t) => t !== term);
    list.unshift(term);
    setHistory(list.slice(0, HIST_MAX));
  };

  // 검색 트리거 (검색 버튼 클릭 / Enter)
  const runMbSearch = () => {
    const term = $('#comHdrSrchInput').val().trim();
    if (!term) return;

    saveHistory(term);
    // TODO 검색 결과 페이지 확정 시 주석 해제 후 주소만 교체
    // location.href = '/search/searchList?keyword=' + encodeURIComponent(term);
  };

  $('#comHdrSrchSbmtBtn').on('click', runMbSearch);
  $('#comHdrSrchInput').on('keydown', function (e) {
    if (e.key === 'Enter') runMbSearch();
  });

  // 최근 검색어 클릭 시 검색 실행
  $histList.on('click', '.comHdrSrchPop__histTxt', function () {
    $('#comHdrSrchInput').val($(this).data('term')).trigger('focus');
    runMbSearch();
  });

  // 최근 검색어 개별 삭제
  $histList.on('click', '.comHdrSrchPop__histDel', function () {
    const term = $(this).data('term');
    setHistory(getHistory().filter((t) => t !== term));
  });

  // 최근 검색어 전체 삭제
  $('#comHdrSrchHistDelBtn').on('click', () => setHistory([]));

  renderHistory();
	// ========================================================================

  // 모바일 메뉴 하단 리스트 내 빈 링크(href="#") 클릭 시 최상단 페이지 튐 스크롤 현상 방지
  $('.hdrMnuMbBott__lstGrp').on('click', 'a[href="#"]', function (e) {
    e.preventDefault();
  });
  // ========================================================================

  // --- 모바일 가로 스크롤 메뉴 반응형 동적 계산 ---
  const updateHeaderScrollUI = () => {
    updateHorzScrollClass($('.hdrMnuMbBott'), $('.hdrMnuMbBott__lstGrp'));
    const $campLocList = $campPopup.find('.comHdrCampPop__locLst');
    updateHorzScrollClass($campLocList, $campLocList);
    updateHorzScrollClass($('.allMnuMb__qckLst'), $('.allMnuMb__qckLst'));
    updateIndicatorMenu('.hdrMnuMbBott__lstGrp', '.hdrMnuMbBott', false);
  };

  // 최초 로드 완료 시 안정적인 계산을 위해 50ms 후 초기 세팅 함수 작동
  setTimeout(updateHeaderScrollUI, 50);

  let headerScrollTimer;

  // 리사이즈 윈도우 반응형 대응
  $(window).on('resize', function () {
    clearTimeout(headerScrollTimer);
    headerScrollTimer = setTimeout(updateHeaderScrollUI, 100);
  });
  // ========================================================================

  // --- 모바일 전체 메뉴 팝업 안에 메뉴 토글  ---
  $(function(){
    const $g = $('.allMnuMb__mnuGrp');
    const $items = $g.find('.allMnuMb__mnuLst');

    // 디폴트 첫번째 항목으로 설정
    if (!$items.filter('.on').length) $items.first().addClass('on');
    $items.each(function(){
      $(this).find('.allMnuMb__mnuTit').attr('aria-expanded', $(this).hasClass('on'));
    });

    // 클릭 시 해당 li에 on 추가
    $g.on('click', '.allMnuMb__mnuTit', function(e){
      if ($(e.target).closest('a').length && $(this).is('a')) return; // 단일 링크 항목은 링크 동작 유지
      const $li = $(this).closest('.allMnuMb__mnuLst');
      $items.removeClass('on').find('.allMnuMb__mnuTit').attr('aria-expanded','false');
      $li.addClass('on').find('.allMnuMb__mnuTit').attr('aria-expanded','true');
    });

    // 키보드 접근성(선택): Enter/Space로 토글 동작 트리거
    $(document).on('keydown', '.allMnuMb__mnuTit', function(e){
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $(this).trigger('click'); }
    });
  });
});
