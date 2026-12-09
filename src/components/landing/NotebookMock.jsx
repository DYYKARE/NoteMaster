import { FileText, Headphones, Layers, Link2, ListChecks, NotebookPen, Sparkles } from "lucide-react";

const SOURCES = [
  { icon: FileText, label: "Lecture 4 — Rise of the Ottomans", meta: "PDF · 24 pages" },
  { icon: Link2, label: "Chapter 7: expansion", meta: "Link" },
  { icon: NotebookPen, label: "Seminar notes, week 6", meta: "Pasted text" },
];

const STUDIO = [
  { icon: Sparkles, label: "Study guide", meta: "Ready" },
  { icon: Layers, label: "Flashcards", meta: "12 cards" },
  { icon: ListChecks, label: "Quiz", meta: "8 questions" },
  { icon: Headphones, label: "Audio overview", meta: "6:42" },
];

export default function NotebookMock() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-[20px] border border-border bg-card shadow-[0_40px_90px_-55px_rgba(26,24,21,0.55)]"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-secondary/60 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-foreground/15" />
        <span className="h-2 w-2 rounded-full bg-foreground/15" />
        <span className="h-2 w-2 rounded-full bg-foreground/15" />
        <span className="ml-3 truncate text-[11px] font-medium text-muted-foreground">
          Ottoman Empire — midterm
        </span>
        <span className="ml-auto shrink-0 rounded-full bg-[hsl(var(--flash))] px-2 py-0.5 text-[10px] font-semibold text-[hsl(var(--flash-foreground))]">
          3 sources
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_148px] lg:grid-cols-[164px_1fr_148px]">
        <aside className="hidden flex-col gap-2 border-r border-border p-3 lg:flex">
          <p className="ff-eyebrow mb-1">Sources</p>
          {SOURCES.map(({ icon: Icon, label, meta }) => (
            <div key={label} className="rounded-lg border border-border/70 bg-background/60 p-2">
              <div className="flex items-start gap-1.5">
                <Icon className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground" strokeWidth={1.8} />
                <p className="text-[10px] font-medium leading-snug text-foreground">{label}</p>
              </div>
              <p className="mt-1 pl-[18px] text-[9px] text-muted-foreground">{meta}</p>
            </div>
          ))}
        </aside>

        <div className="flex flex-col gap-3 p-4">
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-foreground px-3 py-2 text-[11px] leading-snug text-background">
            Why did Ottoman expansion happen so quickly?
          </div>

          <div className="max-w-[95%]">
            <p className="mb-1.5 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <Sparkles className="h-2.5 w-2.5" strokeWidth={2} /> NoteMaster
            </p>
            <p className="text-[11px] leading-relaxed text-foreground/90">
              Three pressures compounded: <strong className="font-semibold">timar land grants</strong>{" "}
              tied cavalry service to conquest, <strong className="font-semibold">ghazi frontier politics</strong>{" "}
              rewarded raids, and a <strong className="font-semibold">flexible succession</strong> pushed
              princes outward to prove themselves.
              <span className="ml-1 inline-flex translate-y-[-1px] gap-0.5 align-middle">
                <span className="rounded bg-secondary px-1 py-[1px] text-[9px] font-semibold text-foreground">1</span>
                <span className="rounded bg-secondary px-1 py-[1px] text-[9px] font-semibold text-foreground">3</span>
              </span>
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              <span className="rounded-full border border-border px-2 py-0.5 text-[9px] text-muted-foreground">
                1 · Lecture 4
              </span>
              <span className="rounded-full border border-border px-2 py-0.5 text-[9px] text-muted-foreground">
                3 · Seminar notes
              </span>
            </div>
          </div>

          <div className="mt-1 flex items-center gap-2 rounded-xl border border-border bg-background px-2.5 py-2">
            <span className="text-[10px] text-muted-foreground">Ask your sources…</span>
            <span className="ml-auto grid h-5 w-5 place-items-center rounded-md bg-foreground text-[9px] text-background">
              ↑
            </span>
          </div>
        </div>

        <aside className="hidden flex-col gap-2 border-l border-border p-3 sm:flex">
          <p className="ff-eyebrow mb-1">Studio</p>
          {STUDIO.map(({ icon: Icon, label, meta }) => (
            <div
              key={label}
              className="rounded-lg border border-border/70 bg-background/60 px-2 py-1.5"
            >
              <div className="flex items-center gap-1.5">
                <Icon className="h-3 w-3 text-muted-foreground" strokeWidth={1.8} />
                <p className="text-[10px] font-medium text-foreground">{label}</p>
              </div>
              <p className="mt-0.5 pl-[18px] text-[9px] text-muted-foreground">{meta}</p>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}