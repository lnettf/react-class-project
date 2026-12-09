import { useEffect, useState } from "react";

/*
  Devuelve `value`, pero solo cuando lleva `delay` ms sin cambiar.
    const debouncedSearch = useDebounce(search, 500);
*/
export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};
