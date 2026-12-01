import { CopyButton } from "./CopyButton";

const KEYWORDS =
  "abstract|boolean|break|case|catch|class|const|continue|default|else|export|extends|false|final|finally|for|if|implements|import|int|interface|long|new|null|package|private|protected|public|return|static|switch|synchronized|this|throw|throws|true|try|var|void|while";

const TOKEN = new RegExp(
  [
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/.source, // 1 comment
    /("(?:[^"\\\n]|\\.)*")/.source, // 2 string
    /(@[A-Za-z]\w*)/.source, // 3 annotation
    `\\b(${KEYWORDS})\\b`, // 4 keyword
    /\b(\d[\d_]*L?)\b/.source, // 5 number
  ].join("|"),
  "g",
);

const COLORS = [
  "italic text-[#94A3B8]",
  "text-[#F5C97B]",
  "text-[#9CC9F0]",
  "text-[#77CB67]",
  "text-[#F5C97B]",
];

/** Colours the code without changing a single character of it. */
function highlight(code: string) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const group = match.slice(1).findIndex((value) => value !== undefined);
    if (match.index > last) parts.push(code.slice(last, match.index));
    parts.push(
      <span key={match.index} className={COLORS[group]}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  parts.push(code.slice(last));
  return parts;
}

export function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="overflow-hidden rounded-xl bg-[#0F172A]">
      <div className="flex items-center justify-between border-b border-white/10 pl-5 pr-2">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
          {lang ?? "code"}
        </span>
        <CopyButton
          text={code}
          label="Copy"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white/70 transition-colors duration-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
      </div>
      <pre className="overflow-x-auto p-5 text-sm leading-6 text-[#E2E8F0]" tabIndex={0}>
        <code className={lang ? `language-${lang}` : undefined}>{highlight(code)}</code>
      </pre>
    </div>
  );
}
