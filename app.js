let allGames = [];
let currentFilter = 'all';

const grid = document.getElementById('gamesGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');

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
    <a href="game.html?id=${encodeURIComponent(game.id)}" class="game-card" style="text-decoration:none; color:inherit;">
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
    </a>
  `).join('');
}

searchInput.addEventListener('input', renderGames);

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderGames();
  });
});
