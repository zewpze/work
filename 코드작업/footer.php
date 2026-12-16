
<?php if (!defined('BASEPATH')) exit('No direct script access allowed'); ?>

<!-- 메인 영역 끝 -->
</main>


<footer>
	<div class="comWrap comWrap--1280">

		<div class="ftContTop">
			<div class="ftContTop__logo">
				<img src="/assets/_img/footer/v26y/footerlogo<?=config_item('site_cam')?>.svg" alt="푸터로고">
			</div>

			<ul class="ftContTop__util" style="display:flex;">
				<li class="ftContTop__utilLi"><a href="/member/terms">이용약관</a></li>
				<li class="ftContTop__utilLi"><a href="/member/privacy">개인정보처리방침</a></li>
				<li class="ftContTop__utilLi"><a href="/green/ptnrOffer">제휴제안</a></li>
				<li class="ftContTop__utilLi"><a href="/green/reportError">오류신고</a></li>
			</ul>
		</div>

		<div class="ftContMid">
			<?php
			$copyItems = explode("\n", strip_tags(str_replace('</li>', "\n", config_item('cam_copyright'))));
			$copyItems = array_filter(array_map('trim', $copyItems), 'strlen');
			$copyLast = array_pop($copyItems);
			?>
			<div class="ftContMid__txt ftContMid__txt--incIfo">
				<p class="incIfo__items incIfo__items--bar">
					<?php foreach ($copyItems as $item) {?>
						<span><?=$item?></span>
					<?php }?>
				</p>
				<p class="incIfo__items">
					<span><?=$copyLast?></span>
					<span><button type="button" onClick="campusPrice();"  class="campusPrice">교습과정 및 비용</button></span>
				</p>
			</div>
			<p class="ftContMid__txt incIfo__items incIfo__items--bar">
				<span>대표번호 : <a href="tel:<?=config_item('cam_tel')?>" class="ftContMid__txt--blue" title="대표번호"><?=get_tel_replace(config_item('cam_tel'))?></a></span>
				<span>운영시간 : 평일 09:00~22:30, 토요일 09:00~18:30</span>
			</p>
			<p class="ftContMid__txt">© GIT Academy Inc. All Rights Reserved.</p>
		</div>


		<div class="ftContBott">
			<div class="ftContBott__sns">
				<?php // 수원 블로그 별도 처리
				$blogLink = config_item('board_cam') == "9" ? 'greenartsw' : 'gitacademy01';?>
				<a href="http://blog.naver.com/<?=$blogLink?>" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" class="ftContBott__snsLst">
					<figure><img src="/assets/_img/footer/sns/sns_blog.svg" alt="그린컴퓨터아카데미 블로그 바로가기"></figure>
				</a>
				<a href="https://instagram.com/greenart_official?igshid=YmMyMTA2M2Y=" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" class="ftContBott__snsLst">
					<figure><img src="/assets/_img/footer/sns/sns_insta.svg" alt="그린컴퓨터아카데미 인스타그램 바로가기"></figure>
				</a>
				<a href="https://www.youtube.com/channel/UCSInYflXkRs4hWAb4s6qpfA" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" class="ftContBott__snsLst">
					<figure><img src="/assets/_img/footer/sns/sns_ytb.svg" alt="그린컴퓨터아카데미 유튜브 바로가기"></figure>
				</a>
				<a href="https://www.facebook.com/greenartofficial/" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" class="ftContBott__snsLst">
					<figure><img src="/assets/_img/footer/sns/sns_face.svg" alt="그린컴퓨터아카데미 페이스북 바로가기"></figure>
				</a>
				<a href="http://tv.naver.com/greenart" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" class="ftContBott__snsLst">
					<figure><img src="/assets/_img/footer/sns/sns_naverTV.svg" alt="그린컴퓨터아카데미 네이버 티비 바로가기"></figure>
				</a>
			</div>
			<div class="ftContBott__fam">
				<div class="selBox selBox--fam">
					<div class="liSel custom-select">
						<button type="button" class="liSel__btn">
							<p>패밀리 사이트</p>
							<span class="liSel__btn--arrow"><img src="/assets/_img/com/arrow_liSel.svg" alt="" aria-hidden="true"></span>
						</button>
						<div class="liSel__opt" style="display: none;">
							<div class="liSel__optWrap">
								<a href="https://hrdgn.greenart.co.kr/" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" class="liSel__optLi">그린온라인캠프</a>
								<a href="https://hrdit.greenart.co.kr/" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" class="liSel__optLi">원격평생교육원</a>
								<a href="https://bskdp.greenart.co.kr/" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" class="liSel__optLi">K-하이테크 플랫폼</a>
							</div>
						</div>
						<!-- <label for="cam_fam" class="sr-only">패밀리 사이트</label>
						<input type="hidden" class="liSel__kyfld" id="cam_fam" name="cam_fam"> -->
					</div>
				</div>
			</div>
		</div>
	</div>
</footer>
<div class="modal comModal1 comModal1--mxw1080" id="campusPrice"></div>
<div class="modal comModal1 comModal1--mxw1080" id="termsDtlPop"></div>
<div class="modal comModal1 comModal1--mxw1080" id="privacyDtlPop"></div>
<!-- target="_blank" 링크의 aria-describedby 공용 안내문 -->
<span id="newWinDesc" hidden>새 창</span>


<script>
	function campusPrice(){
		$.ajax({
			method: "POST",
			dataType: "html",
			url: "/green/ajax_campusPrice?branch=<?= config_item('site_cam') ?>", // 오픈 시 삭제: ?branch= 파라미터
			data: {
				[csrfName]: csrfHash
			},
			success: function(res){
				if (res === '') {
					alert("정보가 없습니다.");
					return;
				}
				$('#campusPrice').html(res).modal({
					fadeDelay: 0.5,
				});
			},
			error: function(xhr, status, err){
				console.error(xhr.status, xhr.res, err);
				alert("정보를 불러오지 못했습니다.");
			}
		})
	}

	function privacyDtlPop(){
		$.ajax({
			method: "POST",
			dataType: "html",
			url: "/member/privacy",
			data: {[csrfName]: csrfHash},
			success: function(res){
				if (res === '') {
					alert("정보가 없습니다.");
					return;
				}
				$('#privacyDtlPop').html(res).modal({
					fadeDelay: 0.5,
				});
			},
			error: function(xhr, status, err){
				console.error(xhr.status, xhr.res, err);
				alert("정보를 불러오지 못했습니다.");
			}
		})
	}

	function termsDtlPop(){
		$.ajax({
			method: "POST",
			dataType: "html",
			url: "/member/terms",
			data: {[csrfName]: csrfHash},
			success: function(res){
				if (res === '') {
					alert("정보가 없습니다.");
					return;
        }
				$('#termsDtlPop').html(res).modal({
					fadeDelay: 0.5,
				});
			},
			error: function(xhr, status, err){
				console.error(xhr.status, xhr.res, err);
				alert("정보를 불러오지 못했습니다.");
			}
		})
	}
</script>
