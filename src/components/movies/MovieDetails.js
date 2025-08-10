import { useState, useEffect, useRef } from "react";
import Loader from "../common/Loader";
import StarRating from "../common/StarRating";
import { KEY } from "../../common/hooks/useMovies";
import { useKeyPress } from "../../common/hooks/useKeyPress";

export default function MovieDetails({
  selectedId,
  onCloseMovie,
  onAddWatchedMovie,
  watched,
}) {
  const [movie, setMovie] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [userRating, setUserRating] = useState(0);

  useKeyPress("Escape", onCloseMovie);

  // note: we don't necessarily need to use an effect
  // to manipulate refs. we just can't read/write it
  // in RENDER LOGIC, that is, in any place before the
  // component's `return` statement that is not a function.
  const countRef = useRef(0);
  // a use case for reading refs in render logic
  // is to initialize it. read more in react docs

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;

  function handleAdd() {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      year,
      poster,
      userRating,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split(" ").at(0)),
      countRatingDecisions: countRef.current,
    };

    onAddWatchedMovie(newWatchedMovie);
    onCloseMovie();
  }

  function handleSetRating(rating) {
    countRef.current++;
    setUserRating(rating);
  }

  useEffect(() => {
    document.title = `Movie | ${title || "Loading..."}`;

    // setTimeout(() => {
    //   document.title = `Movie | ${title}`;
    // }, 1000);

    return () => {
      document.title = "usePopcorn";
    };
  }, [title]);

  // useEffects with empty dependency arrays are executed in every REMOUNT, not re-render
  // if you do not provide a dependency array, then they are executed after every re-render.
  useEffect(() => {
    async function fetchMovieDetails() {
      setIsLoading(true);
      const res = await fetch(
        `http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`
      );

      if (!res.ok)
        throw new Error("Something went wrong with fetching movies.");

      const data = await res.json();
      setMovie(data);

      setIsLoading(false);
    }

    fetchMovieDetails();
  }, [selectedId]);

  return isLoading ? (
    <Loader />
  ) : (
    <div className="details">
      <header>
        <button className="btn-back" onClick={onCloseMovie}>
          &larr;
        </button>
        <img src={poster} alt={`Poster of ${title}`} />

        <div className="details-overview">
          <h2>{title}</h2>
          <p>
            {released} &bull; {runtime}
          </p>
          <p>{genre}</p>
          <p>⭐ {imdbRating} IMDb rating</p>
        </div>
      </header>
      <section>
        <div className="rating">
          {watched.some((item) => item.imdbID === selectedId) ? (
            <p>
              You rated this movie{" "}
              {watched.find((movie) => movie.imdbID === selectedId)?.userRating}{" "}
              🌟
            </p>
          ) : (
            <>
              <StarRating
                size={24}
                maxRating={10}
                onSetRating={(rating) => handleSetRating(rating)}
              />
              {userRating > 0 && (
                <button
                  className="btn-add"
                  onClick={() => {
                    handleAdd();
                    onCloseMovie();
                  }}>
                  + Add to watched list
                </button>
              )}
            </>
          )}
        </div>
        <p>
          <em>{plot}</em>
        </p>
        <p>Starring {actors}</p>
        <p>Directed by {director}</p>
      </section>
    </div>
  );
}
