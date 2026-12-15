// -------------------< 필터 검색 dismiss 기능 >-------------------
$(function(){
  initAllSearchFilter();
});

function initAllSearchFilter(){
  const $filterLayer = $(".comFiltGrp");
  const $openBtn = $(".comFiltBtn");
  const draggable = document.getElementById("draggable");
  const desktopMedia = window.matchMedia("(min-width: 1024px)");
  let initialTop = null;
  let closeTimer = null;

  // 필수 요소가 없으면 필터 기능만 종료
  if(!$filterLayer.length || !$openBtn.length || !draggable) return;

  // 현재 화면이 데스크탑인지 확인
  function isDesktop(){
    return desktopMedia.matches;
  }

  // 모바일 패널의 최초 상단 위치 저장
  function updateInitialTop(){
    if(isDesktop()){
      initialTop = null;
      return;
    }

    initialTop = draggable.getBoundingClientRect().top;
  }

  // 모바일 패널 위치 초기화
  function resetBox(){
    draggable.style.top = "";

    if(isDesktop()){
      draggable.style.bottom = "";
      return;
    }

    draggable.style.bottom = "0";
    requestAnimationFrame(updateInitialTop);
  }

  // 페이지 스크롤 잠금
  function lockPageScroll(){
    $("html").addClass("filterScrollLock");
  }

  // 페이지 스크롤 잠금 해제
  function unlockPageScroll(){
    $("html").removeClass("filterScrollLock");
  }

  // 더보기 버튼 표시 여부 확인
  function updateFilterMore(){
    $filterLayer.find(".comFiltGrp__optItem--more").each(function(){
      const $item = $(this);
      const $wrap = $item.find(".comFiltGrp__optBtnGrp").first();
      const $more = $item.find(".comFiltGrp__more").first();

      if(!$wrap.length || !$more.length) return;

      const showMore = new Set(
        $wrap.find(".comBtn-tp1-1").not(":disabled").map(function(){
          return Math.round($(this).position().top);
        }).get()
      ).size > 4;

      $item.toggleClass("hasMore", showMore);
      $more.toggle(showMore);

      if(!showMore){
        $wrap.removeClass("isOpen");

        $more
          .text("더 보기")
          .attr("aria-expanded", "false");
      }
    });
  }

  // 필터 열기
  function openFilter(){
    clearTimeout(closeTimer);

    $filterLayer.addClass("filtOn");
    $openBtn.attr("aria-expanded", "true");
    lockPageScroll();

    // 필터가 화면에 표시된 후 버튼 줄 수 계산
    requestAnimationFrame(updateFilterMore);

    // PC는 CSS 오른쪽 슬라이드만 사용
    if(isDesktop()){
      draggable.classList.remove("dismiss");
      draggable.style.top = "";
      draggable.style.bottom = "";
      return;
    }

    // 모바일 열기 애니메이션
    resetBox();
    draggable.classList.add("dismiss");

    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        draggable.classList.remove("dismiss");
        updateInitialTop();
      });
    });
  }

  // 필터 닫기
  function dismissPopup(){
    clearTimeout(closeTimer);

    if(!$filterLayer.hasClass("filtOn")){
      $openBtn.attr("aria-expanded", "false");
      unlockPageScroll();
      return;
    }

    // PC는 CSS 오른쪽 닫기 애니메이션 사용
    if(isDesktop()){
      $filterLayer.removeClass("filtOn");
      $openBtn.attr("aria-expanded", "false");
      draggable.classList.remove("dismiss");
      unlockPageScroll();
      return;
    }

    // 모바일은 아래로 내린 후 닫기
    draggable.classList.add("dismiss");

    closeTimer = setTimeout(function(){
      $filterLayer.removeClass("filtOn");
      $openBtn.attr("aria-expanded", "false");
      draggable.classList.remove("dismiss");
      unlockPageScroll();
      resetBox();
    }, 200);
  }

  // 모바일 드래그 시작 위치 계산
  function startDrag(clientY){
    draggable.style.bottom = "";
    updateInitialTop();

    return clientY - draggable.getBoundingClientRect().top;
  }

  // 모바일 드래그 종료 처리
  function finishDrag(){
    if(isDesktop()) return;

    if(draggable.getBoundingClientRect().top > window.innerHeight / 2){
      dismissPopup();
      return;
    }

    resetBox();
  }

  // 모바일 터치 드래그
  draggable.addEventListener("touchstart", function(event){
    if(isDesktop() || !$filterLayer.hasClass("filtOn")) return;
    if($(event.target).closest("input, select, textarea, button, a, label").length) return;

    const touch = event.touches[0];
    if(!touch) return;

    event.preventDefault();

    const shiftY = startDrag(touch.clientY);

    function onTouchMove(moveEvent){
      const currentTouch = moveEvent.touches[0];
      if(!currentTouch) return;

      moveEvent.preventDefault();

      let newTop = currentTouch.clientY - shiftY;

      if(newTop < initialTop) newTop = initialTop;

      draggable.style.top = newTop + "px";
    }

    function onTouchEnd(){
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("touchcancel", onTouchEnd);

      finishDrag();
    }

    document.addEventListener("touchmove", onTouchMove, {passive:false});
    document.addEventListener("touchend", onTouchEnd);
    document.addEventListener("touchcancel", onTouchEnd);
  }, {passive:false});

  // 필터 열기 버튼
  $openBtn.on("click.allSearchFilter", function(event){
    event.preventDefault();
    openFilter();
  });

  // 검은 배경 클릭 시 닫기
  $filterLayer.on("click.allSearchFilter", function(event){
    if(event.target === this) dismissPopup();
  });

  // 필터 옵션 변경 시 더보기 여부 재계산
  $filterLayer.on("filterOptionChange.allSearchFilter", updateFilterMore);

  // X 버튼 클릭 시 닫기
  $filterLayer.on("click.allSearchFilter", ".comFiltGrp__close", function(event){
    event.preventDefault();
    event.stopPropagation();
    dismissPopup();
  });

  // 결과보기 버튼 클릭 시 닫기
  // $filterLayer.on("click.allSearchFilter", ".comFiltGrp__result", function(event){
  //   event.preventDefault();
  //   dismissPopup();
  // });

  // 더보기 버튼 클릭
  $filterLayer.on(
    "click.allSearchFilter",
    ".comFiltGrp__optItem--more .comFiltGrp__more",
    function(){
      const $more = $(this);
      const $wrap = $more.siblings(".comFiltGrp__optBtnGrp");
      const isOpen = $wrap.toggleClass("isOpen").hasClass("isOpen");

      $more
        .text(isOpen ? "접기" : "더 보기")
        .attr("aria-expanded", String(isOpen));
    }
  );

  // ESC 키로 닫기
  $(document).on("keydown.allSearchFilter", function(event){
    if(event.key === "Escape" && $filterLayer.hasClass("filtOn")){
      dismissPopup();
    }
  });

  // 모바일/PC 전환 시 상태 초기화
  function handleFilterResponsive(){
    clearTimeout(closeTimer);

    $filterLayer.removeClass("filtOn");
    $openBtn.attr("aria-expanded", "false");
    draggable.classList.remove("dismiss");
    draggable.style.top = "";
    draggable.style.bottom = "";
    initialTop = null;

    unlockPageScroll();

    if(!isDesktop()){
      draggable.style.bottom = "0";
    }

    // 화면 너비 변경 후 더보기 여부 다시 계산
    requestAnimationFrame(updateFilterMore);
  }

  // 반응형 화면 전환 감지
  if(typeof desktopMedia.addEventListener === "function"){
    desktopMedia.addEventListener("change", handleFilterResponsive);
  }else{
    desktopMedia.addListener(handleFilterResponsive);
  }
}