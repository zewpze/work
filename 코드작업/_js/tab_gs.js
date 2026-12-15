// --------- < 공통 탭 전환 > ---------
function activateTab(tabId) {
  $(".comTab02__lst").removeClass("on");
  $(".comTab02__lst[data-tab='" + tabId + "']").addClass("on");

  $(".comTab02Cont").removeClass("active");
  $("#" + tabId).addClass("active");

  updateArrowVisibility(); // 이 함수도 전역이어야 함
}
// ------------------------------------


// --------- < comTab02 스크롤 화살 표시 상태 설정 > ---------
$(function () {
  const scrollContainer = document.querySelector('.comTab02Scroll');
  const tabList = document.querySelector('.comTab02');
  const arrow = document.querySelector('.scrollArrow');

  window.updateArrowVisibility = function () {
    const scrollWidth = scrollContainer.scrollWidth;
    const clientWidth = scrollContainer.clientWidth;
    const scrollLeft = scrollContainer.scrollLeft;
    const tabWidth = tabList.offsetWidth;
    const viewportWidth = window.innerWidth;

    const hasScroll = scrollWidth > clientWidth;
    const isScrolledToEnd = scrollLeft + clientWidth >= scrollWidth - 1;
    const isTabWiderThanViewport = tabWidth > viewportWidth;

    if (!hasScroll) {
      arrow.classList.remove('visible');
    } else if (!isScrolledToEnd || isTabWiderThanViewport) {
      arrow.classList.add('visible');
    } else {
      arrow.classList.remove('visible');
    }
  };

  updateArrowVisibility();
  scrollContainer.addEventListener('scroll', updateArrowVisibility);

  $(".comTab02__lst").on("click", function () {
    activateTab($(this).data("tab"));
  });

  const initial = $(".comTab02__lst.on").data("tab");
  if (initial) activateTab(initial);
});
// ------------------------------------


$(document).ready(function () {
	// -------- a tag 스크롤 이동 --------
	$('.scrollA').click(function (event) {
		event.preventDefault();
		const href = $(this).attr('href');

		if (href && href.startsWith('#')) {
			const targetId = href.substring(1);
			const $target = $('#' + targetId);
			if ($target.length) {
				$('html, body').animate({
					scrollTop: $target.offset().top - 150
				}, 'slow');
			}
		}
	});
});


