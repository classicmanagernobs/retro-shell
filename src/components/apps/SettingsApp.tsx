import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  DEFAULT_RICE_CONFIG,
  RetroTheme,
  RiceConfig,
  ScanlineMode,
  TERMINAL_FONT_OPTIONS,
  TerminalAppId,
  TerminalFontId,
  UI_FONT_OPTIONS,
  UiFontId,
} from '../../core/themes';

interface SettingsAppProps {
  theme: RetroTheme;
  config: RiceConfig;
  onUpdateConfig: (patch: Partial<RiceConfig>) => void;
  onResetDefaults: () => void;
}

export const SettingsApp: React.FC<SettingsAppProps> = ({
  theme,
  config,
  onUpdateConfig,
  onResetDefaults,
}) => {
  const c = theme.colors;

  return (
    <div className="retro-scroll h-full overflow-y-auto p-4 space-y-5" style={{ backgroundColor: c.bg, color: c.text }}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: c.border }}>
        <div>
          <h2 className="font-display-retro text-sm" style={{ color: c.accent }}>
            illogical-impulse Retro Settings
          </h2>
          <p className="text-xs" style={{ color: c.textMuted }}>
            All changes sync live with the desktop shell and exported dotfiles.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetDefaults}
          className="flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium whitespace-nowrap"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            color: c.text,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Typography Section */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1.5 border p-3" style={{ backgroundColor: c.surface, borderColor: c.border, borderRadius: 'var(--retro-radius)' }}>
          <label htmlFor="settings-ui-font" className="block text-xs font-bold">
            Shell &amp; UI Typography
          </label>
          <select
            id="settings-ui-font"
            value={config.uiFont}
            onChange={(e) => onUpdateConfig({ uiFont: e.target.value as UiFontId })}
            className="w-full border px-2.5 py-2 text-xs"
            style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
          >
            {UI_FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label} ({f.eraNote})
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5 border p-3" style={{ backgroundColor: c.surface, borderColor: c.border, borderRadius: 'var(--retro-radius)' }}>
          <label htmlFor="settings-term-font" className="block text-xs font-bold">
            Terminal Typography
          </label>
          <select
            id="settings-term-font"
            value={config.terminalFont}
            onChange={(e) => {
              const next = e.target.value as TerminalFontId;
              const opt = TERMINAL_FONT_OPTIONS.find((f) => f.id === next);
              onUpdateConfig({
                terminalFont: next,
                terminalFontSize: opt ? opt.defaultSize : config.terminalFontSize,
              });
            }}
            className="w-full border px-2.5 py-2 text-xs"
            style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
          >
            {TERMINAL_FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label} ({f.note})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Terminal Emulator & CRT */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2 border p-3" style={{ backgroundColor: c.surface, borderColor: c.border, borderRadius: 'var(--retro-radius)' }}>
          <span className="block text-xs font-bold">Terminal Emulator</span>
          <div className="grid grid-cols-3 gap-1.5">
            {(['foot', 'kitty', 'cool-retro-term'] as TerminalAppId[]).map((app) => (
              <button
                key={app}
                type="button"
                onClick={() => onUpdateConfig({ terminalApp: app })}
                className="border py-1.5 text-xs font-terminal"
                style={{
                  backgroundColor: config.terminalApp === app ? c.accent : c.bg,
                  color: config.terminalApp === app ? c.accentFg : c.text,
                  borderColor: config.terminalApp === app ? c.borderActive : c.border,
                }}
              >
                {app === 'cool-retro-term' ? 'CRT-Term' : app}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 border p-3" style={{ backgroundColor: c.surface, borderColor: c.border, borderRadius: 'var(--retro-radius)' }}>
          <span className="block text-xs font-bold">CRT Scanline Filter</span>
          <div className="grid grid-cols-3 gap-1.5">
            {(['off', 'subtle', 'heavy'] as ScanlineMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onUpdateConfig({ scanlines: mode })}
                className="border py-1.5 text-xs capitalize"
                style={{
                  backgroundColor: config.scanlines === mode ? c.accent : c.bg,
                  color: config.scanlines === mode ? c.accentFg : c.text,
                  borderColor: config.scanlines === mode ? c.borderActive : c.border,
                }}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hyprland Geometry */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="space-y-1.5 border p-3" style={{ backgroundColor: c.surface, borderColor: c.border, borderRadius: 'var(--retro-radius)' }}>
          <div className="flex justify-between text-xs font-bold">
            <label htmlFor="settings-gaps">Window Gaps</label>
            <span className="font-terminal tabular-nums" style={{ color: c.accent }}>{config.gapsOut}px</span>
          </div>
          <input
            id="settings-gaps"
            type="range"
            min={0}
            max={20}
            step={2}
            value={config.gapsOut}
            onChange={(e) => {
              const v = Number(e.target.value);
              onUpdateConfig({ gapsOut: v, gapsIn: Math.max(0, Math.round(v * 0.6)) });
            }}
            className="w-full accent-current"
            style={{ color: c.accent }}
          />
        </div>

        <div className="space-y-1.5 border p-3" style={{ backgroundColor: c.surface, borderColor: c.border, borderRadius: 'var(--retro-radius)' }}>
          <div className="flex justify-between text-xs font-bold">
            <label htmlFor="settings-radius">Corner Radius</label>
            <span className="font-terminal tabular-nums" style={{ color: c.accent }}>{config.borderRadius}px</span>
          </div>
          <input
            id="settings-radius"
            type="range"
            min={0}
            max={6}
            step={1}
            value={config.borderRadius}
            onChange={(e) => onUpdateConfig({ borderRadius: Number(e.target.value) })}
            className="w-full accent-current"
            style={{ color: c.accent }}
          />
        </div>

        <div className="space-y-1.5 border p-3" style={{ backgroundColor: c.surface, borderColor: c.border, borderRadius: 'var(--retro-radius)' }}>
          <div className="flex justify-between text-xs font-bold">
            <label htmlFor="settings-border">Border Width</label>
            <span className="font-terminal tabular-nums" style={{ color: c.accent }}>{config.borderSize}px</span>
          </div>
          <input
            id="settings-border"
            type="range"
            min={1}
            max={4}
            step={1}
            value={config.borderSize}
            onChange={(e) => onUpdateConfig({ borderSize: Number(e.target.value) })}
            className="w-full accent-current"
            style={{ color: c.accent }}
          />
        </div>
      </div>

      <div className="text-[11px]" style={{ color: c.textMuted }}>
        Default preset: {DEFAULT_RICE_CONFIG.themeId} · {DEFAULT_RICE_CONFIG.terminalApp} ({DEFAULT_RICE_CONFIG.terminalFont})
      </div>
    </div>
  );
};
