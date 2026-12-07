import styles from "./SearchSuggestions.module.css";

const SearchSuggestions = ({ results, onSelect }) => {
  if (!results || results.length === 0) return null;
  return (
    <div className={styles.dropLayer}>
      <ul className={styles.layerWrap}>
        {results.map((result, id) => (
          <li
            key={id}
            className={styles.tupleWrap}
            onMouseDown={() => {
              onSelect(result);
            }}
          >
            {result}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchSuggestions;
