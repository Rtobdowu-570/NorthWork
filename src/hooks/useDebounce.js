import { useState, useEffect } from "react";

export function useDebounce(value, delay = 300) {
  const [debounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const timeDelay = setTimeout(() => {
      setDebounceValue(value);
    }, delay);
    return () => clearTimeout(timeDelay);
  }, [value, delay]);
  return debounceValue;
}
