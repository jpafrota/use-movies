import { useCallback, useState } from "react";
import Loader from "./components/common/Loader";
import ErrorMessage from "./components/common/ErrorMessage";
import NavBar from "./components/common/NavBar";
import SearchBox from "./components/common/SearchBox";
import NumResults from "./components/common/NumResults";
import Main from "./components/common/Main";
import Box from "./components/common/Box";
import WatchedSummary from "./components/movies/WatchedSummary";
import SearchedMoviesList from "./components/movies/SearchedMoviesList";
import WatchedMoviesList from "./components/movies/WatchedMoviesList";
import MovieDetails from "./components/movies/MovieDetails";
import { useMovies } from "./common/hooks/useMovies";
import { useLocalStorageState } from "./common/hooks/useLocalStorageState";

export const calculateAverage = (arr) => {
  return arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);
};

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const [watched, setWatched] = useLocalStorageState([], "watched");

  const handleCloseMovie = useCallback(() => setSelectedId(null), []);
  const { movies, isLoading, error } = useMovies(query, handleCloseMovie);

  function handleSelectMovie(id) {
    setSelectedId((selectedId) => (selectedId === id ? null : id));
  }

  function handleAddWatchedMovie(movie) {
    setWatched((watchedList) => [movie, ...watchedList]);
  }

  function handleDeleteWatched(id) {
    setWatched((watchedList) =>
      watchedList.filter((movie) => movie.imdbID !== id)
    );
  }

  return (
    <>
      <NavBar>
        <SearchBox query={query} setQuery={setQuery} />
        <NumResults movies={movies} />
      </NavBar>

      <Main>
        <Box>
          {!isLoading && !error && (
            <SearchedMoviesList
              onSelectMovie={handleSelectMovie}
              movies={movies}
            />
          )}
          {error && <ErrorMessage message={error} />}
          {isLoading && <Loader />}
        </Box>

        <Box>
          {selectedId ? (
            <MovieDetails
              selectedId={selectedId}
              onCloseMovie={handleCloseMovie}
              onAddWatchedMovie={handleAddWatchedMovie}
              watched={watched}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedMoviesList
                watched={watched}
                onDeleteWatched={handleDeleteWatched}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}
