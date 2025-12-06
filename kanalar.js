
document.addEventListener('DOMContentLoaded', function () {
  const main = document.getElementById('main');
  if (!main) return;
  main.innerHTML = '';
  movies.forEach(movie => {
    if (movie.genre == 'TV-Kanallar'){
    const card = document.createElement('div');
    card.className = 'card m-2 position-relative';
    card.style.width = '220px';
    card.style.background = '#222';
    card.style.color = '#fff';
    card.innerHTML = `
      <div class="position-absolute top-0 start-0 p-1 d-flex flex-column gap-1">
        ${movie.resolutions.map(r => `<span class='badge bg-dark border border-light mb-1'>${r}</span>`).join('')}
      </div>
      <img src="${movie.image}" style="top 20px" class="card-img-top" alt="${movie.title}" style="height: 220px; object-fit: cover;">
      <div class="card-body p-2">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="badge bg-secondary">${movie.year}</span>
          <span class="badge bg-warning text-dark"><svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='currentColor' class='bi bi-star-fill' viewBox='0 0 16 16'><path d='M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.32-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.63.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z'/></svg> ${movie.rating}</span>
        </div>
        <h6 class="card-title mb-1" style="font-size:1rem;">${movie.title}</h6>
        <div class="text-muted" style="font-size:0.85rem;">${movie.genre}</div>
        <div class="text-muted" style="font-size:0.8rem;">${movie.description}</div>
          <a href="movie.html?id=${movie.id}" class="btn btn-success btn-sm">Ko'rish</a>
          <span class="badge bg-dark">+${movie.votes}</span>
        </div>
      </div>
    `;
    main.appendChild(card);
  }
  });
});
