import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export function useNotebookData(notebookId) {
  const [notebook, setNotebook] = useState(null);
  const [sources, setSources] = useState([]);
  const [messages, setMessages] = useState([]);
  const [notes, setNotes] = useState([]);
  const [artifacts, setArtifacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const reloadSources = useCallback(async () => {
    const page = await base44.entities.Source.filter(
      { notebook_id: notebookId },
      { sort: "created_date", limit: 60 },
    );
    setSources(page.items || []);
  }, [notebookId]);

  const reload = useCallback(async () => {
    try {
      const [nb, srcPage, msgPage, notePage, artPage] = await Promise.all([
        base44.entities.Notebook.get(notebookId),
        base44.entities.Source.filter({ notebook_id: notebookId }, { sort: "created_date", limit: 60 }),
        base44.entities.Message.filter({ notebook_id: notebookId }, { sort: "created_date", limit: 200 }),
        base44.entities.Note.filter({ notebook_id: notebookId }, { sort: "-created_date", limit: 60 }),
        base44.entities.Artifact.filter({ notebook_id: notebookId }, { sort: "-created_date", limit: 40 }),
      ]);
      setNotebook(nb);
      setSources(srcPage.items || []);
      setMessages(msgPage.items || []);
      setNotes(notePage.items || []);
      setArtifacts(artPage.items || []);
    } catch (error) {
      if (error?.status === 404) setNotFound(true);
      else throw error;
    }
  }, [notebookId]);

  useEffect(() => {
    reload().finally(() => setLoading(false));
  }, [reload]);

  return {
    notebook,
    sources,
    messages,
    notes,
    artifacts,
    loading,
    notFound,
    reloadSources,
    setMessages,
    setNotes,
    setArtifacts,
  };
}