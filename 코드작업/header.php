<?php if (!defined('BASEPATH')) exit('No direct script access allowed'); ?>

<!-- 개발용 임시 메뉴 -->
<style>
  .devMenu{
    position: fixed;
    top: 10px;
    right: 1%;
    z-index: 1000000000;
    width:180px;
  }
  #devMenuLst *{text-align:left;}
  #devMenuLst {
    display: none; /* 기본은 닫힘 */
    margin-top: 5px;
    background-color: #e1ecf5;
    border-radius: 10px; overflow: hidden;
    width: 100%;
  }
  #devMenuLst > li{font-size:14px;}
  #devMenuLst > li:last-child{margin-bottom:unset;}
  #devMenuBtn {
    padding: 14px;
    background-color: #0056a3e3;
    border-radius: 10px;
    color: #ffffff;
    font-weight: 600;
    min-width:141px; width:100%;
    font-size:16px;
  }
  .devSubMenuBtn {
    font-weight: 500;
    padding: 10px 12px;
    background-color: #f8fbff;
    width: 100%;
  }
  .devSubMenu {
    background-color: #f0f4f9;
    display: none; /* 기본은 닫힘 */
    max-height:500px; overflow-y:auto; overflow-x: hidden;
  }
  .devSubMenu::-webkit-scrollbar {width:3px;}
  .devSubMenu > li > a,
  .devSubMenu > li > p{padding:8px 12px 8px 20px; display:block; position:relative; border-bottom: 1px dashed #e3ebf3;}
  #devMenuLst li:first-child .devSubMenuBtn{color: #7200a7; font-weight: 600;}
  .devSubMenu > li > a:after,
  .devSubMenu > li > p:after {
    position: absolute;
    top: 5px;
    left: 3px;
    content: '*';
    color: red;
    font-size: 23px; font-weight:700;
  }
  .devSubMenu > li > a.isDone:after{color:#00b907;}
  .devSubMenu > li > a.isWork:after{color:rgb(255 65 106);}
  .devSubMenu > li > a.allDone:after{color:#0a7eff;}
  .devSubMenu > li > a.leaderCheck:after,
  .devSubMenu > li > p.leaderCheck:after{color:#a500f3;}
  #devMenuLst li:first-child .devSubMenu > li > a.leaderCheck:after,

  #devMenuLst li:first-child .devSubMenu > li > p.leaderCheck:after{color:#c3b8c9;}
  .devSubMenu > li > a:hover,
  .devSubMenu > li > p:hover{font-weight:500;}
  /* .devSubMenu > li:first-child{padding-top:10px;} */
  /* .devSubMenu > li:last-child{margin-bottom:unset; padding-bottom:10px;} */
  .txtInfoBox{
    padding: 6px 12px 2px 12px;
    display: flex;
    flex-direction: column; align-items:flex-start;
    row-gap: 0px;
    border: 2px solid #dbdbdb;
    border-radius: 5px;
    background-color: #fafafa;
    box-shadow: 0px 0px 5px -1px rgb(0 0 0 / 14%);
    position: absolute;
    top: -10px;
    left: -177px;
    width: fit-content;
    white-space: nowrap;
  }
  li:has(.isDone) a,
  li:has(.isWork) a,
  li:has(.allDone) a{position: relative; }
  .isDone,.isWork,.allDone{color: var(--clr_black_mn) !important;}

  .isDone::after,
  .isWork::after,
  .allDone::after{
    content: '*';
    position: absolute; top: -10px; right: -11px;
    font-size: 20px; font-weight: 700;
  }
  .isWork::after{color: rgb(255 65 106);}
  .isDone::after{color: #00b907;}
  .allDone::after{color: #0a7eff;}
  .leaderCheck::after{color: #a500f3;}
    @media (max-width: 767px) {
      .devMenu{display:none;}
    }
@media (min-width: 1300px) {
    #leftMenu > div:has(.isDoneText),
    #leftMenu > div:has(.isWorkText),
    #leftMenu > div:has(.allDoneText){position: relative;}
  }

  .txtInfoBox h5{
    font-weight: 500; color: #161616; font-size: 13px;
    display: flex; align-items: center; margin-top: -5px;
  }
  .isWorkText span:first-child{color: rgb(255 65 106);}
  .isDoneText span:first-child{color: #00b907;}
  .allDoneText span:first-child{color: #0a7eff;}
  .leaderCheckText span:first-child{color: #a500f3;}

  .txtInfoBox h5 span:first-child{ font-size: 23px !important; font-weight: 700; display: block; padding-top: 10px;}

  .txtInfoBox h5 span:nth-of-type(2){font-weight:300; font-size: 13px !important; margin: 0 5px;}
  .tooltip {
    position: absolute; left: 10px; top: 8px;
    font-weight: 700; font-size: 21px; color: #ffe71d;
  }
  .tooltip-text {visibility: hidden; opacity: 0; transition: opacity 0.3s;}
  .tooltip:hover .tooltip-text { visibility: visible; opacity: 1;}
</style>
<script>
  $(document).ready(function(){
  // 메인 메뉴 토글
    $("#devMenuBtn").click(function(){
      $("#devMenuLst").stop(true, true).slideToggle(200); // 애니메이션 중첩 방지 + 부드럽게
    });

    // 서브 메뉴 토글 (아코디언)
    $(document).on("click", ".devSubMenuBtn", function(){
      const $subMenu = $(this).siblings(".devSubMenu");

      if ($subMenu.is(":visible")) {
        $subMenu.stop(true, true).slideUp(200); // 이미 열려 있으면 닫기
      } else {
        $(".devSubMenu").stop(true, true).slideUp(200); // 다른 서브 메뉴 닫기
        $subMenu.stop(true, true).slideDown(200); // 클릭한 메뉴만 열기
      }
    });
  });
</script>
<?php if (dev_ip_check()) { ?>
	<div class="devMenu">
		<button class="tooltip">ⓘ
			<div class="txtInfoBox tooltip-text">
				<h5 class="isWorkText"><span>*</span><span>➜</span>수민 작업 중</h5>
				<h5 class="isDoneText"><span>*</span><span>➜</span>수민 작업 끝</h5>
				<h5 class="allDoneText"><span>*</span><span>➜</span>다희 작업 중</h5>
				<h5 class="leaderCheckText"><span>*</span><span>➜</span>신규 디자인 적용 완</h5>
			</div>
		</button>
		<button type="button" id="devMenuBtn">개발팀 메뉴</button>
		<ul id="devMenuLst">
			<li>
				<button type="button" class="devSubMenuBtn">시안 적용 완료</button>
				<ul class="devSubMenu">
          <li><a href="#" class="leaderCheck">메일_작발신청완료<br>(링크 연결 X)</a></li>
          <li><a href="#" class="leaderCheck">메일_임시비번발급<br>(링크 연결 X)</a></li>
          <li><a href="/customer/sms_agreement" class="leaderCheck">수신거부 등록 요청</a></li>
          <li><a href="/curriculum/vacationCrs" class="leaderCheck">방특 사전예약</a></li><!-- 방특 퀵 → 방특 사용 시에만 노출 -->
          <li><a href="/campus/instIntro" class="leaderCheck">강사 소개</a></li>
          <li><a href="/community/licenseInfo" class="leaderCheck">자격증정보</a></li>
					<li><a href="/servicecenter/frcRecruit" class="leaderCheck">프랜차이즈 안내</a></li>
					<li><a href="/servicecenter/uniCustomEdu" class="leaderCheck">대학 맞춤교육</a></li>
					<li><a href="/servicecenter/corpTrain" class="leaderCheck">기업/단체 교육</a></li>
					<li><a href="/curriculum/supportSystem" class="leaderCheck">제도 안내</a></li>
					<li><a href="/green/whyGreen" class="leaderCheck">왜 그린</a></li>
					<li><a href="/green/greenHistory" class="leaderCheck">기관연혁</a></li>
					<li><a href="/green/grnIntro" class="leaderCheck">기관소개</a></li>
					<li><a href="/campus/instCamp" class="leaderCheck">지점소개</a></li>
					<li><a href="/campus/instLoc" class="leaderCheck">위치안내</a></li>
					<li><a href="/jobcenter/workPres" class="allDone">현장면접·작품발표 list</a></li>
					<li><a href="/jobcenter/workPres_end?idx=156" class="leaderCheck">현장면접·작품발표 end</a></li>
					<li><a href="/community/hrd_review" class="allDone">수강후기(고용) list</a></li>
					<li><a href="/community/stuReview" class="allDone">수강후기(일반) list</a></li>
					<li><a href="/community/stuReview_v?idx=31298" class="allDone">수강후기(일반) view</a></li>
          <li><a href="/portfolio/portfolio" class="allDone">포트폴리오 list</a></li>
					<li><a href="/portfolio/portfolio_v?cam_idx=0&s_kind=10&p=1&idx=6076" class="leaderCheck">포트폴리오 view</a></li>
					<li><a href="/jobcenter/job_review" class="allDone">취업후기 list</a></li>
					<li><a href="/jobcenter/jobReview_v?idx=7992" class="allDone">취업후기 view</a></li>
					<li><a href="/jobcenter/interview" class="allDone">취업인터뷰 list</a></li>
					<li><a href="/jobcenter/interview_v?idx=908" class="allDone">취업인터뷰 view</a></li>
					<li><a href="/jobcenter/jobSupport" class="allDone">취업지원시스템</a></li>
					<li><a href="/jobcenter/jobManager" class="allDone">취업담당자</a></li>
					<li><a href="/jobcenter/employList" class="allDone">취업현황</a></li>
					<li><a href="/jobcenter/recruitment" class="leaderCheck">채용정보 list</a></li>
					<li><a href="/jobcenter/recruitment_v" class="leaderCheck">채용정보 view</a></li>
					<li><a href="/jobcenter/recruitment_my" class="leaderCheck">채용정보 my</a></li>
					<li><a href="/jobcenter/recruitment_w" class="leaderCheck">채용정보 write</a></li>
					<li><a href="/jobcenter/recruitment_prt" class="leaderCheck">채용정보 print</a></li>
					<li><a href="/jobcenter/recruitment_end" class="leaderCheck">채용정보 end</a></li>
					<li><a href="/community/vidCourse" class="allDone">동영상 강좌 list</a></li>
					<li><a href="/community/vidCourse_v?idx=3" class="allDone">동영상 강좌 view</a></li>
					<li><a href="/community/grnNews" class="allDone">언론보도&뉴스 list</a></li>
					<li><a href="/community/grnNews_v?keyfield=&keyword=&p=1&idx=2221" class="allDone">언론보도&뉴스 view</a></li>
					<li><a href="/community/grnSeminar" class="allDone">그린 세미나 list</a></li>
					<li><a href="/community/grnSeminar_v?keyfield=&keyword=&p=1&idx=455" class="allDone">그린 세미나 view</a></li>
					<li><a href="/community/grnChannel" class="allDone">그린 채널 list</a></li>
					<li><a href="/community/grnChannel_v" class="allDone">그린 채널 view</a></li>
					<li><a href="/community/notice" class="allDone">공지사항 list</a></li>
					<li><a href="/community/notice_v?keyfield=&keyword=&p=1&idx=6850" class="allDone">공지사항 view</a></li>
					<li><a href="/community/campusEvents" class="allDone">지점 행사 list</a></li>
					<li><a href="/community/campusEvents_v?keyfield=&keyword=&p=1&idx=892" class="allDone">지점 행사 view</a></li>
					<li><a href="/curriculum/monthCourse" class="allDone">개강일정 list</a></li>
					<li><a href="/poll/customSurv?cam_idx=30" class="allDone">설문조사(관리자 등록) list</a></li>
					<li><p class="leaderCheck">빠른 문의(링크 연결 X)</p></li>
				</ul>
			</li>
			<li>
				<button class="devSubMenuBtn">Form 형식</button>
				<ul class="devSubMenu">
          <li><a href="/jobcenter/recruitment_w" class="leaderCheck">채용정보 write</a></li>
					<li><a href="/jobcenter/employment_reviews_write" class="leaderCheck">취업후기</a></li>
					<li><a href="/member/sign_up_01" class="isDone">회원가입1</a></li>
					<li><a href="/member/sign_up_02" class="isDone">회원가입2</a></li>
					<li><a href="/member/sign_up_03" class="isDone">회원가입3</a></li>
					<li><a href="/member/snsLoginV" class="isDone">SNS 로그인</a></li>
					<li><a href="/mypage/editMember" class="isDone">마이페이지</a></li>
					<li><a href="/mypage/qna_w" class="isDone">1:1문의 작성</a></li>
					<li><a href="/servicecenter/custConsult_w" class="isDone">상담요청서</a></li>
					<li><a href="/servicecenter/online_consultation" class="isDone">온라인상담/수강료조회</a></li>
					<li><a href="/green/ptnrOffer" class="isDone">제휴제안</a></li>
					<li><a href="/servicecenter/uniCustomEdu_w" class="isDone">대학 맞춤교육신청</a></li>
					<li><a href="/servicecenter/corpTrain" class="leaderCheck">기업 단체교육</a></li>
					<li><a href="/servicecenter/frcRecruit_w" class="isDone">프랜차이즈신청</a></li>
					<li><a href="/servicecenter/inspReq_w" class="isDone">장비/시설점검요청서</a></li>
					<li><a href="/green/reportError" class="isDone">오류신고</a></li>
					<li><a href="/customer/cust_pay?type=pc" class="isDone">온라인결제_pc</a></li>
					<li><a href="/customer/cust_pay?type=mob" class="isDone">온라인결제_mob</a></li>
					<li><a href="/community/stuReview_w" class="isDone">수강후기 작성</a></li>
					<li><a href="/poll/customSurv_w" class="isDone">관리자 등록 설문</a></li>
					<li><a href="/poll/inflowSurvey" class="isDone">유입 경로 설문</a></li>
					<li><a href="/poll/stuSatSurv" class="isDone">수강생 만족도 설문</a></li>
					<li><a href="/poll/jobDemdSurv" class="isDone">2026 직종별 요구조사</a></li>
					<li><a href="/poll/satAwareSurv" class="isDone">상담만족도/기관인지도 설문</a></li>
					<li><a href="/poll/demdSurv" class="isDone">수요 설문조사</a></li>
				</ul>
			</li>
			<li>
				<button type="button" class="devSubMenuBtn">그린소개</button>
				<ul class="devSubMenu">
					<li><a href="/green/grnIntro" class="leaderCheck">기관소개</a></li>
					<li><a href="/green/whyGreen" class="leaderCheck">왜 그린인가</a></li>
					<li><a href="/green/greenHistory" class="leaderCheck">기관연혁</a></li>
					<li><a href="/community/grnNews" class="leaderCheck">언론보도&amp;뉴스</a></li>
				</ul>
			</li>
			<li>
				<button type="button" class="devSubMenuBtn">지점안내</button>
				<ul class="devSubMenu">
					<li><a href="/campus/campusIntroduction" class="leaderCheck">지점소개</a></li>
					<li><a href="/campus/instIntro" class="leaderCheck">강사소개</a></li>
					<li><a href="/campus/instLoc" class="leaderCheck">위치안내</a></li>
				</ul>
			</li>
			<li>
				<button type="button" class="devSubMenuBtn">과정</button>
				<ul class="devSubMenu">
					<li><a href="/curriculum/curriculum_detail?idx=14728" class="allDone">kdt과정(구)</a></li>
					<li><a href="/curriculum/curriculum_detail?idx=14914" class="allDone">kdt과정(신)</a></li>
					<li><a href="/curriculum/curriculum_detail?idx=15116" class="allDone">kdc과정</a></li>
					<li><a href="/curriculum/curriculum_detail?idx=8026" class="allDone">v1과정 (일반)</a></li>
					<li><a href="/curriculum/curriculum_detail?idx=11986" class="allDone">v2과정 (일반)</a></li>
					<li><a href="/curriculum/curriculum_detail?idx=10818" class="allDone">v3과정 (국비)</a></li>
					<li><a href="/curriculum/curriculum_detail?idx=14928" class="allDone">v4과정 (국비)</a></li>
					<li><a href="/curriculum/inchKment" class="isDone">인천기업멘토링과정</a></li>
					<li><a href="/curriculum/supportSystem" class="leaderCheck">지원제도안내</a></li>
				</ul>
			</li>
			<li>
				<button type="button" class="devSubMenuBtn">커뮤니티</button>
				<ul class="devSubMenu">
					<li><a href="/community/notice" class="leaderCheck">공지사항</a></li>
					<li><a href="/greenStudy" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" class="isDone">그린스터디</a></li>
					<li><a href="/community/grnSeminar" class="leaderCheck">그린세미나</a></li>
					<li><a href="/community/hrd_review" class="leaderCheck">수강후기</a></li>
					<li><a href="/community/campusEvents" class="leaderCheck">지점 행사</a></li>
					<li><a href="/community/grnChannel" class="leaderCheck">그린 채널</a></li>
					<li><a href="/community/licenseInfo" class="leaderCheck">자격증정보</a></li>
				</ul>
			</li>
			<li>
				<button type="button" class="devSubMenuBtn">고객센터</button>
				<ul class="devSubMenu">
					<li><a href="/poll/customSurv" class="leaderCheck">설문조사(관리자 등록)</a></li>
				</ul>
			</li>
			<li>
				<button type="button" class="devSubMenuBtn">취업센터</button>
				<ul class="devSubMenu">
					<li><a href="/jobcenter/GreenEmploymentSupportSystem" class="leaderCheck">취업지원시스템</a></li>
					<li><a href="/jobcenter/employmentManager" class="leaderCheck">취업담당자 안내</a></li>
					<li><a href="/jobcenter/job_review" class="leaderCheck">취업후기</a></li>
					<li><a href="/jobcenter/employList" class="leaderCheck">취업현황</a></li>
					<li><a href="/jobcenter/recruitment" class="leaderCheck">채용정보</a></li>
					<li><a href="/jobcenter/recruitment_w" class="leaderCheck">채용정보등록</a></li>
					<li><a href="/jobcenter/workPres" class="leaderCheck">현장면접·작품발표</a></li>
				</ul>
			</li>
			<li>
				<button type="button" class="devSubMenuBtn">상담센터</button>
				<ul class="devSubMenu">
					<li><a href="/servicecenter/uniCustomEdu" class="leaderCheck">대학 맞춤교육</a></li>
					<li><a href="/servicecenter/frcRecruit" class="leaderCheck">프랜차이즈 안내</a></li>
				</ul>
			</li>
		</ul>
	</div>
<?php } ?>
<!-- -------------------------------- -->

<?php
	//로그인 상태 (PC/모바일 공용)
	$isLogin = $this->memberlib->is_login();
	$mypageLink = '';
	$memberNameKey = 'stf_name'; //교직원
	if ($isLogin === 'personal') {
		$mypageLink = '/mypage/editMember';
		$memberNameKey = 'username';
	} else if ($isLogin === 'corporate') {
		$mypageLink = '/mypage/editCorp';
		$memberNameKey = 'c_name';
	}
?>

<!-- 퀵메뉴 그룹 -->
<div class="fltWdg">
	<?php if (config_item('site_cam') == 0 || in_array(config_item('site_cam'), campus_config('vacation'))) { //방특 (본사, 운영 지점) ?>
		<a href="/curriculum/vacationCrs" class="fltWdg__vacaCrs" aria-label="방학특강 사전예약으로 이동하기"><img src="/assets/_img/vacationCrs/2026_winter_fltWdg.png" alt="" aria-hidden="true"></a>
	<?php } ?>
  <div class="fltWdg__qckGrp">
    <nav id="qckMenu" class="fltWdg__qckMenu" aria-label="바로가기 메뉴">
			<?php foreach (quick_menu() as $key => $lt) {
					// 미노출 항목 제외
					if (in_array($key, ['media', 'youtube'])) {
						continue;
					} ?>

				<a href="<?=$lt['href']?>"
						aria-label="<?=$lt['text']?> 이동"
						class="fltWdg__qckItem <?=!empty($lt['class']) ? $lt['class'] : ''?>"
						<?=!empty($lt['target']) ? ' target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer"' : ''?>>
					<div class="fltWdg__qckImg"><img src="/assets/_img/header/floatingWidget/fltWdg_<?=$lt['img']?>.svg" alt="" aria-hidden="true"></div>
					<span class="fltWdg__qckTit"><?=$lt['text']?></span>
				</a>
			<?php }?>
    </nav>
    <button type="button" class="fltWdg__qckTog  fltWdg__comBtn" aria-label="퀵 메뉴 열기" aria-expanded="false" aria-controls="qckMenu"><figure><img src="/assets/_img/header/floatingWidget/fltWdg_menu.svg" alt="" aria-hidden="true"></figure></button>
  </div>
  <a href="tel:<?=config_item('cam_tel')?>" class="fltWdg__call fltWdg__comBtn" aria-label="상담 전화 연결하기"><img src="/assets/_img/header/floatingWidget/fltWdg_call.svg" alt="" aria-hidden="true"></a>

  <button class="fltWdg__top" aria-label="페이지 상단으로 이동하기"><img src="/assets/_img/header/floatingWidget/fltWdg_top.svg" alt="" aria-hidden="true"></button>
</div>

<?php $logoTag = strtolower(config_item('this_controller')) === 'main' ? 'h1' : 'div'; ?>
<header<?php if (config_item('site_cam') == 0) { ?> class="logoMain"<?php } ?>>
  <!-- ============ 1. 데스크탑 헤더 ============ -->
  <div class="hdrMnuPcGrp">
		<!-- --- 1-1. 데스크탑 지점 선택 메뉴 --- -->
    <nav class="hdrMnuPcTop" aria-label="지점 선택 메뉴">
      <ul class="comWrap comWrap--1280">
        <li class="hdrMnuPcTop__campLst"><a href="/" aria-label="홈으로 이동"><img src="/assets/_img/com/home.svg" alt="" aria-hidden="true"></a></li>
        <?php $campusList = get_campus('', 'header');
          foreach($campusList as $k => $lt){?>
            <li class="hdrMnuPcTop__campLst<?php if(config_item('site_cam') == $k) echo " hdrMnuPcTop__campLst--on"; ?>">
              <a href="<?=branch_url($k)?>" title="<?=$lt['title']?>"><?=$lt['cam_name']?></a>
            </li>
        <?php }?>
      </ul>
    </nav>

    <!-- --- 1-2. 데스크탑 사용자 유틸리티 --- -->
    <!-- 중간 데스크탑 설정_(공통 지점 선택 팝업 버튼) -->
    <button type="button" class="comHdrCampOnBtn"
      aria-controls="comHdrCampPop" aria-expanded="false" aria-label="지점 선택 열기">지점 선택
      <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
    </button>
    <!-- ----- -->
    <div class="hdrMnuPcMid">
      <div class="hdrMnuPcMid__wrap comWrap comWrap--1280">
        <div class="hdrMnuPcMid__srch">
          <input type="search" id="hdrSrch_pc" name="hdrSrch_pc" placeholder="모두가 선택한 AI 교육의 표준 그린에서 시작하세요">
          <button type="submit" id="hdrSrchBtn_pc" aria-label="검색"><img src="/assets/_img/com/searchIcon.svg" alt="" aria-hidden="true"></button>
        </div>
				<a href="<?=branch_url(config_item('site_cam'))?>" class="hdrMnuPcMid__logo" aria-label="홈으로 이동">
					<<?= $logoTag ?>><img src="/assets/_img/header/v26y/headerlogo<?=config_item('site_cam')?>.svg?4" alt="그린컴퓨터아카데미 그린컴퓨터아트학원 로고"></<?= $logoTag ?>>
				</a>
        <ul class="hdrMnuPcMid__usrMnu">
          <!-- 중간 데스크탑 설정_(공통 검색 팝업 버튼) -->
          <button type="button" class="comHdrSrchOnBtn"
            aria-controls="comHdrSrchPop" aria-expanded="false" aria-label="검색 영역 열기">
            <img src="/assets/_img/com/searchIcon.svg" alt="" aria-hidden="true">
          </button>
          <!-- ----- -->
          <li class="hdrMnuPcMid__usrMnu--call">
						<span>바로상담</span>
						<a href="tel:<?=config_item('cam_tel')?>" class="" title="상담 전화"><?=get_tel_replace(config_item('cam_tel'))?></a>
					</li>

          <?php if($isLogin === false){?>
            <li><a href="/member/login">로그인</a></li>
            <li><a href="/member/sign_up_01">회원가입</a></li>
          <?php }else{?>
            <li><a href="/member/logout">로그아웃</a></li>
						<?php if($mypageLink){?>
							<li><a href="<?=$mypageLink?>">마이페이지</a></li>
						<?php }?>
          <?php }?>
          <li><a href="/greenStudy" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer" >그린스터디</a></li>
        </ul>
      </div>
    </div>

    <!-- --- 1-3. 데스크탑 헤더 메뉴 --- -->
    <nav class="hdrMnuPcBott" aria-label="데스크탑 헤더 메뉴">
      <ul class="hdrMnuPcBott__wrap comWrap comWrap--1280">
        <li>
          <button type="button" aria-controls="mainMenu" aria-expanded="false" class="hdrMnuPcBott__allOnBtn" aria-label="전체 메뉴 열기">
          </button>
        </li>
				<?php foreach (get_c_group() as $cate) { //분야 반복 ?>
					<li class="hdrMnuPcBott__crsLst">
						<a href="/curriculum/curriculum_List?gp=<?=$cate['C_GROUP']?>" class="hdrMnuPcBott__crsTit"><?=$cate['C_NAME']?></a>
						<div class="hdrMnuPcBott__crsSbMnuBg">
							<div class="hdrMnuPcBott__crsSbMnu" role="menu">
								<div class="hdrMnuPcBott__crsSbMnuWrap comWrap comWrap--1280">
									<div class="crsSbMnu__crsTypeCont">
                    <?php //세부 분야 — S_TEXT 없는 과정 제외, 순서 미정
                    $subGroups = [];
                    foreach ($courseList as $course) {
                      if ($course['C_GROUP'] != $cate['C_GROUP']) {
                        continue;
                      }
                      $sText = element('S_TEXT', $course);
                      if ((string)$sText === '') {
                        continue;
                      }
                      $subGroups[$sText][] = $course;
                    }

                    foreach ($subGroups as $sText => $co) { ?>
                      <div class="crsSbMnu__crsTypeGrp">
                        <p class="crsSbMnu__crsTypeTit"><?=$sText?></p>
                        <ul class="crsSbMnu__crsLstGrp" role="none">
                          <?php foreach ($co as $c) { ?>
                            <li class="crsSbMnu__crsLst" role="none">
                              <a href="<?= content_url($c['CAM_IDX'], '/curriculum/curriculum_detail?idx='.$c['SUS_IDX']) ?>" role="menuitem">
                                <?php $target = get_course_target($c); ?>
                                <span class="crsSbMnu__crsTarget crsSbMnu__crsTarget--<?=$target['color']?>"><?=$target['label']?></span>
                                <p class="crsSbMnu__crsTit"><?=element('SUB_NAME', $c)?></p>
                              </a>
                            </li>
                          <?php } ?>
                        </ul>
                      </div>
                    <?php } ?>
									</div>
								</div>
							</div>
						</div>
					</li>
				<?php } ?>
      </ul>
    </nav>

    <!-- --- 1-4. 데스크탑 헤더_전체 메뉴 --- -->
    <nav id="mainMenu" class="allMnuPcBg" aria-label="데스크탑 헤더 전체 메뉴" hidden>
      <div class="allMnuPc">
        <div class="allMnuPc__wrap comWrap comWrap--1280">
					<?php foreach (header_all_menu() as $grp) {?>
						<div class="allMnuPc__itemGrp">
							<p class="allMnuPc__itemTit"><?=$grp['title']?></p>
							<ul class="allMnuPc__itemLst">
								<?php foreach ($grp['items'] as $item) {?>
									<li><?=header_menu_link($item)?></li>
								<?php } ?>
							</ul>
						</div>
					<?php } ?>

          <div class="allMnuPc__itemGrp allMnuPc__itemGrp--last">
            <ul class="allMnuPc__famLst">
              <li>
                <span class="allMnuPc__famImg"><img src="/assets/_img/header/familySite/KDC.svg" alt="" aria-hidden="true"></span>
                <div class="allMnuPc__famTxtGrp">
                  <a href="https://hrdgn.greenart.co.kr/" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer"  class="allMnuPc__famTit">그린온라인캠프
                    <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
                  </a>
                  <p class="allMnuPc__famTxt">100% 온라인 국비지원 강의</p>
                </div>
              </li>
              <li>
                <span class="allMnuPc__famImg"><img src="/assets/_img/header/familySite/IT.svg" alt="" aria-hidden="true"></span>
                <div class="allMnuPc__famTxtGrp">
                  <a href="https://hrdit.greenart.co.kr/" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer"  class="allMnuPc__famTit">그린원격평생교육원
                    <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
                  </a>
                  <p class="allMnuPc__famTxt">기업교육부터 국비교육까지 올인원</p>
                </div>
              </li>
              <li>
                <span class="allMnuPc__famImg"><img src="/assets/_img/header/familySite/KHP.svg" alt="" aria-hidden="true"></span>
                <div class="allMnuPc__famTxtGrp">
                  <a href="https://bskdp.greenart.co.kr/" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer"  class="allMnuPc__famTit">K-하이테크 플랫폼
                    <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
                  </a>
                  <p class="allMnuPc__famTxt">누구나 자유로운 공간 대여</p>
                </div>
              </li>
            </ul>

            <ul class="allMnuPc__qckLst">
							<?php foreach (quick_menu() as $lt) {?>
								<li>
									<a href="<?=$lt['href']?>"<?=!empty($lt['target']) ? ' target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer"' : ''?> class="allMnuPc__qck">
										<span class="allMnuPc__qckImg"><img src="/assets/_img/header/floatingWidget/fltWdg_<?=$lt['img']?>.svg" alt="" aria-hidden="true"></span>
										<p class="allMnuPc__qckTit"><?=$lt['text']?></p>
									</a>
								</li>
							<?php }?>
            </ul>
          </div>
        </div>
      </div>

    </nav>
  </div>
  <!-- ============================================================ -->

  <!-- ============ 2. 모바일 헤더 ============ -->
  <div class="hdrMnuMbGrp">
    <div class="hdrMnuMb">
      <!-- --- 2-1. 모바일 지점 선택 메뉴 --- -->
      <div class="hdrMnuMbTop">
        <button type="button" class="comHdrCampOnBtn" aria-controls="comHdrCampPop" aria-expanded="false" aria-label="지점 선택 열기">지점 선택
          <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
        </button>
      </div>

      <!-- --- 2-2. 모바일 사용자 유틸리티 --- -->
      <div class="hdrMnuMbMid">
        <div class="hdrMnuMbMid__wrap comWrap comWrap--1280">
          <a href="/" class="hdrMnuMbMid__logo" aria-label="홈으로 이동">
            <<?= $logoTag ?>><img src="/assets/_img/header/v26y/headerlogo<?=config_item('site_cam')?>.svg?4" alt="그린컴퓨터아카데미 그린컴퓨터아트학원 로고"></<?= $logoTag ?>>
          </a>

          <div class="hdrMnuMbMid__util">
            <button type="button" class="comHdrSrchOnBtn" aria-controls="comHdrSrchPop" aria-expanded="false" aria-label="검색 영역 열기">
              <img src="/assets/_img/com/searchIcon.svg" alt="" aria-hidden="true">
            </button>
            <button type="button" id="allMenuBtn" class="hdrMnuMbMid__allOnBtn" aria-controls="mainMenu_mb" aria-expanded="false" aria-label="모바일 전체 메뉴 열기">
              <img src="/assets/_img/header/allOnBtn_mb.svg" alt="" aria-hidden="true">
            </button>
          </div>
        </div>
      </div>

      <!-- --- 2-3. 모바일 헤더 메뉴 --- -->
      <nav class="hdrMnuMbBott mnuScrollWrap" aria-label="모바일 헤더 메뉴">
				<ul class="hdrMnuMbBott__lstGrp">
					<?php $gp = $this->input->get('gp', true); ?>
					<li class="hdrMnuMbBott__lst lst--amt<?= uri_string() === '' ? ' lstActive' : '' ?>">
						<a href="/">홈</a>
					</li>
					<?php foreach (get_c_group() as $cate) { ?>
						<li class="hdrMnuMbBott__lst lst--amt<?= $gp == $cate['C_GROUP'] ? ' lstActive' : '' ?>">
							<a href="/curriculum/curriculum_List?gp=<?= $cate['C_GROUP'] ?>"><?= $cate['C_NAME'] ?></a>
						</li>
					<?php } ?>
					<li class="lst--indi" aria-hidden="true"></li>
				</ul>
      </nav>

      <!-- --- 2-4. 모바일 헤더_전체 메뉴 --- -->
      <nav id="mainMenu_mb" class="allMnuMb" role="dialog" aria-modal="true" aria-label="전체 메뉴" tabindex="-1" hidden>
        <div>
          <div class="allMnuMb__loginGrp">
            <div class="comWrap comWrap--1280">
              <?php if($isLogin === false){?>
                <a href="/member/login" class="allMnuMb__login">
                  <p>로그인 해주세요</p>
                  <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
                </a>

							<?php } else if ($mypageLink) { ?>
								<a href="<?= $mypageLink ?>" class="allMnuMb__login">
									<p><?= html_escape(element($memberNameKey, $this->memberlib->get_member())) ?> 님</p>
									<span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
								</a>

							<?php } else { //교직원은 마이페이지 없음 ?>
								<div class="allMnuMb__login">
									<p><?= html_escape(element($memberNameKey, $this->memberlib->get_member())) ?> 님</p>
								</div>
							<?php } ?>
              <button type="button" id="allMnuMbCloseBtn" class="popClose" data-popup="allmenu" aria-label="전체 메뉴 닫기">
                <img src="/assets/_img/com/close_thin.svg" alt="" aria-hidden="true">
              </button>
            </div>
          </div>
          <div class="allMnuMb__qckGrp mnuScrollWrap">
            <ul class="allMnuMb__qckLst comWrap comWrap--1280">
              <?php foreach (quick_menu() as $lt) {?>
                <li>
                  <a href="<?=$lt['href']?>"<?=!empty($lt['target']) ? ' target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer"' : ''?> class="allMnuMb__qck">
                    <span class="allMnuMb__qckImg"><img src="/assets/_img/header/floatingWidget/fltWdg_<?=$lt['img']?>.svg" alt="" aria-hidden="true"></span>
                    <p class="allMnuMb__qckTit"><?=$lt['text']?></p>
                  </a>
                </li>
              <?php }?>
            </ul>
          </div>
        </div>

        <div class="allMnuMb__mnuGrpWrap">
          <ul class="allMnuMb__mnuGrp">
            <div>
              <?php foreach (header_all_menu() as $k => $grp) {?>
                <li class="allMnuMb__mnuLst <?=$k == 0 ? ' on' : ''?>">
                  <p class="allMnuMb__mnuTit" role="button" tabindex="0" aria-expanded="false"><?=$grp['title']?></p>
                  <div class="allMnuMb__sbMnuGrp">
                    <p class="allMnuMb__sbMnuTit"><?=$grp['title']?></p>
                    <ul class="allMnuMb__sbMnuLst<?=$k == 0 ? ' on' : ''?>">
                      <?php foreach ($grp['items'] as $item) {?>
                      <li><?=header_menu_link($item)?></li>
                      <?php }?>
                    </ul>
                  </div>
                </li>
              <?php }?>
              <li class="allMnuMb__mnuLst">
                <a href="/greenStudy" class="allMnuMb__mnuTit" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer">그린스터디</a>
              </li>
            </div>
            <div>
              <li class="allMnuMb__mnuLst allMnuMb__mnuLst--fam">
                <a href="https://hrdgn.greenart.co.kr/" class="allMnuMb__mnuTit" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer">그린온라인캠프
                  <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
                </a>
              </li>
              <li class="allMnuMb__mnuLst allMnuMb__mnuLst--fam">
                <a href="https://hrdit.greenart.co.kr/" class="allMnuMb__mnuTit" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer">그린원격평생교육원
                  <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
                </a>
              </li>
              <li class="allMnuMb__mnuLst allMnuMb__mnuLst--fam">
                <a href="https://bskdp.greenart.co.kr/" class="allMnuMb__mnuTit" target="_blank" aria-describedby="newWinDesc" rel="noopener noreferrer">K-하이테크 플랫폼
                  <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
                </a>
              </li>

              <?php if ($isLogin !== false) { ?>
                <li class="allMnuMb__mnuLst allMnuMb__mnuLst--logout">
                  <a href="/member/logout" class="allMnuMb__mnuTit allMnuMb__mnuTit--logout">로그아웃</a>
                </li>
              <?php } ?>
            </div>
          </ul>
        </div>
      </nav>
    </div>
  </div>
  <!-- ============================================================ -->

  <!-- ============ 3. 헤더 공통 팝업 (모바일 & 중간 데스크탑) ============ -->
  <!-- --- 3-1. 최근 검색어 팝업 --- -->
  <div id="comHdrSrchPop" class="comHdrSrchPop" role="dialog" aria-modal="true" aria-label="검색" hidden>
    <div class="comWrap comWrap--1280">
      <div class="comHdrSrchPop__srch">
        <div class="comHdrSrchPop__srchTxt">
          <button type="button" class="popClose popClose--search" data-popup="search" aria-label="검색 영역 닫기">
            <img src="/assets/_img/com/close_thin.svg" alt="" aria-hidden="true">
          </button>
          <input type="search" id="comHdrSrchInput" name="comHdrSrchInput" placeholder="관심있는 분야를 검색해 보세요">
        </div>
        <button type="submit" id="comHdrSrchSbmtBtn" aria-label="검색">
          <img src="/assets/_img/com/searchIcon.svg" alt="" aria-hidden="true">
        </button>
      </div>

      <div class="comHdrSrchPop__histGrp">
        <div class="comHdrSrchPop__histFltr">
          <p>최근 검색어</p>
          <button type="button" id="comHdrSrchHistDelBtn">전체 삭제</button>
        </div>
        <ul class="comHdrSrchPop__histLst"></ul>
      </div>

      <div class="comHdrSrchPop__info dpNone">
        <p>최근 검색어 내역이 없습니다.</p>
        <p>모두가 선택한 AI 교육의 표준 그린에서 시작하세요.</p>
      </div>
    </div>
  </div>

  <!-- --- 3-2. 지점 선택 팝업 --- -->
  <div id="comHdrCampPop" class="comHdrCampPop"
    role="dialog" aria-modal="true" aria-label="지점 선택"
    tabindex="-1" hidden>
    <!-- 지역 선택 -->
    <div class="comHdrCampPop__locLstGrp mnuScrollWrap comWrap comWrap--1280">
      <button type="button" class="popClose popClose--camp" data-popup="camp" aria-label="지점 선택 닫기">
        <img src="/assets/_img/com/close_thin.svg" alt="" aria-hidden="true">
      </button>
      <ul class="comHdrCampPop__locLst">
        <li><button type="button" class="comHdrCampPop__locLst--black" data-region="all">전체</button></li>
        <?php foreach (get_campus_region() as $region => $idxList) {?>
          <li><button type="button" data-region="<?=$region?>"><?=$region?></button></li>
        <?php }?>
      </ul>
    </div>

    <!-- 지점별 바로가기 -->
    <div class="comHdrCampPop__campLstWrap comWrap comWrap--1280">
      <ul class="comHdrCampPop__campLstGrp">
        <?php $site_cam = config_item('site_cam');?>
        <li class="comHdrCampPop__campLst">
          <div class="comHdrCampPop__campInfo">
            <a href="/" class="comHdrCampPop__campTit <?=($site_cam == 0 || $site_cam === '') ? 'on' : ''?>">
              <p>그린컴퓨터 공식 홈페이지</p>
              <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
            </a>
          </div>
        </li>
        <?php $camList = get_campus();
          foreach (get_campus_region() as $region => $idxList) {
            foreach ($idxList as $idx) {
              if (!isset($camList[$idx])){
                continue;
              }
              $cam = $camList[$idx];?>
              <li class="comHdrCampPop__campLst" data-region="<?=$region?>" <?=$site_cam == $idx ? 'data-current' : ''?>>
                <div class="comHdrCampPop__campInfo">
                  <a href="<?=branch_url($idx)?>" class="comHdrCampPop__campTit <?=$site_cam == $idx ? 'on' : ''?>">
                    <p><?=$cam['cam_full_name']?></p>
                    <span><img src="/assets/_img/com/chevron1.svg" alt="" aria-hidden="true"></span>
                  </a>
                  <?php if (get_best_campus($idx)) {?>
                    <div class="comHdrCampPop__campTxt">
                      <span><img src="/assets/_img/header/bestMark/bestMark.svg" alt="" aria-hidden="true"></span>
                      <p>우수훈련기관</p>
                    </div>
                  <?php }?>
                </div>
                <a href="/campus/instLoc" class="comHdrCampPop__campLocChk">지점 위치보기</a>
              </li>
          <?php }
        }?>
      </ul>
    </div>
  </div>
</header>

<!-- 메인 영역 시작 -->
<main>
