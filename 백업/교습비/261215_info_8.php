<div class="payTableDivBox">
	<div class="payTableDiv">
		<table class="payTable">
			<tbody>
				<tr>
					<td>실업자</td>
					<td>사무행정(컴퓨터활용능력)구직자과정</td>
					<td>446,320 </td>
				</tr>
				<tr>
					<td>실업자</td>
					<td>사무행정(컴퓨터활용능력)양성과정</td>
					<td>669,480 </td>
				</tr>
				<tr>
					<td>실업자</td>
					<td>회계초급관리자과정(회계1,FAT1급)</td>
					<td>770,280 </td>
				</tr>
				<tr>
					<td>실업자</td>
					<td>회계세무실무자양성
						(회계1급,세무2급,TAT2급)</td>
					<td>1,283,800 </td>
				</tr>
				<tr>
					<td>실업자</td>
					<td>스마트기기 UX/UI 디자인(디지털
						앱, 웹디자인)실무양성과정</td>
					<td>4,210,400 </td>
				</tr>
				<tr>
					<td>실업자</td>
					<td>[NCS]스마트모바일앱&amp;웹디자인실무과정</td>
					<td>4,210,400 </td>
				</tr>
				<tr>
					<td>실업자</td>
					<td>[NCS]모바일UI/UX웹디자인취업과정</td>
					<td>4,736,700 </td>
				</tr>
				<tr>
					<td>실업자</td>
					<td>실내건축시공(실내건축설계,
						AutoCAD, MAX) 실무자양성과정</td>
					<td>5,648,400 </td>
				</tr>
				<tr>
					<td>실업자</td>
					<td>BIM(건축설계)실무자양성과정</td>
					<td>5,020,800 </td>
				</tr>
				<tr>
					<td>실업자</td>
					<td>[NCS]시각(광고매체)편집디자인취업과정</td>
					<td>4,736,700 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>컴퓨터활용능력 1급 취득과정 (실기)</td>
					<td>200,840 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>컴퓨터활용능력 2급 취득과정 (실기)</td>
					<td>133,900 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>전산회계 1급 취득과정</td>
					<td>385,140 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>전산세무 2급 취득과정</td>
					<td>385,140 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>편집향상과정 (일러스트레이터 기본)</td>
					<td>179,040 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>편집디자인향상과정(포토샵 기본 활용)</td>
					<td>358,080 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>실내건축설계 향상과정(Auto
						CAD)A</td>
					<td>376,560 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>실내건축설계 향상과정(3D MAX)</td>
					<td>376,560 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>사무행정 향상과정(워드, 엑셀,
						파워포인트, 액세스)</td>
					<td>334,740 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>디지털디자인 향상과정
						(드림위버&amp;웹표준및웹접근성)</td>
					<td>315,780 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>디지털디자인 향상과정
						(HTML5+jQuery)</td>
					<td>315,780 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>영상편집(모션그래픽)</td>
					<td>370,860 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>응용SW엔지니어링 향상과정(C언어)</td>
					<td>394,440 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>응용SW엔지니어링 향상과정(JAVA)</td>
					<td>394,440 </td>
				</tr>
				<tr>
					<td>재직자</td>
					<td>인디자인(InDesign)</td>
					<td>157,890 </td>
				</tr>
			<?$this->load->view('_inc/table/refund_policy');?>
			</tbody>
		</table>
	</div>
	<div class="closeBtnBG"><a href="#close"  class="payTableCloseBtn">닫기</a></div>
</div>
<script>
$(".payTableDiv").show();
$(".payTableDiv").addClass('zIndex999');
$(".payTableBG").addClass('payTableAddClass');
$('html, body').css({
	'overflow': 'hidden',
	'height': '100%'
});
$('#element').on('scroll touchmove mousewheel', function(event) {
	event.preventDefault();
	event.stopPropagation();
	return false;
});
$(".payTableCloseBtn").on('click', function() {
	$(".payTableDiv").hide();
	$(".payTableDiv").removeClass('zIndex999');
	$(".payTableBG").removeClass('payTableAddClass');
	$('html, body').css({
		'overflow': 'auto',
		'height': 'auto'
	});
	$('#element').off('scroll touchmove mousewheel');
});
</script>