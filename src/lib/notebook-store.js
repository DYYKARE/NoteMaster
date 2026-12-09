import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

const listeners = new Set();

export function refreshNotebooks() {
  listeners.forEach((listener) => listener());
}

export function useNotebooks() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    let alive = true;
    const load = () => {
      base44.entities.Notebook.list({ sort: "-updated_date", limit: 50 })
        .then((page) => {
          if (alive) setItems(page.items || []);
        })
        .catch(() => {
          if (alive) setItems([]);
        });
    };
    load();
    listeners.add(load);
    return () => {
      alive = false;
      listeners.delete(load);
    };
  }, []);

  return items;
}