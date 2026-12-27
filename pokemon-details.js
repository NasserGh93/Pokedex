/** @format */

const pokemonDialog = document.querySelector("#pokemon-dialog");
let currentPokemonId = null;

function updateNavigation() {
  const index = visiblePokemon.findIndex(
    (pokemon) => pokemon.id === currentPokemonId,
  );
  document.querySelector("#prev-button").disabled = isLoading || index <= 0;
  document.querySelector("#next-button").disabled =
    isLoading || index < 0 || index >= visiblePokemon.length - 1;
}

async function pokemonDescription(pokemon) {
  const speciesId = pokemon.species.url.split("/").filter(Boolean).pop();
  const species = await fetchCached(`pokemon-species/${speciesId}`);
  const entry = species.flavor_text_entries.find(
    (text) => text.language.name === "en",
  );
  return entry
    ? entry.flavor_text.replace(/[\n\f]/g, " ")
    : "No description available.";
}

function openPokemon(id) {
  return withLoading(async () => {
    const navigating = pokemonDialog.open;
    document.querySelector("#dialog-error").textContent = "";
    const pokemon = visiblePokemon.find((entry) => entry.id === id);
    const description = await pokemonDescription(pokemon);
    if (navigating && !pokemonDialog.open) return;
    showPokemonDialog(pokemon, description);
  }, false);
}

function showPokemonDialog(pokemon, description) {
  currentPokemonId = pokemon.id;
  document.querySelector("#dialog-content").innerHTML = detailsTemplate(
    pokemon,
    description,
  );
  pokemonDialog.style.setProperty("--type-color", typeColor(pokemon));
  pokemonDialog.setAttribute("aria-labelledby", "dialog-title");
  if (!pokemonDialog.open) pokemonDialog.showModal();
  document.body.classList.add("page--dialog-open");
}

function navigatePokemon(direction) {
  const index = visiblePokemon.findIndex(
    (pokemon) => pokemon.id === currentPokemonId,
  );
  const pokemon = visiblePokemon[index + direction];
  if (pokemon) openPokemon(pokemon.id);
}

function closePokemonDialog() {
  pokemonDialog.close();
}

function closeOnBackdrop(event) {
  const bounds = pokemonDialog.getBoundingClientRect();
  const outside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;
  if (event.target === pokemonDialog && outside) closePokemonDialog();
}

function handleDialogClose() {
  document.body.classList.remove("page--dialog-open");
}

function initDialogEvents() {
  document
    .querySelector("#prev-button")
    .addEventListener("click", () => navigatePokemon(-1));
  document
    .querySelector("#next-button")
    .addEventListener("click", () => navigatePokemon(1));
  document
    .querySelector("#close-dialog-button")
    .addEventListener("click", closePokemonDialog);
  pokemonDialog.addEventListener("click", closeOnBackdrop);
  pokemonDialog.addEventListener("close", handleDialogClose);
}
initDialogEvents();
