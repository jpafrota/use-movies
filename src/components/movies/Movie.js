export default function Movie({ movie, onSelectMovie, children }) {
  return (
    <li
      onClick={() => {
        onSelectMovie(movie.imdbID);
      }}
      key={movie.imdbID}>
      <img
        src={movie.Poster || movie.poster}
        alt={`${movie.Title || movie.title} poster`} />
      <h3>{movie.Title || movie.title}</h3>
      <div>{children}</div>
    </li>
  );
}
