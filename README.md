# Pokédex

Explore the first 151 Pokémon in a responsive web app built with HTML, CSS, and vanilla JavaScript. Browse cards by Pokédex number, search by name, and open a card to see artwork, types, height, weight, and base stats.

## Run locally

Open [index.html](index.html) in a browser. No package installation or build step is required. The app needs an internet connection to fetch Pokémon data and images.

If you prefer a local server, run this command from the project directory with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local Pokédex](http://127.0.0.1:8000/) in your browser. Press **Ctrl+C** in the terminal to stop the server.

## Explore the Pokédex

- **Browse** the first 24 Pokémon and select **Load More** to add up to 24 more at a time.
- **Search** all 151 Pokémon, including those you haven't loaded yet. Enter at least three characters of a name or an exact three-digit Pokédex number such as `025`.
- **Compare** Pokémon with **Previous** and **Next** in the detail view. When a search is active, navigation stays within the results.
- **Reset** the search to return to the cards you had already loaded.

Try searching for `saur` to browse Bulbasaur, Ivysaur, and Venusaur in sequence.

## Project structure

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Search form, card grid, and detail dialog |
| [style.css](style.css) | Layout, responsive styles, and loading indicator |
| [script.js](script.js) | App initialization |
| [data.js](js/data.js) | Type colors and Pokémon display data helpers |
| [utils.js](js/utils.js) | HTML escaping helper |
| [pokemon.js](js/pokemon.js) | API requests, caching, batch loading, and card rendering |
| [search.js](js/search.js) | Name and number matching, search results, and reset |
| [pokemon-details.js](js/pokemon-details.js) | Detail dialog and Pokémon navigation |
| [templates.js](js/templates.js) | HTML templates for cards and details |

## Data and artwork

The app uses [PokéAPI](https://pokeapi.co/) for Pokémon data and artwork URLs. It keeps API requests in memory so repeated lookups can reuse the same data until the page reloads.
