import {
  RETRO_THEMES,
  RetroThemeId,
  RiceConfig,
  ScanlineMode,
  TERMINAL_FONT_OPTIONS,
  TerminalFontId,
  THEME_LIST,
} from './themes';
import { generateAllDotfiles, getTerminalFontInfo, getUiFontInfo } from './dotfiles';

export interface TerminalLine {
  id: string;
  kind: 'input' | 'output' | 'accent' | 'error' | 'muted';
  text: string;
}

export type TerminalEffect =
  | { type: 'CLEAR' }
  | { type: 'SET_THEME'; themeId: RetroThemeId }
  | { type: 'SET_TERM_FONT'; fontId: TerminalFontId }
  | { type: 'SET_SCANLINES'; mode: ScanlineMode }
  | { type: 'OPEN_APP'; appId: 'dotfiles' | 'btop' | 'nvim' | 'wallpapers' | 'settings' };

export interface TerminalEvalResult {
  lines: Array<Omit<TerminalLine, 'id'>>;
  effects: TerminalEffect[];
}

export function buildFastfetchOutput(config: RiceConfig): Array<Omit<TerminalLine, 'id'>> {
  const theme = RETRO_THEMES[config.themeId];
  const uiFont = getUiFontInfo(config);
  const termFont = getTerminalFontInfo(config);
  return [
    { kind: 'accent', text: '   +-------------------+   user@illogical-retro' },
    { kind: 'accent', text: '   |  [.]   [.]        |   --------------------' },
    { kind: 'accent', text: '   |      _______      |   OS: Arch Linux x86_64 (Hyprland)' },
    { kind: 'output', text: `   |     |_______|     |   Rice: end-4/dots-hyprland [Retro]` },
    { kind: 'output', text: `   +-------------------+   Theme: ${theme.name} (${theme.era})` },
    { kind: 'output', text: `    \\  [===========]  /    Terminal: ${config.terminalApp} (${termFont.label} ${config.terminalFontSize}pt)` },
    { kind: 'output', text: `     \\_______________/     UI Font: ${uiFont.label} | Scanlines: ${config.scanlines}` },
    { kind: 'muted', text: `   Gaps: ${config.gapsIn}/${config.gapsOut}px · Rounding: ${config.borderRadius}px · Border: ${config.borderSize}px` },
  ];
}

