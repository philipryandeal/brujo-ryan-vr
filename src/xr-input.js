// In the headset: point, talk and teleport.
// On a Quest (or any WebXR headset) the visitor points with a controller or a hand.
// Pull the trigger or pinch to use what the ray touches:
//   a resident, a noticeboard or a door does what a click does on the flat page;
//   a reply on the floating conversation panel is chosen;
//   the ground is a place to teleport to, along the same walk bounds the keyboard uses.
// The thumbstick turns in snap steps. Nothing here runs outside a headset session.
//
// The first half of this file is plain math with no Three.js, so it can be tested in Node.

export const SNAP_TURN = Math.PI / 6;        // 30 degrees, one of Meta's suggested fixed steps
export const TELEPORT_RANGE = 8;             // metres, as far as one jump reaches
export const TELEPORT_STEP = 0.2;            // a jump walks the bounds in small steps, so it never passes through a wall
export const PANEL_WIDTH = 1.2;              // metres wide, about 46 degrees at the panel's distance
export const PANEL_DISTANCE = 1.4;           // metres from the eyes, inside the 1 to 2 metre comfort zone
export const PANEL_PX = 1024;                // canvas width in pixels
export const PANEL_MAX_PX = 1024;            // tallest canvas the panel may use

// Where one world point sits after a turn of `yaw` about the vertical axis (Three.js convention).
export function rotateY(point, yaw) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return { x: point.x * c + point.z * s, z: -point.x * s + point.z * c };
}

// The rig carries the headset. The head's place in the world is the rig's place plus the
// head's own offset inside the rig, turned by the rig's yaw.
export function headInWorld(rig, localHead) {
  const turned = rotateY(localHead, rig.yaw);
  return { x: rig.x + turned.x, z: rig.z + turned.z };
}

// Arriving in a room: stand the visitor's head on `target`, facing into the room (toward -z),
// whatever way they happen to be facing in their real room.
export function rigForArrival(target, localHead, localYaw) {
  const yaw = -localYaw;
  const turned = rotateY(localHead, yaw);
  return { x: target.x - turned.x, z: target.z - turned.z, yaw };
}

// A snap turn spins the world around the visitor's head, so the head itself does not move.
export function rigForTurn(rig, localHead, delta) {
  const head = headInWorld(rig, localHead);
  const yaw = rig.yaw + delta;
  const turned = rotateY(localHead, yaw);
  return { x: head.x - turned.x, z: head.z - turned.z, yaw };
}

// Where a teleport toward `point` lands. The jump walks the room's bounds in small steps,
// just as the keyboard walk does, so it slides along walls and never crosses a solid.
// Returns null when the visitor would barely move.
export function teleportTarget(scene, head, point, constrainWalk, range = TELEPORT_RANGE) {
  let dx = point.x - head.x, dz = point.z - head.z;
  const length = Math.hypot(dx, dz);
  if (!Number.isFinite(length) || length < 0.3) return null;
  if (length > range) { dx *= range / length; dz *= range / length; }
  const steps = Math.ceil(Math.min(length, range) / TELEPORT_STEP);
  let at = { x: head.x, z: head.z };
  for (let i = 0; i < steps; i++) {
    const next = constrainWalk(scene, at, dx / steps, dz / steps);
    at = { x: next.x, z: next.z };
  }
  return Math.hypot(at.x - head.x, at.z - head.z) < 0.3 ? null : at;
}

