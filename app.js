let allGames = [];
let currentFilter = 'all';

const grid = document.getElementById('gamesGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('gameModal');
const modalBody = document.getElementById('modalBody');

// Завантаження бази ігор
fetch('games.json')
  .then(res => res.json())
  .then(data => {
    allGames = data;
    renderGames();
  });

function renderGames() {
  const query = searchInput.value.toLowerCase();
  const filtered = allGames.filter(game => {
    const matchesFilter = currentFilter === 'all' || game.type === currentFilter;
    const matchesSearch = game.title.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  grid.innerHTML = filtered.map(game => `
    <div class="game-card" onclick="openGame('${game.id}')">
      <div class="card-cover">
        ${game.isNew ? '<span class="badge-new">НОВЕ</span>' : ''}
        <img src="${game.cover}" alt="${game.title}">
      </div>
      <div class="card-body">
        <div>
          <div class="card-title">${game.title}</div>
          <div class="tags">
            <span class="tag">Оновлено ${game.updated}</span>
            <span class="tag">${game.typeLabel}</span>
          </div>
        </div>
        <div>
          <div class="progress-row">
            <div class="progress-info"><span>Редагування</span><span>${game.editProgress}%</span></div>
            <div class="progress-bar"><div class="progress-fill" style="width:${game.editProgress}%"></div></div>
          </div>
          <div class="progress-row">
            <div class="progress-info"><span>Перекладено</span><span>${game.translateProgress}%</span></div>
            <div class="progress-bar"><div class="progress-fill" style="width:${game.translateProgress}%"></div></div>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function openGame(id) {
  const game = allGames.find(g => g.id === id);
  if (!game) return;

  modalBody.innerHTML = `
    <h2 style="margin-bottom:10px; color:#facc15;">${game.title}</h2>
    <p style="color:#94a3b8; font-size:13px; margin-bottom:15px;">Оновлено: ${game.updated} • Тип: ${game.typeLabel}</p>
    <p style="margin-bottom:15px;">${game.description}</p>
    <div class="ad-slot">Місце для рекламного блоку перед завантаженням (CPM)</div>
    <a href="${game.downloadUrl}" target="_blank" class="download-btn">⬇ Завантажити локалізацію</a>
    <a href="${game.donateUrl}" target="_blank" class="donate-btn">💛 Підтримати автора</a>
  `;
  modal.classList.add('open');
}

document.getElementById('closeModal').onclick = () => modal.classList.remove('open');
window.onclick = (e) => { if (e.target === modal) modal.classList.remove('open'); };

searchInput.addEventListener('input', renderGames);

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderGames();
  });
});
