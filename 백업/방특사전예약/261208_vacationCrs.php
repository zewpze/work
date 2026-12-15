<?php defined('BASEPATH') OR exit('No direct script access allowed'); ?>
<section class="vacaCrsSec">
  <div class="comWrap comWrap--1280">
    <h1 class="comTitHead-tp1-lgTit">방학특강 사전예약</h1>
		<form action="" class="srchFiltWrap">
			<div class="selBox selBox-tp1" data-auto-submit>
				<?= selectBox_campusList(['type' => 'list', 'value' => $cam_idx, 'only' => campus_config('vacation')]) ?>
			</div>
			<div class="srchBoxWrap srchBoxWrap-tp1">
				<div class="srchBox srchBox-tp1">
					<span class="srchBox__img"><img src="/assets/_img/com/searchIcon.svg" alt="" aria-hidden="true"></span>
					<input type="search" name="keyword" id="keyword" class="srchBox__ipt" value="<?= html_escape($keyword) ?>" placeholder="검색어를 입력해 보세요">
				</div>
        <button type="submit" class="srchBox__btn">검색</button>
        <a href="/curriculum/vacationCrs" class="srchFiltWrap__reset">초기화</a>
      </div>
    </form>
  </div>
  <div class="comSbBnr-tp1 comWrap comWrap--1280">
		<div class="comSbBnr-tp1__bg">
			<img src="/assets/_img/vacationCrs/2026_winter_bnr.png" alt="방학특강 배너 이미지">
		</div>
	</div>
  <div class="comWrap comWrap--1280">
		<?= build_tabList(['value' => $schCode, 'param' => 'schCode', 'baseParams' => $view['tabParam']], $view['category']) ?>
		<div class="vacaCrsSec__cont">
			<?php if (!empty($view['list'])) { ?>
				<div class="ctTable ctTable-tp1 ctTable__topHead ctTable__topHead--col3">
					<div class="ctTableRow">
						<div class="ctTableRow__th">카테고리</div>
						<div class="ctTableRow__th">과정명</div>
						<div class="ctTableRow__th">사전예약</div>
					</div>

					<?php foreach ($view['list'] as $sIdx => $lt) { ?>
						<div class="ctTableRow">
							<div class="ctTableRow__td">
								<p class="ctTableRow__txt wsPreWrap"><?= $lt['S_SUBNAME'] ?></p>
							</div>
							<div class="ctTableRow__td">
								<p class="ctTableRow__txt txt_l ellipsisLine1"><?= html_escape($lt['S_TITLE']) ?></p>
							</div>
							<div class="ctTableRow__td">
								<div class="vacaCrsSec__btnGrp">
									<a href="/servicecenter/tuition_fee?vaca_idx=<?= $sIdx ?>" class="vacaCrsSec__btnSm">수강료 조회</a>
									<a href="/servicecenter/online_consultation?vaca_idx=<?= $sIdx ?>" class="vacaCrsSec__btnSm">수강문의</a>
								</div>
							</div>
							<div class="ctTableRow__td">
								<div class="vacaCrsSec__tblWrap">
									<table class="vacaCrsSec__tbl">
										<colgroup>
											<col style="width: 25.78%;">
											<col style="width: 15.62%;">
											<col style="width: 19.53%;">
											<col style="width: 27.97%;">
											<col style="width: 6.41%;">
										</colgroup>
										<thead>
											<tr>
												<th>교육기간</th>
												<th>강의요일</th>
												<th>강의시간</th>
												<th>인원</th>
												<th></th>
											</tr>
										</thead>
										<tbody>
											<?php foreach ($lt['time'] as $tm) { ?>
												<tr>
													<td><div class="vacaCrsSec__tbl--flex"><span><?= date('Y.m.d', strtotime($tm['J_SDATE'])) ?></span><span>&nbsp;~&nbsp;<?= date('Y.m.d', strtotime($tm['J_EDATE'])) ?></span></div></td>
													<td><?= $tm['J_WEEK'] ?></td>
													<td><?= $tm['T_STIME'] ?> ~ <?= $tm['T_ETIME'] ?></td>
													<td><?= $tm['APPLY_CNT'] ?>/<?= $tm['T_TOTAL'] ?>명</td>
													<td><button type="button" class="vacaCrsSec__btnBig preReservBtn" data-t-idx="<?= $tm['T_IDX'] ?>">회차선택</button></td>
												</tr>
											<?php } ?>
										</tbody>
									</table>
								</div>
							</div>
						</div>
					<?php } ?>
				</div>
			<?php } else { ?>
				<?= build_noData() ?>
			<?php } ?>
		</div>
		<div class="pagination"><?= element('pagination', $view) ?></div>
  </div>
