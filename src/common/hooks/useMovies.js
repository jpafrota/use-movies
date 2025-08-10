import { useEffect, useState } from "react";

export const KEY = "31a867ca";

export function useMovies(query, callback) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(
    function () {
      callback?.();
      const controller = new AbortController();

      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError(null);
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
            { signal: controller.signal }
          );

          if (!res.ok)
            throw new Error("Something went wrong with fetching movies.");

          const data = await res.json();
          if (data.Response === "False") throw new Error("Movie not found!");

          setMovies(data.Search);
          setIsLoading(false);
        } catch (err) {
          if (err.name !== "AbortError") {
            console.log(err.message);
            setError(err.message);
            setIsLoading(false);
          }
        }
      }

      if (query.length < 2) {
        setMovies([]);
        setError(null);
        return;
      }

      fetchMovies();

      return function () {
        setIsLoading(false);
        controller.abort();
      };
    },
    [query, callback]
  );

  return { movies, isLoading, error };
}
