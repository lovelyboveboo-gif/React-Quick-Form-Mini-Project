// "Avatar (2009)"
export function formatMovieTitle(movie) {
  return `${movie.title} (${movie.year})`;
}

export function findMovieByTitle(movies, title) {
  return movies.find((movie) => movie.title === title);
}
