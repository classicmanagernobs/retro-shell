import React from 'react';
import { Keyboard, X } from 'lucide-react';
import { RetroTheme } from '../core/themes';

interface KeybindsModalProps {
  open: boolean;
  theme: RetroTheme;
  onClose: () => void;
}

const KEYBIND_GROUPS = [
  {
    group: 'Shell & Overview',
    items: [
      { hypr: 'Super / Super + Tab', web: 'Alt + Tab', action: 'Toggle Overview & App Launcher' },
      { hypr: 'Super + /', web: 'Alt + /', action: 'Toggle Keybind Cheatsheet' },
      { hypr: 'Super + I', web: 'Alt + I', action: 'Open illogical-impulse Settings' },
      { hypr: 'Super + W', web: 'Alt + W', action: 'Open Retro Wallpaper & Theme Hub' },
    ],
  },
  {
    group: 'Sidebars & Windows',
    items: [
      { hypr: 'Super + A / [', web: 'Alt + Left', action: 'Toggle Left Retro Hub Sidebar' },
      { hypr: 'Super + N / ]', web: 'Alt + Right', action: 'Toggle Right Control & Notifications' },
      { hypr: 'Super + Enter', web: 'Alt + Enter', action: 'Spawn Retro Terminal (foot/kitty)' },
      { hypr: 'Super + Q', web: 'Alt + Q', action: 'Close Focused Window' },
      { hypr: 'Super + F', web: 'Alt + M', action: 'Toggle Maximize on Focused Window' },
    ],
  },
  {
    group: 'Workspaces',
    items: [
      { hypr: 'Super + 1..5', web: 'Alt + 1..5', action: 'Switch Active Workspace' },
      { hypr: 'Super + J / K', web: 'Alt + J / K', action: 'Cycle Focus in Workspace' },
    ],
  },
];

export const KeybindsModal: React.FC<KeybindsModalProps> = ({ open, theme, onClose }) => {
  if (!open) return null;
  const c = theme.colors;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hyprland Keybind Cheatsheet"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl border-2 retro-window-shadow"
        style={{
          backgroundColor: c.surface,
          borderColor: c.borderActive,
          color: c.text,
          borderRadius: 'var(--retro-radius)',
        }}
      >
        <div
          className="flex items-center justify-between border-b px-4 py-2.5"
          style={{ backgroundColor: c.surfaceAlt, borderColor: c.border }}
        >
          <div className="flex items-center gap-2">
            <Keyboard className="h-4 w-4" style={{ color: c.accent }} aria-hidden="true" />
            <h2 className="font-display-retro text-xs">
              end-4/dots-hyprland Keybinds Cheatsheet
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close keybinds cheatsheet"
            className="flex h-6 w-6 items-center justify-center border"
            style={{ borderColor: c.border, backgroundColor: c.surface }}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="retro-scroll max-h-[75vh] overflow-y-auto p-4 space-y-4">
          <p className="text-xs" style={{ color: c.textMuted }}>
            All <span className="font-semibold">end-4/dots-hyprland</span> shortcuts are mapped to browser-safe <span className="font-terminal">Alt + Key</span> bindings live in this workspace.
          </p>

          {KEYBIND_GROUPS.map((grp) => (
            <div key={grp.group} className="space-y-1.5">
              <h3 className="text-xs font-bold" style={{ color: c.accent }}>
                {grp.group}
              </h3>
              <div
                className="divide-y border"
                style={{ borderColor: c.border, backgroundColor: c.bg, borderRadius: 'var(--retro-radius)' }}
              >
                {grp.items.map((item) => (
                  <div
                    key={item.hypr}
                    className="grid grid-cols-12 items-center gap-2 px-3 py-2 text-xs"
                    style={{ borderColor: c.border }}
                  >
                    <span className="col-span-4 font-terminal font-semibold" style={{ color: c.text }}>
                      {item.hypr}
                    </span>
                    <span className="col-span-3 font-terminal" style={{ color: c.accent }}>
                      {item.web}
                    </span>
                    <span className="col-span-5" style={{ color: c.textMuted }}>
                      {item.action}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
