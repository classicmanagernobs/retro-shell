import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FolderCode, Image as ImageIcon, Settings, Sun, Terminal, Volume2 } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { LeftSidebar } from './components/LeftSidebar';
import { DesktopNotification, RightSidebar } from './components/RightSidebar';
import { OverviewModal } from './components/OverviewModal';
import { KeybindsModal } from './components/KeybindsModal';
import { WindowFrame } from './components/WindowFrame';
import { RetroTerminalApp } from './components/apps/RetroTerminalApp';
import { DotfileStudioApp } from './components/apps/DotfileStudioApp';
import { BtopApp } from './components/apps/BtopApp';
import { NvimApp } from './components/apps/NvimApp';
import { WallpapersApp } from './components/apps/WallpapersApp';
import { SettingsApp } from './components/apps/SettingsApp';
import {
  DEFAULT_RICE_CONFIG,
  RETRO_THEMES,
  RetroThemeId,
  RiceConfig,
  ScanlineMode,
  TERMINAL_FONT_OPTIONS,
} from './core/themes';
import { getTerminalFontInfo, getUiFontInfo } from './core/dotfiles';
import { TerminalEffect } from './core/terminalEngine';
import {
  AppWindowKind,
  closeWindowById,
  cycleWorkspaceFocus,
  DesktopWindow,
  getWindowsForWorkspace,
  INITIAL_WINDOWS,
  moveWindowWorkspace,
  spawnOrFocusWindow,
  toggleWindowMaximize,
} from './core/workspace';

const STORAGE_CONFIG_KEY = 'illogical-retro-config-v1';
const STORAGE_NOTES_KEY = 'illogical-retro-notes-v1';

const RETRO_TRACKS = [
  '01. Cassette Tape — Analog Boot.flac',
  '02. Phosphor Drift — VT220 Mix.ogg',
  '03. CRT Sunset — 1984 Session.flac',
];

interface OsdState {
  label: string;
  value: string;
  kind: 'volume' | 'brightness' | 'theme';
}

