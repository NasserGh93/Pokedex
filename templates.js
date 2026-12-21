const typeColors = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#D7AC12',
  grass: '#78A840',
  ice: '#60A8A8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#B89B50',
  flying: '#8870C0',
  psychic: '#D84878',
  bug: '#889818',
  rock: '#A09038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#8888A0',
  fairy: '#D878A0',
};

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character],
  );
}

function pokemonImage(pokemon) {
  return pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
}

function typeTemplate(types) {
  return types
    .map(
      ({ type }) => `
    <span class="type-list__badge" style="background:${typeColors[type.name] || '#666'}">
      ${escapeHtml(type.name)}
    </span>`,
    )
    .join('');
}

function typeColor(pokemon) {
  return typeColors[pokemon.types[0].type.name] || '#666';
}

function notFoundTemplate() {
  return '<p data-id="not-found">No match found.</p>';
}

function cardTemplate(pokemon) {
  return `<button class="pokemon-card" data-id="card" data-pokemon-id="${pokemon.id}"
    style="--type-color:${typeColor(pokemon)}"
    aria-label="View ${escapeHtml(pokemon.name)} details">
    <span class="pokemon-card__number">#${String(pokemon.id).padStart(3, '0')}</span>
    <img class="pokemon-card__image" data-id="card-image" src="${pokemonImage(pokemon)}"
      alt="${escapeHtml(pokemon.name)}" loading="lazy" width="120" height="120">
    <span class="pokemon-card__name">${escapeHtml(pokemon.name)}</span>
    <span class="type-list">${typeTemplate(pokemon.types)}</span></button>`;
}

function statsTemplate(stats) {
  return stats
    .map(
      ({ stat, base_stat: value }) => `<div class="pokemon-dialog__stat">
    <span>${escapeHtml(stat.name.replace('special-', 'Sp. '))}</span><span>${value}</span>
    <progress class="pokemon-dialog__bar" max="255" value="${value}" aria-label="${escapeHtml(stat.name)}: ${value}"></progress></div>`,
    )
    .join('');
}

function profileTemplate(pokemon) {
  return `<div class="pokemon-dialog__profile">
    <p class="pokemon-dialog__number">#${String(pokemon.id).padStart(3, '0')}</p>
    <h2 class="pokemon-dialog__title" id="dialog-title">${escapeHtml(pokemon.name)}</h2>
    <img class="pokemon-dialog__image" data-id="dialog-image" src="${pokemonImage(pokemon)}"
      alt="${escapeHtml(pokemon.name)}" width="200" height="200">
    <div class="type-list">${typeTemplate(pokemon.types)}</div>
  </div>`;
}

function aboutTemplate(pokemon, description) {
  const abilities = pokemon.abilities.map(({ ability }) => escapeHtml(ability.name)).join('<br>');
  return `<div class="pokemon-dialog__about">
    <h3 class="pokemon-dialog__heading">About</h3>
    <div class="pokemon-dialog__facts">
      <p class="pokemon-dialog__fact">${pokemon.weight / 10} kg<br><small class="pokemon-dialog__label">Weight</small></p>
      <p class="pokemon-dialog__fact">${pokemon.height / 10} m<br><small class="pokemon-dialog__label">Height</small></p>
      <p class="pokemon-dialog__fact pokemon-dialog__fact--abilities">${abilities}<br><small class="pokemon-dialog__label">Abilities</small></p>
    </div>
    <p class="pokemon-dialog__description">${escapeHtml(description)}</p>
  </div>`;
}

function detailsTemplate(pokemon, description) {
  return `${profileTemplate(pokemon)}
    ${aboutTemplate(pokemon, description)}
    <div class="pokemon-dialog__stats">
      <h3 class="pokemon-dialog__heading">Base stats</h3>
      ${statsTemplate(pokemon.stats)}
    </div>`;
}
