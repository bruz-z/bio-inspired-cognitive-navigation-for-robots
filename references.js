(() => {
  const query = document.querySelector('#query');
  const topic = document.querySelector('#topic');
  const count = document.querySelector('#count');
  const clear = document.querySelector('#clear');
  const clean = s => s.normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').replace(/[-‐‑–—]/g, ' ').toLowerCase().trim();
  const records = Array.from(document.querySelectorAll('#papers li'), item => ({
    item,
    text: clean(item.textContent + ' ' + item.dataset.doi),
    number: item.id.slice(4)
  }));
  const params = new URLSearchParams(location.search);
  query.value = params.get('q') || '';
  topic.value = params.get('topic') || '';
  if (topic.selectedIndex < 0) topic.value = '';

  function update(sync = true) {
    const keywords = clean(query.value.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '')).split(/\s+/);
    let total = 0;
    for (const {item, text, number} of records) {
      const matched = keywords.every(k => /^#?\d{1,3}$/.test(k) ? k.replace('#', '') === number : text.includes(k));
      item.hidden = !matched || Boolean(topic.value && topic.value !== item.dataset.topic);
      if (!item.hidden) total++;
    }
    document.querySelector('#empty').hidden = total !== 0;
    count.textContent = total === records.length ? total + ' references' : total + ' of ' + records.length + ' references';
    clear.disabled = !query.value && !topic.value;
    if (sync && location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.hash = '';
      url.search = '';
      if (query.value) url.searchParams.set('q', query.value);
      if (topic.value) url.searchParams.set('topic', topic.value);
      history.replaceState(null, '', url);
    }
  }
  query.addEventListener('input', () => update());
  topic.addEventListener('change', () => update());
  clear.addEventListener('click', () => {
    query.value = topic.value = '';
    update();
    query.focus();
  });
  document.querySelector('.filters').hidden = false;
  update(false);
})();