// Lay out the conversation panel. `state` is what the flat page's talk box shows:
// {speaker, speech, choices: [label, ...]}. `measure(text, font)` gives a text width in pixels.
// Returns the fonts, wrapped lines, button boxes (canvas pixels) and the canvas height.
export function layoutPanel(state, measure, width = PANEL_PX, maxHeight = PANEL_MAX_PX) {
  const pad = 48, inner = width - pad * 2;
  for (const size of [38, 34, 30, 27, 24]) {
    const speakerFont = `bold ${Math.round(size * 1.15)}px system-ui, sans-serif`;
    const speechFont = `${size}px system-ui, sans-serif`;
    const buttonFont = `600 ${size}px system-ui, sans-serif`;
    const line = Math.round(size * 1.35);
    const speech = wrap(state.speech || '', speechFont, inner, measure);
    let y = pad;
    const speakerY = y + Math.round(size * 1.15);
    y = state.speaker ? speakerY + Math.round(size * 0.8) : y;
    const speechTop = y;
    y += speech.length * line + Math.round(size * 0.6);
    const buttons = [];
    const rowHeight = Math.max(76, Math.round(size * 2.1));
    for (const [index, label] of (state.choices || []).entries()) {
      const lines = wrap(label, buttonFont, inner - 48, measure);
      const h = Math.max(rowHeight, lines.length * line + 36);
      buttons.push({ kind: 'choice', index, label, lines, x: pad, y, w: inner, h });
      y += h + 14;
    }
    buttons.push({ kind: 'close', index: -1, label: 'Close', lines: ['Close'], x: width - pad - 200, y, w: 200, h: rowHeight });
    y += rowHeight + pad;
    if (y <= maxHeight || size === 24) {
      return { width, height: Math.min(y, maxHeight), size, line, pad, speakerFont, speechFont, buttonFont, speakerY, speechTop, speech, buttons };
    }
  }
  return null;
}

function wrap(text, font, width, measure) {
  const lines = [];
  for (const paragraph of String(text).split('\n')) {
    let current = '';
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const trial = current ? current + ' ' + word : word;
      if (current && measure(trial, font) > width) { lines.push(current); current = word; }
      else current = trial;
    }
    lines.push(current);
  }
  return lines;
}

// The frame rate to ask the headset for. Quest Browser runs web VR at 72 frames a second
// on Quest 3 and 3S unless the page asks for more. 90 is smoother and the rooms are light
// enough for it now; ask for the highest supported rate up to 90, and nothing when the
// browser gives no list.
export function pickFrameRate(supported, preferred = 90) {
  const rates = [...(supported || [])].filter(r => Number.isFinite(r) && r <= preferred).sort((a, b) => b - a);
  return rates[0] ?? null;
}

// How dark the headset fade should be, moving toward the flat page's veil (shown or not)
// at the veil's own pace: half a second each way, or at once for reduced motion.
export const FADE_SECONDS = 0.5;
export function nextFade(current, shown, dt, reducedMotion = false) {
  const target = shown ? 1 : 0;
  if (reducedMotion) return target;
  const step = dt / FADE_SECONDS;
  return current < target ? Math.min(target, current + step) : Math.max(target, current - step);
}

// Lay out the arrival words shown in the headset while the veil is down.
export function layoutArrival(text, measure, width = PANEL_PX) {
  const font = '36px system-ui, sans-serif', line = 50, pad = 56;
  const lines = wrap(text || '', font, width - pad * 2, measure).slice(0, 8);
  return { font, line, pad, lines, width, height: pad * 2 + lines.length * line };
}

// Which panel button a ray touched. `u` and `v` are the hit's texture coordinates
// (0 to 1, v counting up from the bottom), as Three.js reports them.
export function hitPanel(layout, u, v) {
  if (!layout) return null;
  const x = u * layout.width, y = (1 - v) * layout.height;
  return layout.buttons.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) || null;
}

// Read the flat page's talk box as the panel's state. Links that would leave the page
// (the paper house) stay on the flat page only, so the headset session is never cut short.
export function readDialogue(dialogue) {
  const speaker = dialogue.querySelector('#speaker')?.textContent || '';
  const speech = dialogue.querySelector('#speech')?.textContent || '';
  const buttons = [...dialogue.querySelectorAll('#choices button')];
  return { speaker, speech, choices: buttons.map(b => b.textContent), buttons };
}

// ---- The headset itself (needs Three.js and a WebXR renderer) ----

