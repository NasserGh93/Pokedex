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
  return typeColors[pokemon.types[0].type.name] || "#666";
}

function pokemonImage(pokemon) {
  return (
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default
  );
}
