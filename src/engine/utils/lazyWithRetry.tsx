import React, { Component, lazy } from 'react';
import { AlertTriangle, Home, RotateCw } from 'lucide-react';

const RELOAD_STORAGE_KEY = 'varsity_chunk_reload_ts';
const RELOAD_COOLDOWN_MS = 15_000;

export function isDynamicImportError(error: unknown): boolean {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : '';
  return /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|Loading chunk [\d]+ failed|ChunkLoadError/i.test(
    message
  );
}

/**
 * Performs at most one automatic page reload within RELOAD_COOLDOWN_MS when a
 * stale Vite chunk or transient dev-server restart breaks a dynamic import.
 */
export function tryOneTimeChunkReload(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.sessionStorage.getItem(RELOAD_STORAGE_KEY);
    const lastTs = raw ? Number(raw) : 0;
    const now = Date.now();
    if (Number.isFinite(lastTs) && now - lastTs < RELOAD_COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(RELOAD_STORAGE_KEY, String(now));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Drop-in replacement for React.lazy that automatically retries transient
 * dynamic import failures and triggers a single guarded reload if a stale
 * chunk/module graph prevents loading.
 */
export function lazyWithRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  retries = 2
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
      try {
        return await factory();
      } catch (err) {
        lastError = err;
        if (!isDynamicImportError(err)) {
          throw err;
        }
        if (attempt < retries) {
          await wait(500 * (attempt + 1));
        }
      }
    }

    if (isDynamicImportError(lastError) && tryOneTimeChunkReload()) {
      // Keep Suspense fallback visible until the browser completes reload
      return new Promise<{ default: T }>(() => {});
    }
    throw lastError;
  });
}

interface ModuleErrorBoundaryProps {
  children: React.ReactNode;
  onGoHome?: () => void;
  resetKey?: string;
}

interface ModuleErrorBoundaryState {
  hasError: boolean;
}

export class ModuleErrorBoundary extends Component<
  ModuleErrorBoundaryProps,
  ModuleErrorBoundaryState
> {
  state: ModuleErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ModuleErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: ModuleErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        data-study-workspace="true"
        className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] px-4 text-[var(--text-primary)]"
      >
        <div className="w-full max-w-md rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-amber)]/30 bg-[var(--accent-amber)]/10 text-[var(--accent-amber)]">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            মডিউল লোড হতে সমস্যা হয়েছে
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            নেটওয়ার্ক বিচ্ছিন্নতা বা নতুন আপডেটের কারণে অধ্যায়টি লোড হয়নি। পেজটি রিলোড করলেই ঠিক হয়ে যাবে।
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-sage)] px-4 py-2 text-sm font-bold text-[#141715] transition-opacity hover:opacity-90 cursor-pointer"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
              <span>রিলোড করো</span>
            </button>
            {this.props.onGoHome && (
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false });
                  this.props.onGoHome?.();
                }}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>হোমে ফিরে যাও</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
}
