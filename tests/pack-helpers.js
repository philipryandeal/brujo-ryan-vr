// Shared helpers so a new room pack does not have to edit older rooms' tests.
// Older tests describe the rooms as they were built; doors and rooms that packs add
// are checked by tests/room-packs.test.js and by the walk through every room.
import { PACK_SCENE_IDS, PACK_DOORS } from '../src/room-packs.js';

// Exits of an older room, without passages that room packs opened later.
export const builtExits = exits => exits.filter(id => !PACK_SCENE_IDS.has(id));

// Controls of an older room, without door buttons that room packs added to it.
export function builtControls(scene, controls) {
  const added = new Set(PACK_DOORS.filter(d => d.in === scene && !d.reuse).map(d => d.button.id));
  return controls.filter(id => !added.has(id));
}

export const isPackScene = id => PACK_SCENE_IDS.has(id);
