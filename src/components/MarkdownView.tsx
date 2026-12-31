import { lazy, Suspense, type ReactNode } from "react";
import remarkGfm from "remark-gfm";
import { seconds } from "../core/youtube.ts";

const ReactMarkdown = lazy(() => import("react-markdown"));

function linkifyTimestamps(text: string): string {
  // Turn standalone timestamps like 2:14 or 1:04:12 into clickable #t= links
  // Avoid touching existing URLs or markdown links
  return text.replace(
    /(^|[\s(,;\[])(\d{1,2}:\d{2}(?::\d{2})?)(?=$|[\s),.;\]!?])/g,
    (full, prefix, stamp) => {
      if (prefix === "[") return full;
      const secs = seconds(stamp);
      return `${prefix}[${stamp}](#seek-${secs})`;
    },
  );
}

export function MarkdownView({
  content,
  onSeek,
  className = "",
}: {
  content: string;
  onSeek?: (sec: number) => void;
  className?: string;
}) {
  const processed = onSeek ? linkifyTimestamps(content) : content;

  return (
    <div className={`markdown-prose text-slate-700 dark:text-slate-300 ${className}`}>
      <Suspense fallback={<p className="whitespace-pre-wrap">{content}</p>}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href, children }: { href?: string; children?: ReactNode }) => {
              if (href && href.startsWith("#seek-") && onSeek) {
                const sec = Number(href.slice(6));
                return (
                  <button
                    type="button"
                    onClick={() => onSeek(sec)}
                    className="inline-flex items-center px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-700 dark:text-violet-300 font-mono text-xs font-medium hover:bg-violet-500/20 transition-colors cursor-pointer"
                  >
                    {children}
                  </button>
                );
              }
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-700 dark:text-violet-400 underline underline-offset-2 hover:text-violet-900 dark:hover:text-violet-300"
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {processed}
        </ReactMarkdown>
      </Suspense>
    </div>
  );
}
