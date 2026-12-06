import React from 'react';
import {
  BellOff,
  Bluetooth,
  Monitor,
  Radio,
  Sun,
  Trash2,
  Volume2,
  Wifi,
  X,
} from 'lucide-react';
import { RetroTheme, RiceConfig } from '../core/themes';

export interface DesktopNotification {
  id: string;
  title: string;
  body: string;
  time: string;
}

interface RightSidebarProps {
  open: boolean;
  theme: RetroTheme;
  config: RiceConfig;
  wifiEnabled: boolean;
  bluetoothEnabled: boolean;
  dndEnabled: boolean;
  warmFilterEnabled: boolean;
  volume: number;
  brightness: number;
  notifications: DesktopNotification[];
  onClose: () => void;
  onToggleWifi: () => void;
  onToggleBluetooth: () => void;
  onToggleDnd: () => void;
  onToggleWarmFilter: () => void;
  onToggleScanlines: () => void;
  onToggleCrtCurvature: () => void;
  onChangeVolume: (v: number) => void;
  onChangeBrightness: (b: number) => void;
  onDismissNotification: (id: string) => void;
  onClearNotifications: () => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  open,
  theme,
  config,
  wifiEnabled,
  bluetoothEnabled,
  dndEnabled,
  warmFilterEnabled,
  volume,
  brightness,
  notifications,
  onClose,
  onToggleWifi,
  onToggleBluetooth,
  onToggleDnd,
  onToggleWarmFilter,
  onToggleScanlines,
  onToggleCrtCurvature,
  onChangeVolume,
  onChangeBrightness,
  onDismissNotification,
  onClearNotifications,
}) => {
  if (!open) return null;

  const c = theme.colors;
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const monthLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = new Date(year, month, 1).getDay();

  const toggles = [
    {
      label: 'Wi-Fi',
      sub: wifiEnabled ? 'eth0 / wlan0' : 'Disconnected',
      active: wifiEnabled,
      tone: 'primary' as const,
      icon: Wifi,
      onClick: onToggleWifi,
    },
    {
      label: 'Bluetooth',
      sub: bluetoothEnabled ? 'Ready' : 'Off',
      active: bluetoothEnabled,
      tone: 'primary' as const,
      icon: Bluetooth,
      onClick: onToggleBluetooth,
    },
    {
      label: 'Silent DND',
      sub: dndEnabled ? 'Muted' : 'Alerts On',
      active: dndEnabled,
      tone: 'primary' as const,
      icon: BellOff,
      onClick: onToggleDnd,
    },
    {
      label: 'Warm Phosphor',
      sub: warmFilterEnabled ? 'Active' : 'Standard',
      active: warmFilterEnabled,
      tone: 'secondary' as const,
      icon: Sun,
      onClick: onToggleWarmFilter,
    },
    {
      label: 'Scanlines',
      sub: config.scanlines,
      active: config.scanlines !== 'off',
      tone: 'secondary' as const,
      icon: Monitor,
      onClick: onToggleScanlines,
    },
    {
      label: 'CRT Frame',
      sub: config.crtCurvature ? 'Vignette On' : 'Flat',
      active: config.crtCurvature,
      tone: 'secondary' as const,
      icon: Radio,
      onClick: onToggleCrtCurvature,
    },
  ];

  return (
    <aside
      aria-label="Right control center and notifications"
      className="fixed top-12 right-2 bottom-2 z-30 flex w-[340px] max-w-[calc(100vw-16px)] flex-col border-2 retro-window-shadow"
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
          Control Center
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close right sidebar"
          className="flex h-6 w-6 items-center justify-center border hover:opacity-80"
          style={{ borderColor: c.border, backgroundColor: c.surface }}
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="retro-scroll flex-1 overflow-y-auto p-3 space-y-4">
        {/* Quick Toggles Grid */}
        <div className="grid grid-cols-2 gap-1.5">
          {toggles.map((t) => {
            const Icon = t.icon;
            const activeBg = t.tone === 'secondary' ? c.secondary : c.accent;
            return (
              <button
                key={t.label}
                type="button"
                onClick={t.onClick}
                aria-pressed={t.active}
                className="flex items-center gap-2 border p-2 text-left transition-colors"
                style={{
                  backgroundColor: t.active ? activeBg : c.bg,
                  color: t.active ? c.accentFg : c.text,
                  borderColor: t.active ? activeBg : c.border,
                  borderRadius: 'var(--retro-radius)',
                }}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold">{t.label}</div>
                  <div className="truncate text-[10px] opacity-80 capitalize">{t.sub}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Sliders */}
        <div
          className="space-y-3 border p-2.5"
          style={{
            backgroundColor: c.bg,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="ctrl-volume" className="flex items-center gap-1.5 font-medium">
                <Volume2 className="h-3.5 w-3.5" style={{ color: c.accent }} aria-hidden="true" />
                <span>Master Output</span>
              </label>
              <span className="font-terminal tabular-nums">{volume}%</span>
            </div>
            <input
              id="ctrl-volume"
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => onChangeVolume(Number(e.target.value))}
              className="w-full accent-current"
              style={{ color: c.accent }}
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="ctrl-brightness" className="flex items-center gap-1.5 font-medium">
                <Sun className="h-3.5 w-3.5" style={{ color: c.secondary }} aria-hidden="true" />
                <span>CRT Luminance</span>
              </label>
              <span className="font-terminal tabular-nums">{brightness}%</span>
            </div>
            <input
              id="ctrl-brightness"
              type="range"
              min={45}
              max={100}
              value={brightness}
              onChange={(e) => onChangeBrightness(Number(e.target.value))}
              className="w-full accent-current"
              style={{ color: c.secondary }}
            />
          </div>
        </div>

        {/* Notification Center */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">
              Notifications ({notifications.length})
            </span>
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={onClearNotifications}
                className="flex items-center gap-1 border px-2 py-0.5 text-[11px]"
                style={{
                  borderColor: c.border,
                  backgroundColor: c.bg,
                  color: c.textMuted,
                }}
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div
              className="border p-4 text-center text-xs"
              style={{
                backgroundColor: c.bg,
                borderColor: c.border,
                color: c.textMuted,
                borderRadius: 'var(--retro-radius)',
              }}
            >
              No pending notifications.
            </div>
          ) : (
            <div className="space-y-1.5">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="flex items-start justify-between gap-2 border p-2.5"
                  style={{
                    backgroundColor: c.bg,
                    borderColor: c.border,
                    borderRadius: 'var(--retro-radius)',
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <span className="truncate">{n.title}</span>
                      <span className="font-terminal text-[10px] tabular-nums" style={{ color: c.textMuted }}>
                        {n.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug" style={{ color: c.textMuted }}>
                      {n.body}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDismissNotification(n.id)}
                    aria-label={`Dismiss notification ${n.title}`}
                    className="shrink-0 p-0.5 hover:opacity-75"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mini Calendar */}
        <div
          className="border p-2.5"
          style={{
            backgroundColor: c.bg,
            borderColor: c.border,
            borderRadius: 'var(--retro-radius)',
          }}
        >
          <div className="mb-2 text-xs font-semibold">{monthLabel}</div>
          <div className="grid grid-cols-7 gap-1 text-center font-terminal text-[11px]">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
              <div key={idx} style={{ color: c.textMuted }}>
                {d}
              </div>
            ))}
            {Array.from({ length: firstWeekday }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const isToday = day === today;
              return (
                <div
                  key={day}
                  className="py-0.5 tabular-nums"
                  style={{
                    backgroundColor: isToday ? c.accent : 'transparent',
                    color: isToday ? c.accentFg : c.text,
                    borderRadius: 'var(--retro-radius)',
                    fontWeight: isToday ? 700 : 400,
                  }}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
};
