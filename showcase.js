'use strict';
(() => {
  const copy = {
    zh: {
      nav: '演示展示', title: '项目演示', intro: '选择项目，观看模型和推理引擎的实际演示。',
      materials: '项目素材库 ↗', projects: '演示项目', play: '播放', source: '原始视频 ↗',
      error: '视频暂时无法播放，可打开原始视频观看。', retry: '请重试，或打开原始视频观看。',
      unavailable: '视频目录暂时无法加载，可选择上方项目查看原始素材。'
    },
    en: {
      nav: 'Showcase', title: 'Project demos', intro: 'Choose a project to watch its models and inference engines in action.',
      materials: 'Project media ↗', projects: 'Demo projects', play: 'Play', source: 'Original video ↗',
      error: 'Video unavailable. Open the original video to watch.', retry: 'Try playing again, or open the original video.',
      unavailable: 'The video catalog could not load. Choose a project above to view its original media.'
    }
  };
  const section = document.querySelector('#showcase');
  const tablist = section.querySelector('.gallery-tabs');
  const links = [...tablist.querySelectorAll('[data-repo]')];
  const panels = section.querySelector('.gallery-panels');
  const mediaLink = section.querySelector('.gallery-source');
  const itemsById = new Map();
  const previews = new WeakMap();
  const language = () => document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let tabs = [];

  function translate() {
    const lang = language(), t = copy[lang];
    document.querySelectorAll('[data-showcase-i18n]').forEach(el => {
      el.textContent = t[el.dataset.showcaseI18n];
    });
    tablist.setAttribute('aria-label', t.projects);
    section.querySelectorAll('.video-card').forEach(card => {
      const item = itemsById.get(card.dataset.video);
      card.querySelector('.video-description').textContent = item.description[lang];
      card.querySelector('.video-source').textContent = t.source;
      previews.get(card).setAttribute('aria-label', t.play + ' ' + item.title);
      const error = card.querySelector('.video-error');
      if (error) error.textContent = t[error.dataset.error];
    });
  }

  function stopPlayback() {
    const video = section.querySelector('video');
    if (!video) return;
    const card = video.closest('.video-card');
    video.pause();
    video.replaceWith(previews.get(card));
    video.removeAttribute('src');
    video.load();
    card.querySelector('.video-error')?.remove();
  }

  function play(card, item) {
    stopPlayback();
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.poster = item.poster;
    video.src = item.src;
    video.setAttribute('aria-label', item.title);
    video.tabIndex = 0;
    const showError = key => {
      if (!video.isConnected) return;
      let message = card.querySelector('.video-error');
      if (!message) {
        message = document.createElement('p');
        message.className = 'video-error';
        message.setAttribute('role', 'status');
        card.querySelector('.video-info').append(message);
      }
      message.dataset.error = key;
      message.textContent = copy[language()][key];
    };
    video.addEventListener('error', () => showError('error'));
    video.addEventListener('play', () => card.querySelector('.video-error')?.remove());
    previews.get(card).replaceWith(video);
    video.focus({preventScroll: true});
    video.play()?.catch(() => showError(video.error ? 'error' : 'retry'));
  }

  function activate(tab) {
    if (tab.getAttribute('aria-selected') === 'true') return;
    stopPlayback();
    for (const button of tabs) {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    }
    mediaLink.href = links[tabs.indexOf(tab)].href;
  }

  function goToDemo(hash) {
    if (!hash.startsWith('#demo-')) return;
    const card = document.getElementById(hash.slice(1));
    if (!card || !section.contains(card)) return;
    const tabId = card.closest('[role="tabpanel"]').getAttribute('aria-labelledby');
    activate(document.getElementById(tabId));
    card.scrollIntoView({block: 'center'});
    card.querySelector('.video-preview, video').focus({preventScroll: true});
  }

  function cardMarkup(item) {
    const id = esc(item.id);
    const time = Math.floor(item.duration / 60) + ':' + String(item.duration % 60).padStart(2, '0');
    return `<article class="video-card" id="demo-${id}" data-video="${id}">
      <div class="video-stage">
        <button type="button" class="video-preview">
          <img src="${esc(item.poster)}" alt="" width="960" height="540" loading="lazy" decoding="async">
          <span class="video-play-icon" aria-hidden="true">▶</span><span class="video-duration">${time}</span>
        </button>
      </div>
      <div class="video-info">
        <h3>${esc(item.title)}</h3><p class="video-description"></p>
        <a class="video-source" href="${esc(item.source)}" target="_blank" rel="noopener noreferrer"></a>
      </div>
    </article>`;
  }

  function buildGallery(items) {
    for (const item of items) itemsById.set(item.id, item);
    tabs = links.map(link => {
      const repo = link.dataset.repo;
      const group = items.filter(item => item.repo === repo);
      const button = document.createElement('button');
      button.type = 'button';
      button.id = 'demo-tab-' + repo;
      button.setAttribute('role', 'tab');
      button.append(link.textContent);
      const count = document.createElement('span');
      count.className = 'gallery-count';
      count.textContent = group.length;
      button.append(count);
      const panel = document.createElement('div');
      panel.id = 'demo-panel-' + repo;
      panel.className = 'showcase-grid';
      panel.hidden = true;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', button.id);
      button.setAttribute('aria-controls', panel.id);
      panel.innerHTML = group.map(cardMarkup).join('');
      panels.append(panel);
      panel.querySelectorAll('.video-card').forEach(card => {
        const preview = card.querySelector('.video-preview');
        previews.set(card, preview);
        preview.addEventListener('click', () => play(card, itemsById.get(card.dataset.video)));
      });
      button.addEventListener('click', () => activate(button));
      return button;
    });
    tablist.setAttribute('role', 'tablist');
    tablist.replaceChildren(...tabs);
    tablist.addEventListener('keydown', event => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      const n = tabs.length;
      const next = {ArrowRight: (index + 1) % n, ArrowLeft: (index + n - 1) % n, Home: 0, End: n - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      activate(tabs[next]);
      tabs[next].focus();
    });
    activate(tabs[0]);
    mediaLink.hidden = false;
    translate();
    const featured = document.querySelector('[data-featured-demo]');
    if (featured && itemsById.has(featured.dataset.featuredDemo)) {
      featured.hash = 'demo-' + featured.dataset.featuredDemo;
    }
    goToDemo(location.hash);
    window.addEventListener('hashchange', () => goToDemo(location.hash));
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#demo-"]');
      if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && link.hash === location.hash) {
        event.preventDefault();
        goToDemo(link.hash);
      }
    });
  }

  fetch('assets/showcase/videos.json?v=20261125-vllm-gr-videos')
    .then(response => {
      if (!response.ok) throw new Error('Video catalog unavailable');
      return response.json();
    })
    .then(buildGallery)
    .catch(() => {
      const note = document.createElement('p');
      note.className = 'showcase-note';
      note.dataset.showcaseI18n = 'unavailable';
      panels.replaceChildren(note);
      translate();
    });
  new MutationObserver(translate).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) section.querySelector('video')?.pause();
  });
  translate();
})();
