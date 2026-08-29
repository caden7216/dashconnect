// ===== DashConnect =====
// Eight mini apps, each one fetching from a different public API.
// Every section has its own async function so they work independently.

// small helper so I do not repeat getElementById everywhere
const get = (id) => document.getElementById(id);

// ---------- 1. Dog API ----------
// https://dog.ceo/api/breeds/image/random
// The response looks like { message: "<image url>", status: "success" }
async function loadDog() {
  const box = get("dog-content");
  box.textContent = "Loading...";

  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();

    // destructuring: pull message out of the object
    const { message } = data;

    box.innerHTML = `<img src="${message}" alt="A random dog" />`;
  } catch (error) {
    box.innerHTML = `<p class="error">Could not load a dog. Try again.</p>`;
  }
}

// ---------- 2. Cat API ----------
// The response is an ARRAY with one object in it, so I need data[0].
async function loadCat() {
  const box = get("cat-content");
  box.textContent = "Loading...";

  try {
    const response = await fetch("https://api.thecatapi.com/v1/images/search");
    const data = await response.json();

    box.innerHTML = `<img src="${data[0].url}" alt="A random cat" />`;
  } catch (error) {
    box.innerHTML = `<p class="error">Could not load a cat. Try again.</p>`;
  }
}

// ---------- 3. Weather (Open-Meteo) ----------
// This one is nested: the temperature lives in data.current_weather.temperature
async function loadWeather() {
  const box = get("weather-content");
  box.textContent = "Loading...";

  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=42.27&longitude=-89.09" +
    "&current_weather=true&temperature_unit=fahrenheit&windspeed_unit=mph";

  try {
    const response = await fetch(url);
    const data = await response.json();

    const { temperature, windspeed, is_day } = data.current_weather;

    box.innerHTML = `
      <span class="big">${temperature}&deg;F</span>
      <span class="label">Rockford, Illinois</span>
      <p>Wind ${windspeed} mph &middot; ${is_day === 1 ? "Daytime" : "Night"}</p>
    `;
  } catch (error) {
    box.innerHTML = `<p class="error">Could not load the weather.</p>`;
  }
}

// ---------- 4. Currency (Frankfurter) ----------
// Response: { amount, base, date, rates: { EUR: 0.85 } }
async function loadCurrency() {
  const box = get("currency-content");
  box.textContent = "Loading...";

  try {
    const response = await fetch(
      "https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR"
    );
    const data = await response.json();

    box.innerHTML = `
      <span class="big">&euro;${data.rates.EUR}</span>
      <span class="label">1 US dollar in euros</span>
      <p>Rate from ${data.date}</p>
    `;
  } catch (error) {
    box.innerHTML = `<p class="error">Could not load the exchange rate.</p>`;
  }
}

// ---------- 5. TV Show (TVMaze) ----------
// I used TVMaze instead of TMDB because TMDB needs an API key and I did not
// want to put a key in a public repository.
async function loadShow() {
  const box = get("show-content");
  box.textContent = "Loading...";

  // pick a random show id
  const id = Math.floor(Math.random() * 250) + 1;

  try {
    const response = await fetch(`https://api.tvmaze.com/shows/${id}`);

    if (!response.ok) {
      throw new Error("That show id does not exist");
    }

    const show = await response.json();
    // some shows have no poster and some have no rating yet
    const image = show.image ? show.image.medium : "";
    const rating = show.rating.average ? `Rated ${show.rating.average}` : "Not rated yet";
    const genres = show.genres.length > 0 ? show.genres.join(", ") : "No genres listed";

    box.innerHTML = `
      ${image ? `<img src="${image}" alt="Poster for ${show.name}" />` : ""}
      <p><strong>${show.name}</strong></p>
      <span class="label">${genres} &middot; ${rating}</span>
    `;
  } catch (error) {
    box.innerHTML = `<p class="error">Could not load a show. Try again.</p>`;
  }
}

// ---------- 6. GitHub user ----------
// This one takes a username from the input box.
async function loadGithubUser(username) {
  const box = get("github-content");
  box.textContent = "Loading...";

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    // GitHub sends back a 404 if the user does not exist
    if (!response.ok) {
      throw new Error("User not found");
    }

    const user = await response.json();

    box.innerHTML = `
      <div class="profile">
        <img src="${user.avatar_url}" alt="Avatar for ${user.login}" />
        <strong>${user.name ? user.name : user.login}</strong>
        <span class="label">@${user.login}</span>
        <p>${user.public_repos} repos &middot; ${user.followers} followers</p>
      </div>
    `;
  } catch (error) {
    box.innerHTML = `<p class="error">Could not find that user.</p>`;
  }
}

// ---------- 7. Joke (JokeAPI) ----------
async function loadJoke() {
  const box = get("joke-content");
  box.textContent = "Loading...";

  try {
    const response = await fetch(
      "https://v2.jokeapi.dev/joke/Programming?type=single&safe-mode"
    );
    const data = await response.json();

    box.innerHTML = `<p class="joke-text">${data.joke}</p>`;
  } catch (error) {
    box.innerHTML = `<p class="error">Could not load a joke.</p>`;
  }
}

// ---------- 8. My pick: Pokemon (PokeAPI) ----------
async function loadPokemon() {
  const box = get("pokemon-content");
  box.textContent = "Loading...";

  const id = Math.floor(Math.random() * 151) + 1; // the original 151

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const pokemon = await response.json();

    // the artwork is buried a few levels down
    const image = pokemon.sprites.other["official-artwork"].front_default;

    // types is an array of objects, so map it down to just the names
    const types = pokemon.types.map((item) => item.type.name).join(", ");

    box.innerHTML = `
      <img src="${image}" alt="${pokemon.name}" />
      <p><strong>${pokemon.name}</strong></p>
      <span class="label">Type: ${types}</span>
    `;
  } catch (error) {
    box.innerHTML = `<p class="error">Could not load a Pokemon.</p>`;
  }
}

// ===== Button listeners =====
get("dog-button").addEventListener("click", loadDog);
get("cat-button").addEventListener("click", loadCat);
get("weather-button").addEventListener("click", loadWeather);
get("currency-button").addEventListener("click", loadCurrency);
get("show-button").addEventListener("click", loadShow);
get("joke-button").addEventListener("click", loadJoke);
get("pokemon-button").addEventListener("click", loadPokemon);

get("github-button").addEventListener("click", () => {
  const username = get("github-input").value.trim();

  if (username === "") {
    get("github-content").innerHTML = `<p class="error">Please type a username.</p>`;
    return;
  }

  loadGithubUser(username);
});

// let the user press Enter instead of clicking Search
get("github-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    get("github-button").click();
  }
});

// ===== Load everything when the page opens =====
loadDog();
loadCat();
loadWeather();
loadCurrency();
loadShow();
loadJoke();
loadPokemon();
loadGithubUser("caden7216");
