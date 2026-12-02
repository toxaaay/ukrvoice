const params = new URLSearchParams(window.location.search);
const gameId = params.get('id');
const container = document.getElementById('gameDetails');

fetch('games.json')
  .then(res => res.json())
  .then(games => {
    const game = games.find(g => g.id === gameId);
    if (!game) {
      container.innerHTML = `
        <h2 style="color:#facc15; margin-bottom:10px;">Гру не знайдено</h2>
        <p style="color:#94a3b8; margin-bottom:15px;">Можливо, посилання застаріле або гру ще не додано.</p>
        <a href="index.html" class="download-btn">Повернутися на головну</a>
      `;
      return;
    }

    document.title = `${game.title} — UkrVoice`;

    const videoBlock = game.youtubeId
      ? `
        <div style="margin: 20px 0;">
          <h3 style="margin-bottom: 10px; color: var(--accent-blue);">Приклад озвучення / огляд</h3>
          <div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:12px;">
            <iframe src="https://www.youtube.com/embed/${game.youtubeId}" style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;" allowfullscreen></iframe>
          </div>
        </div>
      `
      : '';

    const guideHtml = (game.installGuide || '')
      .split('\n')
      .filter(Boolean)
      .map(line => `<p style="margin-bottom:6px;">${line}</p>`)
      .join('');

    container.innerHTML = `
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:25px; align-items:start;">
        <div>
          <img src="${game.cover}" alt="${game.title}" style="width:100%; border-radius:12px; border:1px solid #334155;">
        </div>
        <div>
          <h1 style="color:var(--accent); font-size:26px; margin-bottom:10px;">${game.title}</h1>
          <div class="tags" style="margin-bottom:15px;">
            <span class="tag">Оновлено: ${game.updated}</span>
            <span class="tag">${game.typeLabel}</span>
            <span class="tag">Редагування: ${game.editProgress}%</span>
            <span class="tag">Перекладено: ${game.translateProgress}%</span>
          </div>
          <p style="margin-bottom:15px;">${game.description}</p>

          ${guideHtml ? `
            <div style="background:#0f172a; padding:15px; border-radius:10px; border:1px solid #334155; margin-bottom:15px;">
              <h3 style="color:var(--accent-blue); font-size:15px; margin-bottom:8px;">Інструкція зі встановлення:</h3>
              ${guideHtml}
            </div>
          ` : ''}

          <a href="download.html?id=${encodeURIComponent(game.id)}" class="download-btn">⬇ Перейти до завантаження</a>
          <a href="${game.donateUrl}" target="_blank" rel="noopener" class="donate-btn">💛 Підтримати автора</a>
        </div>
      </div>
      ${videoBlock}
    `;
  });
