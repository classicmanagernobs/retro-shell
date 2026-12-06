import React, { useState } from 'react';
import { RetroTheme, RiceConfig } from '../../core/themes';
import { generateHyprGeneralConf } from '../../core/dotfiles';

interface NvimAppProps {
  theme: RetroTheme;
  config: RiceConfig;
}

const BUFFERS = [
  { id: 'hyprland', label: 'hyprland.lua' },
  { id: 'retro-ux', label: 'retro-ux-notes.md' },
  { id: 'custom', label: 'custom/general.lua' },
] as const;

export const NvimApp: React.FC<NvimAppProps> = ({ theme, config }) => {
  const [buffer, setBuffer] = useState<(typeof BUFFERS)[number]['id']>('hyprland');
  const c = theme.colors;

  const getContent = () => {
    if (buffer === 'custom') {
      return generateHyprGeneralConf(config);
    }
    if (buffer === 'retro-ux') {
      return `# end-4/dots-hyprland — Retro Transformation Notes

1. Preserved UX Contracts
   - Top Quickshell bar with 5 workspaces, media transport, clock, and sidebars
   - Super + Tab live workspace Overview & centered search/math launcher
   - Super + / categorized keybind cheatsheet overlay
   - Switchwall dynamic wallpaper -> palette sync across compositor & terminals

2. Retro Visual Transformation
   - Replaced glassmorphism/blur with opaque hardware panels and crisp ${config.borderSize}px borders
   - Replaced Material You rounded pills with chamfered ${config.borderRadius}px retro geometry
   - Converted foot, kitty, and starship prompts to hardware-era monospace & ASCII
   - Added optional CRT scanlines (${config.scanlines}) and phosphor/putty palettes`;
    }
    return `-- ~/.config/hypr/hyprland.lua
-- Entry point for end-4/dots-hyprland (illogical-impulse Retro Edition)

require("hyprland.lib")
require("hyprland.services")
require("hyprland.env")
require("hyprland.execs")
require("hyprland.general")
require("hyprland.rules")
require("hyprland.colors")
require("hyprland.keybinds")

-- Safe retro overrides (geometry, fonts, dual-tone borders)
require("custom.general")
require("custom.colors")`;
  };

  const lines = getContent().split('\n');

  return (
    <div className="flex h-full flex-col font-terminal text-xs" style={{ backgroundColor: c.termBg, color: c.termFg }}>
      {/* Buffer Tabs */}
      <div className="flex items-center border-b" style={{ backgroundColor: c.surface, borderColor: c.border }}>
        {BUFFERS.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setBuffer(b.id)}
            className="border-r px-3 py-1.5 text-xs whitespace-nowrap"
            style={{
              borderColor: c.border,
              backgroundColor: buffer === b.id ? c.termBg : c.surfaceAlt,
              color: buffer === b.id ? c.accent : c.textMuted,
            }}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* Editor Area */}
      <div className="retro-scroll flex-1 overflow-auto p-3 leading-relaxed">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-4">
            <span className="w-6 shrink-0 select-none text-right tabular-nums" style={{ color: c.textMuted }}>
              {i + 1}
            </span>
            <span className="whitespace-pre-wrap break-words">{line || ' '}</span>
          </div>
        ))}
      </div>

      {/* Vim Statusline */}
      <div
        className="flex items-center justify-between border-t px-3 py-1 text-[11px] tabular-nums"
        style={{ backgroundColor: c.surfaceAlt, borderColor: c.border, color: c.text }}
      >
        <div className="flex items-center gap-2">
          <span className="px-1.5 py-0.5 font-bold" style={{ backgroundColor: c.accent, color: c.accentFg }}>
            NORMAL
          </span>
          <span>{BUFFERS.find((b) => b.id === buffer)?.label}</span>
        </div>
        <span style={{ color: c.textMuted }}>utf-8 · {lines.length}L · {theme.name}</span>
      </div>
    </div>
  );
};
