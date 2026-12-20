(() => {
  'use strict';

  const el = id => document.getElementById(id);
  const display = (id, value) => { el(id).textContent = value; };
  const host = window.opener;
  const standalone = '강의 화면과 연결되지 않았습니다. 여기서 대본을 따로 읽거나 강의 페이지에서 발표자 창을 다시 열어 주세요.';
  let connected = false;
  let current = 0;
  let started = null;
  let saved = 0;

  function timer() {
    const ms = saved + (started === null ? 0 : Date.now() - started);
    const seconds = Math.max(0, Math.floor(ms / 1000));
    const value = clock(Math.floor(seconds / 60)) + ':' + two(seconds % 60);
    if (el('elapsed').textContent !== value) display('elapsed', value);
  }
  function timerControls() {
    display('start', started !== null ? '일시정지' : saved ? '이어가기' : '시작');
    el('reset').disabled = started !== null || saved === 0;
    el('reset').title = started !== null ? '일시정지 후 초기화할 수 있습니다' : '타이머 초기화';
    timer();
  }
  el('start').addEventListener('click', () => {
    if (started === null) {
      started = Date.now();
    } else {
      saved += Date.now() - started;
      started = null;
    }
    timerControls();
  });
  el('reset').addEventListener('click', () => {
    saved = 0;
    timerControls();
  });

  function message(text) {
    display('messageText', text);
    el('message').hidden = !text;
  }
  if (typeof slides === 'undefined' || !slides.length || typeof references === 'undefined' ||
      typeof schedule === 'undefined' || typeof clock !== 'function' || typeof two !== 'function') {
    message('강의 내용을 불러오지 못했습니다. 새로 고침하거나 자료의 모든 파일이 같은 폴더에 있는지 확인하세요.');
    el('start').disabled = true;
    return;
  }

  function render(index) {
    current = index;
    const item = slides[index];
    const upcoming = slides[index + 1];
    const end = upcoming?.min ?? 120;
    display('section', schedule[item.section][2]);
    display('plan', '진행 계획 ' + clock(item.min) + ' – ' + clock(end) + ' (' + (end - item.min) + '분)');
    display('title', item.title);
    display('say', item.say);
    display('tip', item.tip);
    display('page', two(index + 1) + ' / ' + two(slides.length));
    display('nextLabel', upcoming ? '다음 장' : '마지막 장');
    display('nextTitle', upcoming ? upcoming.title : '수업 마무리');
    el('prev').disabled = index === 0;
    el('next').disabled = !upcoming;
    el('refs').replaceChildren();
    for (const key of item.refs ?? []) {
      if (!references[key]) continue;
      const [name, url] = references[key];
      const a = document.createElement('a');
      a.href = url;
      a.textContent = name;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      const icon = document.createElement('img');
      icon.src = 'assets/icons/external-link.svg';
      icon.alt = ' (새 탭)';
      a.append(icon);
      el('refs').append(a);
    }
    el('sources').hidden = el('refs').childElementCount === 0;
    el('content').hidden = false;
    el('notes').scrollTop = 0;
    document.title = (index + 1) + '장 | 발표자 창';
  }

  function offline() {
    connected = false;
    message(standalone);
    if (el('content').hidden) render(current);
  }
  function navigate(cmd) {
    if (el(cmd).disabled) return;
    if (connected && host && !host.closed) {
      host.postMessage({cmd}, '*');
    } else {
      offline();
      render(current + (cmd === 'prev' ? -1 : 1));
    }
  }
  for (const cmd of ['prev', 'next']) {
    el(cmd).addEventListener('click', () => navigate(cmd));
  }
  window.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      navigate('prev');
    } else if (e.key === 'ArrowRight' || e.key === 'PageDown' ||
        (e.key === ' ' && !e.target.closest('button, a'))) {
      e.preventDefault();
      navigate('next');
    }
  });
  window.addEventListener('message', e => {
    if (!host || e.source !== window.opener || e.source !== host) return;
    if (location.protocol !== 'file:' && e.origin !== location.origin) return;
    const data = e.data;
    if (data?.cmd !== 'page' || !Number.isInteger(data.index) || !slides[data.index]) return;
    const changed = !connected || current !== data.index;
    connected = true;
    message('');
    if (changed) render(data.index);
  });

  if (host && !host.closed) {
    host.postMessage({cmd: 'ready'}, '*');
    setTimeout(() => { if (!connected) offline(); }, 2500);
  } else {
    offline();
  }
  setInterval(() => {
    if (started !== null) timer();
    if (connected && host.closed) offline();
  }, 400);
})();
