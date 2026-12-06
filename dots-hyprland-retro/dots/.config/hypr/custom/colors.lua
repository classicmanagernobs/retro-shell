-- ~/.config/hypr/custom/colors.lua
-- Default retro dual-tone border colors (Amber P3 CRT)
-- Dynamically updated by retro-switch.sh when changing retro themes

hl.config({
    general = {
        col = {
            active_border   = "rgba(ffb000FF) rgba(d97706FF) 45deg",
            inactive_border = "rgba(5c4529CC)",
        },
    },
    misc = {
        background_color = "rgba(14110eFF)",
    },
})

hl.window_rule({
    match        = { pin = 1 },
    border_color = "rgba(ffb000FF) rgba(d97706FF)",
})
