#!/usr/bin/env bash
# ~/.config/hypr/custom/scripts/retro-switch.sh
# Switch retro theme + wallpaper + Hyprland/Quickshell/Kitty/Fuzzel palette for end-4/dots-hyprland
set -euo pipefail

PRESET="${1:-amber-crt}"
XDG_CONFIG_HOME="${XDG_CONFIG_HOME:-$HOME/.config}"
XDG_STATE_HOME="${XDG_STATE_HOME:-$HOME/.local/state}"
WALLPAPER_DIR="${RETRO_WALLPAPER_DIR:-$HOME/Pictures/Wallpapers/retro}"
STATE_GEN="$XDG_STATE_HOME/quickshell/user/generated"
TERM_GEN="$STATE_GEN/terminal"

mkdir -p "$STATE_GEN" "$TERM_GEN" "$XDG_CONFIG_HOME/hypr/custom" "$XDG_CONFIG_HOME/fuzzel"

case "$PRESET" in
  amber-crt)
    DARK="true"; WALL="$WALLPAPER_DIR/amber-crt.jpg"
    BG="#14110e"; SURF="#1d1813"; SURF_LOW="#1a1511"; SURF_HIGH="#272018"; SURF_HIGHEST="#332a1f"
    FG="#f5e6ca"; FG_MUTED="#baa078"; OUTLINE="#5c4529"
    PRI="#ffb000"; ON_PRI="#14110e"; PRI_CONT="#3d2a08"; ON_PRI_CONT="#ffe0a3"
    SEC="#d97706"; ON_SEC="#14110e"; SEC_CONT="#362109"; ON_SEC_CONT="#f5d0a9"
    TER="#a3be8c"; ON_TER="#14110e"; ERR="#e06c55"
    T0="#120f0c"; T1="#e06c55"; T2="#a3be8c"; T3="#ffb000"; T4="#81a1c1"; T5="#d4845a"; T6="#e5c07b"; T7="#ffbe33"
    ;;
  mac-platinum)
    DARK="false"; WALL="$WALLPAPER_DIR/mac-platinum.jpg"
    BG="#d9d3c5"; SURF="#ebe6da"; SURF_LOW="#e1dbcd"; SURF_HIGH="#cbc3b2"; SURF_HIGHEST="#bfb6a3"
    FG="#1a1917"; FG_MUTED="#575249"; OUTLINE="#24221f"
    PRI="#3e72c4"; ON_PRI="#ffffff"; PRI_CONT="#d6e2f5"; ON_PRI_CONT="#18325e"
    SEC="#b84f77"; ON_SEC="#ffffff"; SEC_CONT="#edd0db"; ON_SEC_CONT="#541c32"
    TER="#256b45"; ON_TER="#ffffff"; ERR="#a82c2c"
    T0="#f4efe4"; T1="#a82c2c"; T2="#256b45"; T3="#9a5b13"; T4="#3e72c4"; T5="#b84f77"; T6="#216869"; T7="#1a1917"
    ;;
  pastel-vga)
    DARK="false"; WALL="$WALLPAPER_DIR/pastel-vga.jpg"
    BG="#efeae2"; SURF="#f8f5ef"; SURF_LOW="#ebe5db"; SURF_HIGH="#e4ddd2"; SURF_HIGHEST="#d8cfc2"
    FG="#1d1c24"; FG_MUTED="#545061"; OUTLINE="#2b2a33"
    PRI="#3a8fd4"; ON_PRI="#ffffff"; PRI_CONT="#d4e8f9"; ON_PRI_CONT="#143c61"
    SEC="#d14d7c"; ON_SEC="#ffffff"; SEC_CONT="#f5d0de"; ON_SEC_CONT="#591530"
    TER="#257054"; ON_TER="#ffffff"; ERR="#b83242"
    T0="#faf7f2"; T1="#b83242"; T2="#257054"; T3="#9e6216"; T4="#3a8fd4"; T5="#d14d7c"; T6="#2a7886"; T7="#1d1c24"
    ;;
  sakura-mac)
    DARK="false"; WALL="$WALLPAPER_DIR/sakura-mac.jpg"
    BG="#f4e9e4"; SURF="#fbf5f2"; SURF_LOW="#f1e4de"; SURF_HIGH="#ebd9d3"; SURF_HIGHEST="#e0c9c2"
    FG="#241a24"; FG_MUTED="#5c4a59"; OUTLINE="#322833"
    PRI="#c24470"; ON_PRI="#ffffff"; PRI_CONT="#f7d7e2"; ON_PRI_CONT="#54142b"
    SEC="#4a7ec4"; ON_SEC="#ffffff"; SEC_CONT="#d6e4f7"; ON_SEC_CONT="#19345c"
    TER="#286e54"; ON_TER="#ffffff"; ERR="#b5303d"
    T0="#fdf8f6"; T1="#b5303d"; T2="#286e54"; T3="#9e5d18"; T4="#4a7ec4"; T5="#c24470"; T6="#2b6f7c"; T7="#241a24"
    ;;
  phosphor-green)
    DARK="true"; WALL="$WALLPAPER_DIR/phosphor-green.jpg"
    BG="#09110c"; SURF="#101c15"; SURF_LOW="#0c1610"; SURF_HIGH="#17291f"; SURF_HIGHEST="#1e3628"
    FG="#d8f7df"; FG_MUTED="#7fb88e"; OUTLINE="#28573b"
    PRI="#4be36c"; ON_PRI="#07100a"; PRI_CONT="#164223"; ON_PRI_CONT="#b8f7c6"
    SEC="#2bb873"; ON_SEC="#07100a"; SEC_CONT="#123824"; ON_SEC_CONT="#aef0cf"
    TER="#66e0c2"; ON_TER="#07100a"; ERR="#e85d5d"
    T0="#070e0a"; T1="#e85d5d"; T2="#4be36c"; T3="#d6c149"; T4="#4eb39c"; T5="#74d197"; T6="#66e0c2"; T7="#5ef27e"
    ;;
  sun-workstation)
    DARK="true"; WALL="$WALLPAPER_DIR/sun-workstation.jpg"
    BG="#1c2024"; SURF="#262b30"; SURF_LOW="#20252a"; SURF_HIGH="#31373e"; SURF_HIGHEST="#3c434b"
    FG="#e6eaee"; FG_MUTED="#9da7b2"; OUTLINE="#4d5661"
    PRI="#e0683c"; ON_PRI="#14171a"; PRI_CONT="#472316"; ON_PRI_CONT="#ffd4c4"
    SEC="#6f92b8"; ON_SEC="#14171a"; SEC_CONT="#223142"; ON_SEC_CONT="#d1e3f5"
    TER="#6ab07c"; ON_TER="#14171a"; ERR="#d9534f"
    T0="#171a1d"; T1="#d9534f"; T2="#6ab07c"; T3="#d9a441"; T4="#6f92b8"; T5="#b47eb3"; T6="#5fa7b0"; T7="#e6eaee"
    ;;
  analog-hifi)
    DARK="true"; WALL="$WALLPAPER_DIR/analog-hifi.jpg"
    BG="#1a1412"; SURF="#251d1a"; SURF_LOW="#1f1816"; SURF_HIGH="#322723"; SURF_HIGHEST="#40322c"
    FG="#f2e8dc"; FG_MUTED="#bfa999"; OUTLINE="#5c463d"
    PRI="#e8a848"; ON_PRI="#1a1412"; PRI_CONT="#473212"; ON_PRI_CONT="#ffdfad"
    SEC="#d96b52"; ON_SEC="#1a1412"; SEC_CONT="#472118"; ON_SEC_CONT="#ffd2c7"
    TER="#89b87c"; ON_TER="#1a1412"; ERR="#d95757"
    T0="#16100e"; T1="#d95757"; T2="#89b87c"; T3="#e8a848"; T4="#759eb8"; T5="#c97b84"; T6="#84b5b0"; T7="#f2e8dc"
    ;;
  *)
    echo "Usage: $0 <amber-crt|mac-platinum|pastel-vga|sakura-mac|phosphor-green|sun-workstation|analog-hifi>"
    exit 1
    ;;
