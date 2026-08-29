# DashConnect: Build, Fetch, Display

My final JavaScript project for Coding Temple. It is a single page dashboard
split into a grid, where every cell is a mini app that fetches live data from a
different public API using `fetch()` and `async/await`.

Built with plain **HTML**, **CSS**, and **vanilla JavaScript**. No frameworks,
no build step, and no API keys.

## How to Run It

1. Clone the repo:
   ```bash
   git clone https://github.com/caden7216/dashconnect.git
   cd dashconnect
   ```
2. Open the folder in VS Code.
3. Right-click `index.html` → **Open with Live Server**.

You need an internet connection, since every card calls a live API.

## Project Structure

```
dashconnect/
├── index.html    # the eight cards in the grid
├── style.css     # grid layout and card styles
├── script.js     # one async function per API
├── favicon.png
└── README.md
```

## The Eight Mini Apps

| Card | API | What it shows |
| --- | --- | --- |
| 🐶 Random Dog | [Dog API](https://dog.ceo/dog-api/) | A random dog photo |
| 🐱 Random Cat | [The Cat API](https://thecatapi.com/) | A random cat photo |
| 🌤️ Weather | [Open-Meteo](https://open-meteo.com/) | Current temperature and wind for Rockford, IL |
| 💱 USD to EUR | [Frankfurter](https://frankfurter.dev/) | Today's exchange rate |
| 🎬 Random TV Show | [TVMaze](https://www.tvmaze.com/api) | A random show with its poster, genres, and rating |
| 🧑‍💻 GitHub User | [GitHub API](https://docs.github.com/en/rest) | Any user's avatar, repo count, and followers |
| 😂 Programming Joke | [JokeAPI](https://jokeapi.dev/) | A random programming joke |
| ⚡ Random Pokémon | [PokéAPI](https://pokeapi.co/) | A random Pokémon from the original 151 |

Every card has its own button so you can refresh just that one without
reloading the page.

## Different Response Shapes I Had to Handle

This was the part I learned the most from — every API hands back its data
differently:

- **Dog** returns a flat object, so `const { message } = data` was enough.
- **Cat** returns an **array** with one object inside, so I needed `data[0].url`.
- **Weather** is **nested** — the temperature is at
  `data.current_weather.temperature`, not at the top level.
- **Currency** puts the rate inside another object at `data.rates.EUR`.
- **Pokémon** buries the artwork at
  `pokemon.sprites.other["official-artwork"].front_default`, and the types are
  an array of objects, so I used `.map()` to pull out just the names.
- **GitHub** returns a `404` for a user that does not exist, so I had to check
  `response.ok` instead of assuming the request worked.

## Extras I Added

- **A search box** on the GitHub card, so you can look up any username (it also
  works if you press Enter instead of clicking Search)
- **Loading indicators** — every card says "Loading..." while it waits
- **Error handling** — each fetch is in a `try / catch`, and a failed call shows
  a red message in that card instead of breaking the rest of the page
- **Input validation** — searching with an empty box asks you to type a username
- **Responsive grid** using `repeat(auto-fit, minmax(280px, 1fr))`, so the cards
  reflow from three columns down to one on a phone

## Note on TMDB

The assignment suggested TMDB for the movies card, but TMDB requires an API key
and the repo has to be public for grading. Rather than commit a key, I used
**TVMaze**, which needs no key and returns similar data (title, poster, genres,
rating).

## ES6 Features Used

- `async` / `await` with `fetch()`
- Arrow functions
- Destructuring (`const { message } = data`)
- Template literals for building the HTML
- `.map()` and `.join()` for arrays
