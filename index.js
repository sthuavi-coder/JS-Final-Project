// b04c8fbe
const movieListElement = document.querySelector('.movie__card--container');
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
let currentMovie = 'movie';

function getSkeletonHTML() {
    return `
    <div class="loading">
            <i class="fas fa-spinner fa-spin loading__spinner"></i>
          </div>`
}


async function renderMovie(movie, filter){
    movieListElement.innerHTML = getSkeletonHTML();
    await sleep(1000);
    const response = await fetch (`https://www.omdbapi.com/?apikey=b04c8fbe&s=${movie}`);
    const moviesData = await response.json();
    let moviesArray = moviesData.Search;

    if(!moviesArray) return;

    if (filter === 'A to Z') {
        moviesArray.sort((a, b) => a.Title.localeCompare(b.Title));
    }

    else if (filter === 'Most Recent') {
        moviesArray.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
    }

    movieListElement.innerHTML = moviesArray.slice(0, 6).map(movie => movieHTML(movie)).join('');
}

renderMovie(currentMovie);

function onSearchChange(event) {
    currentMovie = event.target.value;
    renderMovie(currentMovie);
}

function movieHTML(movie) {
   return `
        <div class="movie__card">
            <img class="movie__card--img" src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'}" alt="${movie.Title}">
            <div class="movie__card--detail">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
                <p class="movie__type">${movie.Type}</p> 
            </div>
        </div>`;
}

function sortMovies(event) {
    const filter = event.target.value;
    renderMovie(currentMovie, filter);
}







