# ~/.config/fish/config.fish
# Retro shell setup for end-4/dots-hyprland

if status is-interactive
    set fish_greeting

    if test "$TERM" != "linux"; and command -q starship
        function starship_transient_prompt_func
            starship module character
        end
        starship init fish | source
        enable_transience
    end

    # Apply generated terminal retro/material sequences
    if test -f ~/.local/state/quickshell/user/generated/terminal/sequences.txt
        cat ~/.local/state/quickshell/user/generated/terminal/sequences.txt
    end

    # Retro theme switcher helper
    function retro-theme --description "Switch retro preset (amber-crt, mac-platinum, pastel-vga, sakura-mac, phosphor-green, sun-workstation, analog-hifi)"
        if test -x ~/.config/hypr/custom/scripts/retro-switch.sh
            ~/.config/hypr/custom/scripts/retro-switch.sh $argv
        else
            echo "retro-switch.sh not found at ~/.config/hypr/custom/scripts/retro-switch.sh"
        end
    end

    # Aliases
    alias clear "printf '\033[2J\033[3J\033[1;1H'"
    alias celar "printf '\033[2J\033[3J\033[1;1H'"
    alias claer "printf '\033[2J\033[3J\033[1;1H'"
    alias pamcan pacman
    alias q 'qs -c ii'

    if test "$TERM" = "xterm-kitty"
        alias ssh 'kitten ssh'
    end
end
