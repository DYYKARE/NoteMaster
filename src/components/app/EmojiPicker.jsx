import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { COVER_EMOJI } from "@/lib/cover-emoji";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";

function EmojiGrid({ value, onPick, tile }) {
  return (
    <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-7">
      {COVER_EMOJI.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onPick(option)}
          aria-label={`Use ${option}`}
          aria-pressed={value === option}
          className={`${tile} grid aspect-square w-full place-items-center rounded-xl border text-2xl leading-none transition ${
            value === option
              ? "border-foreground bg-[hsl(var(--flash))]"
              : "border-border bg-card hover:border-foreground/30"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default function EmojiPicker({ value, onChange }) {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);

  if (!isMobile) {
    return (
      <div className="max-h-[248px] overflow-y-auto rounded-xl border border-border bg-secondary/40 p-2">
        <EmojiGrid value={value} onPick={onChange} tile="min-h-[44px]" />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex min-h-[56px] w-full items-center gap-3 rounded-xl border border-border bg-card px-3 text-left transition hover:border-foreground/30"
      >
        <span className="text-3xl leading-none">{value}</span>
        <span className="flex-1 text-sm text-muted-foreground">Choose a cover emoji</span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="max-h-[75vh] rounded-t-2xl p-0">
          <SheetHeader className="border-b border-border px-5 py-4 text-left">
            <SheetTitle className="font-heading text-base">Cover emoji</SheetTitle>
          </SheetHeader>
          <div className="max-h-[calc(75vh-64px)] overflow-y-auto p-4">
            <EmojiGrid
              value={value}
              tile="min-h-[48px]"
              onPick={(option) => {
                onChange(option);
                setOpen(false);
              }}
            />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}