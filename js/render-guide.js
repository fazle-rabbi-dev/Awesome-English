(function () {
  const data = window.GUIDE_DATA || [];
  const root = document.getElementById('guideContainer');
  const nav = document.getElementById('chapterNav');
  if (nav) {
    nav.innerHTML = data.map((c, i) => `<a class="nav-item" href="#g${i}"><span class="nav-icon">${c.class}</span><span class="nav-title">${c.title}</span></a>`).join('');
  }
  if (!root) return;
  const frag = document.createDocumentFragment();
  data.forEach((c, i) => {
    const sec = document.createElement('section');
    sec.className = 'chapter';
    sec.id = 'g' + i;
    let body = '';
    if (c.type === 'phrases') {
      body = '<div class="phrase-grid">' + c.items.map(it => `<article class="phrase"><div class="phrase-english">${it.en}</div><div class="phrase-bangla">${it.bn}</div></article>`).join('') + '</div>';
    } else if (c.type === 'wordlist') {
      body = '<div class="word-list">' + c.items.map(w => `<span class="word-tag">${w}</span>`).join('') + '</div>';
    } else if (c.type === 'vocab') {
      body = '<div class="vocab-grid">' + c.items.map(v => `<div class="vocab-card"><div class="vocab-word">${v.word}</div><div class="vocab-meaning">${v.meaning}</div></div>`).join('') + '</div>';
    } else if (c.type === 'mistakes') {
      body = c.items.map(m => `<div class="mistake-card"><div class="mistake-row"><span class="mistake-label label-wrong">Wrong</span><span class="mistake-text">${m.wrong}</span></div><div class="mistake-row"><span class="mistake-label label-right">Right</span><span class="mistake-text">${m.right}</span></div><div class="mistake-bn">${m.bn}</div></div>`).join('');
    }
    sec.innerHTML = `
      <div class="chapter-head">
        <div class="chapter-icon"><span class="icon" data-icon="book"></span></div>
        <div class="chapter-titles">
          <div class="chapter-kicker"><span>Class ${c.class}</span><span class="dot"></span><span class="bn">${c.titleBn}</span></div>
          <h2 class="chapter-title">${c.title}</h2>
        </div>
      </div>
      ${body}`;
    frag.appendChild(sec);
  });
  root.appendChild(frag);
})();