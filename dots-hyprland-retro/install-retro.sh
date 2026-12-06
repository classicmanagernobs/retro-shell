#!/usr/bin/env bash
# install-retro.sh — Install the retro-themed end-4/dots-hyprland configuration onto Arch/Hyprland
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DOTS_CFG="$SCRIPT_DIR/dots/.config"
XDG_CONFIG_HOME="${XDG_CONFIG_HOME:-$HOME/.config}"
WALL_DEST="$HOME/Pictures/Wallpapers/retro"
BACKUP_DIR="$HOME/.config/.backup-dots-hyprland-$(date +%Y%m%d-%H%M%S)"
DEFAULT_THEME="${1:-amber-crt}"

echo "=== end-4/dots-hyprland Retro Edition Installer ==="
echo "Backing up existing configs to: $BACKUP_DIR"
mkdir -p "$BACKUP_DIR" "$XDG_CONFIG_HOME" "$WALL_DEST"

for item in hypr quickshell foot kitty fuzzel fish starship.toml fontconfig wlogout matugen; do
  if [ -e "$XDG_CONFIG_HOME/$item" ]; then
    cp -a "$XDG_CONFIG_HOME/$item" "$BACKUP_DIR/"
  fi
done

echo "Installing retro dotfiles to $XDG_CONFIG_HOME ..."
cp -a "$DOTS_CFG/." "$XDG_CONFIG_HOME/"

echo "Installing retro wallpapers to $WALL_DEST ..."
cp -a "$SCRIPT_DIR/wallpapers/." "$WALL_DEST/"

chmod +x "$XDG_CONFIG_HOME/hypr/custom/scripts/retro-switch.sh"

echo "Applying initial retro theme: $DEFAULT_THEME"
RETRO_WALLPAPER_DIR="$WALL_DEST" "$XDG_CONFIG_HOME/hypr/custom/scripts/retro-switch.sh" "$DEFAULT_THEME"

echo ""
echo "[DONE] Retro dotfiles installed!"
echo "Recommended Arch packages (if not installed):"
echo "  yay -S starship ttf-ibm-plex ttf-space-mono ttf-vt323 ttf-silkscreen"
echo "Switch themes anytime in fish:"
echo "  retro-theme pastel-vga      # Light mode (blue + pink secondary)"
echo "  retro-theme sakura-mac      # Light mode (pink + blue secondary)"
echo "  retro-theme mac-platinum    # Light mode (1984 putty)"
echo "  retro-theme amber-crt       # Dark mode (IBM 3278 amber)"
echo "  retro-theme phosphor-green  # Dark mode (VT100 green)"
echo "  retro-theme sun-workstation # Dark mode (SunOS NeXT)"
echo "  retro-theme analog-hifi     # Dark mode (1979 tape deck)"
