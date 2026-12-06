import React, { useState } from 'react';
import { Check, FileText, Image as ImageIcon, Sliders, X } from 'lucide-react';
import {
  RetroTheme,
  RetroThemeId,
  RiceConfig,
  ScanlineMode,
  TERMINAL_FONT_OPTIONS,
  TerminalAppId,
  TerminalFontId,
  THEME_LIST,
  UI_FONT_OPTIONS,
  UiFontId,
} from '../core/themes';

interface LeftSidebarProps {
  open: boolean;
  theme: RetroTheme;
  config: RiceConfig;
  notes: string;
  onClose: () => void;
  onSelectTheme: (id: RetroThemeId) => void;
  onUpdateConfig: (patch: Partial<RiceConfig>) => void;
  onChangeNotes: (text: string) => void;
}

type LeftTab = 'wallpapers' | 'appearance' | 'notes';
type ThemeFilter = 'all' | 'light' | 'dark';

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  open,
  theme,
  config,
  notes,
  onClose,
  onSelectTheme,
  onUpdateConfig,
  onChangeNotes,
}) => {
  const [tab, setTab] = useState<LeftTab>('wallpapers');
  const [themeFilter, setThemeFilter] = useState<ThemeFilter>('all');
  const c = theme.colors;

  if (!open) return null;

  const visibleThemes = THEME_LIST.filter((t) => {
    if (themeFilter === 'light') return !t.isDark;
    if (themeFilter === 'dark') return t.isDark;
    return true;
  });

  return (
    <aside
      aria-label="Left tools and theme sidebar"
      className="fixed top-12 bottom-2 left-2 z-30 flex w-[340px] max-w-[calc(100vw-16px)] flex-col border-2 retro-window-shadow"
      style={{
        backgroundColor: c.surface,
        borderColor: c.borderActive,
        color: c.text,
        borderRadius: 'var(--retro-radius)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between border-b px-3 py-2"
        style={{ backgroundColor: c.surfaceAlt, borderColor: c.border }}
      >
        <span className="font-display-retro text-xs tracking-wide">
          Retro Rice Hub
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close left sidebar"
          className="flex h-6 w-6 items-center justify-center border hover:opacity-80"
          style={{ borderColor: c.border, backgroundColor: c.surface }}
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Segmented Tab Controls */}
      <div
        className="grid grid-cols-3 gap-1 border-b p-1.5"
        style={{ borderColor: c.border, backgroundColor: c.bg }}
      >
        <button
          type="button"
          onClick={() => setTab('wallpapers')}
          className="flex items-center justify-center gap-1.5 px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors"
          style={{
            backgroundColor: tab === 'wallpapers' ? c.accent : 'transparent',
            color: tab === 'wallpapers' ? c.accentFg : c.textMuted,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Themes</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('appearance')}
          className="flex items-center justify-center gap-1.5 px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors"
          style={{
            backgroundColor: tab === 'appearance' ? c.accent : 'transparent',
            color: tab === 'appearance' ? c.accentFg : c.textMuted,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Fonts</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('notes')}
          className="flex items-center justify-center gap-1.5 px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors"
          style={{
            backgroundColor: tab === 'notes' ? c.accent : 'transparent',
            color: tab === 'notes' ? c.accentFg : c.textMuted,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Notes</span>
        </button>
      </div>

      {/* Body */}
      <div className="retro-scroll flex-1 overflow-y-auto p-3 space-y-3">
        {tab === 'wallpapers' && (
          <>
            <p className="text-xs leading-relaxed" style={{ color: c.textMuted }}>
              Selecting a wallpaper runs <span className="font-terminal">switchwall.sh</span> in retro mode—updating the desktop backdrop, bar, borders, and terminal palette simultaneously.
            </p>
            <div
              className="grid grid-cols-3 gap-1 border p-1"
              style={{ borderColor: c.border, backgroundColor: c.bg, borderRadius: 'var(--retro-radius)' }}
            >
              {(['all', 'light', 'dark'] as ThemeFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setThemeFilter(f)}
                  className="py-1 text-xs font-medium capitalize whitespace-nowrap"
                  style={{
                    backgroundColor: themeFilter === f ? c.secondary : 'transparent',
                    color: themeFilter === f ? c.accentFg : c.textMuted,
                    borderRadius: 'var(--retro-radius)',
                  }}
                >
                  {f === 'all' ? `All (${THEME_LIST.length})` : f}
                </button>
              ))}
            </div>
            <div className="space-y-2.5">
              {visibleThemes.map((item) => {
                const active = item.id === config.themeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTheme(item.id)}
                    className="group w-full overflow-hidden border text-left transition-colors"
                    style={{
                      backgroundColor: active ? c.surfaceAlt : c.bg,
                      borderColor: active ? c.borderActive : c.border,
                      borderRadius: 'var(--retro-radius)',
                    }}
                  >
                    <div className="relative h-24 w-full overflow-hidden border-b" style={{ borderColor: c.border, backgroundColor: item.colors.bg }}>
                      <img
                        src={item.wallpaper}
                        alt={`${item.name} retro desktop wallpaper`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 p-2.5">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-semibold">
                          <span className="truncate">{item.name}</span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" style={{ color: c.accent }} aria-hidden="true" />}
                        </div>
                        <div className="text-[11px]" style={{ color: c.textMuted }}>
                          {item.era} · {item.isDark ? 'Dark' : 'Light'} · {item.wallpaperTitle}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
                        <span className="h-3.5 w-3.5 border" style={{ backgroundColor: item.colors.bg, borderColor: item.colors.border }} />
                        <span className="h-3.5 w-3.5 border" style={{ backgroundColor: item.colors.accent, borderColor: item.colors.border }} />
                        <span className="h-3.5 w-3.5 border" style={{ backgroundColor: item.colors.secondary, borderColor: item.colors.border }} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {tab === 'appearance' && (
          <div className="space-y-4">
            {/* UI Font */}
            <div className="space-y-1.5">
              <label htmlFor="sidebar-ui-font" className="block text-xs font-semibold">
                Desktop Shell & UI Font
              </label>
              <select
                id="sidebar-ui-font"
                value={config.uiFont}
                onChange={(e) => onUpdateConfig({ uiFont: e.target.value as UiFontId })}
                className="w-full border px-2.5 py-1.5 text-xs"
                style={{
                  backgroundColor: c.bg,
                  borderColor: c.border,
                  color: c.text,
                  borderRadius: 'var(--retro-radius)',
                }}
              >
                {UI_FONT_OPTIONS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label} — {f.eraNote}
                  </option>
                ))}
              </select>
            </div>

            {/* Terminal App */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold">Default Terminal Emulator</span>
              <div className="grid grid-cols-3 gap-1">
                {(['foot', 'kitty', 'cool-retro-term'] as TerminalAppId[]).map((app) => (
                  <button
                    key={app}
                    type="button"
                    onClick={() => onUpdateConfig({ terminalApp: app })}
                    className="border px-2 py-1.5 text-xs font-terminal whitespace-nowrap"
                    style={{
                      backgroundColor: config.terminalApp === app ? c.accent : c.bg,
                      color: config.terminalApp === app ? c.accentFg : c.text,
                      borderColor: config.terminalApp === app ? c.borderActive : c.border,
                      borderRadius: 'var(--retro-radius)',
                    }}
                  >
                    {app === 'cool-retro-term' ? 'CRT-Term' : app}
                  </button>
                ))}
              </div>
            </div>

            {/* Terminal Font */}
            <div className="space-y-1.5">
              <label htmlFor="sidebar-term-font" className="block text-xs font-semibold">
                Terminal Monospace Font
              </label>
              <select
                id="sidebar-term-font"
                value={config.terminalFont}
                onChange={(e) => {
                  const nextId = e.target.value as TerminalFontId;
                  const opt = TERMINAL_FONT_OPTIONS.find((f) => f.id === nextId);
                  onUpdateConfig({
                    terminalFont: nextId,
                    terminalFontSize: opt ? opt.defaultSize : config.terminalFontSize,
                  });
                }}
                className="w-full border px-2.5 py-1.5 text-xs"
                style={{
                  backgroundColor: c.bg,
                  borderColor: c.border,
                  color: c.text,
                  borderRadius: 'var(--retro-radius)',
                }}
              >
                {TERMINAL_FONT_OPTIONS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label} — {f.note}
                  </option>
                ))}
              </select>
            </div>

            {/* Terminal Font Size */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sidebar-term-size" className="font-semibold">
                  Terminal Font Size
                </label>
                <span className="font-terminal tabular-nums" style={{ color: c.accent }}>
                  {config.terminalFontSize}pt
                </span>
              </div>
              <input
                id="sidebar-term-size"
                type="range"
                min={11}
                max={20}
                value={config.terminalFontSize}
                onChange={(e) => onUpdateConfig({ terminalFontSize: Number(e.target.value) })}
                className="w-full accent-current"
                style={{ color: c.accent }}
              />
            </div>

            {/* Scanlines */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold">CRT Scanlines Overlay</span>
              <div className="grid grid-cols-3 gap-1">
                {(['off', 'subtle', 'heavy'] as ScanlineMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onUpdateConfig({ scanlines: mode })}
                    className="border px-2 py-1.5 text-xs capitalize whitespace-nowrap"
                    style={{
                      backgroundColor: config.scanlines === mode ? c.accent : c.bg,
                      color: config.scanlines === mode ? c.accentFg : c.text,
                      borderColor: config.scanlines === mode ? c.borderActive : c.border,
                      borderRadius: 'var(--retro-radius)',
                    }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Window Rounding & Gaps */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <span className="block text-xs font-semibold">Corner Radius</span>
                <div className="flex gap-1">
                  {[0, 2, 4].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => onUpdateConfig({ borderRadius: r })}
                      className="flex-1 border py-1 text-xs tabular-nums"
                      style={{
                        backgroundColor: config.borderRadius === r ? c.accent : c.bg,
                        color: config.borderRadius === r ? c.accentFg : c.text,
                        borderColor: config.borderRadius === r ? c.borderActive : c.border,
                        borderRadius: 'var(--retro-radius)',
                      }}
                    >
                      {r}px
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <span className="block text-xs font-semibold">Hyprland Gaps</span>
                <div className="flex gap-1">
                  {[0, 6, 12].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => onUpdateConfig({ gapsOut: g + 2, gapsIn: g })}
                      className="flex-1 border py-1 text-xs tabular-nums"
                      style={{
                        backgroundColor: config.gapsIn === g ? c.accent : c.bg,
                        color: config.gapsIn === g ? c.accentFg : c.text,
                        borderColor: config.gapsIn === g ? c.borderActive : c.border,
                        borderRadius: 'var(--retro-radius)',
                      }}
                    >
                      {g}px
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'notes' && (
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center justify-between">
              <label htmlFor="retro-scratchpad" className="text-xs font-semibold">
                Sidebar Scratchpad (auto-saved)
              </label>
              <button
                type="button"
                onClick={() => onChangeNotes('')}
                className="border px-2 py-0.5 text-[11px]"
                style={{ borderColor: c.border, backgroundColor: c.bg, color: c.textMuted }}
              >
                Clear
              </button>
            </div>
            <textarea
              id="retro-scratchpad"
              value={notes}
              onChange={(e) => onChangeNotes(e.target.value)}
              placeholder="Write Hyprland rice notes, commands, or reminders..."
              className="retro-scroll min-h-[280px] flex-1 resize-none border p-2.5 font-terminal text-xs leading-relaxed focus:outline-none"
              style={{
                backgroundColor: c.bg,
                borderColor: c.border,
                color: c.text,
                borderRadius: 'var(--retro-radius)',
              }}
            />
          </div>
        )}
      </div>
    </aside>
  );
};
