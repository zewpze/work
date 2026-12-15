
const re_pw = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[~@#$!%*?&])[a-zA-Z\d~@#$!%*?&]{8,20}$/;
// const re_pw = /^(?=.*[a-z])(?=.*[0-9])[a-z0-9]{6,12}$/; //이전 규칙

$(document).on("change", ".uploadFile input[type='file']", function() {
	const fileName = $(this).val().replace(/C:\\fakepath\\/i, '');
	$(this).parent().find("p").text(fileName);
});

$(document).on('input', '.num_only', function(){
	this.value = this.value.replace(/\D/g, '');
});

//문의 입력 상태 유효성 테두리
$(document).on('focus input', '[data-direct]', function(){
	const $el = $(this);
	const boxSelector = $el.data('direct');
	const type = $el.attr('type');
	const val = $el.val().trim();

	let isValid = val !== '' && val.length >= ($el.data('minlength') || 0);
	if (isValid && $el.data('rule') === 'name') isValid = checkName(val);
	if (isValid && type === 'tel') isValid = checkTelNumber(val);
	if (isValid && type === 'email') isValid = checkEmail(val);

	$(boxSelector || this).toggleClass('directBlue', isValid).toggleClass('directRed', !isValid);
	if (boxSelector) $el.toggleClass('directTextRed', !isValid);
});

$(document).on('blur', '[data-direct]', function(){
	$($(this).data('direct') || this).removeClass('directBlue');
});

//중복 제출 방지
function preventDoubleSubmit(form){
	const $form = $(form);
	if ($form.data('submitting')) {
		return false;
	}
	$form.data('submitting', true);
	return true;
}

//등록 실패 후 다시 제출 가능
$(window).on('pageshow', function(e){
	if (e.originalEvent.persisted) {
		$('form').removeData('submitting');
	}
});

//숫자 체크
function isNumericOnly(value){
	value = String(value || '').trim();
	return /^[0-9]+$/.test(value);
}

//이름(한글, 영문, 공백) 체크 - 서버 korean_alpha_only와 같은 규칙
function checkName(value){
	value = String(value || '').trim();
	return /^[가-힣a-zA-Z\s]+$/.test(value);
}

//전화번호(휴대폰, 유선) 체크 (is_tel())
function checkTelNumber(value){
	value = String(value || '').replace(/[\s-]/g, '');
	return /^(01[016789]|02|0[3-9][0-9])[1-9][0-9]{6,7}$/.test(value);
}

//휴대폰 체크
function checkPhoneNumber(value) {
	value = String(value || '').replace(/[\s-]/g, '');
	return /^01[016789][0-9]{7,8}$/.test(value);
}

//이메일 체크
function checkEmail(value){
	value = String(value || '').trim();
	// ASCII
	if (/[^\x00-\x7F]/.test(value)) return false;

	// 기본 이메일 형식
	if (!/^[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/.test(value)) {
		return false;
	}

	// 연속 점
	if (value.indexOf('..') !== -1) return false;
	return true;
}

//특수문자 체크
function hasSpecialChar(value){
	return /[`~!@#$%^&*|\\'"\/?:;]/.test(value);
}

//한글 체크
function hasKorean(str){
	return /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(str);
}

//파일 체크
function checkFileExt(inputSelector, isRequired, msg){
	const $input = $(inputSelector);
	const input = $input[0];

	if(input.files.length === 0){
		if(isRequired){
			alert(msg || '파일을 선택해주세요.');
			$input.focus();
			return false;
		}
		return true;
	}

	const allowExt = $.map(($input.attr('accept') || '').split(','), function(item){
		return $.trim(item).replace(/^\./, '').toLowerCase();
	}).filter(function(item){
		return item !== '';
	});

	if(allowExt.length === 0){
		return true;
	}

	const file = input.files[0];
	const fileName = file.name.toLowerCase();
	const dotIdx = fileName.lastIndexOf('.');
	const ext = dotIdx > -1 ? fileName.substring(dotIdx + 1) : '';

	if($.inArray(ext, allowExt) === -1){
		alert('허용되지 않은 파일 형식입니다.');
		$input.val('');
		setUploadFileName(input);
		return false;
	}

	return true;
}

function setUploadFileName(input){
	let fileName = '';

	if(input.files.length > 0){
		fileName = input.files[0].name;
	}

	$(input).parent().find('p').text(fileName);
}

function setCookie(name, value, expiredays) {
	const today = new Date();
	today.setDate(today.getDate() + expiredays);
	document.cookie =
		name + "=" +
		encodeURIComponent(value) +
		"; path=/; expires=" + today.toUTCString() + ";";
}

function getCookie(name) {
	const nameEQ = name + "=";
	const ca = document.cookie.split(";");
	for (let i = 0; i < ca.length; i++) {
		const c = ca[i].trim();
		if (c.indexOf(nameEQ) === 0) {
			return decodeURIComponent(c.substring(nameEQ.length));
		}
	}
	return "";
}

// --------- < 가로 스크롤 발생 표시 > ---------
const updateHorzScrollClass = ($scrollEl, $classTarget, className = 'mnuScroll') => {
  if (!$scrollEl.length || !$classTarget.length) return;

  const scrollEl = $scrollEl[0];

  $classTarget.toggleClass(
    className,
    scrollEl.scrollWidth > scrollEl.clientWidth
  );
};

// --------- < 인디케이터 위치 조정 > ---------
const moveIndicator = ($menu, $target) => {
  const $indicator = $menu.find('.lst--indi');

  if (!$indicator.length || !$target.length) return;

  $indicator.css({
    display: 'block',
    left: $target[0].offsetLeft,
    width: $target.outerWidth()
  });
};

// --------- < 활성 메뉴 가운데 정렬 > ---------
const centerActiveItem = ($scrollEl, $target, $animate = false) => {
  if (!$scrollEl.length || !$target.length) return;

  const scrollEl = $scrollEl[0];

  // 메뉴가 스크롤 영역보다 작거나 같으면 가운데 이동하지 않음
  if (scrollEl.scrollWidth <= scrollEl.clientWidth) {
    return;
  }

  const scrollLeft =
    $target[0].offsetLeft -
    ($scrollEl.outerWidth() / 2) +
    ($target.outerWidth() / 2);

  if ($animate) {
    $scrollEl.stop().animate({
      scrollLeft
    }, 200);
  } else {
    $scrollEl.scrollLeft(scrollLeft);
  }
};

// --------- < 인디케이터 + 가운데 정렬 실행 > ---------
const updateIndicatorMenu = (menuSelector, scrollSelector, animate = false) => {
  $(menuSelector).each(function () {
    const $menu = $(this);
    const $scroll = $menu.closest(scrollSelector);

    let $active = $menu.find('.lstActive').closest('.lst--amt');

    if (!$active.length) {
      $active = $menu.find('.lst--amt').first();
    }

    if (!$active.length) return;

    moveIndicator($menu, $active);
    centerActiveItem($scroll, $active, animate);
  });
};
// -----------------------------------------------------------

// --------- < 셀렉트 박스 > ---------
function initCustomSelectBoxes(selector = '.custom-select') {
	const boxes = document.querySelectorAll(selector);

	function checkScroll(optWrap) {
    if (!optWrap) return;

    // scrollHeight(실제 콘텐츠 전체 높이) > clientHeight(눈에 보이는 308px 높이)
    // 1px 오차 방지를 위해 차이가 1px 초과일 때 스크롤로 판단
    const hasScroll = optWrap.scrollHeight - optWrap.clientHeight > 1;

    optWrap.classList.toggle('liSel__optWrap--scroll', hasScroll);
  }

  function closeAll(e) {
    let nowClick = null;
    if (e && e.target instanceof Element) {
      nowClick = e.target.closest('.selBox');
    }
    document.querySelectorAll('.selBox').forEach(box => {
      if (box !== nowClick) {
        box.classList.remove('active');
        const opt = box.querySelector('.liSel__opt');
        if (opt) {
          opt.style.display = 'none';
        }
      }
    });
  }

  boxes.forEach(box => {
    const btn = box.querySelector('.liSel__btn');
    const label = btn.querySelector('p');
    const list = box.querySelector('.liSel__opt');
		const optWrap = box.querySelector('.liSel__optWrap');
    const hidden = box.querySelector('.liSel__kyfld');
    const options = box.querySelectorAll('.liSel__optLi');
    const parent = box.closest('.selBox');

    btn.addEventListener('click', e => {
      // 버튼 내부에 a 태그를 클릭한 경우 셀렉트 토글 무시
      const isLinkClicked = e.target.closest('a');
      if (isLinkClicked) return;

      e.preventDefault();
      e.stopPropagation();

      const isActive = parent.classList.contains('active');
      if (!isActive) {
        parent.classList.add('active');
        list.style.display = 'block';

				// display: block 직후 렌더링이 완료된 다음 프레임에 계산
				requestAnimationFrame(() => {
          checkScroll(optWrap);
        });
      } else {
        parent.classList.remove('active');
        list.style.display = 'none';
      }

      closeAll(e);
    });

    options.forEach(opt => {
      opt.addEventListener('click', e => {
        // 옵션 내부에 링크가 포함되어 있다면 셀렉트 동작 무시
        const link = e.target.closest('a.linkItem');
        if (link) return;

        // 일반 셀렉트 항목 처리
        label.innerHTML = opt.textContent;
				label.classList.remove('liSel__btn--gray');
        hidden.value = opt.dataset.value;
        // 네이티브 select처럼 change 이벤트 발생
        hidden.dispatchEvent(new Event('change', { bubbles: true }));
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        parent.classList.remove('active');
        list.style.display = 'none';
      });
    });


		window.addEventListener('resize', () => {
      if (parent.classList.contains('active')) {
        checkScroll(list);
      }
    });
  });

  document.addEventListener('click', closeAll);
}

document.addEventListener('DOMContentLoaded', () => {
  initCustomSelectBoxes();
});

$(document).on('change', '[data-auto-submit] .liSel__kyfld', function(){
	this.form.submit();
});
