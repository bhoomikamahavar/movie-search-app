// https://www.omdbapi.com/?s=dhoom&apikey=10026531

const apiKey = "10026531";
const fetchMovie = async(movie_title) => {
    const resp = await fetch(
        `https://www.omdbapi.com/?s=${movie_title}&apikey=${apiKey}`
    );
    const data = await resp.json();
    console.log(data);
    return data;
}
// fetchMovie();

const searchTitle = async() => {
    const movie_title = document.querySelector("#moviesearch").value.trim();
    if(!movie_title){
        alert("Please enter a movie movie_title");
        return;
    }
    displayMovies( await fetchMovie(movie_title));
}

function displayMovies(data) {
    console.log(data);
    const movieResult = document.querySelector("#movieResult");
    movieResult.innerHTML = "";
    if( data.Response === "False" ){
        movieResult.innerHTML = `<div class='alert alert-danger'>No movies Found 😞 </div>`;
        return;
    }
    data.Search.forEach( (movie)=> {
        const movieResult = document.querySelector("#movieResult");
        movieResult.classList.add("movie");

        const movieDiv = document.createElement("div");
        movieDiv.classList.add("col-md-3", "col-12", "mb-3");
        
        movieDiv.innerHTML = `
            
                <div class="card movie-card">
                    <img src='${movie.Poster}' alt='${movie.Title}' />
                    <h3 class="mt-3">${movie.Title}</h3>
                    <p>${movie.Year}</p>
                </div>
            
        `;
        movieResult.appendChild(movieDiv);
    });
}