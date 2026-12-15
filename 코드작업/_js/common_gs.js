
//파일 미리보기 OR 다운로드 구분
$(document).on('click', 'a.fileLink', function(e){
	e.preventDefault();

	const type = $(this).data('type');
	const idx = $(this).data('idx');

	$.ajax({
		url: "/etc/fileCheck",
		method: "post",
		dataType: "json",
		data: {
			type: type,
			idx: idx,
			[csrfName]: csrfHash
		},
		success: function (res) {
			if (!res || !res.ok) {
				if(res.type === 'login_required'){
					alert(res.msg || '로그인이 필요합니다.');
					location.href = '/member/login';
					return;
				}

				alert(res.msg || '파일 확인에 실패했습니다.');
				return;
			}

			if (res.is_image) {
				openImagePreview(res.pre_link);
			} else {
				location.href = res.pre_link;
			}
		},
		error: function () {
			alert('오류가 발생했습니다.');
		}
	});
});

//이미지 preview
function openImagePreview(src){
	if (!src) return;
	const img = new Image();

	img.onload = function() {
		if ($("#previewPop").length === 0) {
			$("body").append('<div id="previewPop" class="modal"></div>');
		}

		$("#previewPop")
			.css({ "cssText": "padding: 20px !important;"})
			.empty()
			.append(img)
			.modal({
				clickClose: true,
				showClose: true
			});
	};

	img.onerror = function() {
		alert('이미지를 불러올 수 없습니다.');
	};

	img.src = src;
}

//파일 UPLOAD
function checkFileSize(files, element){
	const limitMb = element.id === 'cmtFile1' ? 10 : 200;
	const currentLimit = limitMb * 1024 * 1024;

	for(let i = 0; i < files.length; i++){
		const f = files[i];

		if(f.size > currentLimit){
			alert(
				'파일 용량 초과\n\n' +
				f.name + ' : ' + (f.size / 1024 / 1024).toFixed(1) + 'MB\n' +
				'개별 파일은 최대 ' + limitMb + 'MB까지 업로드 가능합니다.'
			);
			return false;
		}
	}

	return true;
}

// 기존 선택 파일 + 새 선택 파일 누적
function combineFiles(input){
	const newFiles = input.files;
	const dt = new DataTransfer();
	const storage = $(input).data('fileStorage') || [];

	for(let i = 0; i < newFiles.length; i++){
		const isDuplicate = storage.some(function(f){
			return f.name === newFiles[i].name
				&& f.size === newFiles[i].size
				&& f.lastModified === newFiles[i].lastModified;
		});

		if(!isDuplicate){
			storage.push(newFiles[i]);
		}
	}

	storage.forEach(function(file){
		dt.items.add(file);
	});

	input.files = dt.files;
	$(input).data('fileStorage', storage);

	renderNewFiles(input);
}

// 신규 파일 목록 렌더링
function renderNewFiles(input){
	const $wrap = $(input).closest('.uploadFileWrap');
	let $grp = $wrap.find('.uploadFile__aTagGrp');

	if($grp.length === 0){
		$grp = $('<div class="uploadFile__aTagGrp"></div>');
		$wrap.append($grp);
	}

	const files = input.files;
	let html = '';

	for(let i = 0; i < files.length; i++){
		html += '<div class="uploadFile__aTag is_new" id="uploadFile_new_' + i + '">';
		html += '  <a href="javascript:void(0)" class="aTag--gray">' + $('<div>').text(files[i].name).html() + '</a>';
		html += '  <button type="button" class="fileDel delBtn_new" data-file_idx="' + i + '" aria-label="파일 삭제">';
		html += '    <img src="../_img/greenStudy/com/popClose.svg" alt="" aria-hidden="true">';
		html += '  </button>';
		html += '</div>';
	}

	$grp.find('.uploadFile__aTag.is_new').remove();
	$grp.append(html);
}

// 파일 확장자 체크 + 허용 파일만 남김
function checkFileExt(inputSelector){
	const $input = $(inputSelector);
	const input = $input[0];

	if(input.files.length === 0){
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

	const dt = new DataTransfer();
	const invalidFiles = [];

	for(let i = 0; i < input.files.length; i++){
		const file = input.files[i];
		const fileName = file.name.toLowerCase();
		const dotIdx = fileName.lastIndexOf('.');
		const ext = dotIdx > -1 ? fileName.substring(dotIdx + 1) : '';

		if($.inArray(ext, allowExt) === -1){
			invalidFiles.push(file.name);
		}else{
			dt.items.add(file);
		}
	}

	if(invalidFiles.length > 0){
		alert('허용되지 않은 파일 형식입니다.\n\n' + invalidFiles.join('\n'));
		input.files = dt.files;
	}

	return input.files.length > 0;
}

$(document).on('change', '#file1, #cmtFile1', function(){
	if(this.files.length === 0){
		return;
	}

	if(!checkFileSize(this.files, this)){
		$(this).val('');
		return;
	}

	if(!checkFileExt(this)){
		$(this).val('');
		renderNewFiles(this);
		return;
	}

	combineFiles(this);
});

$(document).on("click", ".fileDel.delBtn_old", function(){
	const $this = $(this);
	const delIdx = $(this).data('del_idx');
	const $parentForm = $this.closest('form');

	if(delIdx){
		$('<input>', { type:'hidden', name:'del_old_file[]', value:delIdx }).appendTo($parentForm);
	}
	$('#uploadFile_'+delIdx).remove();
});

$(document).on('click', '.fileDel.delBtn_new', function(){
	const $this = $(this);
	const removeIdx = $this.data('file_idx');
	const $fileInput = $this.closest('.uploadFileWrap').find('input[type="file"]');
	const input = $fileInput[0];

	if(!input){
		return;
	}

	const storage = $(input).data('fileStorage') || [];
	storage.splice(removeIdx, 1);

	const dt = new DataTransfer();

	storage.forEach(function(file){
		dt.items.add(file);
	});

	input.files = dt.files;
	$(input).data('fileStorage', storage);

	renderNewFiles(input);
});

//숫자만
$(document).on('input', '.num_only', function(){
	this.value = this.value.replace(/\D/g, '');
});

//전체체크
$(document).on('change', '.choiceAll', function(){
	const target = $(this).data('target');
	$('input[name^="' + target + '"]').prop('checked', this.checked);
});

$(document).on('change', 'input[name^="choiceIds"], input[name^="copyChoiceIds"]', function(){
	const name = $(this).attr('name').replace('[]', '');
	const $items = $('input[name^="' + name + '"]');
	const checkedCount = $items.filter(':checked').length;

	$('.choiceAll[data-target="' + name + '"]').prop('checked', $items.length === checkedCount);
});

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
        hidden.value = opt.dataset.value;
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

$(function() {
	if ($.datepicker) {
		$.datepicker.setDefaults({
				dateFormat: 'yy-mm-dd',
				prevText: '이전달',
				nextText: '다음달',
				monthNames: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
				monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
				dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
				showMonthAfterYear: true,
				yearSuffix: '년',
				changeMonth: true,
				changeYear: true,
				showButtonPanel: true,
				currentText: '오늘',
				closeText: '닫기',
				showOtherMonths: true,
				selectOtherMonths: true
		});
	}
});
