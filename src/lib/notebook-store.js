import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

const listeners = new Set();

export function refreshNotebooks() {
  listeners.forEach((listener) => listener());
}

async function withSourceCounts(notebooks) {
  return Promise.all(
    notebooks.map(async (notebook) => {
      if (notebook.description?.trim()) return notebook;
      try {
        const sourceCount = await base44.entities.Source.count({ notebook_id: notebook.id });
        return { ...notebook, sourceCount };
      } catch (error) {
        console.warn("Could not count sources for notebook", notebook.id, error);
        return notebook;
      }
    }),
  );
}

export function useNotebooks({ withSourceCounts: includeSourceCounts = false } = {}) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [revision, setRevision] = useState(0);

  const retry = useCallback(() => setRevision((current) => current + 1), []);

  useEffect(() => {
    let alive = true;
    const load = () => {
      setLoading(true);
      setError(null);
      base44.entities.Notebook.list({ sort: "-updated_date", limit: 50 })
        .then((page) => {
          const notebooks = page.items || [];
          return includeSourceCounts ? withSourceCounts(notebooks) : notebooks;
        })
        .then((notebooks) => {
          if (alive) {
            setItems(notebooks);
            setLoading(false);
          }
        })
        .catch((loadError) => {
          if (alive) {
            setError(loadError);
            setLoading(false);
          }
        });
    };
    load();
    listeners.add(load);
    return () => {
      alive = false;
      listeners.delete(load);
    };
  }, [revision, includeSourceCounts]);

  return { items, error, loading, retry };
}