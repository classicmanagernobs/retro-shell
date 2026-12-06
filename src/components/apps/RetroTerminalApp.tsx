import React, { useEffect, useRef, useState } from 'react';
import {
  buildFastfetchOutput,
  evaluateTerminalCommand,
  TerminalEffect,
  TerminalLine,
} from '../../core/terminalEngine';
import { getTerminalFontInfo } from '../../core/dotfiles';
import {
  RETRO_THEMES,
  RetroTheme,
  RiceConfig,
  TERMINAL_FONT_OPTIONS,
  TerminalAppId,
  TerminalFontId,
} from '../../core/themes';

interface RetroTerminalAppProps {
  theme: RetroTheme;
  config: RiceConfig;
  onEffect: (effect: TerminalEffect) => void;
  onUpdateConfig: (patch: Partial<RiceConfig>) => void;
}

export const RetroTerminalApp: React.FC<RetroTerminalAppProps> = ({
  theme,
  config,
  onEffect,
  onUpdateConfig,
}) => {
  const [lines, setLines] = useState<TerminalLine[]>(() => [
    ...buildFastfetchOutput(config).map((l, i) => ({ ...l, id: `init-${i}` })),
    {
      id: 'init-hint',
      kind: 'muted',
      text: "Type 'help' for commands, 'theme list' to preview palettes, or 'cat foot.ini'.",
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const c = theme.colors;
  const termFont = getTerminalFontInfo(config);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [lines]);

  const runCommand = (raw: string) => {
    const promptLine: TerminalLine = {
      id: `in-${Date.now()}-${Math.random()}`,
      kind: 'input',
      text: `end4-retro@illogical [~/.config/hypr] > ${raw}`,
    };
    const result = evaluateTerminalCommand(raw, config);

    let cleared = false;
    for (const eff of result.effects) {
      if (eff.type === 'CLEAR') {
        cleared = true;
      }
      onEffect(eff);
    }

    if (cleared) {
      setLines([]);
    } else {
      const outLines: TerminalLine[] = result.lines.map((l, idx) => ({
        ...l,
        id: `out-${Date.now()}-${idx}-${Math.random()}`,
      }));
      setLines((prev) => [...prev, promptLine, ...outLines]);
    }

    if (raw.trim()) {
      setHistory((prev) => [raw.trim(), ...prev].slice(0, 30));
    }
    setHistoryIdx(-1);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  const colorForKind = (kind: TerminalLine['kind']) => {
    switch (kind) {
      case 'accent':
        return c.accent;
      case 'error':
        return c.danger;
      case 'muted':
        return c.textMuted;
      case 'input':
        return c.text;
      default:
        return c.termFg;
    }
  };

  return (
    <div
      className="flex h-full flex-col"
      style={{ backgroundColor: c.termBg, color: c.termFg }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Toolbar: Emulator & Retro Font Switcher */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-2.5 py-1.5 text-xs"
        style={{ backgroundColor: c.surface, borderColor: c.border, color: c.text }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-1">
          {(['foot', 'kitty', 'cool-retro-term'] as TerminalAppId[]).map((app) => (
            <button
              key={app}
              type="button"
              onClick={() => onUpdateConfig({ terminalApp: app })}
              className="border px-2 py-0.5 font-terminal text-[11px] whitespace-nowrap"
              style={{
                backgroundColor: config.terminalApp === app ? c.accent : c.bg,
                color: config.terminalApp === app ? c.accentFg : c.textMuted,
                borderColor: config.terminalApp === app ? c.borderActive : c.border,
              }}
            >
              {app === 'cool-retro-term' ? 'crt-term' : app}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="term-inline-font" className="sr-only">
            Terminal font
          </label>
          <select
            id="term-inline-font"
            value={config.terminalFont}
            onChange={(e) => {
              const next = e.target.value as TerminalFontId;
              const opt = TERMINAL_FONT_OPTIONS.find((f) => f.id === next);
              onUpdateConfig({
                terminalFont: next,
                terminalFontSize: opt ? opt.defaultSize : config.terminalFontSize,
              });
            }}
            className="border px-2 py-0.5 font-terminal text-[11px]"
            style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
          >
            {TERMINAL_FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1">
            {['fastfetch', 'theme list', 'ls', 'clear'].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => runCommand(quick)}
                className="hidden sm:inline-block border px-1.5 py-0.5 font-terminal text-[11px] whitespace-nowrap hover:opacity-80"
                style={{ backgroundColor: c.bg, borderColor: c.border, color: c.secondary }}
              >
                {quick}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Terminal Output Buffer */}
      <div
        className={`retro-scroll flex-1 overflow-y-auto p-3 leading-snug ${
          config.terminalApp === 'cool-retro-term' ? 'crt-vignette' : ''
        }`}
        style={{
          fontFamily: termFont.cssFamily,
          fontSize: `${config.terminalFontSize}px`,
          textShadow:
            config.terminalApp === 'cool-retro-term'
              ? `0 0 6px ${RETRO_THEMES[config.themeId].colors.accent}55`
              : 'none',
        }}
      >
        {lines.map((line) => (
          <pre
            key={line.id}
            className="m-0 whitespace-pre-wrap break-words font-inherit"
            style={{ color: colorForKind(line.kind), fontFamily: 'inherit' }}
          >
            {line.text}
          </pre>
        ))}

        {/* Active Prompt Input */}
        <form onSubmit={handleSubmit} className="mt-1.5 flex items-center gap-1.5">
          <span className="shrink-0 font-semibold" style={{ color: c.accent }}>
            end4-retro@illogical
          </span>
          <span className="shrink-0 font-semibold" style={{ color: c.secondary }}>
            [~/.config/hypr]
          </span>
          <span className="shrink-0 font-bold" style={{ color: c.accent }}>
            &gt;
          </span>
          <div className="relative flex flex-1 items-center">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Terminal command input"
              placeholder="help"
              className="w-full bg-transparent focus:outline-none"
              style={{
                color: c.termFg,
                fontFamily: 'inherit',
                fontSize: 'inherit',
                caretColor: c.termCursor,
              }}
            />
          </div>
          <span
            className="animate-retro-blink inline-block h-4 w-2 shrink-0"
            style={{ backgroundColor: c.termCursor }}
            aria-hidden="true"
          />
        </form>
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
