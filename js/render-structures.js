(function () {
  const data = window.RULES_DATA || [];
  const root = document.getElementById('structuresContainer');
  const nav = document.getElementById('chapterNav');
  if (nav) {
    nav.innerHTML = data.map((r, i) => `<a class="nav-item" href="#s${i}"><span class="nav-icon">${r.id}</span><span class="nav-title">${r.title}</span></a>`).join('');
  }
  if (!root) return;
  const frag = document.createDocumentFragment();
  data.forEach((r, i) => {
    const sec = document.createElement('section');
    sec.className = 'chapter';
    sec.id = 's' + i;
    sec.innerHTML = `
      <div class="chapter-head">
        <div class="chapter-icon"><span class="icon" data-icon="book"></span></div>
        <div class="chapter-titles">
          <div class="chapter-kicker"><span>${r.id}</span><span class="dot"></span><span class="bn">${r.description}</span></div>
          <h2 class="chapter-title">${r.title}</h2>
          <p class="chapter-sub">${r.structure}</p>
        </div>
      </div>
      <div class="phrase-grid">
        ${r.examples.map(e => `
          <article class="phrase">
            <div class="phrase-english">${e.english}</div>
            <div class="phrase-bangla">${e.bengali}</div>
          </article>`).join('')}
      </div>`;
    frag.appendChild(sec);
  });
  root.appendChild(frag);
})();