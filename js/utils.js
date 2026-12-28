/** @format */

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function formatStatName(name) {
  return name.replace("special-", "Sp. ");
}

function formatPokemonId(id) {
  return String(id).padStart(3, "0");
}
