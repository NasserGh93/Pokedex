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

function openPokemon(id) {
  return withLoading(() => {
    document.querySelector("#dialog-error").textContent = "";
    const pokemon = visiblePokemon.find((entry) => entry.id === id);
    showPokemonDialog(pokemon);
  }, false);
}

function showPokemonDialog(pokemon) {
  currentPokemonId = pokemon.id;
  document.querySelector("#dialog-content").innerHTML =
    detailsTemplate(prepareDetailsData(pokemon));
  pokemonDialog.style.setProperty("--type-color", typeColor(pokemon));
  pokemonDialog.setAttribute("aria-labelledby", "dialog-title");
  if (!pokemonDialog.open) pokemonDialog.showModal();
  document.body.classList.add("page--dialog-open");
}

function prepareDetailsData(pokemon) {
  const preparedPokemon = {
    ...prepareCardData(pokemon),
    statsHtml: prepareStats(pokemon.stats),
    displayWeight: formatWeight(pokemon),
    displayHeight: formatHeight(pokemon),
  };
  return {
    ...preparedPokemon,
    profileHtml: profileTemplate(preparedPokemon),
    aboutHtml: aboutTemplate(preparedPokemon),
  };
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
