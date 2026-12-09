import { useSearchParams } from "react-router";

/*
  Lee y escribe UN parámetro de la URL, con la misma forma que useState:
    const [search, setSearch] = useSearchParam("q");        // /productos?q=phone
    const [limit, setLimit] = useSearchParam("limit", "12");

  - Si el valor queda vacío (o es el de por defecto) se quita de la URL.
  - `replace: true` → no se guarda una entrada en el historial por cada tecla.
*/
export const useSearchParam = (key, defaultValue = "") => {
  const [searchParams, setSearchParams] = useSearchParams();
  const value = searchParams.get(key) ?? defaultValue;

  const setValue = (newValue) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (newValue && newValue !== defaultValue) next.set(key, newValue);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  };

  return [value, setValue];
};
