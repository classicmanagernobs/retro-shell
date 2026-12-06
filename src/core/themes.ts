export type RetroThemeId =
  | 'amber-crt'
  | 'mac-platinum'
  | 'pastel-vga'
  | 'sakura-mac'
  | 'phosphor-green'
  | 'sun-workstation'
  | 'analog-hifi';

export type UiFontId = 'ibm-plex-sans' | 'ibm-plex-mono' | 'space-mono' | 'silkscreen';

export type TerminalFontId = 'ibm-plex-mono' | 'vt323' | 'space-mono' | 'silkscreen';

export type TerminalAppId = 'foot' | 'kitty' | 'cool-retro-term';

export type ScanlineMode = 'off' | 'subtle' | 'heavy';

export interface RetroTheme {
  id: RetroThemeId;
  name: string;
  era: string;
  description: string;
  isDark: boolean;
  wallpaper: string;
  wallpaperTitle: string;
  colors: {
    bg: string;
    surface: string;
    surfaceAlt: string;
    border: string;
    borderActive: string;
    text: string;
    textMuted: string;
    accent: string;
    accentFg: string;
    secondary: string;
    success: string;
    warning: string;
    danger: string;
    barBg: string;
    termBg: string;
    termFg: string;
    termCursor: string;
    ansi: {
      black: string;
      red: string;
      green: string;
      yellow: string;
      blue: string;
      magenta: string;
      cyan: string;
      white: string;
    };
  };
}

export interface RiceConfig {
  themeId: RetroThemeId;
  uiFont: UiFontId;
  terminalFont: TerminalFontId;
  terminalApp: TerminalAppId;
  terminalFontSize: number;
  borderRadius: number;
  gapsOut: number;
  gapsIn: number;
  borderSize: number;
  scanlines: ScanlineMode;
  crtCurvature: boolean;
  asciiIconsOnly: boolean;
}

export const UI_FONT_OPTIONS: Array<{
  id: UiFontId;
  label: string;
  cssFamily: string;
  linuxFontName: string;
  eraNote: string;
}> = [
  {
    id: 'ibm-plex-sans',
    label: 'IBM Plex Sans',
    cssFamily: "'IBM Plex Sans', system-ui, sans-serif",
    linuxFontName: 'IBM Plex Sans',
    eraNote: 'Crisp corporate workstation',
  },
  {
    id: 'ibm-plex-mono',
    label: 'IBM Plex Mono',
    cssFamily: "'IBM Plex Mono', monospace",
    linuxFontName: 'IBM Plex Mono',
    eraNote: 'Uniform terminal shell',
  },
  {
    id: 'space-mono',
    label: 'Space Mono',
    cssFamily: "'Space Mono', monospace",
    linuxFontName: 'Space Mono',
    eraNote: '1970s technical teletype',
  },
  {
    id: 'silkscreen',
    label: 'Silkscreen Pixel',
    cssFamily: "'Silkscreen', 'IBM Plex Mono', monospace",
    linuxFontName: 'Silkscreen',
    eraNote: '8-bit bitmap HUD',
  },
];

export const TERMINAL_FONT_OPTIONS: Array<{
  id: TerminalFontId;
  label: string;
  cssFamily: string;
  linuxFontName: string;
  defaultSize: number;
  note: string;
}> = [
  {
    id: 'ibm-plex-mono',
    label: 'IBM Plex Mono',
    cssFamily: "'IBM Plex Mono', monospace",
    linuxFontName: 'IBM Plex Mono',
    defaultSize: 13,
    note: 'Razor-sharp Selectric mono',
  },
  {
    id: 'vt323',
    label: 'VT323 CRT',
    cssFamily: "'VT323', monospace",
    linuxFontName: 'VT323',
    defaultSize: 18,
    note: 'DEC VT220 phosphor glyphs',
  },
  {
    id: 'space-mono',
    label: 'Space Mono',
    cssFamily: "'Space Mono', monospace",
    linuxFontName: 'Space Mono',
    defaultSize: 13,
    note: 'Geometric editorial monospace',
  },
  {
    id: 'silkscreen',
    label: 'Silkscreen Bitmap',
    cssFamily: "'Silkscreen', monospace",
    linuxFontName: 'Silkscreen',
    defaultSize: 12,
    note: 'Pure pixel bitmap font',
  },
];

