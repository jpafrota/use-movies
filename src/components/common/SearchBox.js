import { useEffect, useRef } from "react";
import { useKeyPress } from "../../common/hooks/useKeyPress";

export default function SearchBox({ query, setQuery }) {
  const inputElement = useRef(null);

  useKeyPress("Enter", () => {
    if (document.activeElement === inputElement.current) return;

    inputElement.current.focus();
    setQuery("");
  });

  useEffect(() => {
    inputElement.current.focus();
  }, []);

  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      ref={inputElement}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
