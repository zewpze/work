/* 과정 상세 UI 전용: 정적 HTML 또는 렌더링 완료 후 window.initCourseUI() 호출 */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  let cleanups = [], generation = 0;
  const on = (el, type, fn, options) => { if (!el) return; el.addEventListener(type, fn, options); cleanups.push(() => el.removeEventListener(type, fn, options)); };
  const observer = (elements, options, callback) => {
    const els = [...elements];
    if (!('IntersectionObserver' in window) || reduced.matches) { els.forEach(callback); return; }
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { callback(e.target); io.unobserve(e.target); } }), options);
    els.forEach(el => io.observe(el)); cleanups.push(() => io.disconnect());
  };
  const raf = fn => { const id = requestAnimationFrame(fn); cleanups.push(() => cancelAnimationFrame(id)); };
  const animateNumber = (el, value, duration, pad = 0, delay = 0) => {
    if (reduced.matches) { el.textContent = String(value).padStart(pad, '0'); return; }
    let start;
    const tick = t => {
      if (!el.isConnected) return;
      if (start === undefined) start = t + delay;
      const p = Math.max(0, Math.min(1, (t - start) / duration));
      el.textContent = String(Math.round(value * (1 - Math.pow(1 - p, 3)))).padStart(pad, '0');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  let root;
  // 공통: 스크롤 진입 및 제목 애니메이션
  function initReveal() {
    const els = [...root.querySelectorAll('.ilbanCrsSec .ilbanComSbTxt, .ilbanGoals__item, .ilbanPoint__card, .ilbanCurri__layout .ilbanCurri__unit, .ilbanTarget__card, .ilbanComMnTit')];
    els.forEach(el => {
      el.classList.remove('is-visible');
      if (el.matches('.ilbanComMnTit')) {
        el.classList.add('ilbanComMnTit--reveal');
        if (!el.querySelector('.ilbanComMnTit__inner')) el.innerHTML = `<span class="ilbanComMnTit__inner">${el.innerHTML}</span>`;
      } else el.classList.add('scrollReveal');
      const siblings = [...el.parentElement.children];
      const delay = Math.min(siblings.indexOf(el), 5) * 70;
      el.style.setProperty('--rv-delay', delay + 'ms');
      el.style.animationDelay = delay + 'ms';
    });
    if (reduced.matches || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-visible')); return; }
    root.classList.add('is-js');
    observer(els, {rootMargin:'0px 0px -8% 0px',threshold:.05}, el => {
      el.classList.add('is-visible');
      const gn = el.querySelector('.ilbanGoals__num[data-n]');
      if (gn) animateNumber(gn, +gn.dataset.n, 700, 2, parseFloat(getComputedStyle(el).transitionDelay) * 1000 || 0);
      if (el.classList.contains('ilbanPoint__card')) {
        const timer = setTimeout(() => { if (el.isConnected) el.classList.add('is-revealed'); }, 900);
        cleanups.push(() => clearTimeout(timer));
      }
    });
  }

  // SECTION 04: 과정 특징 슬라이더
  function initSlider() {
    const fs = root.querySelector('#ilbanPointTrack'), sec = root.querySelector('#ilbanPoint');
    if (!fs || !sec) return;
    const prev = root.querySelector('#ilbanPointPrev'), next = root.querySelector('#ilbanPointNext');
    const pg = root.querySelector('#ilbanPointProgress'), nav = root.querySelector('.ilbanPoint__navi');
    const step = () => { const card = fs.querySelector('.ilbanPoint__card'); return card ? card.getBoundingClientRect().width + (parseFloat(getComputedStyle(fs).gap) || 16) : 300; };
    const update = () => {
      const max = Math.max(0, fs.scrollWidth - fs.clientWidth);
      if (prev) prev.disabled = fs.scrollLeft <= 3;
      if (next) next.disabled = fs.scrollLeft >= max - 3;
      if (nav) nav.style.visibility = max > 4 ? '' : 'hidden';
      if (pg) {
        pg.style.visibility = max > 4 ? '' : 'hidden';
        const thumb = pg.firstElementChild;
        if (thumb && fs.scrollWidth) {
          const width = pg.clientWidth, size = Math.max(.15, Math.min(1, fs.clientWidth / fs.scrollWidth)) * width;
          thumb.style.width = size + 'px';
          thumb.style.transform = `translateX(${max ? fs.scrollLeft / max * (width - size) : 0}px)`;
        }
      }
    };
    const layout = () => {
      const r = sec.getBoundingClientRect(), mobile = document.documentElement.clientWidth <= 1023;
      const left = mobile ? Math.max(0, r.left) : 0;
      const right = mobile ? Math.max(0, document.documentElement.clientWidth - r.right) : 0;
      fs.style.marginLeft = -left + 'px'; fs.style.marginRight = -right + 'px';
      fs.style.paddingLeft = left + 'px'; fs.style.paddingRight = right + 'px';
      fs.style.scrollPaddingLeft = left + 'px'; update();
    };
    on(prev,'click',() => fs.scrollBy({left:-step(),behavior:'smooth'}));
    on(next,'click',() => fs.scrollBy({left:step(),behavior:'smooth'}));
    on(fs,'scroll',update,{passive:true});
    on(fs,'keydown',e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault(); fs.scrollBy({left:step() * (e.key === 'ArrowRight' ? 1 : -1),behavior:'smooth'});
    });
    let dragging = false, moved = false, startX = 0, startScroll = 0;
    on(fs,'pointerdown',e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; dragging = true; moved = false; startX = e.clientX; startScroll = fs.scrollLeft; });
    on(window,'pointermove',e => {
      if (!dragging) return;
      const diff = e.clientX - startX;
      if (Math.abs(diff) > 4) { moved = true; fs.classList.add('ilbanPoint__track--dragging'); }
      if (moved) fs.scrollLeft = startScroll - diff;
    });
    const stop = () => { dragging = false; fs.classList.remove('ilbanPoint__track--dragging'); };
    on(window,'pointerup',stop); on(window,'pointercancel',stop);
    on(fs,'click',e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } },true);
    if (fine.matches) {
      on(fs,'pointermove',e => {
        const card = e.target.closest('.ilbanPoint__card');
        if (!card || !card.classList.contains('is-revealed') || fs.classList.contains('ilbanPoint__track--dragging')) return;
        const r = card.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
        card.style.transform = `perspective(900px) translateY(-8px) rotateX(${(-y*7).toFixed(2)}deg) rotateY(${(x*9).toFixed(2)}deg)`;
      });
      on(fs,'pointerout',e => { const card = e.target.closest('.ilbanPoint__card'); if (card && !card.contains(e.relatedTarget)) card.style.transform = ''; });
    }
    on(window,'resize',layout);
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => update());
      ro.observe(fs); cleanups.push(() => ro.disconnect());
    }
    layout(); raf(layout);
  }

  // SECTION 05: 커리큘럼 아코디언과 sticky 목차 상태
  function initAccordion() {
    const ds = [...root.querySelectorAll('#ilbanCurri .ilbanCurri__unit')], all = root.querySelector('#ilbanCurriToggleAll');
    const sync = () => { if (all) all.textContent = ds.length && ds.every(d => d.open) ? '모두 접기' : '모두 펼치기'; };
    ds.forEach(d => {
      on(d,'toggle',sync);
      const summary = d.querySelector('.ilbanCurri__unitSummary'), bd = d.querySelector('.ilbanCurri__unitBody');
      on(summary,'click',e => {
        if (reduced.matches || !bd?.animate || d._busy) return;
        e.preventDefault(); d._busy = true; bd.style.overflow = 'hidden';
        if (!d.open) {
          d.open = true;
          const animation = bd.animate([{height:'0px',opacity:0},{height:bd.offsetHeight+'px',opacity:1}],{duration:360,easing:'cubic-bezier(.2,.7,.2,1)'});
          animation.onfinish = () => { bd.style.overflow = ''; d._busy = false; };
          bd.querySelectorAll('.ilbanCurri__lst li').forEach((el,i) => el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320,delay:60+Math.min(i,8)*40,easing:'ease-out',fill:'backwards'}));
        } else {
          const animation = bd.animate([{height:bd.offsetHeight+'px',opacity:1},{height:'0px',opacity:0}],{duration:260,easing:'ease'});
          animation.onfinish = () => { d.open = false; bd.style.overflow = ''; d._busy = false; };
        }
      });
    });
    on(all,'click',() => { const open = !ds.every(d => d.open); ds.forEach(d => d.open = open); sync(); }); sync();
    const links = [...root.querySelectorAll('.ilbanCurri__index a')], idx = root.querySelector('.ilbanCurri__index');
    links.forEach(a => on(a,'click',e => {
      const target = root.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault(); target.open = true;
      target.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});
    }));
    if (!idx || !ds.length || !links.length) return;
    let fill = idx.querySelector('.ilbanCurri__progressFill');
    if (!fill) { fill = document.createElement('li'); fill.className = 'ilbanCurri__progressFill'; fill.setAttribute('aria-hidden','true'); idx.prepend(fill); }
    const bar = idx.querySelector('.ilbanCurri__activeBar');
    const setActive = i => {
      links.forEach((a,k) => a.classList.toggle('is-active',k===i));
      if (bar && links[i]) { bar.style.height = links[i].offsetHeight+'px'; bar.style.transform = `translateY(${links[i].parentElement.offsetTop}px)`; }
    };
    let pending = 0;
    const update = () => {
      pending = 0;
      if (idx.offsetParent === null) return;
      const y = innerHeight * .45;
      let current = 0;
      ds.forEach((d,i) => { if (d.getBoundingClientRect().top <= y) current = i; });
      setActive(current);
      const active = links[current], top = active.parentElement.offsetTop;
      fill.style.height = Math.min(idx.offsetHeight,top + active.offsetHeight)+'px';
      links.forEach((a,i) => a.classList.toggle('ilbanCurri__indexUrl--passed',i<=current));
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(update); };
    on(window,'scroll',schedule,{passive:true}); on(window,'resize',schedule);
    on(document,'toggle',schedule,true);
    update(); cleanups.push(() => cancelAnimationFrame(pending));
  }


  // SECTION 03: AI 레벨 선택 / 화살표
  function initLevel() {
    root.querySelectorAll('.ilbanLevel').forEach(sec => {
      const current = +sec.dataset.cur || 1, panels = [...sec.querySelectorAll('.ilbanLevel__panel')], stages = [...sec.querySelectorAll('.ilbanLevel__stage')], stage = sec.querySelector('.ilbanLevel__stages');
      if (!stage || stages.length < 3) return;
      stage.classList.remove('ilbanLevel__stages--visible','is-revealed');
      const select = level => {
        panels.forEach(p => { const active = +p.dataset.l === level; p.classList.toggle('ilbanLevel__panel--active', active); p.inert = !active; });
        stages.forEach(s => s.classList.toggle('ilbanLevel__stage--hover',+s.dataset.l===level && level!==current));
      };
      stages.forEach(s => {
        on(s,'pointerenter',() => select(+s.dataset.l)); on(s,'focus',() => select(+s.dataset.l));
        on(s,'click',() => select(+s.dataset.l));
        on(s,'keydown',e => { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); select(+s.dataset.l); } });
      });
      on(stage,'pointerleave',() => select(current));
      on(stage,'focusout',e => { if (!stage.contains(e.relatedTarget)) select(current); });
      select(current);
      const drawArrow = () => {
        if (!stage.isConnected || !stage.offsetWidth) return;
        stage.querySelector('.ilbanLevel__arrow')?.remove();
        const [a,,b] = stages, mobile = innerWidth < 1024, off = mobile ? 58 : 84, hd = mobile ? 24 : 34;
        const tx = n => n.offsetLeft+n.offsetWidth/2, ty = n => n.offsetTop;
        const x1 = Math.max(6,tx(a)-a.offsetWidth*.55), x2 = stage.offsetWidth-hd*.5-6;
        const k = (ty(b)-ty(a)) / Math.max(1,tx(b)-tx(a));
        const Y = x => ty(a)-off+k*(x-tx(a));
        const y1 = Y(x1), y2 = Math.max(hd*.7,Y(x2));
        const angle = Math.atan2(y2-y1,x2-x1), bx = x2-Math.cos(angle)*hd*.6, by = y2-Math.sin(angle)*hd*.6;
        const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns,'svg');
        svg.setAttribute('class','ilbanLevel__arrow'); svg.setAttribute('aria-hidden','true');
        svg.innerHTML = `<defs><linearGradient id="ilbanLevelArrowGradient" class="ilbanLevel__arrowGradient" gradientUnits="userSpaceOnUse" x1="${x1}" y1="0" x2="${x2}" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".6" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><path class="ilbanLevel__arrowPath" d="M${x1} ${y1}L${bx} ${by}"/><polygon class="ilbanLevel__arrowHead" transform="translate(${x2} ${y2}) rotate(${angle*180/Math.PI})" points="0,0 ${-hd*1.05},${-hd*.62} ${-hd*1.05},${hd*.62}"/>`;
        stage.prepend(svg);
        const path = svg.querySelector('.ilbanLevel__arrowPath'), length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = stage.classList.contains('ilbanLevel__stages--visible') || reduced.matches ? '0' : String(length);
      };
      drawArrow();
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => { if (stage.isConnected) drawArrow(); });
        ro.observe(stage); cleanups.push(() => ro.disconnect());
      } else on(window,'resize',drawArrow);
      observer([stage],{threshold:.25}, el => {
        el.classList.add('ilbanLevel__stages--visible');
        const path = el.querySelector('.ilbanLevel__arrowPath'); if (path) path.style.strokeDashoffset = '0';
        const timer = setTimeout(() => { if (el.isConnected) el.classList.add('is-revealed'); }, reduced.matches ? 0 : 2800);
        cleanups.push(() => clearTimeout(timer));
      });
      if (fine.matches) {
        on(sec,'pointermove',e => {
          const r = sec.getBoundingClientRect();
          sec.style.setProperty('--mx',(e.clientX-r.left)+'px');
          sec.style.setProperty('--my',(e.clientY-r.top)+'px'); sec.style.setProperty('--mo','1');
        });
        on(sec,'pointerleave',() => sec.style.setProperty('--mo','0'));
      }
    });
  }

  // SECTION 07: 그린 강점 탭
  function initWhy() {
    root.querySelectorAll('.ilbanWhy').forEach(sec => {
      const tabs = [...sec.querySelectorAll('.ilbanWhy__tab')], panels = [...sec.querySelectorAll('.ilbanWhy__panel')];
      if (!tabs.length) return;
      const select = idx => {
        tabs.forEach((t, i) => t.classList.toggle('ilbanWhy__tab--active', i === idx));
        panels.forEach((p, i) => { const active = i === idx; p.classList.toggle('ilbanWhy__panel--active', active); p.inert = !active; });
      };
      tabs.forEach((t, i) => on(t,'click',() => select(i)));
      select(Math.max(0, tabs.findIndex(t => t.classList.contains('ilbanWhy__tab--active'))));
    });
  }

  // SECTION 01: 히어로 카운터
  function initCounters() {
    root.querySelectorAll('.ilbanIntro__statNum[data-n]').forEach(el => animateNumber(el,+el.dataset.n,1100));
  }
  // SECTION 01: 비디오 자동 재생
  function initVideo() {
    const videos = [...root.querySelectorAll('.courseVisual__video')];
    if (!videos.length) return;
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting && !reduced.matches) e.target.play().catch(() => {});
      else e.target.pause();
    }),{threshold:.1});
    videos.forEach(v => io.observe(v)); cleanups.push(() => io.disconnect());
  }
  window.initCourseUI = () => {
    ++generation; cleanups.forEach(fn => fn()); cleanups = [];
    root = document.querySelector('.grnCrsIlban');
    if (!root) return;
    root.classList.add('is-js');
    initReveal(); initSlider(); initAccordion(); initLevel(); initWhy(); initCounters(); initVideo();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',window.initCourseUI,{once:true});
  else window.initCourseUI();
})();
