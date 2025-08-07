
const API_KEY = "f8478d2c";

// DOM Elements
const searchBtn = document.getElementById("searchBtn");
const queryInput = document.getElementById("query");
const moviesContainer = document.getElementById("movies");

// Modal elements
const modal = document.getElementById("movieModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

// Search button click handler
searchBtn.addEventListener("click", () => {
  const query = queryInput.value.trim();
  if (query !== "") {
    fetchMovies(query); // Fetch movies if input is not empty
  } else {
    alert("Please enter a movie title.");
  }
});

//  Function: Fetch movie list by title
async function fetchMovies(query) {
  const url = `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`;

  try {
    const response = await fetch(url); // API Call
    const data = await response.json(); //  Parse JSON

    if (data.Response === "True") {
      displayMovies(data.Search); // Render list
    } else {
     moviesContainer.innerHTML = `
  <div class="no-results">
    <p>No results found. Try another title.</p>
  </div>
`;

    }
  } catch (error) {
    //  Error Handling for fetch failure
    console.error("Error fetching movie list:", error);
    moviesContainer.innerHTML = `<div class="error-box">Something went wrong. Please try again later.</div>`;
  }
}

// Function: Render movie cards in the DOM
function displayMovies(movies) {
  moviesContainer.innerHTML = ""; // Clear previous results

  movies.forEach((movie) => {
    // Use placeholder image if Poster not available
    const poster =
      movie.Poster !== "N/A"
        ? movie.Poster
        : "https://via.placeholder.com/250x350?text=No+Image";

    // Create card element
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    // Add card HTML
    movieCard.innerHTML = `
      <img src="${poster}" alt="${movie.Title}">
      <div class="movie-title">${movie.Title}</div>
      <div class="movie-year">${movie.Year}</div>
    `;

    // Click handler for card: fetch full movie details
    movieCard.addEventListener("click", async () => {
      const data = await fetchMovieDetails(movie.imdbID); // Fetch more info
      if (data) {
        showMovieModal(data); // Show in modal
      }
    });

    moviesContainer.appendChild(movieCard); // Add to DOM
  });
}

//  Function: Fetch full movie details using IMDb ID
async function fetchMovieDetails(imdbID) {
  const url = `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`;

  try {
    const response = await fetch(url); // API Call
    const data = await response.json(); //  Parse JSON

    if (data.Response === "True") {
      return data;
    } else {
      alert("Could not load movie details."); //  Movie not found
      return null;
    }
  } catch (error) {
    // Error Handling
    console.error("Error fetching movie details:", error);
    return null;
  }
}

// Function: Render modal with detailed movie info
function showMovieModal(movie) {
  // Use placeholder if no poster
  const poster =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/250x350?text=No+Image";

  //  Populate modal content
  modalContent.innerHTML = `
    <h2>${movie.Title} (${movie.Year})</h2>
    <img src="${poster}" alt="${movie.Title}" style="max-width: 200px; margin-bottom: 10px;">
    <p><strong>Genre:</strong> ${movie.Genre}</p>
    <p><strong>Language:</strong> ${movie.Language}</p>
    <p><strong>Runtime:</strong> ${movie.Runtime}</p>
    <p><strong>Director:</strong> ${movie.Director}</p>
    <p><strong>Actors:</strong> ${movie.Actors}</p>
    <p><strong>IMDb Rating:</strong> ${movie.imdbRating}</p>
    <p><strong>Plot:</strong> ${movie.Plot}</p>
  `;

  //  Display the modal
  modal.style.display = "block";
}

// Close modal when  is clicked
modalClose.addEventListener("click", () => {
  modal.style.display = "none";
});

//  Close modal when clicked outside of modal content
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
