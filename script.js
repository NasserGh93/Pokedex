/** @format */

function init() {
  initPokemonEvents();
  initSearchEvents();
  initDialogEvents();
  loadMorePokemon();
}

document.addEventListener("DOMContentLoaded", init);
