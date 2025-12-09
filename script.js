
let limit = 8;
let offset = 0;

async function loadPokemon() {
  const container = document.getElementById('pokemon-container');
  for (let i = 0; i < limit; i++) {
    offset++;
    let res = await fetch(`https://pokeapi.co/api/v2/pokemon/${offset}`);
    let data = await res.json();
    let card = document.createElement('div');
    card.className = 'card pokemon-card';
    card.innerHTML = `<img src="${data.sprites.front_default}">
                      <h3>${data.name.toUpperCase()}</h3>`;
    container.appendChild(card);
  }
}

document.getElementById('loadMore').onclick = loadPokemon;
window.onload = loadPokemon;
