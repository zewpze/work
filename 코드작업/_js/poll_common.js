/**
 * 설문
 */


$(".etcChk").on("click",function(){
	const $etcInput = $(this).siblings("input[type='text']");
	$etcInput.val("");
	if($(this).is(":checked")){
		$etcInput.prop("disabled", false).focus();
	}else{
		$etcInput.prop("disabled", true);
	}
})

// 셀렉트/입력형 필수값
function survRequireVal(selector, msg, focusSelector){
	if (!$(selector).val()) {
		alert(msg);
		$(focusSelector || selector).focus();
		return false;
	}
	return true;
}

// 이름 형식
function survRequireName(selector){
	const val = $(selector).val().trim();
	if (val.length < 2) {
		alert('이름을 2글자 이상 입력해 주세요.');
		$(selector).focus();
		return false;
	}
	if (!checkName(val)) {
		alert('이름은 한글 또는 영문만 입력해 주세요.');
		$(selector).focus();
		return false;
	}
	return true;
}

// 라디오/체크박스 그룹 필수값
function survRequireChecked(selector, msg, focusTarget){
	if ($(selector + ':checked').length === 0) {
		alert(msg);
		$(focusTarget || selector).first().focus();
		return false;
	}
	return true;
}

// 익명
function bindAnonymousToggle(btnSelector, fieldsSelector, groupSelector){
	$(btnSelector).on('click', function(){
		const $fields = $(fieldsSelector);
		const toDisabled = !$fields.prop('disabled');

		$fields.prop('disabled', toDisabled).toggleClass('status_disabled', toDisabled);
		$fields.filter(':checkbox').prop('checked', false);
		$fields.filter('input[type="text"]').val('');

		if(groupSelector){
			$(groupSelector).toggle(!toDisabled);
		}
	});
}

// 기타 입력 시 자동 선택
function bindEtcTextClick(selector){
	$(selector).on('click', function(){
		const $checkbox = $(this).closest('label').find('input[type="checkbox"], input[type="radio"]').first();

		if(!$checkbox.is(':checked') && !$checkbox.is(':disabled')){
			$checkbox.prop('checked', true).trigger('change');
		}
		$(this).prop('readonly', false);
	});
}

// 주소(시/도 · 시/군/구) liSel 커스텀 셀렉트 - get_region_list() 사용
// li 목록을 통째로 교체 (items: 명칭 배열)
function renderAddrOptions($box, items){
	const $optWrap = $box.find('.liSel__optWrap');
	$optWrap.empty();
	items.forEach(function(item){
		$('<li>', { class: 'liSel__optLi', 'data-value': item, text: item })
			.appendTo($optWrap);
	});
	$box.find('.liSel__kyfld').val('');
	$box.find('.liSel__btn p').text($box.data('placeholder'));
}

// li 선택 처리 (initCustomSelectBoxes와 동일하게 라벨/hidden값/선택상태/닫기 반영)
function selectAddrOption($box, $opt){
	$box.find('.liSel__btn p').text($opt.text()).removeClass('liSel__btn--gray');
	$box.find('.liSel__kyfld').val($opt.data('value'));
	$box.find('.liSel__optLi').removeClass('selected');
	$opt.addClass('selected');
	$box.removeClass('active');
	$box.find('.liSel__opt').hide();
}

// 목록이 아직 없을 땐 눌러도 빈 드롭다운이 뜨지 않도록 버튼 자체를 막아둠
function lockAddrBox($box, locked){
	$box.find('.liSel__btn').prop('disabled', locked).toggleClass('status_disabled', locked);
}

// 시/도(addr1Selector) 선택에 따라 시/군/구(addr2Selector) 목록을 바꾸는 캐스케이딩 select 초기화
// addr1Selector/addr2Selector: 각 liSel 박스(.selBox--addr)를 감싼 wrapping div의 id 셀렉터
// regionList: { 시/도: [시/군/구, ...] } (get_region_list())
function initAddrCascade(addr1Selector, addr2Selector, regionList){
	const $addr1Box = $(addr1Selector);
	const $addr2Box = $(addr2Selector);
	$addr1Box.data('placeholder', $addr1Box.find('.liSel__btn p').text());
	$addr2Box.data('placeholder', $addr2Box.find('.liSel__btn p').text());
	lockAddrBox($addr2Box, true);

	renderAddrOptions($addr1Box, Object.keys(regionList));

	// addr1/addr2는 동적으로 li를 새로 그려 넣기 때문에, 공용 initCustomSelectBoxes(스냅샷 방식)로는
	// 새로 추가된 li까지 못 잡아서 이 두 박스에 한해서만 클릭을 위임 방식으로 직접 처리
	$(document).on('click', addr1Selector + ' .liSel__optLi', function(){
		selectAddrOption($addr1Box, $(this));

		const items = regionList[$(this).text()] || [];
		renderAddrOptions($addr2Box, items);
		lockAddrBox($addr2Box, items.length === 0);
	});

	$(document).on('click', addr2Selector + ' .liSel__optLi', function(){
		selectAddrOption($addr2Box, $(this));
	});
}
