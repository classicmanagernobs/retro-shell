import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  RetroTheme,
  RetroThemeId,
  RiceConfig,
  THEME_LIST,
} from '../../core/themes';

interface WallpapersAppProps {
  theme: RetroTheme;
  config: RiceConfig;
  onSelectTheme: (id: RetroThemeId) => void;
}

type PolarityFilter = 'all' | 'light' | 'dark';

export const WallpapersApp: React.FC<WallpapersAppProps> = ({
  theme,
  config,
  onSelectTheme,
}) => {
  const [filter, setFilter] = useState<PolarityFilter>('all');
  const c = theme.colors;

  const items = THEME_LIST.filter((item) => {
    if (filter === 'light') return !item.isDark;
    if (filter === 'dark') return item.isDark;
    return true;
  });

  return (
    <div className="retro-scroll h-full overflow-y-auto p-4 space-y-4" style={{ backgroundColor: c.bg, color: c.text }}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display-retro text-sm leading-snug text-balance" style={{ color: c.accent }}>
            Retro Wallpaper &amp; Dynamic Palette Engine
          </h2>
          <p className="mt-1 text-xs" style={{ color: c.textMuted }}>
            Every wallpaper mirrors end-4&apos;s <span className="font-terminal">switchwall.sh</span> pipeline—recomputing Hyprland borders, Quickshell bar colors, and terminal ANSI schemes instantly.
          </p>
        </div>

        <div
          className="flex items-center gap-1 border p-1 shrink-0"
          style={{ backgroundColor: c.surface, borderColor: c.border, borderRadius: 'var(--retro-radius)' }}
        >
          {(['all', 'light', 'dark'] as PolarityFilter[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFilter(mode)}
              className="px-2.5 py-1 text-xs font-medium capitalize whitespace-nowrap"
              style={{
                backgroundColor: filter === mode ? c.secondary : 'transparent',
                color: filter === mode ? c.accentFg : c.textMuted,
                borderRadius: 'var(--retro-radius)',
              }}
            >
              {mode === 'all' ? `All (${THEME_LIST.length})` : `${mode} Mode`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((item) => {
          const active = item.id === config.themeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTheme(item.id)}
              className="flex flex-col overflow-hidden border-2 text-left transition-colors"
              style={{
                backgroundColor: active ? c.surfaceAlt : c.surface,
                borderColor: active ? c.borderActive : c.border,
                borderRadius: 'var(--retro-radius)',
              }}
            >
              <div className="h-32 w-full overflow-hidden border-b" style={{ borderColor: c.border, backgroundColor: item.colors.bg }}>
                <img
                  src={item.wallpaper}
                  alt={`${item.name} retro desktop wallpaper`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">{item.name}</span>
                  <span className="font-terminal text-[11px]" style={{ color: active ? c.accent : c.secondary }}>
                    {active ? (
                      <span className="inline-flex items-center gap-1">
                        <Check className="h-3 w-3" aria-hidden="true" /> Active
                      </span>
                    ) : (
                      `${item.isDark ? 'Dark' : 'Light'} · ${item.era}`
                    )}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed" style={{ color: c.textMuted }}>
                  {item.description}
                </p>
                <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
                  <span className="h-3 w-3 border" style={{ backgroundColor: item.colors.bg, borderColor: item.colors.border }} />
                  <span className="h-3 w-3 border" style={{ backgroundColor: item.colors.accent, borderColor: item.colors.border }} />
                  <span className="h-3 w-3 border" style={{ backgroundColor: item.colors.secondary, borderColor: item.colors.border }} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
