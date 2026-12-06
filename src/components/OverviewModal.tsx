import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calculator, Search, Terminal, X } from 'lucide-react';
import { RetroTheme } from '../core/themes';
import {
  AppWindowKind,
  DesktopWindow,
  evaluateLauncherQuery,
  getWindowsForWorkspace,
} from '../core/workspace';

interface OverviewModalProps {
  open: boolean;
  theme: RetroTheme;
  activeWorkspace: number;
  windows: DesktopWindow[];
  onClose: () => void;
  onSelectWorkspace: (ws: number) => void;
  onFocusWindow: (windowId: string, workspace: number) => void;
  onMoveWindow: (windowId: string, targetWorkspace: number) => void;
  onLaunchApp: (kind: AppWindowKind) => void;
}

export const OverviewModal: React.FC<OverviewModalProps> = ({
  open,
  theme,
  activeWorkspace,
  windows,
  onClose,
  onSelectWorkspace,
  onFocusWindow,
  onMoveWindow,
  onLaunchApp,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const c = theme.colors;

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  if (!open) return null;

  const { mathResult, items } = evaluateLauncherQuery(query);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length > 0 && items[0].kind !== 'action') {
      onLaunchApp(items[0].kind);
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hyprland Overview and Application Launcher"
      className="fixed inset-0 z-50 flex flex-col items-center justify-start bg-black/70 px-4 pt-14 pb-6 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Launcher Box */}
      <div
        className="w-full max-w-2xl border-2 retro-window-shadow"
        style={{
          backgroundColor: c.surface,
          borderColor: c.borderActive,
          color: c.text,
          borderRadius: 'var(--retro-radius)',
        }}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2.5 border-b px-3.5 py-2.5"
          style={{ borderColor: c.border, backgroundColor: c.bg }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: c.accent }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps (terminal, dotfiles, btop, nvim, settings) or type = 1984 * 2..."
            aria-label="Launcher search"
            className="w-full bg-transparent font-terminal text-sm focus:outline-none"
            style={{ color: c.text }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close overview"
            className="flex h-6 w-6 items-center justify-center border"
            style={{ borderColor: c.border, backgroundColor: c.surface }}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </form>

        {/* Math evaluator result */}
        {mathResult && (
          <div
            className="flex items-center gap-2 border-b px-3.5 py-2 font-terminal text-sm"
            style={{ backgroundColor: c.surfaceAlt, borderColor: c.border, color: c.accent }}
          >
            <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{mathResult}</span>
          </div>
        )}

        {/* Matching App Results */}
        <div className="max-h-48 overflow-y-auto retro-scroll divide-y" style={{ borderColor: c.border }}>
          {items.length === 0 ? (
            <div className="px-4 py-3 text-xs" style={{ color: c.textMuted }}>
              No matching apps found. Try &quot;terminal&quot;, &quot;dotfiles&quot;, or &quot;btop&quot;.
            </div>
          ) : (
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.kind !== 'action') {
                    onLaunchApp(item.kind);
                    onClose();
                  }
                }}
                className="flex w-full items-center justify-between gap-3 px-3.5 py-2 text-left transition-colors hover:opacity-90"
                style={{ backgroundColor: c.surface, borderColor: c.border }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Terminal className="h-4 w-4 shrink-0" style={{ color: c.accent }} aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold">{item.title}</div>
                    <div className="truncate text-[11px]" style={{ color: c.textMuted }}>
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" style={{ color: c.textMuted }} aria-hidden="true" />
              </button>
            ))
          )}
        </div>
      </div>

      {/* Live 5-Workspace Overview Grid */}
      <div
        className="mt-5 w-full max-w-5xl border-2 p-4 retro-window-shadow"
        style={{
          backgroundColor: c.surface,
          borderColor: c.border,
          color: c.text,
          borderRadius: 'var(--retro-radius)',
        }}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display-retro text-xs tracking-wide">
            Workspace Overview (1 — 5)
          </h2>
          <span className="text-xs" style={{ color: c.textMuted }}>
            Click any workspace or window to jump directly
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[1, 2, 3, 4, 5].map((ws) => {
            const wsWindows = getWindowsForWorkspace(windows, ws);
            const isActive = ws === activeWorkspace;
            return (
              <div
                key={ws}
                className="flex flex-col border-2 p-2"
                style={{
                  backgroundColor: c.bg,
                  borderColor: isActive ? c.borderActive : c.border,
                  borderRadius: 'var(--retro-radius)',
                }}
              >
                <div className="mb-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectWorkspace(ws);
                      onClose();
                    }}
                    className="px-2 py-0.5 text-xs font-bold tabular-nums"
                    style={{
                      backgroundColor: isActive ? c.accent : c.surfaceAlt,
                      color: isActive ? c.accentFg : c.text,
                      borderRadius: 'var(--retro-radius)',
                    }}
                  >
                    WS {ws}
                  </button>
                  <span className="font-terminal text-[11px]" style={{ color: c.textMuted }}>
                    {wsWindows.length} win
                  </span>
                </div>

                <div className="flex min-h-[116px] flex-1 flex-col gap-1.5">
                  {wsWindows.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectWorkspace(ws);
                        onClose();
                      }}
                      className="flex flex-1 items-center justify-center border border-dashed text-[11px]"
                      style={{ borderColor: c.border, color: c.textMuted }}
                    >
                      Empty workspace
                    </button>
                  ) : (
                    wsWindows.map((win) => (
                      <div
                        key={win.id}
                        className="flex flex-col justify-between gap-1 border p-1.5"
                        style={{
                          backgroundColor: c.surface,
                          borderColor: c.border,
                          borderRadius: 'var(--retro-radius)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onFocusWindow(win.id, ws);
                            onClose();
                          }}
                          className="truncate text-left text-[11px] font-semibold hover:underline"
                        >
                          {win.appClass}
                        </button>
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate text-[10px]" style={{ color: c.textMuted }}>
                            {win.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => onMoveWindow(win.id, ws === 5 ? 1 : ws + 1)}
                            aria-label={`Move ${win.appClass} to workspace ${ws === 5 ? 1 : ws + 1}`}
                            className="shrink-0 border px-1 text-[10px]"
                            style={{ borderColor: c.border, color: c.accent }}
                          >
                            &rarr; {ws === 5 ? 1 : ws + 1}
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