export function evaluateTerminalCommand(
  rawInput: string,
  config: RiceConfig
): TerminalEvalResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { lines: [], effects: [] };
  }

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);

  switch (cmd) {
    case 'clear':
    case 'cls':
      return { lines: [], effects: [{ type: 'CLEAR' }] };

    case 'help':
      return {
        lines: [
          { kind: 'accent', text: 'Available commands in illogical-impulse Retro shell:' },
          { kind: 'output', text: '  fastfetch / neofetch   Show retro system & rice summary' },
          { kind: 'output', text: '  theme list             List available retro CRT/workstation presets' },
          { kind: 'output', text: '  theme <id>             Switch desktop theme + wallpaper live' },
          { kind: 'output', text: '  font <id>              Switch terminal font (ibm-plex-mono, vt323, space-mono, silkscreen)' },
          { kind: 'output', text: '  crt <off|subtle|heavy> Set CRT scanline overlay intensity' },
          { kind: 'output', text: '  ls                     List modified ~/.config dotfiles' },
          { kind: 'output', text: '  cat <filename>         Print generated retro config (e.g. cat foot.ini)' },
          { kind: 'output', text: '  open <app>             Launch window (dotfiles, btop, nvim, wallpapers, settings)' },
          { kind: 'output', text: '  top                    Show live process snapshot' },
          { kind: 'output', text: '  clear                  Clear terminal buffer' },
        ],
        effects: [],
      };

    case 'fastfetch':
    case 'neofetch':
      return {
        lines: buildFastfetchOutput(config),
        effects: [],
      };

    case 'whoami':
      return {
        lines: [{ kind: 'output', text: 'end4-retro' }],
        effects: [],
      };

    case 'pwd':
      return {
        lines: [{ kind: 'output', text: '/home/end4-retro/.config/hypr' }],
        effects: [],
      };

    case 'uname':
      return {
        lines: [{ kind: 'output', text: 'Linux illogical-retro 6.12.9-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux' }],
        effects: [],
      };

    case 'date':
      return {
        lines: [{ kind: 'output', text: new Date().toUTCString() }],
        effects: [],
      };

    case 'echo':
      return {
        lines: [{ kind: 'output', text: args.join(' ') }],
        effects: [],
      };

    case 'ls': {
      const files = generateAllDotfiles(config);
      return {
        lines: [
          { kind: 'muted', text: 'Modified end-4/dots-hyprland retro configs:' },
          ...files.map((f) => ({
            kind: 'output' as const,
            text: `  -rw-r--r--  ${f.label.padEnd(16)} ${f.path}`,
          })),
        ],
        effects: [],
      };
    }

    case 'cat': {
      const target = args[0]?.toLowerCase();
      if (!target) {
        return {
          lines: [{ kind: 'error', text: 'cat: missing file operand. Try: cat foot.ini' }],
          effects: [],
        };
      }
      const files = generateAllDotfiles(config);
      const match = files.find(
        (f) => f.label.toLowerCase() === target || f.path.toLowerCase().endsWith(target)
      );
      if (!match) {
        return {
          lines: [{ kind: 'error', text: `cat: ${args[0]}: No such retro config file` }],
          effects: [],
        };
      }
      return {
        lines: match.content
          .trimEnd()
          .split('\n')
          .slice(0, 22)
          .map((line) => ({ kind: 'output' as const, text: line })),
        effects: [],
      };
    }

    case 'theme':
    case 'switchwall.sh': {
      const sub = args[0]?.toLowerCase();
      if (!sub || sub === 'list') {
        return {
          lines: [
            { kind: 'accent', text: 'Retro Theme Presets:' },
            ...THEME_LIST.map((t) => ({
              kind: (t.id === config.themeId ? 'accent' : 'output') as 'accent' | 'output',
              text: `  ${t.id.padEnd(18)} ${t.name.padEnd(16)} [${t.isDark ? 'Dark' : 'Light'}] (${t.era})${t.id === config.themeId ? ' *' : ''}`,
            })),
          ],
          effects: [],
        };
      }
      const found = THEME_LIST.find((t) => t.id === sub);
      if (!found) {
        return {
          lines: [
            { kind: 'error', text: `Unknown theme '${sub}'. Run 'theme list' to see options.` },
          ],
          effects: [],
        };
      }
      return {
        lines: [
          { kind: 'accent', text: `Applying ${found.name} (${found.era}) + switchwall.sh ...` },
          { kind: 'muted', text: `Regenerated colors.lua, ${config.terminalApp} palette, fuzzel.ini, and bar tokens.` },
        ],
        effects: [{ type: 'SET_THEME', themeId: found.id }],
      };
    }

    case 'font': {
      const sub = args[0]?.toLowerCase();
      const found = TERMINAL_FONT_OPTIONS.find((f) => f.id === sub);
      if (!found) {
        return {
          lines: [
            {
              kind: 'error',
              text: `Usage: font <${TERMINAL_FONT_OPTIONS.map((f) => f.id).join('|')}>`,
            },
          ],
          effects: [],
        };
      }
      return {
        lines: [{ kind: 'accent', text: `Terminal font switched to ${found.label}.` }],
        effects: [{ type: 'SET_TERM_FONT', fontId: found.id }],
      };
    }

    case 'crt': {
      const sub = args[0]?.toLowerCase();
      if (sub !== 'off' && sub !== 'subtle' && sub !== 'heavy') {
        return {
          lines: [{ kind: 'error', text: 'Usage: crt <off|subtle|heavy>' }],
          effects: [],
        };
      }
      return {
        lines: [{ kind: 'accent', text: `CRT scanlines set to '${sub}'.` }],
        effects: [{ type: 'SET_SCANLINES', mode: sub }],
      };
    }

    case 'open': {
      const sub = args[0]?.toLowerCase();
      if (
        sub === 'dotfiles' ||
        sub === 'btop' ||
        sub === 'nvim' ||
        sub === 'wallpapers' ||
        sub === 'settings'
      ) {
        return {
          lines: [{ kind: 'accent', text: `Spawning ${sub} window in Hyprland...` }],
          effects: [{ type: 'OPEN_APP', appId: sub }],
        };
      }
      return {
        lines: [
          { kind: 'error', text: 'Usage: open <dotfiles|btop|nvim|wallpapers|settings>' },
        ],
        effects: [],
      };
    }

    case 'top':
    case 'htop':
      return {
        lines: [
          { kind: 'accent', text: 'PID   USER       CPU%  MEM%  COMMAND' },
          { kind: 'output', text: '412   end4-retro  1.8   2.4  Hyprland' },
          { kind: 'output', text: '518   end4-retro  1.2   3.1  quickshell -c ii' },
          { kind: 'output', text: `604   end4-retro  0.4   0.9  ${config.terminalApp}` },
          { kind: 'output', text: '721   end4-retro  0.2   1.1  nvim ~/.config/hypr/custom/general.lua' },
          { kind: 'output', text: '809   end4-retro  0.1   0.3  pipewire-pulse' },
        ],
        effects: [],
      };

    default:
      return {
        lines: [
          { kind: 'error', text: `fish: Unknown command '${cmd}'. Type 'help' for commands.` },
        ],
        effects: [],
      };
  }
}
