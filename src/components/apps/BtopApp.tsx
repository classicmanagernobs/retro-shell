import React, { useState } from 'react';
import { RetroTheme } from '../../core/themes';

interface BtopAppProps {
  theme: RetroTheme;
}

const PROCESSES = [
  { pid: 412, name: 'Hyprland', user: 'end4-retro', cpu: 2.1, mem: 184 },
  { pid: 518, name: 'quickshell -c ii', user: 'end4-retro', cpu: 1.4, mem: 212 },
  { pid: 604, name: 'foot --server', user: 'end4-retro', cpu: 0.6, mem: 64 },
  { pid: 721, name: 'nvim hyprland.conf', user: 'end4-retro', cpu: 0.4, mem: 92 },
  { pid: 809, name: 'pipewire', user: 'end4-retro', cpu: 0.3, mem: 28 },
  { pid: 882, name: 'swww-daemon', user: 'end4-retro', cpu: 0.1, mem: 46 },
];

const CORES = [
  { core: 'C0', load: 18 },
  { core: 'C1', load: 12 },
  { core: 'C2', load: 24 },
  { core: 'C3', load: 9 },
  { core: 'C4', load: 15 },
  { core: 'C5', load: 11 },
  { core: 'C6', load: 21 },
  { core: 'C7', load: 8 },
];

export const BtopApp: React.FC<BtopAppProps> = ({ theme }) => {
  const [filter, setFilter] = useState('');
  const c = theme.colors;

  const filtered = PROCESSES.filter((p) =>
    p.name.toLowerCase().includes(filter.trim().toLowerCase())
  );

  const renderAsciiBar = (pct: number, width = 18) => {
    const filled = Math.round((pct / 100) * width);
    return '[' + '#'.repeat(filled) + '-'.repeat(Math.max(0, width - filled)) + ']';
  };

  return (
    <div
      className="retro-scroll flex h-full flex-col gap-3 overflow-y-auto p-3 font-terminal text-xs"
      style={{ backgroundColor: c.termBg, color: c.termFg }}
    >
      {/* CPU & Memory Split */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="border p-2.5" style={{ borderColor: c.border, backgroundColor: c.surface }}>
          <div className="mb-2 flex items-center justify-between font-bold" style={{ color: c.accent }}>
            <span>CPU — Ryzen 7 Retro Host</span>
            <span className="tabular-nums">14.6% · 46°C</span>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 tabular-nums">
            {CORES.map((item) => (
              <div key={item.core} className="flex items-center justify-between gap-1 text-[11px]">
                <span style={{ color: c.textMuted }}>{item.core}</span>
                <span style={{ color: item.load > 20 ? c.accent : c.success }}>
                  {renderAsciiBar(item.load, 10)}
                </span>
                <span>{String(item.load).padStart(2, '0')}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border p-2.5" style={{ borderColor: c.border, backgroundColor: c.surface }}>
          <div className="mb-2 flex items-center justify-between font-bold" style={{ color: c.accent }}>
            <span>MEMORY &amp; SWAP</span>
            <span className="tabular-nums">3.21 / 16.0 GiB</span>
          </div>
          <div className="space-y-1.5 text-[11px] tabular-nums">
            <div className="flex justify-between">
              <span style={{ color: c.textMuted }}>Used</span>
              <span style={{ color: c.accent }}>{renderAsciiBar(20, 18)} 20%</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: c.textMuted }}>Cache</span>
              <span style={{ color: c.secondary }}>{renderAsciiBar(28, 18)} 28%</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: c.textMuted }}>Swap</span>
              <span style={{ color: c.success }}>{renderAsciiBar(0, 18)} 0%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Process Table */}
      <div className="flex-1 border p-2.5" style={{ borderColor: c.border, backgroundColor: c.surface }}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold" style={{ color: c.accent }}>
            PROCESSES ({filtered.length})
          </span>
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter processes..."
            aria-label="Filter processes"
            className="border px-2 py-1 text-xs focus:outline-none"
            style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs tabular-nums">
            <thead>
              <tr className="border-b" style={{ borderColor: c.border, color: c.textMuted }}>
                <th className="py-1 pr-3">PID</th>
                <th className="py-1 pr-3">COMMAND</th>
                <th className="py-1 pr-3">USER</th>
                <th className="py-1 pr-3 text-right">CPU%</th>
                <th className="py-1 text-right">MEM (MB)</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.pid} className="border-b last:border-b-0" style={{ borderColor: c.border }}>
                  <td className="py-1.5 pr-3" style={{ color: c.textMuted }}>{p.pid}</td>
                  <td className="py-1.5 pr-3 font-semibold">{p.name}</td>
                  <td className="py-1.5 pr-3" style={{ color: c.textMuted }}>{p.user}</td>
                  <td className="py-1.5 pr-3 text-right" style={{ color: c.accent }}>{p.cpu.toFixed(1)}</td>
                  <td className="py-1.5 text-right">{p.mem}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
