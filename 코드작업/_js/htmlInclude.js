/* 작업용: PHP include 대신 공통 HTML 조각(header.html, footer.html, htmlTop.html)을 스크립트 위치에 삽입 */
/* 사용법: <script src="_js/htmlInclude.js" data-src="header.html"></script> */
/* 동기 방식이라 페이지 JS(header.js 등)가 실행되기 전에 마크업이 들어감. Live Server 같은 로컬 서버에서만 동작 */
(function () {
  var script = document.currentScript;
  var src = script && script.getAttribute('data-src');
  if (!src) return;

  var xhr = new XMLHttpRequest();
  try {
    xhr.open('GET', src, false);
    xhr.send();
  } catch (e) {
    console.error('[htmlInclude] 불러오기 실패(로컬 서버로 열었는지 확인): ' + src, e);
    return;
  }
  if (xhr.status >= 200 && xhr.status < 300) {
    document.write(xhr.responseText);
  } else {
    console.error('[htmlInclude] ' + xhr.status + ' : ' + src);
  }
})();
