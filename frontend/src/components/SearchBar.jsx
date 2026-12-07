import { useEffect, useState } from "react";
import styles from "./SearchBar.module.css";
import { IoSearchOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import SearchSuggestions from "./SearchSuggestions";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [skipNextFetch, setSkipNextFetch] = useState(false);

  const handleSelectSuggestion = (selectedWord) => {
    setSkipNextFetch(true);
    setQuery(selectedWord);
    setShowResults(false);
  };

  const navigate = useNavigate();

  useEffect(() => {
    if (skipNextFetch) {
      setSkipNextFetch(false);
      return;
    }
    const trimmed = query.trim();
    if (trimmed.length === 0) {
      setResults([]);
      setShowResults(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const response = await api.get("/jobs/suggestions", {
          params: { query: trimmed },
        });
        setResults(response.data);
        setShowResults(response.data.length > 0);
      } catch (err) {
        console.log("Failed to fetch suggestions:", err);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowResults(false);
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/jobs?keyword=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className={styles["search-bar"]}>
        <IoSearchOutline />
        <input
          type="text"
          id="search-input"
          placeholder="Enter skills / designations / companies"
          className={styles["input-box"]}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onBlur={() => setShowResults(false)}
        />
        <button
          type="submit"
          className={`btn-solid theme-primary ${styles["search-btn"]}`}
        >
          Search
        </button>
      </form>
      {showResults && (
        <SearchSuggestions
          results={results}
          onSelect={handleSelectSuggestion}
        />
      )}
    </>
  );
};

export default SearchBar;
