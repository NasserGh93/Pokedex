/** @format */

function typeBadgeTemplate(name, color) {
  return `<span class="type-list__badge" style="background:${color}">
    ${name}
  </span>`;
}

function notFoundTemplate() {
  return '<p data-id="not-found">No match found.</p>';
}

function cardTemplate(pokemon) {
  return `<button class="pokemon-card" data-id="card" data-pokemon-id="${pokemon.id}"
    style="--type-color:${pokemon.primaryTypeColor}"
    aria-label="View ${pokemon.displayName} details">
    <span class="pokemon-card__number">#${pokemon.displayId}</span>
    <img class="pokemon-card__image" data-id="card-image" src="${pokemon.imageUrl}"
      alt="${pokemon.displayName}" loading="lazy" width="120" height="120">
    <span class="pokemon-card__name">${pokemon.displayName}</span>
    <span class="type-list">${pokemon.typeBadgesHtml}</span></button>`;
}

function statTemplate(name, value, ariaLabel) {
  return `<div class="pokemon-dialog__stat">
    <span>${name}</span><span>${value}</span>
    <progress class="pokemon-dialog__bar" max="255" value="${value}" aria-label="${ariaLabel}"></progress>
  </div>`;
}

function profileTemplate(pokemon) {
  return `<div class="pokemon-dialog__profile">
    <p class="pokemon-dialog__number">#${pokemon.displayId}</p>
    <h2 class="pokemon-dialog__title" id="dialog-title">${pokemon.displayName}</h2>
    <img class="pokemon-dialog__image" data-id="dialog-image" src="${pokemon.imageUrl}"
      alt="${pokemon.displayName}" width="200" height="200">
    <div class="type-list">${pokemon.typeBadgesHtml}</div>
  </div>`;
}

function aboutTemplate(pokemon) {
  return `<div class="pokemon-dialog__about">
    <h3 class="pokemon-dialog__heading">About</h3>
    <div class="pokemon-dialog__facts">
      <p class="pokemon-dialog__fact">${pokemon.displayWeight}<br><small class="pokemon-dialog__label">Weight</small></p>
      <p class="pokemon-dialog__fact">${pokemon.displayHeight}<br><small class="pokemon-dialog__label">Height</small></p>

    </div>

  </div>`;
}

function detailsTemplate(pokemon) {
  return `${pokemon.profileHtml}
    ${pokemon.aboutHtml}
    <div class="pokemon-dialog__stats">
      <h3 class="pokemon-dialog__heading">Base stats</h3>
      ${pokemon.statsHtml}
    </div>`;
}
