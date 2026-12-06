import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_RICE_CONFIG, RETRO_THEMES } from './themes';
import {
  generateAllDotfiles,
  generateFootIni,
  generateInstallScript,
  generateKittyConf,
} from './dotfiles';

test('generateAllDotfiles returns all 7 end-4/dots-hyprland override files', () => {
  const files = generateAllDotfiles(DEFAULT_RICE_CONFIG);
  assert.equal(files.length, 7);
  const paths = files.map((f) => f.path);
  assert.ok(paths.includes('~/.config/hypr/custom/general.lua'));
  assert.ok(paths.includes('~/.config/hypr/custom/colors.lua'));
  assert.ok(paths.includes('~/.config/foot/foot.ini'));
  assert.ok(paths.includes('~/.config/kitty/kitty.conf'));
  assert.ok(paths.includes('~/.config/illogical-impulse/config.json'));
});

test('foot.ini and kitty.conf reflect selected retro font and palette', () => {
  const custom = {
    ...DEFAULT_RICE_CONFIG,
    themeId: 'phosphor-green' as const,
    terminalFont: 'vt323' as const,
    terminalFontSize: 18,
  };
  const foot = generateFootIni(custom);
  const kitty = generateKittyConf(custom);
  const greenTheme = RETRO_THEMES['phosphor-green'];

  assert.ok(foot.includes('font=VT323:size=18'));
  assert.ok(foot.includes(greenTheme.colors.termBg.replace('#', '')));
  assert.ok(kitty.includes('font_family      VT323'));
  assert.ok(kitty.includes(`background           ${greenTheme.colors.termBg}`));
});

test('generateInstallScript creates executable backup and hyprctl reload', () => {
  const script = generateInstallScript(DEFAULT_RICE_CONFIG);
  assert.ok(script.startsWith('#!/usr/bin/env bash'));
  assert.ok(script.includes('BACKUP_DIR='));
  assert.ok(script.includes('hyprctl reload'));
});

test('light mode themes pastel-vga and sakura-mac expose blue and pink secondaries', () => {
  const pastel = RETRO_THEMES['pastel-vga'];
  const sakura = RETRO_THEMES['sakura-mac'];
  assert.equal(pastel.isDark, false);
  assert.equal(sakura.isDark, false);

  const files = generateAllDotfiles({ ...DEFAULT_RICE_CONFIG, themeId: 'pastel-vga' });
  const colorsConf = files.find((f) => f.id === 'hypr-colors')?.content ?? '';
  assert.ok(colorsConf.includes(`$retro_secondary = rgb(${pastel.colors.secondary.replace('#', '')})`));
});
