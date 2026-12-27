/** @format */

const searchInput = document.querySelector("#search-input");
let searchIndex = null;

function updateSearchButton() {
  document.querySelector("#search-button").disabled =
    isLoading || searchInput.value.trim().length < 3;
}

function searchPokemon(event) {
  event.preventDefault();
  const term = searchInput.value.trim().toLowerCase();
  if (term.length >= 3) return withLoading(() => loadMatches(term));
}

async function loadMatches(term) {
  searchIndex ??= await fetchCached(`pokemon?limit=${maxPokemon}`);
  const matches = searchIndex.results.filter(
    (entry, index) =>
      entry.name.includes(term) || String(index + 1).padStart(3, "0") === term,
  );
  const requests = matches.map((entry) =>
    fetchCached(`pokemon/${entry.url.split("/").filter(Boolean).pop()}`),
  );
  renderPokemon(await Promise.all(requests));
  document.querySelector("#load-more-button").hidden = true;
}

function resetSearch() {
  if (isLoading) return;
  document.querySelector("#load-error").textContent = "";
  searchInput.value = "";
  renderPokemon(loadedPokemon);
  document.querySelector("#load-more-button").hidden =
    nextPokemonId > maxPokemon;
  updateSearchButton();
  searchInput.focus();
}

function handleSearchClear() {
  if (!searchInput.value) resetSearch();
}

function initSearchEvents() {
  searchInput.addEventListener("input", updateSearchButton);
  searchInput.addEventListener("search", handleSearchClear);
  document
    .querySelector("#search-form")
    .addEventListener("submit", searchPokemon);
  document
    .querySelector("#reset-button")
    .addEventListener("click", resetSearch);
}

initSearchEvents();
