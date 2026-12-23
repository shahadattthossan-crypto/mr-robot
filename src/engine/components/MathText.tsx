import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTextProps {
  text: string;
  className?: string;
}

interface MathDisplayBlockProps {
  latex: string;
  className?: string;
}

type Segment =
  | { kind: 'display-math'; value: string }
  | { kind: 'inline-math'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'text'; value: string };

const TOKEN_REGEX = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$|\*\*[^*]+\*\*)/g;

function parseSegments(input: string): Segment[] {
  const result: Segment[] = [];
  let lastIndex = 0;

  for (const match of input.matchAll(TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      result.push({ kind: 'text', value: input.slice(lastIndex, idx) });
    }

    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      result.push({ kind: 'display-math', value: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      result.push({ kind: 'inline-math', value: raw.slice(1, -1).trim() });
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      result.push({ kind: 'bold', value: raw.slice(2, -2) });
    } else {
      result.push({ kind: 'text', value: raw });
    }
    lastIndex = idx + raw.length;
  }

  if (lastIndex < input.length) {
    result.push({ kind: 'text', value: input.slice(lastIndex) });
  }
  return result;
}

function renderLatexFallback(latex: string): React.ReactNode {
  const fracMatch = latex.match(/^(.*)\\frac\{([^{}]+)\}\{([^{}]+)\}(.*)$/);
  if (fracMatch) {
    const [, before, num, den, after] = fracMatch;
    return (
      <span className="font-mono text-sm">
        {before}
        <span className="math-fallback-frac">
          <span className="math-fallback-num">{num}</span>
          <span className="math-fallback-den">{den}</span>
        </span>
        {after}
      </span>
    );
  }
  return <code className="font-mono text-sm">{latex}</code>;
}

function renderKatexHtml(latex: string, displayMode: boolean): string | null {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: true,
      strict: false,
      trust: false,
    });
  } catch {
    return null;
  }
}

export const MathDisplayBlock: React.FC<MathDisplayBlockProps> = ({ latex, className = '' }) => {
  const html = useMemo(() => renderKatexHtml(latex.trim(), true), [latex]);

  if (!html) {
    return (
      <div className={`overflow-x-auto py-1 text-center ${className}`}>
        {renderLatexFallback(latex.trim())}
      </div>
    );
  }

  return (
    <div
      className={`overflow-x-auto no-scrollbar py-0.5 text-center [&_.katex-display]:my-1 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const segments = useMemo(() => parseSegments(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
        }
        if (seg.kind === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-[var(--text-primary)]">
              <MathText text={seg.value} />
            </strong>
          );
        }
        if (seg.kind === 'display-math') {
          return <MathDisplayBlock key={idx} latex={seg.value} className="my-1.5" />;
        }
        const html = renderKatexHtml(seg.value, false);
        if (!html) {
          return <React.Fragment key={idx}>{renderLatexFallback(seg.value)}</React.Fragment>;
        }
        return (
          <span
            key={idx}
            className="inline-block align-middle"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};
