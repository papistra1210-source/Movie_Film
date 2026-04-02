const apiKey = "48e8d782"; // remplace par ta clé OMDb
const movieContainer = document.getElementById("movie-container");
const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

// Test simple au chargement pour voir si ça marche
window.addEventListener("load", () => {
  fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=inception`)
    .then(res => res.json())
    .then(data => {
      if(data.Response === "True") {
        movieContainer.innerHTML = "";
        data.Search.forEach(movie => {
          const card = document.createElement("div");
          card.className = "card";
          card.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/220x330"}" alt="${movie.Title}">
            <h2>${movie.Title} (${movie.Year})</h2>
          `;
          movieContainer.appendChild(card);
        });
      } else {
        movieContainer.innerHTML = "<p>Aucun film trouvé 😕</p>";
      }
    })
    .catch(err => console.error("Erreur API:", err));
});

// Recherche par utilisateur
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if(!query) return;
  fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}`)
    .then(res => res.json())
    .then(data => {
      if(data.Response === "True") {
        movieContainer.innerHTML = "";
        data.Search.forEach(movie => {
          const card = document.createElement("div");
          card.className = "card";
          card.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/220x330"}" alt="${movie.Title}">
            <h2>${movie.Title} (${movie.Year})</h2>
          `;
          movieContainer.appendChild(card);
        });
      } else {
        movieContainer.innerHTML = "<p>Aucun film trouvé 😕</p>";
      }
    })
    .catch(err => console.error("Erreur API:", err));
});