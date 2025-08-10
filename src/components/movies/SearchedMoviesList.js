import Movie from "./Movie";

export default function SearchedMoviesList({ movies, onSelectMovie }) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <Movie
          key={movie.imdbID}
          movie={movie}
          onSelectMovie={onSelectMovie}>
          <p>
            <span>🗓</span>
            <span>{movie.Year}</span>
          </p>
        </Movie>
      ))}
    </ul>
  );
}
