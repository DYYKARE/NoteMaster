import { Image } from "@/components/ui/image";
import { NOTEMASTER_ICON } from "@/lib/brand-assets";

export default function Brand({ className = "", size = "md" }) {
  const box = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const word = size === "sm" ? "text-[15px]" : "text-[17px]";
  const sub = size === "sm" ? "text-[9.5px]" : "text-[10px]";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={NOTEMASTER_ICON}
        alt=""
        fittingType="fit"
        className={`${box} shrink-0 rounded-[8px] object-contain`}
      />
      <span className="flex min-w-0 flex-col">
        <span
          className={`font-heading font-semibold leading-none tracking-[-0.02em] text-foreground ${word}`}
        >
          NoteMaster
        </span>
        <span className={`mt-[5px] font-medium leading-none text-muted-foreground ${sub}`}>
          by FlashFlow Study
        </span>
      </span>
    </span>
  );
}