import { ArrowUpRight } from "lucide-react";

// FlashFlow entry point, styled with NoteMaster's own tokens (no external palette).
export default function FlashFlowLink({ className = "" }) {
  return (
    <a
      href="https://flashflowstudy.com"
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-[13px] ${className}`}
    >
      FlashFlow
      <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
    </a>
  );
}