</section>

<div id="modal_preReserv" class="modal comModal1 comModal1--mxw1080 preReservPop">
  <div class="preReservPop__cont">
    <div class="preReservPop__top">
      <h2 class="preReservPop__tit">방학특강 사전예약</h2>
      <div class="preReservPop__statusGrp">
				<p class="preReservPop__status" id="preReservStatus"></p>
				<p class="preReservPop__count"><span>모집인원</span><span id="preReservCount"></span></p>
      </div>
    </div>
    <div class="preReservPop__bott">
      <div class="preReservPop__dtlGrpWrap">
        <div class="preReservPop__dtlGrp">
					<div class="preReservPop__dtlWrap">
						<p class="preReservPop__dtlTit">지점</p>
						<p class="preReservPop__dtlTxt" id="preReservCampus"></p>
					</div>
					<div class="preReservPop__dtlWrap">
						<p class="preReservPop__dtlTit">과정명</p>
						<p class="preReservPop__dtlTxt" id="preReservTitle"></p>
					</div>
					<div class="preReservPop__dtlWrap">
						<p class="preReservPop__dtlTit">개강일</p>
						<p class="preReservPop__dtlTxt" id="preReservSdate"></p>
					</div>
					<div class="preReservPop__dtlWrap">
						<p class="preReservPop__dtlTit">종강일</p>
						<p class="preReservPop__dtlTxt" id="preReservEdate"></p>
					</div>
					<div class="preReservPop__dtlWrap">
						<p class="preReservPop__dtlTit">강의요일</p>
						<p class="preReservPop__dtlTxt" id="preReservWeek"></p>
					</div>
					<div class="preReservPop__dtlWrap">
						<p class="preReservPop__dtlTit">강의시간</p>
						<p class="preReservPop__dtlTxt" id="preReservTime"></p>
					</div>
					<div class="preReservPop__dtlWrap" id="preReservInfoWrap">
						<p class="preReservPop__dtlTit">과정정보</p>
						<p class="preReservPop__dtlTxt" id="preReservInfo"></p>
					</div>
        </div>
      </div>

			<?php $attributes = ['id' => 'preReservFrm', 'class' => 'preReservPop__wrtGrp', 'method' => 'post'];
			echo form_open('/curriculum/ajax_vacationReserve', $attributes); ?>
				<input type="hidden" name="t_idx" id="t_idx" value="">
				<div class="preReservPop__wrtWrap">
					<label for="q_name" class="preReservPop__wrtTit">이름</label>
					<input type="text" name="q_name" id="q_name"
						data-label="이름" data-direct data-rule="name" data-minlength="2" maxlength="10" autocomplete="name" placeholder="이름을 입력해 주세요.">
				</div>
				<div class="preReservPop__wrtWrap">
					<label for="q_phone" class="preReservPop__wrtTit">전화번호</label>
					<input type="tel" name="q_phone" id="q_phone" class="num_only"
						data-label="전화번호" data-direct data-minlength="10" maxlength="11" autocomplete="tel" placeholder="전화번호를 입력해 주세요.">
				</div>
				<div class="preReservPop__wrtWrap">
					<label for="q_content" class="preReservPop__wrtTit">문의 내용</label>
					<div class="preReservPop__frmWrtBox" id="preReservContentBox">
						<textarea name="q_content" id="q_content" class="preReservPop__frmWrt" rows="10"
							data-label="문의 내용" data-direct="#preReservContentBox" placeholder="궁금하신 내용 혹은 특이사항이 있다면 작성해 주세요."></textarea>
					</div>
				</div>
				<div class="preReservPop__wrtWrap">
					<h3 class="preReservPop__wrtTit">약관 동의</h3>
					<div class="preReservPop__agrGrp">
						<div class="preReservPop__agrTop">
							<label for="agree" class="preReservPop__agrLabel">개인정보 수집 이용 동의 <span>(필수)</span></label>
							<input type="checkbox" name="agree" id="agree" class="preReservPop__cheinp" value="Y">
							<label for="agree" class="preReservPop__agrLabel"></label>
							<button type="button" class="preReserv_agrDtl_open">내용보기</button>
						</div>
						<p class="preReservPop__agrCont">㈜지아이티아카데미는 개인정보취급방침을 준수합니다.</p>
					</div>
				</div>
				<button type="submit" class="preReservPop__apply">사전예약</button>
			</form>
    </div>
  </div>

  <div id="preReserv_agrDtl" style="display:none;">
    <div class="preReserv_agrDtl__cont">
      <p class="preReserv_agrDtl__txt">
        ㈜지아이티아카데미는 온라인 상담을 위해 아래와 같이 개인정보를
        수집하고 있습니다.<br>회원은 개인정보 수집 동의를 거부할 수 있으며,<br>
        동의 거부 시 온라인 상담 이용이 제한될 수 있습니다.<br>
        그 밖의 사항은 <span>개인정보처리방침</span>을 준수합니다.
      </p>
      <p class="preReserv_agrDtl__txt">
        수집 항목 : [필수] 이름, 전화번호<br>
        수집 및 이용 목적 : 본인확인 및 고객 상담<br>
        보유 및 이용기간 : 모든 검토가 완료된 후 3년간 이용자 조회를 위해 보관하며,<br>
        <span>이 후 해당정보는 지체없이 파기됩니다.</span>
      </p>
      <button type="button" class="preReserv_agrDtl_close"></button>
    </div>
  </div>