esac

strip() { echo "${1#\#}"; }

# 1. Hyprland borders & background
cat <<EOF > "$XDG_CONFIG_HOME/hypr/custom/colors.lua"
hl.config({
    general = {
        col = {
            active_border   = "rgba($(strip "$PRI")FF) rgba($(strip "$SEC")FF) 45deg",
            inactive_border = "rgba($(strip "$OUTLINE")CC)",
        },
    },
    misc = {
        background_color = "rgba($(strip "$BG")FF)",
    },
})

hl.window_rule({
    match        = { pin = 1 },
    border_color = "rgba($(strip "$PRI")FF) rgba($(strip "$SEC")FF)",
})
EOF

# 2. Fuzzel retro theme
cat <<EOF > "$XDG_CONFIG_HOME/fuzzel/fuzzel_theme.ini"
[colors]
background=$(strip "$SURF")ff
text=$(strip "$FG")ff
selection=$(strip "$PRI")ff
selection-text=$(strip "$ON_PRI")ff
border=$(strip "$PRI")ff
match=$(strip "$SEC")ff
selection-match=$(strip "$ON_PRI")ff
EOF

# 3. Quickshell generated colors.json
cat <<EOF > "$STATE_GEN/colors.json"
{
  "darkmode": $DARK,
  "background": "$BG",
  "on_background": "$FG",
  "surface": "$SURF",
  "surface_dim": "$BG",
  "surface_bright": "$SURF_HIGH",
  "surface_container_lowest": "$BG",
  "surface_container_low": "$SURF_LOW",
  "surface_container": "$SURF",
  "surface_container_high": "$SURF_HIGH",
  "surface_container_highest": "$SURF_HIGHEST",
  "on_surface": "$FG",
  "surface_variant": "$SURF_HIGH",
  "on_surface_variant": "$FG_MUTED",
  "inverse_surface": "$FG",
  "inverse_on_surface": "$BG",
  "outline": "$OUTLINE",
  "outline_variant": "$SURF_HIGH",
  "shadow": "#000000",
  "scrim": "#000000",
  "surface_tint": "$PRI",
  "primary": "$PRI",
  "on_primary": "$ON_PRI",
  "primary_container": "$PRI_CONT",
  "on_primary_container": "$ON_PRI_CONT",
  "inverse_primary": "$SEC",
  "secondary": "$SEC",
  "on_secondary": "$ON_SEC",
  "secondary_container": "$SEC_CONT",
  "on_secondary_container": "$ON_SEC_CONT",
  "tertiary": "$TER",
  "on_tertiary": "$ON_TER",
  "error": "$ERR",
  "on_error": "$ON_PRI",
  "primary_fixed": "$PRI_CONT",
  "primary_fixed_dim": "$PRI",
  "on_primary_fixed": "$FG",
  "on_primary_fixed_variant": "$FG_MUTED",
  "term0": "$T0",
  "term1": "$T1",
  "term2": "$T2",
  "term3": "$T3",
  "term4": "$T4",
  "term5": "$T5",
  "term6": "$T6",
  "term7": "$T7"
}
EOF

