const params = new URLSearchParams(window.location.search);
const gameId = params.get('id');
const box = document.getElementById('downloadBox');

let secondsLeft = 30;

fetch('games.json')
  .then(res => res.json())
  .then(games => {
    const game = games.find(g => g.id === gameId);
    if (!game) {
      box.innerHTML = `
        <h2 style="color:var(--accent); margin-bottom:10px;">Файл не знайдено</h2>
        <a href="index.html" class="download-btn">На головну</a>
      `;
      return;
    }

    document.title = `Завантаження: ${game.title} — UkrVoice`;

    box.innerHTML = `
      <p style="color:var(--text-muted); font-size:14px; margin-bottom:6px;">Підготовка файлу для:</p>
      <h1 style="color:var(--accent); font-size:24px; margin-bottom:20px;">${game.title}</h1>

      <div style="font-size:44px; font-weight:800; color:var(--accent-blue); margin: 15px 0;" id="timerDisplay">
        ${secondsLeft} сек
      </div>
      <p style="color:var(--text-muted); font-size:14px; margin-bottom:20px;" id="timerHint">
        Зачекайте завершення таймера, щоб відкрити посилання на завантаження.
      </p>

      <div id="actionArea">
        <button id="waitingBtn" disabled style="background:#334155; color:#94a3b8; border:none; padding:12px 24px; border-radius:10px; font-size:16px; cursor:not-allowed;">
          Зачекайте ${secondsLeft} сек...
        </button>
      </div>

      <div style="margin-top:20px;">
        <a href="game.html?id=${encodeURIComponent(game.id)}" style="color:var(--accent-blue); font-size:14px; text-decoration:none;">
          ← Назад до опису та інструкції гри
        </a>
      </div>
    `;

    const timerDisplay = document.getElementById('timerDisplay');
    const waitingBtn = document.getElementById('waitingBtn');
    const timerHint = document.getElementById('timerHint');
    const actionArea = document.getElementById('actionArea');

    const interval = setInterval(() => {
      secondsLeft--;
      if (secondsLeft > 0) {
        timerDisplay.textContent = `${secondsLeft} сек`;
        waitingBtn.textContent = `Зачекайте ${secondsLeft} сек...`;
      } else {
        clearInterval(interval);
        timerDisplay.textContent = 'Готово!';
        timerHint.textContent = 'Посилання розблоковано. Натисніть кнопку нижче, щоб завантажити архів.';
        actionArea.innerHTML = `
          <a href="${game.downloadUrl}" target="_blank" rel="noopener" class="download-btn">
            ⬇ Завантажити файл
          </a>
          <a href="${game.donateUrl}" target="_blank" rel="noopener" class="donate-btn">
            💛 Підтримати автора
          </a>
        `;
      }
    }, 1000);
  });
