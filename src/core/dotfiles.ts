import {
  RETRO_THEMES,
  RiceConfig,
  TERMINAL_FONT_OPTIONS,
  UI_FONT_OPTIONS,
} from './themes';

export interface DotfileEntry {
  id: string;
  path: string;
  label: string;
  description: string;
  language: string;
  content: string;
}

function stripHash(hex: string): string {
  return hex.replace(/^#/, '');
}

export function getUiFontInfo(config: RiceConfig) {
  return UI_FONT_OPTIONS.find((f) => f.id === config.uiFont) ?? UI_FONT_OPTIONS[0];
}

export function getTerminalFontInfo(config: RiceConfig) {
  return (
    TERMINAL_FONT_OPTIONS.find((f) => f.id === config.terminalFont) ??
    TERMINAL_FONT_OPTIONS[0]
  );
}

export function generateHyprGeneralConf(config: RiceConfig): string {
  const theme = RETRO_THEMES[config.themeId];
  return `-- ~/.config/hypr/custom/general.lua
-- Retro override for end-4/dots-hyprland (illogical-impulse)
-- Active Theme: ${theme.name} (${theme.era})

hl.config({
    general = {
        gaps_in = ${config.gapsIn},
        gaps_out = ${config.gapsOut},
        border_size = ${config.borderSize},
        resize_on_border = true
    },
    decoration = {
        rounding = ${config.borderRadius},
        rounding_power = 2.0,
        active_opacity = 1.0,
        inactive_opacity = 0.98,
        blur = {
            enabled = false
        },
        shadow = {
            enabled = true,
            range = 0,
            offset = {4, 4},
            render_power = 1,
            color = "rgba(00000088)"
        }
    }
})

hl.curve("retroSnap", {
    type = "bezier",
    points = {{0.16, 1.0}, {0.3, 1.0}}
})
`;
}

export function generateHyprColorsConf(config: RiceConfig): string {
  const theme = RETRO_THEMES[config.themeId];
  const pri = stripHash(theme.colors.accent);
  const sec = stripHash(theme.colors.secondary);
  const out = stripHash(theme.colors.border);
  const bg = stripHash(theme.colors.bg);
  return `-- ~/.config/hypr/custom/colors.lua
-- Static retro palette override for end-4/dots-hyprland

-- $retro_accent = #${pri}
-- $retro_secondary = rgb(${sec})

hl.config({
    general = {
        col = {
            active_border   = "rgba(${pri}FF) rgba(${sec}FF) 45deg",
            inactive_border = "rgba(${out}CC)",
        },
    },
    misc = {
        background_color = "rgba(${bg}FF)",
    },
})

hl.window_rule({
    match        = { pin = 1 },
    border_color = "rgba(${pri}FF) rgba(${sec}FF)",
})
`;
}

export function generateFootIni(config: RiceConfig): string {
  const theme = RETRO_THEMES[config.themeId];
  const termFont = getTerminalFontInfo(config);
  return `# ~/.config/foot/foot.ini
# Retro workstation terminal configuration for end-4/dots-hyprland

shell=fish
term=xterm-256color
title=foot
font=${termFont.linuxFontName}:size=${config.terminalFontSize}
dpi-aware=yes
pad=14x12 center
bold-text-in-bright=yes

[cursor]
style=block
blink=yes
color=${stripHash(theme.colors.termBg)} ${stripHash(theme.colors.termCursor)}

[colors]
alpha=0.98
background=${stripHash(theme.colors.termBg)}
foreground=${stripHash(theme.colors.termFg)}

regular0=${stripHash(theme.colors.ansi.black)}
regular1=${stripHash(theme.colors.ansi.red)}
regular2=${stripHash(theme.colors.ansi.green)}
regular3=${stripHash(theme.colors.ansi.yellow)}
regular4=${stripHash(theme.colors.ansi.blue)}
regular5=${stripHash(theme.colors.ansi.magenta)}
regular6=${stripHash(theme.colors.ansi.cyan)}
regular7=${stripHash(theme.colors.ansi.white)}

bright0=${stripHash(theme.colors.textMuted)}
bright1=${stripHash(theme.colors.ansi.red)}
bright2=${stripHash(theme.colors.ansi.green)}
bright3=${stripHash(theme.colors.ansi.yellow)}
bright4=${stripHash(theme.colors.ansi.blue)}
bright5=${stripHash(theme.colors.ansi.magenta)}
bright6=${stripHash(theme.colors.ansi.cyan)}
bright7=${stripHash(theme.colors.text)}
`;
}

export function generateKittyConf(config: RiceConfig): string {
  const theme = RETRO_THEMES[config.themeId];
  const termFont = getTerminalFontInfo(config);
  return `# ~/.config/kitty/kitty.conf
# Retro Kitty configuration for end-4/dots-hyprland

font_family      ${termFont.linuxFontName}
bold_font        auto
italic_font      auto
font_size        ${config.terminalFontSize}.0
disable_ligatures always

window_margin_width  14
cursor_shape         block
cursor_blink_interval 0.55
cursor_trail         0
confirm_os_window_close 0
shell                fish

background           ${theme.colors.termBg}
foreground           ${theme.colors.termFg}
cursor               ${theme.colors.termCursor}
cursor_text_color    ${theme.colors.termBg}
selection_background ${theme.colors.accent}
selection_foreground ${theme.colors.accentFg}
background_opacity   0.98

# Retro 16-Color ANSI Matrix
color0  ${theme.colors.ansi.black}
color1  ${theme.colors.ansi.red}
color2  ${theme.colors.ansi.green}
color3  ${theme.colors.ansi.yellow}
color4  ${theme.colors.ansi.blue}
color5  ${theme.colors.ansi.magenta}
color6  ${theme.colors.ansi.cyan}
color7  ${theme.colors.ansi.white}
color8  ${theme.colors.textMuted}
color9  ${theme.colors.ansi.red}
color10 ${theme.colors.ansi.green}
color11 ${theme.colors.ansi.yellow}
color12 ${theme.colors.ansi.blue}
color13 ${theme.colors.ansi.magenta}
color14 ${theme.colors.ansi.cyan}
color15 ${theme.colors.text}
`;
}

export function generateIllogicalConfigJson(config: RiceConfig): string {
  const theme = RETRO_THEMES[config.themeId];
  const uiFont = getUiFontInfo(config);
  const termFont = getTerminalFontInfo(config);
  return JSON.stringify(
    {
      appearance: {
        extraBackgroundTint: true,
        fakeScreenRounding: 0,
        fonts: {
          main: uiFont.linuxFontName,
          numbers: termFont.linuxFontName,
          title: 'Silkscreen',
          iconNerd: termFont.linuxFontName,
          monospace: termFont.linuxFontName,
          reading: uiFont.linuxFontName,
          expressive: 'Space Mono',
        },
        transparency: {
          enable: false,
        },
      },
      bar: {
        bottom: false,
        cornerStyle: 2,
        floatStyleShadow: false,
        showBackground: true,
        workspaces: {
          monochromeIcons: true,
          shown: 5,
          alwaysShowNumbers: true,
          showAppIcons: !config.asciiIconsOnly,
        },
      },
      apps: {
        terminal: config.terminalApp === 'cool-retro-term' ? 'cool-retro-term' : `${config.terminalApp} -1`,
      },
      retro: {
        preset: theme.id,
        scanlines: config.scanlines,
        crtCurvature: config.crtCurvature,
        wallpaper: theme.wallpaperTitle,
      },
    },
    null,
    2
  );
}

export function generateStarshipToml(config: RiceConfig): string {
  const theme = RETRO_THEMES[config.themeId];
  return `# ~/.config/starship.toml
# Retro hardware ASCII prompt replacing modern Nerd Font powerline pills

add_newline = false

format = """
$username$hostname $directory$git_branch$cmd_duration
$character"""

[username]
show_always = true
format = "[$user]($style)"
style_user = "bold ${theme.colors.accent}"

[hostname]
ssh_only = false
format = "[@$hostname]($style)"
style = "bold ${theme.colors.secondary}"

[directory]
home_symbol = "~"
truncation_length = 3
style = "${theme.colors.secondary}"
format = '[\\[$path\\]]($style)'

[git_branch]
symbol = "git:"
format = " ([$symbol$branch]($style))"
style = "${theme.colors.success}"

[character]
success_symbol = "[>](bold ${theme.colors.accent}) "
error_symbol = "[!](bold ${theme.colors.danger}) "
`;
}

export function generateFuzzelIni(config: RiceConfig): string {
  const theme = RETRO_THEMES[config.themeId];
  const uiFont = getUiFontInfo(config);
  return `# ~/.config/fuzzel/fuzzel.ini
# Retro App Launcher styling matching illogical-impulse Overview

[main]
font=${uiFont.linuxFontName}:size=12
prompt="> "
terminal=${config.terminalApp}
layer=overlay

[colors]
background=${stripHash(theme.colors.surface)}ff
text=${stripHash(theme.colors.text)}ff
match=${stripHash(theme.colors.secondary)}ff
selection=${stripHash(theme.colors.accent)}ff
selection-text=${stripHash(theme.colors.accentFg)}ff
border=${stripHash(theme.colors.borderActive)}ff

[border]
width=${config.borderSize}
radius=${config.borderRadius}
`;
}

export function generateAllDotfiles(config: RiceConfig): DotfileEntry[] {
  return [
    {
      id: 'hypr-general',
      path: '~/.config/hypr/custom/general.lua',
      label: 'general.lua',
      description: 'Hyprland Lua gaps, sharp retro borders, blur-off & hard drop shadows',
      language: 'lua',
      content: generateHyprGeneralConf(config),
    },
    {
      id: 'hypr-colors',
      path: '~/.config/hypr/custom/colors.lua',
      label: 'colors.lua',
      description: 'Static retro Hyprland dual-tone primary+secondary border colors',
      language: 'lua',
      content: generateHyprColorsConf(config),
    },
    {
      id: 'foot',
      path: '~/.config/foot/foot.ini',
      label: 'foot.ini',
      description: 'Foot Wayland terminal retro font, blinking block cursor & 16-color ANSI palette',
      language: 'ini',
      content: generateFootIni(config),
    },
    {
      id: 'kitty',
      path: '~/.config/kitty/kitty.conf',
      label: 'kitty.conf',
      description: 'Kitty terminal emulator retro font, disabled ligatures & ANSI colors',
      language: 'conf',
      content: generateKittyConf(config),
    },
    {
      id: 'illogical-config',
      path: '~/.config/illogical-impulse/config.json',
      label: 'config.json',
      description: 'Quickshell illogical-impulse shell fonts, plain rectangular bar & rounding',
      language: 'json',
      content: generateIllogicalConfigJson(config),
    },
    {
      id: 'starship',
      path: '~/.config/starship.toml',
      label: 'starship.toml',
      description: 'Retro ASCII terminal prompt without modern powerline pills',
      language: 'toml',
      content: generateStarshipToml(config),
    },
    {
      id: 'fuzzel',
      path: '~/.config/fuzzel/fuzzel.ini',
      label: 'fuzzel.ini',
      description: 'Retro-styled Fuzzel launcher matching Overview palette',
      language: 'ini',
      content: generateFuzzelIni(config),
    },
  ];
}

export function generateInstallScript(config: RiceConfig): string {
  const theme = RETRO_THEMES[config.themeId];
  const entries = generateAllDotfiles(config);
  const blocks = entries
    .map((entry) => {
      const expanded = entry.path.replace(/^~\//, '$HOME/');
      return `mkdir -p "$(dirname "${expanded}")"
cat <<'EOF' > "${expanded}"
${entry.content.trimEnd()}
EOF
echo "[OK] Wrote ${entry.path}"`;
    })
    .join('\n\n');

  return `#!/usr/bin/env bash
# illogical-impulse Retro Theme Installer for end-4/dots-hyprland
# Theme: ${theme.name} (${theme.era})
set -euo pipefail

BACKUP_DIR="$HOME/.config/.retro-backup-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"

echo "Backing up existing configs to $BACKUP_DIR ..."
for target in \\
  "$HOME/.config/hypr/custom/general.lua" \\
  "$HOME/.config/hypr/custom/colors.lua" \\
  "$HOME/.config/foot/foot.ini" \\
  "$HOME/.config/kitty/kitty.conf" \\
  "$HOME/.config/illogical-impulse/config.json" \\
  "$HOME/.config/starship.toml" \\
  "$HOME/.config/fuzzel/fuzzel.ini"; do
  if [ -f "$target" ]; then
    cp "$target" "$BACKUP_DIR/"
  fi
done

${blocks}

if command -v hyprctl >/dev/null 2>&1; then
  hyprctl reload || true
fi

echo "Retro illogical-impulse theme (${theme.name}) applied."
`;
}
