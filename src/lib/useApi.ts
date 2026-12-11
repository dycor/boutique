import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

interface Result<T> {
  /** Requête à laquelle ce résultat répond. */
  key: string;
  data?: T;
  error?: Error;
}

/** Charge une ressource de l'API et expose les états chargement / erreur / données. */
export function useApi<T>(path: string) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<Result<T>>();
  const key = `${path}#${version}`;

  useEffect(() => {
    let cancelled = false;
    api.get<T>(path).then(
      (data) => {
        if (!cancelled) setResult({ key, data });
      },
      (error: Error) => {
        if (!cancelled) setResult({ key, error });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [path, key]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const loading = result?.key !== key;

  return {
    /** Dernières données reçues, conservées pendant un rechargement. */
    data: result?.data,
    error: loading ? undefined : result?.error,
    loading,
    reload,
  };
}
