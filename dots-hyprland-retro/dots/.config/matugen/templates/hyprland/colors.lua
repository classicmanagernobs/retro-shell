hl.config({
    general = {
        col = {
            active_border   = "rgba({{colors.primary.default.hex_stripped}}FF) rgba({{colors.secondary.default.hex_stripped}}FF) 45deg",
            inactive_border = "rgba({{colors.outline.default.hex_stripped}}CC)",
        },
    },
    misc = {
        background_color = "rgba({{colors.surface.default.hex_stripped}}FF)",
    },
})

hl.window_rule({
    match        = { pin = 1 },
    border_color = "rgba({{colors.primary.default.hex_stripped}}FF) rgba({{colors.secondary.default.hex_stripped}}FF)",
})
