import React from 'react';
import { Maximize2, Minimize2, PictureInPicture2, X } from 'lucide-react';
import { RetroTheme } from '../core/themes';
import { DesktopWindow } from '../core/workspace';

interface WindowFrameProps {
  win: DesktopWindow;
  focused: boolean;
  theme: RetroTheme;
  onFocus: () => void;
  onClose: () => void;
  onToggleMaximize: () => void;
  onToggleFloat: () => void;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  win,
  focused,
  theme,
  onFocus,
  onClose,
  onToggleMaximize,
  onToggleFloat,
  children,
}) => {
  const c = theme.colors;

  return (
    <section
      aria-label={win.title}
      onMouseDown={onFocus}
      className="flex h-full min-h-0 flex-col overflow-hidden retro-window-shadow transition-[border-color] duration-150"
      style={{
        backgroundColor: c.surface,
        borderWidth: 'var(--retro-border-size, 2px)',
        borderStyle: 'solid',
        borderColor: focused ? c.borderActive : c.border,
        borderRadius: 'var(--retro-radius)',
        color: c.text,
      }}
    >
      {/* Retro Window Chrome Titlebar */}
      <div
        className="flex h-8 shrink-0 items-center justify-between gap-2 border-b px-2.5 select-none"
        style={{
          backgroundColor: focused ? c.surfaceAlt : c.bg,
          borderColor: focused ? c.borderActive : c.border,
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="inline-block h-2.5 w-2.5 shrink-0 border"
            style={{
              backgroundColor: focused ? c.accent : 'transparent',
              borderColor: focused ? c.accent : c.textMuted,
            }}
            aria-hidden="true"
          />
          <span className="truncate font-terminal text-xs font-semibold">
            {win.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFloat();
            }}
            aria-label={`Toggle floating for ${win.title}`}
            title={win.floating ? 'Tile window' : 'Float window'}
            className="flex h-5 w-5 items-center justify-center border hover:opacity-80"
            style={{
              borderColor: c.border,
              backgroundColor: win.floating ? c.accent : c.surface,
              color: win.floating ? c.accentFg : c.text,
            }}
          >
            <PictureInPicture2 className="h-3 w-3" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMaximize();
            }}
            aria-label={win.maximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
            className="flex h-5 w-5 items-center justify-center border hover:opacity-80"
            style={{ borderColor: c.border, backgroundColor: c.surface }}
          >
            {win.maximized ? (
              <Minimize2 className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label={`Close ${win.title}`}
            className="flex h-5 w-5 items-center justify-center border hover:opacity-80"
            style={{
              borderColor: c.border,
              backgroundColor: c.surface,
              color: c.danger,
            }}
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </section>
  );
};
