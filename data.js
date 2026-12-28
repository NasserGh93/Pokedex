/** @format */

const typeColors = {
  normal: "#A8A878",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#D7AC12",
  grass: "#78A840",
  ice: "#60A8A8",
  fighting: "#C03028",
  poison: "#A040A0",
  ground: "#B89B50",
  flying: "#8870C0",
  psychic: "#D84878",
  bug: "#889818",
  rock: "#A09038",
  ghost: "#705898",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#8888A0",
  fairy: "#D878A0",
};

function typeColor(pokemon) {
  return typeColorByName(pokemon.types[0].type.name);
}

function pokemonImage(pokemon) {
  return (
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default
  );
}

function formatWeight(pokemon) {
  return `${pokemon.weight / 10} kg`;
}

function formatHeight(pokemon) {
  return `${pokemon.height / 10} m`;
}

function typeColorByName(name) {
  return typeColors[name] || "#666";
}

function prepareTypeBadges(types) {
  return types
    .map(({ type }) =>
      typeBadgeTemplate(escapeHtml(type.name), typeColorByName(type.name)),
    )
    .join("");
}

function prepareStats(stats) {
  return stats
    .map(({ stat, base_stat: value }) =>
      statTemplate(
        escapeHtml(formatStatName(stat.name)),
        value,
        `${escapeHtml(stat.name)}: ${value}`,
      ),
    )
    .join("");
}

function prepareCardData(pokemon) {
  return {
    ...pokemon,
    displayName: escapeHtml(pokemon.name),
    displayId: formatPokemonId(pokemon.id),
    imageUrl: pokemonImage(pokemon),
    primaryTypeColor: typeColor(pokemon),
    typeBadgesHtml: prepareTypeBadges(pokemon.types),
  };
}