export function createXRInput({ THREE, renderer, scene, camera, rig, stages, currentScene, onAction, constrainWalk, groundAt, dialogue, dismiss, veil, veilText, reducedMotion = () => false }) {
  const raycaster = new THREE.Raycaster();
  const temp = new THREE.Matrix4();
  const headWorld = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const rigState = { x: 0, z: 0, yaw: 0 };
  let pendingArrival = null;
  // Frames drawn since the headset session began. Until one has been drawn, the camera still
  // holds the flat page's pose, not the real head, so no arrival is worked out from it.
  let xrFrames = 0;

  // The floating conversation panel: drawn from the flat page's talk box, so every
  // resident, reply and notice works in the headset without a second copy of the story.
  const canvas = document.createElement('canvas');
  canvas.width = PANEL_PX; canvas.height = PANEL_MAX_PX;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const panel = new THREE.Mesh(
    new THREE.PlaneGeometry(PANEL_WIDTH, PANEL_WIDTH),
    new THREE.MeshBasicMaterial({ map: texture, depthTest: false, toneMapped: false })
  );
  panel.renderOrder = 10;
  panel.visible = false;
  scene.add(panel);
  let layout = null, state = null, dirty = true, wasOpen = false, lastHover = '';
  const measure = (text, font) => { ctx.font = font; return ctx.measureText(text).width; };
  if (typeof MutationObserver === 'function') {
    new MutationObserver(() => { dirty = true; }).observe(dialogue, { attributes: true, childList: true, subtree: true, characterData: true });
  }

  function drawPanel(hovered) {
    state = readDialogue(dialogue);
    layout = layoutPanel(state, measure);
    if (!layout) return;
    const { width, height } = layout;
    ctx.clearRect(0, 0, width, PANEL_MAX_PX);
    ctx.fillStyle = '#303636'; ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = '#FF5E1F'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, width - 10, height - 10);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    if (state.speaker) { ctx.font = layout.speakerFont; ctx.fillStyle = '#FF5E1F'; ctx.fillText(state.speaker, layout.pad, layout.speakerY); }
    ctx.font = layout.speechFont; ctx.fillStyle = '#FFFFFF';
    layout.speech.forEach((line, i) => ctx.fillText(line, layout.pad, layout.speechTop + layout.size + i * layout.line));
    for (const b of layout.buttons) {
      const on = hovered && hovered.kind === b.kind && hovered.index === b.index;
      ctx.fillStyle = on ? '#FF5E1F' : '#495A58';
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeStyle = on ? '#FFFFFF' : '#FF5E1F'; ctx.lineWidth = 4; ctx.strokeRect(b.x + 2, b.y + 2, b.w - 4, b.h - 4);
      ctx.font = layout.buttonFont; ctx.fillStyle = '#FFFFFF';
      const top = b.y + (b.h - b.lines.length * layout.line) / 2 + layout.size;
      b.lines.forEach((line, i) => ctx.fillText(line, b.x + 24, top + i * layout.line));
    }
    // Show only the drawn part of the canvas, and size the panel to match.
    texture.repeat.set(1, height / PANEL_MAX_PX);
    texture.offset.set(0, 1 - height / PANEL_MAX_PX);
    texture.needsUpdate = true;
    panel.scale.set(1, height / width, 1);
  }

  // The headset fade between rooms: the flat page's orange-thread veil, drawn around the head.
  // It darkens as the veil comes down, holds the arrival words for their full reading time,
  // and lifts when the veil lifts. Nothing can be pointed at while it is down, as on the page.
  const fadeMaterial = new THREE.MeshBasicMaterial({ color: 0x303636, side: THREE.BackSide, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false });
  const fade = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), fadeMaterial);
  fade.renderOrder = 20; fade.visible = false; fade.frustumCulled = false;
  camera.add(fade);
  const arrivalCanvas = document.createElement('canvas');
  arrivalCanvas.width = PANEL_PX; arrivalCanvas.height = 512;
  const arrivalCtx = arrivalCanvas.getContext('2d');
  const arrivalTexture = new THREE.CanvasTexture(arrivalCanvas);
  arrivalTexture.colorSpace = THREE.SRGBColorSpace;
  const arrivalMaterial = new THREE.MeshBasicMaterial({ map: arrivalTexture, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false });
  const arrival = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), arrivalMaterial);
  arrival.renderOrder = 21; arrival.visible = false; arrival.frustumCulled = false;
  arrival.position.set(0, -0.05, -0.9);
  camera.add(arrival);
  let fadeLevel = 0, arrivalWords = null;
  const veilShown = () => Boolean(veil && !veil.hidden && veil.classList?.contains('visible'));
  function drawArrival(text) {
    const measureArrival = (t, font) => { arrivalCtx.font = font; return arrivalCtx.measureText(t).width; };
    const a = layoutArrival(text, measureArrival);
    const h = Math.min(512, a.height);
    arrivalCtx.clearRect(0, 0, PANEL_PX, 512);
    arrivalCtx.fillStyle = '#232928'; arrivalCtx.fillRect(0, 0, PANEL_PX, h);
    arrivalCtx.strokeStyle = '#FF5E1F'; arrivalCtx.lineWidth = 6; arrivalCtx.strokeRect(3, 3, PANEL_PX - 6, h - 6);
    arrivalCtx.font = a.font; arrivalCtx.fillStyle = '#FFFFFF'; arrivalCtx.textAlign = 'center';
    a.lines.forEach((line, i) => arrivalCtx.fillText(line, PANEL_PX / 2, a.pad + 36 + i * a.line));
    arrivalTexture.repeat.set(1, h / 512);
    arrivalTexture.offset.set(0, 1 - h / 512);
    arrivalTexture.needsUpdate = true;
    // 0.9 m away and 0.9 m wide: the words sit well inside the view while everything else is dark.
    arrival.scale.set(0.9, 0.9 * h / PANEL_PX * 2, 1);
  }
  function updateFade(dt) {
    fadeLevel = nextFade(fadeLevel, veilShown(), dt, reducedMotion());
    fade.visible = fadeLevel > 0;
    fadeMaterial.opacity = fadeLevel;
    const words = veilShown() ? (veilText?.textContent || '') : arrivalWords;
    if (veilShown() && words !== arrivalWords) { arrivalWords = words; drawArrival(words); }
    arrival.visible = fadeLevel > 0 && Boolean(arrivalWords);
    arrivalMaterial.opacity = fadeLevel;
    if (!fade.visible) arrivalWords = null;
  }

  function localHead() {
    return { x: camera.position.x, z: camera.position.z };
  }
  function localYaw() {
    forward.set(0, 0, -1).applyQuaternion(camera.quaternion);
    return Math.atan2(-forward.x, -forward.z);
  }
  function applyRig(next) {
    Object.assign(rigState, next);
    rig.position.x = next.x; rig.position.z = next.z; rig.rotation.y = next.yaw;
  }

  // Place the panel once when a conversation opens: in front of the visitor, a little below
  // eye level, fixed in the world (not stuck to the head).
  function placePanel() {
    camera.getWorldPosition(headWorld);
    forward.set(0, 0, -1).applyQuaternion(camera.getWorldQuaternion(new THREE.Quaternion()));
    forward.y = 0;
    if (forward.lengthSq() < 1e-4) forward.set(0, 0, -1);
    forward.normalize();
    panel.position.copy(headWorld).addScaledVector(forward, PANEL_DISTANCE);
    panel.position.y = headWorld.y - 0.15;
    panel.lookAt(headWorld.x, panel.position.y, headWorld.z);
  }

  // Each hand or controller: a ray to see where you point, and a ring where a teleport lands.
  const hands = [0, 1].map(i => {
    const controller = renderer.xr.getController(i);
    const ray = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)]),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })
    );
    ray.scale.z = 4;
    ray.visible = false;
    controller.add(ray);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.3, 24), new THREE.MeshBasicMaterial({ color: 0xb9f3a4, toneMapped: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.visible = false;
    scene.add(ring);
    const hand = { controller, ray, ring, target: null, source: null, turnArmed: true };
    controller.addEventListener('connected', event => { hand.source = event.data; ray.visible = true; });
    controller.addEventListener('disconnected', () => { hand.source = null; ray.visible = false; ring.visible = false; hand.target = null; });
    controller.addEventListener('select', () => use(hand));
    rig.add(controller);
    return hand;
  });

  function pulse(hand) {
    try { hand.source?.gamepad?.hapticActuators?.[0]?.pulse?.(0.4, 60); } catch { /* not every input has haptics */ }
  }

  function use(hand) {
    const t = hand.target;
    if (!t || fadeLevel > 0) return;
    if (t.kind === 'panel') {
      if (t.button.kind === 'close') dismiss.click();
      else state?.buttons[t.button.index]?.click();
      pulse(hand);
    } else if (t.kind === 'hotspot') {
      onAction(t.action);
      pulse(hand);
    } else if (t.kind === 'floor') {
      camera.getWorldPosition(headWorld);
      applyRig({ x: rigState.x + (t.point.x - headWorld.x), z: rigState.z + (t.point.z - headWorld.z), yaw: rigState.yaw });
    }
  }

  function aim(hand, here) {
    hand.target = null;
    hand.ring.visible = false;
    if (!hand.source || !hand.ray.visible) return;
    temp.identity().extractRotation(hand.controller.matrixWorld);
    raycaster.ray.origin.setFromMatrixPosition(hand.controller.matrixWorld);
    raycaster.ray.direction.set(0, 0, -1).applyMatrix4(temp);
    let reach = 4, color = 0xffffff;
    if (panel.visible) {
      const hit = raycaster.intersectObject(panel, false)[0];
      if (hit?.uv) {
        const button = hitPanel(layout, hit.uv.x, hit.uv.y);
        reach = hit.distance;
        if (button) { hand.target = { kind: 'panel', button }; color = 0xff5e1f; }
        else hand.target = { kind: 'none' };
      }
    }
    if (!hand.target) {
      const hit = raycaster.intersectObjects(stages.roots(here), true)[0];
      const action = hit && stages.actionFor(here, hit.object);
      if (action) { hand.target = { kind: 'hotspot', action }; reach = hit.distance; color = 0xff5e1f; }
    }
    if (!hand.target) {
      // Aim at the ground: the floor under the visitor's feet, a flat plane at the rig's height.
      const dir = raycaster.ray.direction, origin = raycaster.ray.origin;
      if (dir.y < -0.05) {
        const s = (rig.position.y - origin.y) / dir.y;
        const point = { x: origin.x + dir.x * s, z: origin.z + dir.z * s };
        camera.getWorldPosition(headWorld);
        const land = teleportTarget(here, { x: headWorld.x, z: headWorld.z }, point, constrainWalk);
        if (land) {
          hand.target = { kind: 'floor', point: land };
          hand.ring.position.set(land.x, groundAt(here, land) + 0.02, land.z);
          hand.ring.visible = true;
          reach = Math.min(s, 12);
          color = 0xb9f3a4;
        }
      }
    }
    hand.ray.scale.z = reach;
    hand.ray.material.color.setHex(color);
  }

  function snapTurn(hand) {
    const axes = hand.source?.gamepad?.axes;
    if (!axes || hand.source.hand) return;
    const x = axes.length >= 4 ? axes[2] : axes[0] || 0;
    if (Math.abs(x) < 0.3) { hand.turnArmed = true; return; }
    if (!hand.turnArmed || Math.abs(x) < 0.75) return;
    hand.turnArmed = false;
    applyRig(rigForTurn(rigState, localHead(), x > 0 ? -SNAP_TURN : SNAP_TURN));
  }

  return {
    // A new room: stand the visitor at the room's usual starting spot once the headset pose is known.
    arrive(id, target) { pendingArrival = { id, target }; },
    update(here, dt = 1 / 72) {
      if (!renderer.xr.isPresenting) { panel.visible = false; fade.visible = false; arrival.visible = false; fadeLevel = 0; arrivalWords = null; for (const h of hands) h.ring.visible = false; return; }
      updateFade(dt);
      if (pendingArrival && pendingArrival.id === here && xrFrames > 0) {
        applyRig(rigForArrival(pendingArrival.target, localHead(), localYaw()));
        pendingArrival = null;
      }
      // Keep the visitor's feet on the ground as it rises and falls (the Driveway, the Steep Hill).
      camera.getWorldPosition(headWorld);
      rig.position.y = groundAt(here, { x: headWorld.x, z: headWorld.z });
      const open = !dialogue.hidden;
      if (open && !wasOpen) { dirty = true; placePanel(); }
      wasOpen = open;
      panel.visible = open;
      for (const hand of hands) {
        if (fadeLevel > 0) { hand.target = null; hand.ring.visible = false; continue; }
        aim(hand, here); snapTurn(hand);
      }
      const hovered = hands.find(h => h.target?.kind === 'panel')?.target.button || null;
      const hoverKey = hovered ? hovered.kind + hovered.index : '';
      if (open && (dirty || hoverKey !== lastHover)) { drawPanel(hovered); dirty = false; lastHover = hoverKey; }
      xrFrames++;
    },
    // Leaving the headset: hand the camera back to the flat page as it was.
    reset() { applyRig({ x: 0, z: 0, yaw: 0 }); rig.position.y = 0; panel.visible = false; pendingArrival = null; wasOpen = false; xrFrames = 0; }
  };
}