# 4. Kitty & terminal sequences
cat <<EOF > "$TERM_GEN/kitty-theme.conf"
background            $T0
foreground            $T7
cursor                $SEC
cursor_text_color     $T0
selection_background  $PRI
selection_foreground  $ON_PRI
color0                $T0
color1                $T1
color2                $T2
color3                $T3
color4                $T4
color5                $T5
color6                $T6
color7                $T7
color8                $OUTLINE
color9                $T1
color10               $T2
color11               $T3
color12               $T4
color13               $T5
color14               $T6
color15               $FG
color255              $PRI
color254              $PRI_CONT
color253              $SEC
color252              $SEC_CONT
color251              $TER
color249              $ERR
color245              $FG_MUTED
EOF

# 5. Apply wallpaper if swww or switchwall is available
if [ -f "$WALL" ]; then
  if command -v swww >/dev/null 2>&1; then
    swww img "$WALL" --transition-type simple --transition-step 90 >/dev/null 2>&1 || true
  fi
fi

# 6. Reload Hyprland & Kitty
if command -v hyprctl >/dev/null 2>&1; then
  hyprctl reload >/dev/null 2>&1 || true
fi
if pgrep -x kitty >/dev/null 2>&1; then
  kill -SIGUSR1 "$(pgrep -x kitty | head -n1)" 2>/dev/null || true
fi

echo "[OK] Applied retro theme '$PRESET' (dark=$DARK)"
