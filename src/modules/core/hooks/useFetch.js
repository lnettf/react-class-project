import { useEffect, useState } from "react";

/*
  Hook propio que agrupa el patrón de fetch que repetíamos en todas las páginas:
  isLoading + error + AbortController.

    const { data, isLoading, error } = useFetch(url);

  - Cada vez que cambia `url` vuelve a pedir los datos y cancela la petición anterior.
  - Si la respuesta no es ok, `error.status` tiene el código (404, 500...).
*/
export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          const err = new Error(`Error ${res.status} al cargar los datos`);
          err.status = res.status;
          throw err;
        }
        setData(await res.json());
      } catch (err) {
        if (err.name === "AbortError") return;
        setData(null);
        setError(err);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, [url]);

  return { data, isLoading, error };
};
