import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_RICE_CONFIG } from './themes';
import { evaluateTerminalCommand } from './terminalEngine';

test('theme command switches active desktop theme via effect', () => {
  const res = evaluateTerminalCommand('theme mac-platinum', DEFAULT_RICE_CONFIG);
  assert.equal(res.effects.length, 1);
  assert.deepEqual(res.effects[0], { type: 'SET_THEME', themeId: 'mac-platinum' });
  assert.ok(res.lines.some((l) => l.text.includes('Platinum 1984')));
});

test('font command switches terminal font via effect', () => {
  const res = evaluateTerminalCommand('font vt323', DEFAULT_RICE_CONFIG);
  assert.deepEqual(res.effects[0], { type: 'SET_TERM_FONT', fontId: 'vt323' });
});

test('cat command prints valid config and errors on missing file', () => {
  const ok = evaluateTerminalCommand('cat foot.ini', DEFAULT_RICE_CONFIG);
  assert.ok(ok.lines.some((l) => l.text.includes('[colors]')));

  const err = evaluateTerminalCommand('cat nonexistent.conf', DEFAULT_RICE_CONFIG);
  assert.equal(err.lines[0].kind, 'error');
});

test('clear command emits CLEAR effect', () => {
  const res = evaluateTerminalCommand('clear', DEFAULT_RICE_CONFIG);
  assert.deepEqual(res.effects[0], { type: 'CLEAR' });
});
