import ReactMarkdown from "react-markdown";

const COMPONENTS = {
  h1: (props) => <h3 className="mb-2 mt-5 text-[17px] font-semibold text-foreground" {...props} />,
  h2: (props) => <h3 className="mb-2 mt-5 text-[15px] font-semibold text-foreground" {...props} />,
  h3: (props) => <h4 className="mb-1.5 mt-4 text-[14px] font-semibold text-foreground" {...props} />,
  p: (props) => <p className="my-2.5" {...props} />,
  ul: (props) => <ul className="my-2.5 list-disc space-y-1 pl-5" {...props} />,
  ol: (props) => <ol className="my-2.5 list-decimal space-y-1 pl-5" {...props} />,
  li: (props) => <li className="pl-0.5" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  em: (props) => <em className="italic" {...props} />,
  blockquote: (props) => (
    <blockquote className="my-3 border-l-2 border-border pl-3 text-muted-foreground" {...props} />
  ),
  hr: () => <hr className="my-4 border-border" />,
  a: (props) => (
    <a className="underline underline-offset-2" target="_blank" rel="noreferrer" {...props} />
  ),
  code: (props) => (
    <code className="rounded bg-secondary px-1 py-0.5 font-mono text-[12px]" {...props} />
  ),
  table: (props) => (
    <div className="my-3 overflow-x-auto">
      <table className="w-full border-collapse text-[13px]" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b border-border px-2 py-1 text-left font-semibold" {...props} />,
  td: (props) => <td className="border-b border-border/60 px-2 py-1" {...props} />,
};

export default function Markdown({ children, className = "" }) {
  return (
    <div className={`text-[14px] leading-relaxed text-foreground/90 ${className}`}>
      <ReactMarkdown components={COMPONENTS}>{children || ""}</ReactMarkdown>
    </div>
  );
}