# end-4/dots-hyprland — Retro Edition

Complete retro transformation of [`end-4/dots-hyprland`](https://github.com/end-4/dots-hyprland) preserving the full **illogical-impulse** Quickshell + Hyprland UX (bar, overview, left/right sidebars, cheatsheet, keybinds) while converting every font, terminal, window border, prompt, launcher, and wallpaper into an authentic retro workstation.

## What Was Modified

- **Hyprland Compositor (`dots/.config/hypr/custom/general.lua`, `custom/colors.lua`, `hyprland.lua`)**:
  - Disabled glass blur, switched to crisp `2px` borders with `2px` chamfered rounding, `4,4` hard drop shadows, and snappy `retroSnap` transitions.
  - Dual-tone active window borders (`primary` + `secondary` 45deg).
- **Quickshell UI (`dots/.config/quickshell/ii/modules/common/Config.qml` & `Appearance.qml`)**:
  - Replaced `Google Sans Flex` / `Space Grotesk` / `JetBrains Mono NF` with `IBM Plex Sans`, `IBM Plex Mono`, `Silkscreen`, and `Space Mono`.
  - Flattened pill capsules (`rounding.full: 4`, `screenRounding: 0`, `bar.cornerStyle: 2` plain rectangular bar) and switched desktop clock to `digital` (`Silkscreen`).
- **Terminals & Shell (`dots/.config/foot/foot.ini`, `kitty/kitty.conf`, `starship.toml`, `fish/config.fish`)**:
  - Configured `IBM Plex Mono` (`VT323` / `Space Mono` / `Silkscreen` alternatives), disabled ligatures, blinking block cursor, and a clean ASCII Starship prompt without powerline pill glyphs.
- **Launcher, Lock & Power Menu (`dots/.config/fuzzel/fuzzel.ini`, `wlogout/style.css`, `matugen/templates/hyprland/hyprlock-colors.conf`, `fontconfig/fonts.conf`)**:
  - Monospace retro styling across Fuzzel, Hyprlock, and Wlogout.
- **7 Retro Themes & Wallpapers (`wallpapers/` + `dots/.config/hypr/custom/scripts/retro-switch.sh`)**:
  - **Light Modes**: `pastel-vga` (ivory + cerulean blue + rose pink), `sakura-mac` (blush cream + sakura pink + cobalt blue), `mac-platinum` (1984 putty + cobalt + rosewood)
  - **Dark Modes**: `amber-crt`, `phosphor-green`, `sun-workstation`, `analog-hifi`

## Install on Your Arch / Hyprland Machine

```bash
# 1. Install retro fonts (Arch / AUR)
yay -S ttf-ibm-plex ttf-space-mono ttf-vt323 ttf-silkscreen

# 2. Run the retro dotfiles installer (backs up existing ~/.config first)
cd dots-hyprland-retro
chmod +x install-retro.sh
./install-retro.sh pastel-vga   # or amber-crt, sakura-mac, phosphor-green, etc.
```
