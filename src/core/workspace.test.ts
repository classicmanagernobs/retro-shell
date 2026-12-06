import test from 'node:test';
import assert from 'node:assert/strict';
import {
  closeWindowById,
  evaluateLauncherQuery,
  getWindowsForWorkspace,
  INITIAL_WINDOWS,
  moveWindowWorkspace,
  spawnOrFocusWindow,
} from './workspace';

test('spawnOrFocusWindow creates new terminal or focuses existing single-instance app', () => {
  const spawned = spawnOrFocusWindow(INITIAL_WINDOWS, 'terminal', 1, 'kitty');
  assert.equal(spawned.windows.length, INITIAL_WINDOWS.length + 1);

  const focused = spawnOrFocusWindow(INITIAL_WINDOWS, 'btop', 1, 'foot');
  assert.equal(focused.windows.length, INITIAL_WINDOWS.length);
  assert.equal(focused.targetWorkspace, 2);
});

test('moveWindowWorkspace moves window and closeWindowById removes it cleanly', () => {
  const moved = moveWindowWorkspace(INITIAL_WINDOWS, 'win-terminal-1', 4);
  assert.equal(getWindowsForWorkspace(moved, 4).length, 1);

  const closed = closeWindowById(moved, 'win-terminal-1', 4);
  assert.equal(getWindowsForWorkspace(closed.windows, 4).length, 0);
  assert.equal(closed.nextFocusedId, null);
});

test('evaluateLauncherQuery handles math expressions and app filtering', () => {
  const math = evaluateLauncherQuery('= 1984 * 2');
  assert.equal(math.mathResult, '1984 * 2 = 3968');

  const search = evaluateLauncherQuery('dotfiles');
  assert.equal(search.items.length, 1);
  assert.equal(search.items[0].kind, 'dotfiles');
});