</div>


<script>
	$(document).on('click', '[data-t-idx]', function () {
		const tIdx = $(this).data('t-idx');
		$.ajax({
			method: 'POST',
			dataType: 'json',
			url: '/curriculum/ajax_vacationTime',
			data: {
				t_idx: tIdx,
				[csrfName]: csrfHash
			},
			success: function (res) {
				if (res.ok) {
					$('#t_idx').val(tIdx);
					$('#preReservStatus').text(res.status);
					$('#preReservCount').text(res.count);
					$('#preReservCampus').text(res.campus);
					$('#preReservTitle').text(res.title);
					$('#preReservSdate').text(res.sdate);
					$('#preReservEdate').text(res.edate);
					$('#preReservWeek').text(res.week);
					$('#preReservTime').text(res.time);
					$('#preReservInfo').html(res.info);
					$('#preReservInfoWrap').toggle($('#preReservInfo').text().trim().length > 1);
					$('#modal_preReserv').modal({
						clickClose: true,
						showClose: true
					});
				} else {
					alert(res.msg);
				}
			},
			error: function (xhr) {
				console.error('에러 발생:', xhr.status);
				alert('오류가 발생했습니다.');
			}
		});
	});

	$('#modal_preReserv').on($.modal.AFTER_CLOSE, function () {
		$('#preReserv_agrDtl').hide();
	});

	// 사전예약 신청
	$('#preReservFrm').on('submit', function (e) {
		e.preventDefault();

		let valid = true;

		$(this).find('[data-label]').each(function () {
			const $el = $(this);
			const label = $el.data('label');
			const min = $el.data('minlength') || 0;
			const val = $el.val().trim();

			if (!val) {
				alert(label + '을(를) 입력해 주세요.');
				$el.focus();
				valid = false;
				return false;
			}
			if ($el.is('#q_name') && !checkName(val)) {
				alert('이름은 한글 또는 영문만 입력해 주세요.');
				$el.focus();
				valid = false;
				return false;
			}
			if (min && val.length < min) {
				alert(label + '을(를) ' + min + '글자 이상 입력해 주세요.');
				$el.focus();
				valid = false;
				return false;
			}
			if ($el.attr('type') === 'tel' && !checkTelNumber(val)) {
				alert('전화번호를 형식에 맞게 입력해 주세요.');
				$el.focus();
				valid = false;
				return false;
			}
		});

		if (valid && !$('#agree').is(':checked')) {
			alert('개인정보 수집 이용에 동의해 주세요.');
			$('#agree').focus();
			valid = false;
		}
		if (valid && !confirm('사전예약 하시겠습니까?')) {
			valid = false;
		}
		if (valid) {
			valid = preventDoubleSubmit(this);
		}

		if (valid) {
			const $form = $(this);
			$.ajax({
				url: $(this).attr('action'),
				type: $(this).attr('method'),
				dataType: 'json',
				data: $(this).serialize(),
				success: function (res) {
					if (res.ok) {
						alert('예약 완료되었습니다. 예약하신 지점으로 꼭 전화 부탁드립니다.');
						location.href = res.url;
					} else {
						alert(res.msg);
						$form.removeData('submitting');
					}
				},
				error: function (xhr) {
					console.error('에러 발생:', xhr.status);
					alert('등록에 실패했습니다. 잠시 후 다시 시도해 주세요.');
					$form.removeData('submitting');
				}
			});
		}
	});

  $(document).on('click', '.preReserv_agrDtl_open', function (e) {
    e.preventDefault();
    $('#preReserv_agrDtl').show().addClass('active');
  });

  $(document).on('click', '.preReserv_agrDtl_close', function (e) {
    e.preventDefault();
    $('#preReserv_agrDtl').hide()
  });
</script>