export const RETRO_THEMES: Record<RetroThemeId, RetroTheme> = {
  'amber-crt': {
    id: 'amber-crt',
    name: 'Amber P3 CRT',
    era: '1983 / IBM 3278',
    description: 'Warm charcoal chassis with high-contrast P3 amber phosphor accents and matte paper cream text.',
    isDark: true,
    wallpaper: '/src/assets/images/wallpaper_amber_crt_1796554674769.jpg',
    wallpaperTitle: 'Amber Wireframe Horizon',
    colors: {
      bg: '#14110e',
      surface: '#1d1813',
      surfaceAlt: '#272018',
      border: '#5c4529',
      borderActive: '#ffb000',
      text: '#f5e6ca',
      textMuted: '#baa078',
      accent: '#ffb000',
      accentFg: '#14110e',
      secondary: '#d97706',
      success: '#a3be8c',
      warning: '#ffb000',
      danger: '#e06c55',
      barBg: 'rgba(20, 17, 14, 0.94)',
      termBg: '#120f0c',
      termFg: '#ffbe33',
      termCursor: '#ffb000',
      ansi: {
        black: '#1d1813',
        red: '#e06c55',
        green: '#a3be8c',
        yellow: '#ffb000',
        blue: '#81a1c1',
        magenta: '#d4845a',
        cyan: '#e5c07b',
        white: '#f5e6ca',
      },
    },
  },
  'mac-platinum': {
    id: 'mac-platinum',
    name: 'Platinum 1984',
    era: '1984 / Compact Mac',
    description: 'Warm beige putty surfaces, razor-sharp obsidian ink borders, retro cobalt blue primary, and rosewood secondary.',
    isDark: false,
    wallpaper: '/src/assets/images/wallpaper_mac_platinum_1796554676136.jpg',
    wallpaperTitle: 'Putty Workstation Desk',
    colors: {
      bg: '#d9d3c5',
      surface: '#ebe6da',
      surfaceAlt: '#cbc3b2',
      border: '#24221f',
      borderActive: '#3e72c4',
      text: '#1a1917',
      textMuted: '#575249',
      accent: '#3e72c4',
      accentFg: '#ffffff',
      secondary: '#b84f77',
      success: '#256b45',
      warning: '#9a5b13',
      danger: '#a82c2c',
      barBg: 'rgba(235, 230, 218, 0.96)',
      termBg: '#f4efe4',
      termFg: '#1a1917',
      termCursor: '#3e72c4',
      ansi: {
        black: '#1a1917',
        red: '#a82c2c',
        green: '#256b45',
        yellow: '#9a5b13',
        blue: '#3e72c4',
        magenta: '#b84f77',
        cyan: '#216869',
        white: '#ebe6da',
      },
    },
  },
  'pastel-vga': {
    id: 'pastel-vga',
    name: 'Bauhaus Paper',
    era: '1989 / Light Studio',
    description: 'Warm ivory paper light mode paired with bright cerulean blue primary highlights and retro rose-pink secondary accents.',
    isDark: false,
    wallpaper: '/src/assets/images/wallpaper_pastel_vga_1796555554305.jpg',
    wallpaperTitle: 'Blue & Pink Halftone Print',
    colors: {
      bg: '#efeae2',
      surface: '#f8f5ef',
      surfaceAlt: '#e4ddd2',
      border: '#2b2a33',
      borderActive: '#3a8fd4',
      text: '#1d1c24',
      textMuted: '#545061',
      accent: '#3a8fd4',
      accentFg: '#ffffff',
      secondary: '#d14d7c',
      success: '#257054',
      warning: '#9e6216',
      danger: '#b83242',
      barBg: 'rgba(248, 245, 239, 0.96)',
      termBg: '#faf7f2',
      termFg: '#1d1c24',
      termCursor: '#d14d7c',
      ansi: {
        black: '#1d1c24',
        red: '#b83242',
        green: '#257054',
        yellow: '#9e6216',
        blue: '#3a8fd4',
        magenta: '#d14d7c',
        cyan: '#2a7886',
        white: '#f8f5ef',
      },
    },
  },
  'sakura-mac': {
    id: 'sakura-mac',
    name: 'Risograph Blush',
    era: '1987 / Tokyo Print',
    description: 'Crisp blush-cream light workspace featuring retro sakura-pink primary controls and airy cornflower-blue secondaries.',
    isDark: false,
    wallpaper: '/src/assets/images/wallpaper_sakura_mac_1796555554897.jpg',
    wallpaperTitle: 'Sakura & Cobalt Horizon',
    colors: {
      bg: '#f4e9e4',
      surface: '#fbf5f2',
      surfaceAlt: '#ebd9d3',
      border: '#322833',
      borderActive: '#c24470',
      text: '#241a24',
      textMuted: '#5c4a59',
      accent: '#c24470',
      accentFg: '#ffffff',
      secondary: '#4a7ec4',
      success: '#286e54',
      warning: '#9e5d18',
      danger: '#b5303d',
      barBg: 'rgba(251, 245, 242, 0.96)',
      termBg: '#fdf8f6',
      termFg: '#241a24',
      termCursor: '#4a7ec4',
      ansi: {
        black: '#241a24',
        red: '#b5303d',
        green: '#286e54',
        yellow: '#9e5d18',
        blue: '#4a7ec4',
        magenta: '#c24470',
        cyan: '#2b6f7c',
        white: '#fbf5f2',
      },
    },
  },
  'phosphor-green': {
    id: 'phosphor-green',
    name: 'Phosphor P1',
    era: '1981 / DEC VT100',
    description: 'Deep obsidian bezel with crisp P1 green phosphor readouts and subtle emerald wireframe contrast.',
    isDark: true,
    wallpaper: '/src/assets/images/wallpaper_phosphor_green_1796554677291.jpg',
    wallpaperTitle: 'VT100 Wireframe Peaks',
    colors: {
      bg: '#09110c',
      surface: '#101c15',
      surfaceAlt: '#17291f',
      border: '#28573b',
      borderActive: '#4be36c',
      text: '#d8f7df',
      textMuted: '#7fb88e',
      accent: '#4be36c',
      accentFg: '#07100a',
      secondary: '#2bb873',
      success: '#4be36c',
      warning: '#d6c149',
      danger: '#e85d5d',
      barBg: 'rgba(9, 17, 12, 0.95)',
      termBg: '#070e0a',
      termFg: '#5ef27e',
      termCursor: '#4be36c',
      ansi: {
        black: '#0f1c14',
        red: '#e85d5d',
        green: '#4be36c',
        yellow: '#d6c149',
        blue: '#4eb39c',
        magenta: '#74d197',
        cyan: '#66e0c2',
        white: '#d8f7df',
      },
    },
  },
  'sun-workstation': {
    id: 'sun-workstation',
    name: 'SunOS NeXT',
    era: '1989 / Unix CAD',
    description: 'Industrial drafted graphite surfaces, cool steel grays, and utilitarian terracotta orange triggers.',
    isDark: true,
    wallpaper: '/src/assets/images/wallpaper_sun_workstation_1796554675392.jpg',
    wallpaperTitle: 'Unix Bauhaus Terminal',
    colors: {
      bg: '#1c2024',
      surface: '#262b30',
      surfaceAlt: '#31373e',
      border: '#4d5661',
      borderActive: '#e0683c',
      text: '#e6eaee',
      textMuted: '#9da7b2',
      accent: '#e0683c',
      accentFg: '#14171a',
      secondary: '#6f92b8',
      success: '#6ab07c',
      warning: '#d9a441',
      danger: '#d9534f',
      barBg: 'rgba(28, 32, 36, 0.95)',
      termBg: '#171a1d',
      termFg: '#e6eaee',
      termCursor: '#e0683c',
      ansi: {
        black: '#262b30',
        red: '#d9534f',
        green: '#6ab07c',
        yellow: '#d9a441',
        blue: '#6f92b8',
        magenta: '#b47eb3',
        cyan: '#5fa7b0',
        white: '#e6eaee',
      },
    },
  },
  'analog-hifi': {
    id: 'analog-hifi',
    name: 'Analog Hi-Fi',
    era: '1979 / Tape Deck',
    description: 'Warm espresso darkroom backdrop with dusty coral, mustard gold, and brushed champagne accents.',
    isDark: true,
    wallpaper: '/src/assets/images/wallpaper_analog_hifi_1796554675976.jpg',
    wallpaperTitle: 'Analog Tape Horizon',
    colors: {
      bg: '#1a1412',
      surface: '#251d1a',
      surfaceAlt: '#322723',
      border: '#5c463d',
      borderActive: '#e8a848',
      text: '#f2e8dc',
      textMuted: '#bfa999',
      accent: '#e8a848',
      accentFg: '#1a1412',
      secondary: '#d96b52',
      success: '#89b87c',
      warning: '#e8a848',
      danger: '#d95757',
      barBg: 'rgba(26, 20, 18, 0.94)',
      termBg: '#16100e',
      termFg: '#f2e8dc',
      termCursor: '#d96b52',
      ansi: {
        black: '#251d1a',
        red: '#d96b52',
        green: '#89b87c',
        yellow: '#e8a848',
        blue: '#759eb8',
        magenta: '#c97b84',
        cyan: '#84b5b0',
        white: '#f2e8dc',
      },
    },
  },
};

export const THEME_LIST: RetroTheme[] = Object.values(RETRO_THEMES);

export const DEFAULT_RICE_CONFIG: RiceConfig = {
  themeId: 'amber-crt',
  uiFont: 'ibm-plex-sans',
  terminalFont: 'ibm-plex-mono',
  terminalApp: 'foot',
  terminalFontSize: 13,
  borderRadius: 2,
  gapsOut: 10,
  gapsIn: 6,
  borderSize: 2,
  scanlines: 'subtle',
  crtCurvature: false,
  asciiIconsOnly: false,
};
