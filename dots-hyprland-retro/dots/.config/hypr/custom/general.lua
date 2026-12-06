-- ~/.config/hypr/custom/general.lua
-- Retro workstation geometry & compositor overrides for end-4/dots-hyprland
-- Preserves 100% of illogical-impulse keybindings & UX while replacing glass/pill styling

hl.config({
    general = {
        gaps_in = 6,
        gaps_out = 10,
        gaps_workspaces = 50,
        border_size = 2,
        resize_on_border = true,
        snap = {
            enabled = true,
            window_gap = 6,
            monitor_gap = 10,
            respect_gaps = true
        }
    },
    decoration = {
        rounding = 2,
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
        },
        dim_inactive = true,
        dim_strength = 0.04,
        dim_special = 0.2
    }
})

-- Crisp, snappy retro window transitions
hl.curve("retroSnap", {
    type = "bezier",
    points = {{0.16, 1.0}, {0.3, 1.0}}
})

hl.animation({
    leaf = "windowsIn",
    enabled = true,
    speed = 2,
    bezier = "retroSnap",
    style = "slide"
})

hl.animation({
    leaf = "windowsOut",
    enabled = true,
    speed = 2,
    bezier = "retroSnap",
    style = "slide"
})

hl.animation({
    leaf = "windowsMove",
    enabled = true,
    speed = 2,
    bezier = "retroSnap",
    style = "slide"
})

hl.animation({
    leaf = "workspaces",
    enabled = true,
    speed = 3,
    bezier = "retroSnap",
    style = "slide"
})
