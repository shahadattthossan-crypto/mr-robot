import React, { useCallback, useLayoutEffect, useMemo, useRef } from 'react';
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

const MIN_AUTO_FIT_SCALE = 0.78;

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
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  const lastWidthRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);

  const fitFormulaToContainer = useCallback((force = false) => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const available = outer.clientWidth;
    if (available <= 0) return;
    if (!force && Math.abs(available - lastWidthRef.current) < 1) return;
    lastWidthRef.current = available;

    // Reset to natural 100% em scale momentarily to measure true unscaled glyph width
    inner.style.fontSize = '100%';
    inner.style.minWidth = '0px';
    const natural = inner.scrollWidth;
    inner.style.minWidth = '100%';

    if (natural > available + 1) {
      const ratio = Math.max(MIN_AUTO_FIT_SCALE, (available - 4) / natural);
      inner.style.fontSize = `${(ratio * 100).toFixed(1)}%`;
    } else {
      inner.style.fontSize = '';
    }
  }, []);

  useLayoutEffect(() => {
    if (!html) return;
    lastWidthRef.current = -1;
    fitFormulaToContainer(true);

    const outer = outerRef.current;
    let observer: ResizeObserver | null = null;
    if (outer && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        if (Math.abs(outer.clientWidth - lastWidthRef.current) < 1) return;
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
        }
        rafIdRef.current = requestAnimationFrame(() => {
          rafIdRef.current = null;
          fitFormulaToContainer(false);
        });
      });
      observer.observe(outer);
    }

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
        }
        rafIdRef.current = requestAnimationFrame(() => {
          rafIdRef.current = null;
          fitFormulaToContainer(true);
        });
      });
    }

    return () => {
      cancelled = true;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      observer?.disconnect();
    };
  }, [html, fitFormulaToContainer]);

  if (!html) {
    return (
      <div className={`study-math-display py-1 text-center ${className}`}>
        {renderLatexFallback(latex.trim())}
      </div>
    );
  }

  return (
    <div ref={outerRef} className={`study-math-display ${className}`}>
      <div
        ref={innerRef}
        className="study-math-display-inner"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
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
            className="study-inline-math"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};
