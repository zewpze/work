// --------- < 공통 탭 UI 업데이트 > ---------
const updateComTabUI = (animate = false) => {
  $('.comTab').each(function () {
    const $menu = $(this);
    const $scroll = $menu.closest('.comTabScroll');

    if (!$scroll.length) return;

    updateHorzScrollClass($scroll, $menu);
  });

  updateIndicatorMenu('.comTab', '.comTabScroll', animate);
};
// ----------------------------------------


// --------- < 공통 탭 콘텐츠 활성화 > ---------
const activateTab = ($tabBtn, animate = true) => {
  const $tabWrap = $tabBtn.closest('.comTabWrap');
  const tabId = $tabBtn.data('tab');

  if (!$tabWrap.length || !tabId) return;

  const $targetCont = $('#' + tabId);

  if (!$targetCont.length) return;

  $tabWrap.find('.comTab__lst').removeClass('lstActive');
  $tabBtn.addClass('lstActive');

  $('.comTabCont').removeClass('active');

  $targetCont.addClass('active');

  updateComTabUI(animate);
};
// --------------------------------------------


$(function () {
  // 같은 페이지의 콘텐츠를 전환하는 탭
  $(document).on('click', '.comTab__lst[data-tab]', function (e) {
    e.preventDefault();

    activateTab($(this), true);
  });

  // 콘텐츠 전환형 탭 초기 상태 적용
  $('.comTabWrap').each(function () {
    const $tabWrap = $(this);
    const $activeTab = $tabWrap
      .find('.comTab__lst.lstActive[data-tab]')
      .first();

    if (!$activeTab.length) return;

    const tabId = $activeTab.data('tab');
    const $targetCont = $tabWrap.find('#' + tabId);

    if (!$targetCont.length) return;

    $tabWrap.find('.comTabCont').removeClass('active');
    $targetCont.addClass('active');
  });

  // 인디케이터, 가운데 정렬, 가로 스크롤 상태 초기화
  updateComTabUI(false);

  let comTabTimer;

  // 화면 크기 변경 시 탭 UI 재계산
  $(window).on('resize', function () {
    clearTimeout(comTabTimer);

    comTabTimer = setTimeout(function () {
      updateComTabUI(false);
    }, 100);
  });
});

// -------- a tag 스크롤 이동 --------
$(document).ready(function () {
  $('.scrollA').click(function (event) {
    event.preventDefault();
    const href = $(this).attr('href');
    if (href && href.startsWith('#')) {

      const targetId = href.substring(1);
      const $target = $('#' + targetId);

      if ($target.length) {
        const headerHeight = $('header').outerHeight() || 0;
        $('html, body').animate({
          scrollTop: $target.offset().top - headerHeight - 80
        }, 'slow');
      }
    }
  });
});