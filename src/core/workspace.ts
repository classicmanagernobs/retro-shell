export type AppWindowKind =
  | 'terminal'
  | 'dotfiles'
  | 'btop'
  | 'nvim'
  | 'wallpapers'
  | 'settings';

export interface DesktopWindow {
  id: string;
  kind: AppWindowKind;
  title: string;
  appClass: string;
  workspace: number;
  floating: boolean;
  maximized: boolean;
}

export interface LauncherItem {
  id: string;
  title: string;
  subtitle: string;
  kind: AppWindowKind | 'action';
  actionKey?: string;
}

export const INITIAL_WINDOWS: DesktopWindow[] = [
  {
    id: 'win-terminal-1',
    kind: 'terminal',
    title: 'foot ~ fish (retro shell)',
    appClass: 'foot',
    workspace: 1,
    floating: false,
    maximized: false,
  },
  {
    id: 'win-dotfiles-1',
    kind: 'dotfiles',
    title: 'Dotfile Studio — end-4/dots-hyprland',
    appClass: 'retro-dotfiles',
    workspace: 1,
    floating: false,
    maximized: false,
  },
  {
    id: 'win-btop-2',
    kind: 'btop',
    title: 'btop++ — System Telemetry',
    appClass: 'btop',
    workspace: 2,
    floating: false,
    maximized: false,
  },
  {
    id: 'win-wallpapers-2',
    kind: 'wallpapers',
    title: 'switchwall.sh — Retro Wallpapers & Fonts',
    appClass: 'switchwall',
    workspace: 2,
    floating: false,
    maximized: false,
  },
  {
    id: 'win-nvim-3',
    kind: 'nvim',
    title: 'nvim ~/.config/hypr/hyprland.conf',
    appClass: 'neovim',
    workspace: 3,
    floating: false,
    maximized: false,
  },
];

export const LAUNCHER_CATALOG: LauncherItem[] = [
  {
    id: 'launch-terminal',
    title: 'Retro Terminal (foot / kitty)',
    subtitle: 'Interactive fish + starship retro shell',
    kind: 'terminal',
  },
  {
    id: 'launch-dotfiles',
    title: 'Dotfile Studio & Exporter',
    subtitle: 'Inspect & download modified end-4/dots-hyprland configs',
    kind: 'dotfiles',
  },
  {
    id: 'launch-wallpapers',
    title: 'Wallpaper & Theme Switcher',
    subtitle: 'Retro CRT palettes, wallpapers & font overrides',
    kind: 'wallpapers',
  },
  {
    id: 'launch-btop',
    title: 'btop++ Resource Monitor',
    subtitle: 'CPU, memory, disk & process telemetry',
    kind: 'btop',
  },
  {
    id: 'launch-nvim',
    title: 'Neovim Config Buffer',
    subtitle: 'Inspect Hyprland rice structure & keybindings',
    kind: 'nvim',
  },
  {
    id: 'launch-settings',
    title: 'illogical-impulse Settings',
    subtitle: 'Configure bar, typography, gaps, borders & CRT scanlines',
    kind: 'settings',
  },
];

export function getWindowsForWorkspace(
  windows: DesktopWindow[],
  workspace: number
): DesktopWindow[] {
  return windows.filter((w) => w.workspace === workspace);
}

export function spawnOrFocusWindow(
  windows: DesktopWindow[],
  kind: AppWindowKind,
  activeWorkspace: number,
  terminalAppLabel = 'foot'
): { windows: DesktopWindow[]; focusedId: string; targetWorkspace: number } {
  // For single-instance utilities other than terminal, focus existing if open
  if (kind !== 'terminal') {
    const existing = windows.find((w) => w.kind === kind);
    if (existing) {
      return {
        windows,
        focusedId: existing.id,
        targetWorkspace: existing.workspace,
      };
    }
  }

  const titleMap: Record<AppWindowKind, { title: string; appClass: string }> = {
    terminal: { title: `${terminalAppLabel} ~ fish`, appClass: terminalAppLabel },
    dotfiles: { title: 'Dotfile Studio — end-4/dots-hyprland', appClass: 'retro-dotfiles' },
    btop: { title: 'btop++ — System Telemetry', appClass: 'btop' },
    nvim: { title: 'nvim ~/.config/hypr/hyprland.conf', appClass: 'neovim' },
    wallpapers: { title: 'switchwall.sh — Retro Wallpapers & Fonts', appClass: 'switchwall' },
    settings: { title: 'illogical-impulse Settings', appClass: 'ii-settings' },
  };

  const newId = `win-${kind}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const meta = titleMap[kind];
  const created: DesktopWindow = {
    id: newId,
    kind,
    title: meta.title,
    appClass: meta.appClass,
    workspace: activeWorkspace,
    floating: kind === 'settings',
    maximized: false,
  };

  return {
    windows: [...windows, created],
    focusedId: newId,
    targetWorkspace: activeWorkspace,
  };
}

export function closeWindowById(
  windows: DesktopWindow[],
  windowId: string,
  activeWorkspace: number
): { windows: DesktopWindow[]; nextFocusedId: string | null } {
  const remaining = windows.filter((w) => w.id !== windowId);
  const inWorkspace = remaining.filter((w) => w.workspace === activeWorkspace);
  return {
    windows: remaining,
    nextFocusedId: inWorkspace.length > 0 ? inWorkspace[inWorkspace.length - 1].id : null,
  };
}

export function moveWindowWorkspace(
  windows: DesktopWindow[],
  windowId: string,
  targetWorkspace: number
): DesktopWindow[] {
  return windows.map((w) =>
    w.id === windowId ? { ...w, workspace: targetWorkspace, maximized: false } : w
  );
}

export function toggleWindowMaximize(
  windows: DesktopWindow[],
  windowId: string
): DesktopWindow[] {
  return windows.map((w) =>
    w.id === windowId ? { ...w, maximized: !w.maximized } : w
  );
}

export function cycleWorkspaceFocus(
  windows: DesktopWindow[],
  activeWorkspace: number,
  currentFocusedId: string | null,
  direction: 1 | -1
): string | null {
  const wsWindows = getWindowsForWorkspace(windows, activeWorkspace);
  if (wsWindows.length === 0) return null;
  const idx = wsWindows.findIndex((w) => w.id === currentFocusedId);
  if (idx === -1) return wsWindows[0].id;
  const nextIdx = (idx + direction + wsWindows.length) % wsWindows.length;
  return wsWindows[nextIdx].id;
}

export interface LauncherEvaluation {
  mathResult: string | null;
  items: LauncherItem[];
}

export function evaluateLauncherQuery(query: string): LauncherEvaluation {
  const trimmed = query.trim();
  let mathResult: string | null = null;

  if (trimmed.startsWith('=') || /^[0-9+\-*/().\s]+$/.test(trimmed)) {
    const expr = trimmed.startsWith('=') ? trimmed.slice(1).trim() : trimmed;
    if (expr && /^[0-9+\-*/().\s]+$/.test(expr) && /[+\-*/]/.test(expr)) {
      try {
        // Safe arithmetic-only evaluator
        const fn = new Function(`"use strict"; return (${expr});`);
        const val = fn();
        if (typeof val === 'number' && Number.isFinite(val)) {
          mathResult = `${expr} = ${Number(val.toFixed(6))}`;
        }
      } catch {
        mathResult = null;
      }
    }
  }

  const q = trimmed.toLowerCase();
  const items = !q
    ? LAUNCHER_CATALOG
    : LAUNCHER_CATALOG.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
      );

  return { mathResult, items };
}
