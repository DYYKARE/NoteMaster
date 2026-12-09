import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { addFileSource, addLinkSource } from "@/lib/notebook-fns";
import { countWords } from "@/lib/link-extract";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

const TABS = [
  { id: "file", label: "Upload" },
  { id: "link", label: "Link" },
  { id: "text", label: "Paste text" },
];

export default function AddSourceDialog({ open, onOpenChange, notebookId, onAdded }) {
  const [tab, setTab] = useState("file");
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const reset = () => {
    setUrl("");
    setTitle("");
    setText("");
    setFile(null);
    setError("");
  };

  const close = (next) => {
    onOpenChange(next);
    if (!next) reset();
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (tab === "file") {
        if (!file) throw new Error("Choose a file first.");
        const textLike = /\.(txt|md|markdown|csv)$/i.test(file.name) || file.type.startsWith("text/");
        if (textLike) {
          const content = (await file.text()).slice(0, 40000);
          if (content.trim().length < 20) throw new Error("That file looks empty.");
          await base44.entities.Source.create({
            notebook_id: notebookId,
            title: file.name.replace(/\.[a-z0-9]+$/i, "").slice(0, 140),
            kind: "text",
            content,
            char_count: content.length,
            word_count: countWords(content),
          });
        } else {
          const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
          await addFileSource({ data: { notebookId, fileUri: file_uri, filename: file.name } });
        }
      } else if (tab === "link") {
        if (!url.trim()) throw new Error("Paste a link first.");
        await addLinkSource({ data: { notebookId, url: url.trim() } });
      } else {
        if (!title.trim()) throw new Error("Give this source a title.");
        if (text.trim().length < 40) throw new Error("Paste a bit more text.");
        const content = text.trim().slice(0, 40000);
        await base44.entities.Source.create({
          notebook_id: notebookId,
          title: title.trim().slice(0, 140),
          kind: "text",
          content,
          char_count: content.length,
          word_count: countWords(content),
        });
      }
      await onAdded();
      close(false);
    } catch (err) {
      setError(err?.message || "That did not work. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading">Add a source</DialogTitle>
          <DialogDescription>
            NoteMaster reads it once, then answers only from what it read.
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-1 rounded-lg bg-secondary p-1">
          {TABS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setTab(option.id)}
              className={`flex-1 rounded-md px-3 py-1.5 text-[13px] font-medium transition ${
                tab === option.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-4">
          {tab === "file" && (
            <div className="space-y-2">
              <Label htmlFor="source-file">PDF, notes or text file</Label>
              <Input
                id="source-file"
                type="file"
                accept=".pdf,.txt,.md,.markdown,.csv"
                onChange={(event) => setFile(event.target.files?.[0] || null)}
              />
              <p className="text-[12px] text-muted-foreground">
                PDFs and documents are read and stored privately — only you can open them.
              </p>
            </div>
          )}

          {tab === "link" && (
            <div className="space-y-2">
              <Label htmlFor="source-url">Page URL</Label>
              <Input
                id="source-url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://en.wikipedia.org/wiki/Ottoman_Empire"
                autoFocus
              />
              <p className="text-[12px] text-muted-foreground">
                NoteMaster keeps the readable text of the page, not the link itself.
              </p>
            </div>
          )}

          {tab === "text" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="source-title">Title</Label>
                <Input
                  id="source-title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Seminar notes, week 6"
                  maxLength={140}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="source-text">Text</Label>
                <Textarea
                  id="source-text"
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  rows={7}
                  placeholder="Paste lecture notes, a chapter, or an article…"
                />
              </div>
            </>
          )}

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" className="w-full" disabled={busy}>
            {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {busy ? "Reading…" : "Add source"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}