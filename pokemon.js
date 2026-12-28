/** @format */

const apiBase = "https://pokeapi.co/api/v2/";
const batchSize = 24;
const maxPokemon = 151;
const responseCache = new Map();
const loadedPokemon = [];
let nextPokemonId = 1;
let isLoading = false;
let visiblePokemon = [];

async function fetchCached(path) {
  if (responseCache.has(path)) return responseCache.get(path);
  const request = fetch(apiBase + path).then((response) => {
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    return response.json();
  });
  responseCache.set(path, request);
  try {
    return await request;
  } catch (error) {
    responseCache.delete(path);
    throw error;
  }
}

function setLoading(loading, showScreen = true) {
  isLoading = loading;
  document.querySelector("#loading-screen").hidden = !loading || !showScreen;
  document
    .querySelector(".pokemon-list")
    .setAttribute("aria-busy", String(loading));
  document.querySelector("#load-more-button").disabled = loading;
  document.querySelector("#reset-button").disabled = loading;
  updateSearchButton();
  updateNavigation();
}

function renderPokemon(pokemon) {
  visiblePokemon = pokemon;
  const list = document.querySelector(".pokemon-list__grid");
  list.innerHTML = "";
  pokemon.forEach((entry) => {
    const item = document.createElement("li");
    item.className = "pokemon-list__item";
    const preparedEntry = prepareCardData(entry);
    item.innerHTML = cardTemplate(preparedEntry);
    list.append(item);
  });
  document.querySelector("#result-status").textContent =
    `${pokemon.length} Pokémon shown`;
  document.querySelector("#message-wrapper").innerHTML = pokemon.length
    ? ""
    : notFoundTemplate();
}

async function withLoading(action, showScreen = true) {
  if (isLoading) return;
  setLoading(true, showScreen);
  const errorBox = document.querySelector("#load-error");
  errorBox.textContent = "";
  try {
    await action();
  } catch {
    const target = pokemonDialog.open
      ? document.querySelector("#dialog-error")
      : errorBox;
    target.textContent = "Pokémon could not be loaded. Please try again.";
  } finally {
    setLoading(false);
  }
}

function loadMorePokemon() {
  if (nextPokemonId <= maxPokemon) return withLoading(loadBatch);
}

async function loadBatch() {
  const count = Math.min(batchSize, maxPokemon - nextPokemonId + 1);
  const ids = Array.from(
    { length: count },
    (_, index) => nextPokemonId + index,
  );
  const batch = await Promise.all(
    ids.map((id) => fetchCached(`pokemon/${id}`)),
  );
  loadedPokemon.push(...batch);
  nextPokemonId += count;
  renderPokemon(loadedPokemon);
  document.querySelector("#load-more-button").hidden =
    nextPokemonId > maxPokemon;
}

function handlePokemonClick(event) {
  const card = event.target.closest("[data-pokemon-id]");

  if (card && !isLoading) {
    openPokemon(Number(card.dataset.pokemonId));
  }
}

function initPokemonEvents() {
  document
    .querySelector("#load-more-button")
    .addEventListener("click", loadMorePokemon);
  document
    .querySelector(".pokemon-list__grid")
    .addEventListener("click", handlePokemonClick);
}

function init() {
  initPokemonEvents();
  initSearchEvents();
  initDialogEvents();
  loadMorePokemon();
}

document.addEventListener("DOMContentLoaded", init);
