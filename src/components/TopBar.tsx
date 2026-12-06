import React from 'react';
import {
  HelpCircle,
  LayoutGrid,
  Monitor,
  PanelLeft,
  PanelRight,
  Pause,
  Play,
  Settings,
  SkipBack,
  SkipForward,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { RetroTheme } from '../core/themes';
import { DesktopWindow } from '../core/workspace';

interface TopBarProps {
  theme: RetroTheme;
  activeWorkspace: number;
  windows: DesktopWindow[];
  focusedWindow: DesktopWindow | null;
  leftSidebarOpen: boolean;
  rightSidebarOpen: boolean;
  overviewOpen: boolean;
  isPlaying: boolean;
  trackTitle: string;
  volume: number;
  muted: boolean;
  brightness: number;
  unreadNotifications: number;
  clockText: string;
  onSelectWorkspace: (ws: number) => void;
  onToggleLeftSidebar: () => void;
  onToggleRightSidebar: () => void;
  onToggleOverview: () => void;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onStepVolume: () => void;
  onStepBrightness: () => void;
  onOpenKeybinds: () => void;
  onOpenSettings: () => void;
}

const WORKSPACES = [1, 2, 3, 4, 5];

export const TopBar: React.FC<TopBarProps> = ({
  theme,
  activeWorkspace,
  windows,
  focusedWindow,
  leftSidebarOpen,
  rightSidebarOpen,
  overviewOpen,
  isPlaying,
  trackTitle,
  volume,
  muted,
  brightness,
  unreadNotifications,
  clockText,
  onSelectWorkspace,
  onToggleLeftSidebar,
  onToggleRightSidebar,
  onToggleOverview,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onStepVolume,
  onStepBrightness,
  onOpenKeybinds,
  onOpenSettings,
}) => {
  const c = theme.colors;

  return (
    <header
      className="relative z-40 flex h-11 w-full items-center justify-between gap-4 border-b-2 px-3 select-none"
      style={{
        backgroundColor: c.barBg,
        borderColor: c.border,
        color: c.text,
      }}
    >
      {/* Left Zone: Sidebar toggle + Workspaces + Active Window */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onToggleLeftSidebar}
          aria-label="Toggle left tools sidebar"
          aria-expanded={leftSidebarOpen}
          className="flex h-7 items-center gap-1.5 border px-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1"
          style={{
            backgroundColor: leftSidebarOpen ? c.accent : c.surface,
            color: leftSidebarOpen ? c.accentFg : c.text,
            borderColor: leftSidebarOpen ? c.borderActive : c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <PanelLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-display-retro text-[11px]">Tools</span>
        </button>

        {/* Hyprland Workspace Switcher */}
        <nav
          aria-label="Hyprland workspaces"
          className="flex items-center gap-1 border p-0.5"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          {WORKSPACES.map((ws) => {
            const isActive = ws === activeWorkspace;
            const hasWindows = windows.some((w) => w.workspace === ws);
            return (
              <button
                key={ws}
                type="button"
                onClick={() => onSelectWorkspace(ws)}
                aria-label={`Switch to workspace ${ws}`}
                aria-current={isActive ? 'page' : undefined}
                className="relative flex h-6 min-w-6 items-center justify-center px-1.5 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors"
                style={{
                  backgroundColor: isActive ? c.accent : 'transparent',
                  color: isActive ? c.accentFg : hasWindows ? c.text : c.textMuted,
                  borderRadius: 'var(--retro-radius)',
                }}
              >
                {ws}
                {hasWindows && !isActive && (
                  <span
                    className="absolute bottom-0.5 left-1/2 h-0.5 w-2 -translate-x-1/2"
                    style={{ backgroundColor: c.secondary }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Active Window Readout */}
        <div
          className="hidden lg:flex items-center gap-1.5 border px-2.5 h-7 max-w-[230px] text-xs"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <Monitor className="h-3.5 w-3.5 shrink-0" style={{ color: c.secondary }} aria-hidden="true" />
          <span className="truncate font-medium">
            {focusedWindow ? focusedWindow.title : `Workspace ${activeWorkspace} (empty)`}
          </span>
        </div>
      </div>

      {/* Center Zone: Retro Media Deck + Clock + Overview */}
      <div className="flex items-center gap-2 shrink-0">
        <div
          className="hidden md:flex items-center gap-1.5 border px-2 h-7 text-xs"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <button
            type="button"
            onClick={onPrevTrack}
            aria-label="Previous audio track"
            className="p-0.5 hover:opacity-80"
          >
            <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause audio track' : 'Play audio track'}
            className="p-0.5 hover:opacity-80"
            style={{ color: c.accent }}
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onNextTrack}
            aria-label="Next audio track"
            className="p-0.5 hover:opacity-80"
          >
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="max-w-[140px] truncate pl-1 font-terminal text-xs" style={{ color: c.textMuted }}>
            {trackTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleOverview}
          aria-label="Toggle Hyprland overview and launcher"
          aria-expanded={overviewOpen}
          className="flex h-7 items-center gap-1.5 border px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
          style={{
            backgroundColor: overviewOpen ? c.accent : c.surface,
            color: overviewOpen ? c.accentFg : c.text,
            borderColor: overviewOpen ? c.borderActive : c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-display-retro text-[11px]">Overview</span>
        </button>

        <div
          className="flex h-7 items-center border px-2.5 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          {clockText}
        </div>
      </div>

      {/* Right Zone: Hardware Metrics, Audio/Display Controls, Keybinds, Right Sidebar */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div
          className="hidden xl:flex items-center gap-2 border px-2.5 h-7 text-xs font-terminal tabular-nums whitespace-nowrap shrink-0"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            color: c.textMuted,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <span>CPU 14%</span>
          <span aria-hidden="true">·</span>
          <span>RAM 3.2G</span>
        </div>

        <button
          type="button"
          onClick={onStepVolume}
          aria-label={`Adjust volume, currently ${muted ? 'muted' : `${volume}%`}`}
          className="hidden sm:flex h-7 items-center gap-1 border px-2 text-xs tabular-nums whitespace-nowrap shrink-0"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          {muted || volume === 0 ? (
            <VolumeX className="h-3.5 w-3.5" style={{ color: c.danger }} aria-hidden="true" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" style={{ color: c.accent }} aria-hidden="true" />
          )}
          <span>{muted ? 'Mute' : `${volume}%`}</span>
        </button>

        <button
          type="button"
          onClick={onStepBrightness}
          aria-label={`Adjust screen brightness, currently ${brightness}%`}
          className="hidden sm:flex h-7 items-center gap-1 border px-2 text-xs tabular-nums whitespace-nowrap shrink-0"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <Sun className="h-3.5 w-3.5" style={{ color: c.secondary }} aria-hidden="true" />
          <span>{brightness}%</span>
        </button>

        <button
          type="button"
          onClick={onOpenKeybinds}
          aria-label="Open keybinds cheatsheet"
          className="flex h-7 w-7 items-center justify-center border whitespace-nowrap shrink-0"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open settings"
          className="flex h-7 w-7 items-center justify-center border whitespace-nowrap shrink-0"
          style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <Settings className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onToggleRightSidebar}
          aria-label="Toggle right control sidebar"
          aria-expanded={rightSidebarOpen}
          className="flex h-7 items-center gap-1.5 border px-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
          style={{
            backgroundColor: rightSidebarOpen ? c.accent : c.surface,
            color: rightSidebarOpen ? c.accentFg : c.text,
            borderColor: rightSidebarOpen ? c.borderActive : c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <PanelRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-display-retro text-[11px]">
            Panel{unreadNotifications > 0 ? ` (${unreadNotifications})` : ''}
          </span>
        </button>
      </div>
    </header>
  );
};
