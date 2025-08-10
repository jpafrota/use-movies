import { useEffect, useState } from "react";

export function useLocalStorageState(initialState, key) {
  // this process of computing a value and then using it to
  // initialize state is called lazy evaluation.
  // we use PURE functions with no arguments to do so.
  // it's called only on initial render
  //
  // note:
  // do not call functions inside useState, they will
  // be called after every render but their value will simply
  // be ignored by useState
  const [value, setValue] = useState(() => {
    const storedMovies = localStorage.getItem(key);
    return storedMovies ? JSON.parse(storedMovies) : initialState;
  });

  // This is a very good use case for useEffect.
  // we are effectively synchronizing our state with an external system (localStorage).
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value, key]);

  return [value, setValue];
}
