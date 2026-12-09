export default function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-accent px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-primary">
      {children}
    </span>
  );
}