export default function App() {
  const [config, setConfig] = useState<RiceConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CONFIG_KEY);
      if (saved) {
        return { ...DEFAULT_RICE_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_RICE_CONFIG;
  });

  const [notes, setNotes] = useState<string>(() => {
    try {
      return (
        localStorage.getItem(STORAGE_NOTES_KEY) ??
        'end-4/dots-hyprland Retro Notes:\n- Try `theme mac-platinum` or `font vt323` in the terminal.\n- Press Alt+Tab for Overview & Launcher.\n- Export retro-dots-hyprland.sh from Dotfile Studio.'
      );
    } catch {
      return '';
    }
  });

  const [activeWorkspace, setActiveWorkspace] = useState<number>(1);
  const [windows, setWindows] = useState<DesktopWindow[]>(INITIAL_WINDOWS);
  const [focusedWindowId, setFocusedWindowId] = useState<string | null>(INITIAL_WINDOWS[0].id);

  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [keybindsOpen, setKeybindsOpen] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(72);
  const [muted, setMuted] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true);
  const [dndEnabled, setDndEnabled] = useState(false);
  const [warmFilterEnabled, setWarmFilterEnabled] = useState(false);
  const [osd, setOsd] = useState<OsdState | null>(null);

  const [notifications, setNotifications] = useState<DesktopNotification[]>([
    {
      id: 'welcome-notif',
      title: 'illogical-impulse Retro Loaded',
      body: 'Preserved end-4/dots-hyprland UX with retro CRT palettes, fonts, and exportable dotfiles.',
      time: '02:57',
    },
  ]);

  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }) +
    ' · ' +
    new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  );

  const theme = RETRO_THEMES[config.themeId] ?? RETRO_THEMES['amber-crt'];
  const c = theme.colors;

  // Sync CSS custom properties and localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // ignore
    }

    const root = document.documentElement;
    const uiFont = getUiFontInfo(config);
    const termFont = getTerminalFontInfo(config);

    root.style.setProperty('--font-ui', uiFont.cssFamily);
    root.style.setProperty('--font-terminal', termFont.cssFamily);
    root.style.setProperty('--retro-bg', c.bg);
    root.style.setProperty('--retro-surface', c.surface);
    root.style.setProperty('--retro-surface-alt', c.surfaceAlt);
    root.style.setProperty('--retro-border', c.border);
    root.style.setProperty('--retro-border-active', c.borderActive);
    root.style.setProperty('--retro-text', c.text);
    root.style.setProperty('--retro-text-muted', c.textMuted);
    root.style.setProperty('--retro-accent', c.accent);
    root.style.setProperty('--retro-accent-fg', c.accentFg);
    root.style.setProperty('--retro-radius', `${config.borderRadius}px`);
    root.style.setProperty('--retro-border-size', `${config.borderSize}px`);
  }, [config, c]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES_KEY, notes);
    } catch {
      // ignore
    }
  }, [notes]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setClockText(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }) +
          ' · ' +
          now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      );
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const showOsd = useCallback((next: OsdState) => {
    setOsd(next);
  }, []);

  useEffect(() => {
    if (!osd) return;
    const t = setTimeout(() => setOsd(null), 1800);
    return () => clearTimeout(t);
  }, [osd]);

  const pushNotification = useCallback(
    (title: string, body: string) => {
      if (dndEnabled) return;
      const time = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      setNotifications((prev) => [
        { id: `n-${Date.now()}-${Math.random()}`, title, body, time },
        ...prev.slice(0, 9),
      ]);
    },
    [dndEnabled]
  );

  const handleUpdateConfig = useCallback((patch: Partial<RiceConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleSelectTheme = useCallback(
    (id: RetroThemeId) => {
      const nextTheme = RETRO_THEMES[id];
      setConfig((prev) => ({ ...prev, themeId: id }));
      showOsd({ label: 'switchwall.sh', value: nextTheme.name, kind: 'theme' });
      pushNotification('Theme Applied', `Switched to ${nextTheme.name} (${nextTheme.era}).`);
    },
    [pushNotification, showOsd]
  );

  const handleSelectWorkspace = useCallback(
    (ws: number) => {
      setActiveWorkspace(ws);
      const wsWins = getWindowsForWorkspace(windows, ws);
      setFocusedWindowId(wsWins.length > 0 ? wsWins[0].id : null);
    },
    [windows]
  );

  const handleLaunchApp = useCallback(
    (kind: AppWindowKind) => {
      const result = spawnOrFocusWindow(
        windows,
        kind,
        activeWorkspace,
        config.terminalApp === 'cool-retro-term' ? 'crt-term' : config.terminalApp
      );
      setWindows(result.windows);
      setActiveWorkspace(result.targetWorkspace);
      setFocusedWindowId(result.focusedId);
    },
    [activeWorkspace, config.terminalApp, windows]
  );

  const handleCloseWindow = useCallback(
    (windowId: string) => {
      const res = closeWindowById(windows, windowId, activeWorkspace);
      setWindows(res.windows);
      setFocusedWindowId(res.nextFocusedId);
    },
    [activeWorkspace, windows]
  );

  const handleTerminalEffect = useCallback(
    (eff: TerminalEffect) => {
      switch (eff.type) {
        case 'SET_THEME':
          handleSelectTheme(eff.themeId);
          break;
        case 'SET_TERM_FONT': {
          const opt = TERMINAL_FONT_OPTIONS.find((f) => f.id === eff.fontId);
          setConfig((prev) => ({
            ...prev,
            terminalFont: eff.fontId,
            terminalFontSize: opt ? opt.defaultSize : prev.terminalFontSize,
          }));
          break;
        }
        case 'SET_SCANLINES':
          handleUpdateConfig({ scanlines: eff.mode });
          break;
        case 'OPEN_APP':
          handleLaunchApp(eff.appId);
          break;
        default:
          break;
      }
    },
    [handleLaunchApp, handleSelectTheme, handleUpdateConfig]
  );

  // Authentic dots-hyprland keyboard shortcuts mapped to browser-safe Alt+Key + Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (overviewOpen) setOverviewOpen(false);
        else if (keybindsOpen) setKeybindsOpen(false);
        else if (leftSidebarOpen) setLeftSidebarOpen(false);
        else if (rightSidebarOpen) setRightSidebarOpen(false);
        return;
      }

      if (!e.altKey) return;

      if (e.key === 'Tab') {
        e.preventDefault();
        setOverviewOpen((v) => !v);
      } else if (e.key === '/') {
        e.preventDefault();
        setKeybindsOpen((v) => !v);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleLaunchApp('terminal');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLeftSidebarOpen((v) => !v);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setRightSidebarOpen((v) => !v);
      } else if (e.key.toLowerCase() === 'w') {
        e.preventDefault();
        handleLaunchApp('wallpapers');
      } else if (e.key.toLowerCase() === 'i') {
        e.preventDefault();
        handleLaunchApp('settings');
      } else if (e.key.toLowerCase() === 'q' && focusedWindowId) {
        e.preventDefault();
        handleCloseWindow(focusedWindowId);
      } else if (e.key.toLowerCase() === 'm' && focusedWindowId) {
        e.preventDefault();
        setWindows((prev) => toggleWindowMaximize(prev, focusedWindowId));
      } else if (e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setFocusedWindowId((cur) => cycleWorkspaceFocus(windows, activeWorkspace, cur, 1));
      } else if (e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setFocusedWindowId((cur) => cycleWorkspaceFocus(windows, activeWorkspace, cur, -1));
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        handleSelectWorkspace(Number(e.key));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeWorkspace,
    focusedWindowId,
    handleCloseWindow,
    handleLaunchApp,
    handleSelectWorkspace,
    keybindsOpen,
    leftSidebarOpen,
    overviewOpen,
    rightSidebarOpen,
    windows,
  ]);

  const workspaceWindows = useMemo(
    () => getWindowsForWorkspace(windows, activeWorkspace),
    [windows, activeWorkspace]
  );

  const focusedWindow = useMemo(
    () => workspaceWindows.find((w) => w.id === focusedWindowId) ?? workspaceWindows[0] ?? null,
    [workspaceWindows, focusedWindowId]
  );

  const maximizedWindow = useMemo(
    () => workspaceWindows.find((w) => w.maximized) ?? null,
    [workspaceWindows]
  );

  const renderWindowContent = (win: DesktopWindow) => {
    switch (win.kind) {
      case 'terminal':
        return (
          <RetroTerminalApp
            theme={theme}
            config={config}
            onEffect={handleTerminalEffect}
            onUpdateConfig={handleUpdateConfig}
          />
        );
      case 'dotfiles':
        return (
          <DotfileStudioApp
            theme={theme}
            config={config}
            onNotify={pushNotification}
          />
        );
      case 'btop':
        return <BtopApp theme={theme} />;
      case 'nvim':
        return <NvimApp theme={theme} config={config} />;
      case 'wallpapers':
        return (
          <WallpapersApp
            theme={theme}
            config={config}
            onSelectTheme={handleSelectTheme}
          />
        );
      case 'settings':
        return (
          <SettingsApp
            theme={theme}
            config={config}
            onUpdateConfig={handleUpdateConfig}
            onResetDefaults={() => {
              setConfig(DEFAULT_RICE_CONFIG);
              pushNotification('Settings Reset', 'Restored default Amber P3 CRT retro preset.');
            }}
          />
        );
    }
  };

  const scanlineClass =
    config.scanlines === 'heavy'
      ? 'crt-scanlines-heavy'
      : config.scanlines === 'subtle'
      ? 'crt-scanlines-subtle'
      : '';

  const windowsToRender = maximizedWindow ? [maximizedWindow] : workspaceWindows;

  return (
    <div
      data-testid="hyprland-desktop"
      data-theme={theme.id}
      data-workspace={activeWorkspace}
      className="relative flex h-screen w-screen flex-col overflow-hidden"
      style={{
        backgroundColor: c.bg,
        color: c.text,
        filter: `brightness(${brightness / 100}) ${warmFilterEnabled ? 'sepia(0.28) saturate(1.1)' : ''}`,
      }}
    >
      {/* Retro Wallpaper Layer */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <img
          src={theme.wallpaper}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background: theme.isDark
              ? 'radial-gradient(circle at center, transparent 35%, rgba(0,0,0,0.45) 100%)'
              : 'linear-gradient(to bottom, rgba(235,230,218,0.22), rgba(217,211,197,0.38))',
          }}
        />
      </div>

      {/* Top illogical-impulse Quickshell Bar */}
      <TopBar
        theme={theme}
        activeWorkspace={activeWorkspace}
        windows={windows}
        focusedWindow={focusedWindow}
        leftSidebarOpen={leftSidebarOpen}
        rightSidebarOpen={rightSidebarOpen}
        overviewOpen={overviewOpen}
        isPlaying={isPlaying}
        trackTitle={RETRO_TRACKS[trackIndex]}
        volume={volume}
        muted={muted}
        brightness={brightness}
        unreadNotifications={notifications.length}
        clockText={clockText}
        onSelectWorkspace={handleSelectWorkspace}
        onToggleLeftSidebar={() => setLeftSidebarOpen((v) => !v)}
        onToggleRightSidebar={() => setRightSidebarOpen((v) => !v)}
        onToggleOverview={() => setOverviewOpen((v) => !v)}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onPrevTrack={() =>
          setTrackIndex((i) => (i - 1 + RETRO_TRACKS.length) % RETRO_TRACKS.length)
        }
        onNextTrack={() => setTrackIndex((i) => (i + 1) % RETRO_TRACKS.length)}
        onStepVolume={() => {
          const next = muted ? 50 : volume >= 100 ? 0 : Math.min(100, volume + 15);
          setMuted(next === 0);
          setVolume(next);
          showOsd({ label: 'Volume', value: next === 0 ? 'Muted' : `${next}%`, kind: 'volume' });
        }}
        onStepBrightness={() => {
          const next = brightness <= 55 ? 100 : brightness - 15;
          setBrightness(next);
          showOsd({ label: 'Luminance', value: `${next}%`, kind: 'brightness' });
        }}
        onOpenKeybinds={() => setKeybindsOpen(true)}
        onOpenSettings={() => handleLaunchApp('settings')}
      />

      {/* Hyprland Tiling Workspace Area */}
      <main
        className="relative z-10 min-h-0 flex-1 overflow-hidden"
        style={{ padding: `${config.gapsOut}px` }}
      >
        {windowsToRender.length === 0 ? (
          <div className="flex h-full w-full items-center justify-center">
            <div
              className="w-full max-w-md border-2 p-5 text-center retro-window-shadow"
              style={{
                backgroundColor: c.surface,
                borderColor: c.border,
                borderRadius: 'var(--retro-radius)',
              }}
            >
              <h1 className="font-display-retro text-sm" style={{ color: c.accent }}>
                Workspace {activeWorkspace} — Ready
              </h1>
              <p className="mt-1.5 text-xs" style={{ color: c.textMuted }}>
                Launch a retro window below or press <span className="font-terminal">Alt+Tab</span> for Overview.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handleLaunchApp('terminal')}
                  className="flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold"
                  style={{ backgroundColor: c.accent, color: c.accentFg, borderColor: c.borderActive }}
                >
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Terminal</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleLaunchApp('dotfiles')}
                  className="flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium"
                  style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
                >
                  <FolderCode className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dotfile Studio</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleLaunchApp('wallpapers')}
                  className="flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium"
                  style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Wallpapers</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleLaunchApp('settings')}
                  className="flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium"
                  style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
                >
                  <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Settings</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="grid h-full w-full min-h-0"
            style={{
              gap: `${config.gapsIn}px`,
              gridTemplateColumns:
                windowsToRender.length === 1
                  ? '1fr'
                  : 'repeat(auto-fit, minmax(360px, 1fr))',
              gridAutoRows: 'minmax(0, 1fr)',
            }}
          >
            {windowsToRender.map((win) => (
              <WindowFrame
                key={win.id}
                win={win}
                focused={focusedWindow?.id === win.id}
                theme={theme}
                onFocus={() => setFocusedWindowId(win.id)}
                onClose={() => handleCloseWindow(win.id)}
                onToggleMaximize={() =>
                  setWindows((prev) => toggleWindowMaximize(prev, win.id))
                }
                onToggleFloat={() =>
                  setWindows((prev) =>
                    prev.map((w) => (w.id === win.id ? { ...w, floating: !w.floating } : w))
                  )
                }
              >
                {renderWindowContent(win)}
              </WindowFrame>
            ))}
          </div>
        )}
      </main>

      {/* Sidebars & Overlays */}
      <LeftSidebar
        open={leftSidebarOpen}
        theme={theme}
        config={config}
        notes={notes}
        onClose={() => setLeftSidebarOpen(false)}
        onSelectTheme={handleSelectTheme}
        onUpdateConfig={handleUpdateConfig}
        onChangeNotes={setNotes}
      />

      <RightSidebar
        open={rightSidebarOpen}
        theme={theme}
        config={config}
        wifiEnabled={wifiEnabled}
        bluetoothEnabled={bluetoothEnabled}
        dndEnabled={dndEnabled}
        warmFilterEnabled={warmFilterEnabled}
        volume={volume}
        brightness={brightness}
        notifications={notifications}
        onClose={() => setRightSidebarOpen(false)}
        onToggleWifi={() => setWifiEnabled((v) => !v)}
        onToggleBluetooth={() => setBluetoothEnabled((v) => !v)}
        onToggleDnd={() => setDndEnabled((v) => !v)}
        onToggleWarmFilter={() => setWarmFilterEnabled((v) => !v)}
        onToggleScanlines={() => {
          const order: ScanlineMode[] = ['off', 'subtle', 'heavy'];
          const next = order[(order.indexOf(config.scanlines) + 1) % order.length];
          handleUpdateConfig({ scanlines: next });
        }}
        onToggleCrtCurvature={() =>
          handleUpdateConfig({ crtCurvature: !config.crtCurvature })
        }
        onChangeVolume={(v) => {
          setVolume(v);
          setMuted(v === 0);
          showOsd({ label: 'Volume', value: v === 0 ? 'Muted' : `${v}%`, kind: 'volume' });
        }}
        onChangeBrightness={(b) => {
          setBrightness(b);
          showOsd({ label: 'Luminance', value: `${b}%`, kind: 'brightness' });
        }}
        onDismissNotification={(id) =>
          setNotifications((prev) => prev.filter((n) => n.id !== id))
        }
        onClearNotifications={() => setNotifications([])}
      />

      <OverviewModal
        open={overviewOpen}
        theme={theme}
        activeWorkspace={activeWorkspace}
        windows={windows}
        onClose={() => setOverviewOpen(false)}
        onSelectWorkspace={handleSelectWorkspace}
        onFocusWindow={(id, ws) => {
          setActiveWorkspace(ws);
          setFocusedWindowId(id);
        }}
        onMoveWindow={(id, targetWs) => {
          setWindows((prev) => moveWindowWorkspace(prev, id, targetWs));
        }}
        onLaunchApp={handleLaunchApp}
      />

      <KeybindsModal
        open={keybindsOpen}
        theme={theme}
        onClose={() => setKeybindsOpen(false)}
      />

      {/* Retro On-Screen Display (OSD) Popup */}
      {osd && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 border-2 px-4 py-2 retro-window-shadow"
          style={{
            backgroundColor: c.surface,
            borderColor: c.borderActive,
            color: c.text,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          {osd.kind === 'volume' && <Volume2 className="h-4 w-4" style={{ color: c.accent }} aria-hidden="true" />}
          {osd.kind === 'brightness' && <Sun className="h-4 w-4" style={{ color: c.accent }} aria-hidden="true" />}
          {osd.kind === 'theme' && <ImageIcon className="h-4 w-4" style={{ color: c.accent }} aria-hidden="true" />}
          <span className="font-terminal text-xs font-semibold">{osd.label}:</span>
          <span className="font-display-retro text-xs" style={{ color: c.accent }}>
            {osd.value}
          </span>
        </div>
      )}

      {/* Optional Retro CRT Scanline & Vignette Overlay */}
      {(scanlineClass || config.crtCurvature) && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-50 ${scanlineClass} ${
            config.crtCurvature ? 'crt-vignette' : ''
          }`}
          style={{ opacity: theme.isDark ? 1 : 0.35 }}
        />
      )}
    </div>
  );
}
