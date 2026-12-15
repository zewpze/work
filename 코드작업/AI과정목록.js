(function () {
  var wrap = document.querySelector('.aiIlbanTop .lvSlideWrap');
  if (!wrap) return;

  var slides = wrap.querySelectorAll('.lvSlide');
  var total = slides.length;
  var current = 0;

  for (var i = 0; i < total; i++) {
    if (slides[i].classList.contains('on')) current = i;
  }

  function render() {
    var prev = (current - 1 + total) % total;
    var next = (current + 1) % total;

    for (var i = 0; i < total; i++) {
      slides[i].classList.toggle('on', i === current);
      slides[i].classList.toggle('prevSlide', i === prev);
      slides[i].classList.toggle('nextSlide', i === next);
    }
  }

  function move(step) {
    current = (current + step + total) % total;
    render();
  }

  wrap.querySelector('.prev').addEventListener('click', function () { move(-1); });
  wrap.querySelector('.next').addEventListener('click', function () { move(1); });
  render();
})();

(function () {
  var tabs = document.querySelectorAll('.aiIlbanMain .comTab03__lst');
  var sections = [];

  for (var i = 0; i < tabs.length; i++) {
    var link = tabs[i].querySelector('a');
    sections.push(link ? document.querySelector(link.getAttribute('href')) : null);
    bindClick(tabs[i], i);
  }

  function bindClick(tab, index) {
    tab.addEventListener('click', function () { setActive(index); });
  }

  function setActive(index) {
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('on', i === index);
    }
  }

  function checkScroll() {
    var line = window.innerHeight / 2;
    var active = 0;

    for (var i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].getBoundingClientRect().top <= line) active = i;
    }

    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 1) {
      active = sections.length - 1;
    }
    setActive(active);
  }

  // 스크롤 이벤트는 화면 갱신 주기에 맞춰 한 번만 계산
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      checkScroll();
      ticking = false;
    });
  });

  checkScroll();
})();
