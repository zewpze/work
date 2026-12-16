<?php defined('BASEPATH') OR exit('No direct script access allowed');?>
<!doctype html>
<html lang="ko">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0" >
	<meta http-equiv="X-UA-Compatible" content="IE=edge">
	<?php meta_tags();?>
	<?php schema_tags(); ?>

	<!-- Google Tag Manager -->
	<!-- <script>
	(function(w, d, s, l, i) {
		w[l] = w[l] || [];
		w[l].push({
			'gtm.start': new Date().getTime(),
			event: 'gtm.js'
		});
		var f = d.getElementsByTagName(s)[0],
			j = d.createElement(s),
			dl = l != 'dataLayer' ? '&l=' + l : '';
		j.async = true;
		j.src =
			'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
		f.parentNode.insertBefore(j, f);
	})(window, document, 'script', 'dataLayer', 'GTM-TL97TL');
	</script> -->
	<!-- End Google Tag Manager -->

	<!-- 기본 favicon -->
	<link rel="icon" href="/assets/_img/favicon/green_favicon.ico" type="image/x-icon">

	<!-- 애플 터치 아이콘 (iOS 홈 화면용) -->
	<link rel="apple-touch-icon" href="/assets/_img/favicon/green_favicon_apple180.png">

	<!-- 고해상도 브라우저용 PNG 아이콘 (선택 사항) -->
	<link rel="icon" type="image/png" sizes="48x48" href="/assets/_img/favicon/green_favicon_apple48.png">
	<link rel="icon" type="image/png" sizes="16x16" href="/assets/_img/favicon/green_favicon_apple16.png">


	<link rel="stylesheet" href="/assets/_css/header.css"/>
	<link rel="stylesheet" href="/assets/_css/footer.css"/>
	<link rel="stylesheet" href="/assets/_css/sub.css"/>
	<link rel="stylesheet" href="/assets/_css/common.css"/>
	<link rel="stylesheet" href="/assets/_css/component.css"/>
	<link rel="stylesheet" href="/assets/_css/component_sel.css"/>
	<link rel="stylesheet" href="/assets/_css/tableForm.css"/>
	<link rel="stylesheet" href="/assets/_css/com_agrChk.css"/>
	<link rel="stylesheet" href="/assets/_css/swiper-bundle.min.css" media="screen,projection"/>
	<link rel="stylesheet" href="/assets/_css/pretendardvariable.css" />
	<link rel="stylesheet" href="/assets/_css/jquery.modal.min.css" />
	<link rel="stylesheet" href="/assets/_css/jquery-ui.min.css" />
	<link rel="stylesheet" href="/assets/_css/NotoSans.css" />

	<script>
		const csrfName = '<?= $this->security->get_csrf_token_name() ?>';
		const csrfHash = '<?= $this->security->get_csrf_hash() ?>';
	</script>
	<script src="/assets/_js/jquery-3.7.0.min.js" ></script>
	<script src="/assets/_js/jquery.modal.min.js"></script>
	<script src="/assets/_js/common.js?v=<?= filemtime(FCPATH . 'assets/_js/common.js') ?>"></script>
	<script src="/assets/_js/header.js?v=<?= filemtime(FCPATH . 'assets/_js/header.js') ?>"></script>
	<script type="text/javascript" src="/assets/_js/swiper-bundle.min.js"></script>
	<script src="https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js"></script>

	<?php foreach ($js_load as $row) { ?>
		<script src="<?= strpos($row, '//') !== false ? $row : '/assets/_js/' . $row ?>"></script>
	<?php } ?>
	<?php foreach ($css_load as $row) { ?>
		<?php if (strpos($row, '//') !== false) { ?>
			<link rel="stylesheet" href="<?= $row ?>"/>
		<?php } else { ?>
			<link rel="stylesheet" href="/assets/_css/<?= $row ?>" media="screen,projection"/>
		<?php } ?>
	<?php } ?>
</head>
