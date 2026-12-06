/* ============================================================
   G0347 - PATROL PUZZLE | Top-Down Stealth Puzzle
   ============================================================ */

(function () {
  'use strict';

  const GAME_ID = 'G0347';
  const W = 960;
  const H = 580;

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const audio = new window.GameHub.GameAudio();

  const hudLevel = document.getElementById('hudLevel');
  const detectFill = document.getElementById('detectFill');
  const hudAlert = document.getElementById('hudAlert');
  const hudObjective = document.getElementById('hudObjective');
  const hudTimer = document.getElementById('hudTimer');
  const hudScore = document.getElementById('hudScore');

  const menuOverlay = document.getElementById('menuOverlay');
  const instrOverlay = document.getElementById('instrOverlay');
  const pauseOverlay = document.getElementById('pauseOverlay');
  const endOverlay = document.getElementById('endOverlay');
  const endTitle = document.getElementById('endTitle');
  const endMessage = document.getElementById('endMessage');
  const endScore = document.getElementById('endScore');
  const endBest = document.getElementById('endBest');
  const nextLevelBtn = document.getElementById('nextLevelBtn');

  window.GameHub.bindSoundButton(document.getElementById('soundBtn'), audio);

  const LEVELS = [
    {
      time: 90,
      spawn: { x: 75, y: 290 },
      exit: { x: 880, y: 290, r: 26 },
      walls: [
        { x: 260, y: 40, w: 32, h: 200 },
        { x: 260, y: 340, w: 32, h: 200 },
        { x: 600, y: 120, w: 32, h: 340 }
      ],
      doors: [
        { id: 1, x: 600, y: 40, w: 32, h: 80, open: false }
      ],
      switches: [
        { x: 180, y: 100, doorId: 1, active: false }
      ],
      boxes: [
        { x: 350, y: 270, w: 42, h: 42 }
      ],
      decoys: [
        { x: 460, y: 480, active: false, timer: 0 }
      ],
      guards: [
        { x: 440, y: 120, speed: 95, waypoints: [{ x: 440, y: 120 }, { x: 440, y: 460 }], wpIdx: 1, angle: Math.PI / 2, range: 175, fov: 0.7 }
      ]
    },
    {
      time: 100,
      spawn: { x: 75, y: 490 },
      exit: { x: 880, y: 95, r: 26 },
      walls: [
        { x: 220, y: 160, w: 32, h: 380 },
        { x: 480, y: 40, w: 32, h: 340 },
        { x: 700, y: 200, w: 32, h: 340 }
      ],
      doors: [
        { id: 1, x: 700, y: 40, w: 32, h: 160, open: false }
      ],
      switches: [
        { x: 360, y: 100, doorId: 1, active: false }
      ],
      boxes: [
        { x: 320, y: 410, w: 42, h: 42 },
        { x: 560, y: 340, w: 42, h: 42 }
      ],
      decoys: [
        { x: 610, y: 490, active: false, timer: 0 }
      ],
      guards: [
        { x: 350, y: 220, speed: 105, waypoints: [{ x: 350, y: 220 }, { x: 350, y: 490 }], wpIdx: 1, angle: Math.PI / 2, range: 175, fov: 0.72 },
        { x: 590, y: 100, speed: 105, waypoints: [{ x: 590, y: 100 }, { x: 590, y: 440 }], wpIdx: 1, angle: Math.PI / 2, range: 175, fov: 0.72 }
      ]
    },
    {
      time: 110,
      spawn: { x: 75, y: 95 },
      exit: { x: 880, y: 490, r: 26 },
      walls: [
        { x: 200, y: 40, w: 32, h: 320 },
        { x: 420, y: 220, w: 32, h: 320 },
        { x: 640, y: 40, w: 32, h: 320 }
      ],
      doors: [
        { id: 1, x: 420, y: 40, w: 32, h: 180, open: false },
        { id: 2, x: 640, y: 360, w: 32, h: 180, open: false }
      ],
      switches: [
        { x: 120, y: 480, doorId: 1, active: false },
        { x: 530, y: 100, doorId: 2, active: false }
      ],
      boxes: [
        { x: 290, y: 270, w: 42, h: 42 },
        { x: 530, y: 320, w: 42, h: 42 }
      ],
      decoys: [
        { x: 320, y: 480, active: false, timer: 0 },
        { x: 760, y: 120, active: false, timer: 0 }
      ],
      guards: [
        { x: 310, y: 110, speed: 115, waypoints: [{ x: 310, y: 110 }, { x: 310, y: 470 }], wpIdx: 1, angle: Math.PI / 2, range: 180, fov: 0.75 },
        { x: 760, y: 450, speed: 115, waypoints: [{ x: 760, y: 450 }, { x: 760, y: 130 }], wpIdx: 1, angle: -Math.PI / 2, range: 180, fov: 0.75 }
      ]
    },
    {
      time: 120,
      spawn: { x: 75, y: 290 },
      exit: { x: 880, y: 290, r: 26 },
      walls: [
        { x: 200, y: 40, w: 32, h: 180 },
        { x: 200, y: 360, w: 32, h: 180 },
        { x: 460, y: 140, w: 32, h: 300 },
        { x: 720, y: 40, w: 32, h: 180 },
        { x: 720, y: 360, w: 32, h: 180 }
      ],
      doors: [
        { id: 1, x: 720, y: 220, w: 32, h: 140, open: false }
      ],
      switches: [
        { x: 580, y: 90, doorId: 1, active: false }
      ],
      boxes: [
        { x: 310, y: 270, w: 42, h: 42 },
        { x: 580, y: 270, w: 42, h: 42 }
      ],
      decoys: [
        { x: 340, y: 480, active: false, timer: 0 },
        { x: 580, y: 480, active: false, timer: 0 }
      ],
      guards: [
        { x: 330, y: 100, speed: 120, waypoints: [{ x: 330, y: 100 }, { x: 330, y: 480 }], wpIdx: 1, angle: Math.PI / 2, range: 185, fov: 0.75 },
        { x: 590, y: 470, speed: 120, waypoints: [{ x: 590, y: 470 }, { x: 590, y: 110 }], wpIdx: 1, angle: -Math.PI / 2, range: 185, fov: 0.75 },
        { x: 800, y: 120, speed: 105, waypoints: [{ x: 800, y: 120 }, { x: 800, y: 460 }], wpIdx: 1, angle: Math.PI / 2, range: 170, fov: 0.72 }
      ]
    }
  ];

  const state = {
    mode: 'menu',
    levelIdx: 0,
    score: 0,
    timeLeft: 90,
    detection: 0,
    player: { x: 75, y: 290, r: 14, speed: 205 },
    walls: [],
    doors: [],
    switches: [],
    boxes: [],
    decoys: [],
    guards: [],
    exit: { x: 880, y: 290, r: 26 },
    keys: {}
  };

  function loadLevel(idx, keepScore = false) {
    state.levelIdx = idx;
    if (!keepScore) state.score = 0;
    window.GameHub.GameStorage.recordPlayed(GAME_ID);
    window.GameHub.GameStorage.setProgress(GAME_ID, idx + 1, LEVELS.length);
    const cfg = LEVELS[idx];
    state.timeLeft = cfg.time;
    state.detection = 0;
    state.player = { x: cfg.spawn.x, y: cfg.spawn.y, r: 14, speed: 205 };
    state.exit = { ...cfg.exit };
    state.walls = cfg.walls.map(w => ({ ...w }));
    state.doors = cfg.doors.map(d => ({ ...d }));
    state.switches = cfg.switches.map(s => ({ ...s }));
    state.boxes = cfg.boxes.map(b => ({ ...b, selected: false }));
    state.decoys = cfg.decoys.map(dc => ({ ...dc }));
    state.guards = cfg.guards.map(g => ({
      ...g,
      waypoints: g.waypoints.map(wp => ({ ...wp })),
      distractedBy: null
    }));
    updateHUD();
  }

  function circleRectHit(cx, cy, cr, rx, ry, rw, rh) {
    const nx = Math.max(rx, Math.min(cx, rx + rw));
    const ny = Math.max(ry, Math.min(cy, ry + rh));
    return Math.hypot(cx - nx, cy - ny) < cr;
  }

  function getSolidRects(includeBoxes = true) {
    const solids = [...state.walls];
    state.doors.forEach(d => {
      if (!d.open) solids.push(d);
    });
    if (includeBoxes) {
      state.boxes.forEach(b => solids.push(b));
    }
    return solids;
  }

  function pointBlocked(px, py) {
    if (px < 20 || px > W - 20 || py < 40 || py > H - 40) return true;
    return getSolidRects(true).some(r => px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h);
  }

  function hasLineOfSight(x1, y1, x2, y2) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.ceil(dist / 10);
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = x1 + (x2 - x1) * t;
      const sy = y1 + (y2 - y1) * t;
      if (pointBlocked(sx, sy)) return false;
    }
    return true;
  }

  function interactNearby() {
    if (state.mode !== 'playing') return;
    const p = state.player;

    // Toggle switch
    for (const sw of state.switches) {
      if (Math.hypot(p.x - sw.x, p.y - sw.y) < 44) {
        sw.active = !sw.active;
        const door = state.doors.find(d => d.id === sw.doorId);
        if (door) door.open = sw.active;
        audio.click();
        state.score += 30;
        return;
      }
    }

    // Trigger decoy
    for (const dc of state.decoys) {
      if (Math.hypot(p.x - dc.x, p.y - dc.y) < 46) {
        dc.active = true;
        dc.timer = 4.5;
        audio.alert();
        state.guards.forEach(g => {
          if (Math.hypot(g.x - dc.x, g.y - dc.y) < 340) {
            g.distractedBy = { x: dc.x, y: dc.y };
          }
        });
        return;
      }
    }
  }

  function completeLevel() {
    state.score += Math.round(state.timeLeft * 6) + 250;
    window.GameHub.GameStorage.setHighScore(GAME_ID, state.score);
    audio.victory();
    state.mode = 'victory';

    if (state.levelIdx >= LEVELS.length - 1) {
      endTitle.textContent = 'MASTER INFILTRATOR';
      endMessage.textContent = 'All 4 guarded facility sectors cleared unseen!';
      nextLevelBtn.style.display = 'none';
    } else {
      endTitle.textContent = `SECTOR ${state.levelIdx + 1} CLEARED`;
      endMessage.textContent = 'Operative slipped past security patrols.';
      nextLevelBtn.style.display = 'inline-flex';
    }
    endScore.textContent = state.score;
    endBest.textContent = window.GameHub.GameStorage.getHighScore(GAME_ID);
    endOverlay.classList.remove('hidden');
  }

  function triggerGameOver(reason) {
    state.mode = 'gameover';
    window.GameHub.GameStorage.setHighScore(GAME_ID, state.score);
    audio.fail();
    endTitle.textContent = 'OPERATIVE DETECTED';
    endMessage.textContent = reason;
    nextLevelBtn.style.display = 'none';
    endScore.textContent = state.score;
    endBest.textContent = window.GameHub.GameStorage.getHighScore(GAME_ID);
    endOverlay.classList.remove('hidden');
  }

  function updateHUD() {
    hudLevel.textContent = `${state.levelIdx + 1} / ${LEVELS.length}`;
    detectFill.style.width = `${Math.round(state.detection)}%`;
    hudAlert.textContent = state.detection > 60 ? 'ALERT!' : state.detection > 15 ? 'SPOTTED' : 'UNSEEN';
    hudAlert.style.color = state.detection > 60 ? '#f43f5e' : state.detection > 15 ? '#fbbf24' : '#34d399';
    const closedDoors = state.doors.filter(d => !d.open).length;
    hudObjective.textContent = closedDoors > 0 ? 'Unlock Door & Exit' : 'Reach Green Exit';
    hudTimer.textContent = window.GameHub.formatTime(state.timeLeft);
    hudScore.textContent = state.score;
  }

  function update(dt) {
    if (state.mode !== 'playing') return;

    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      triggerGameOver('Security shift ended before extraction.');
      return;
    }

    const p = state.player;
    let ix = 0;
    let iy = 0;
    if (state.keys['ArrowLeft'] || state.keys['KeyA']) ix -= 1;
    if (state.keys['ArrowRight'] || state.keys['KeyD']) ix += 1;
    if (state.keys['ArrowUp'] || state.keys['KeyW']) iy -= 1;
    if (state.keys['ArrowDown'] || state.keys['KeyS']) iy += 1;
    const mag = Math.hypot(ix, iy);
    if (mag > 0) { ix /= mag; iy /= mag; }

    const nextX = Math.max(20 + p.r, Math.min(W - 20 - p.r, p.x + ix * p.speed * dt));
    const nextY = Math.max(40 + p.r, Math.min(H - 40 - p.r, p.y + iy * p.speed * dt));

    // Push boxes if player walks into them
    state.boxes.forEach(b => {
      if (circleRectHit(nextX, nextY, p.r, b.x, b.y, b.w, b.h)) {
        const bx = b.x + ix * p.speed * 0.75 * dt;
        const by = b.y + iy * p.speed * 0.75 * dt;
        const wallsOnly = getSolidRects(false);
        const blocked = bx < 22 || bx + b.w > W - 22 || by < 42 || by + b.h > H - 42 ||
          wallsOnly.some(r => bx < r.x + r.w && bx + b.w > r.x && by < r.y + r.h && by + b.h > r.y);
        if (!blocked) {
          b.x = bx;
          b.y = by;
        }
      }
    });

    const solids = getSolidRects(true);
    if (!solids.some(r => circleRectHit(nextX, p.y, p.r, r.x, r.y, r.w, r.h))) {
      p.x = nextX;
    }
    if (!solids.some(r => circleRectHit(p.x, nextY, p.r, r.x, r.y, r.w, r.h))) {
      p.y = nextY;
    }

    // Update decoys
    state.decoys.forEach(dc => {
      if (dc.active) {
        dc.timer -= dt;
        if (dc.timer <= 0) {
          dc.active = false;
          state.guards.forEach(g => { g.distractedBy = null; });
        }
      }
    });

    // Update guards & check vision cones
    let seenThisFrame = false;
    for (const g of state.guards) {
      const target = g.distractedBy || g.waypoints[g.wpIdx];
      const dx = target.x - g.x;
      const dy = target.y - g.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 6) {
        g.angle = Math.atan2(dy, dx);
        const gx = g.x + (dx / dist) * g.speed * dt;
        const gy = g.y + (dy / dist) * g.speed * dt;

        // If a pushed box blocks the guard, alter patrol route by reversing waypoint
        const hitBox = state.boxes.some(b => circleRectHit(gx, gy, 15, b.x, b.y, b.w, b.h));
        if (hitBox) {
          g.distractedBy = null;
          g.wpIdx = (g.wpIdx + 1) % g.waypoints.length;
        } else {
          g.x = gx;
          g.y = gy;
        }
      } else if (!g.distractedBy) {
        g.wpIdx = (g.wpIdx + 1) % g.waypoints.length;
      }

      // Check player inside vision cone
      const pdx = p.x - g.x;
      const pdy = p.y - g.y;
      const pdist = Math.hypot(pdx, pdy);
      if (pdist <= g.range) {
        const angleToP = Math.atan2(pdy, pdx);
        const diff = Math.abs(Math.atan2(Math.sin(angleToP - g.angle), Math.cos(angleToP - g.angle)));
        if (diff <= g.fov / 2 && hasLineOfSight(g.x, g.y, p.x, p.y)) {
          seenThisFrame = true;
        }
      }
    }

    if (seenThisFrame) {
      state.detection = Math.min(100, state.detection + dt * 95);
      if (state.detection >= 100) {
        triggerGameOver('Caught inside a security guard vision cone!');
        return;
      }
    } else {
      state.detection = Math.max(0, state.detection - dt * 40);
    }

    // Check Exit
    if (Math.hypot(p.x - state.exit.x, p.y - state.exit.y) < p.r + state.exit.r - 4) {
      completeLevel();
      return;
    }

    updateHUD();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Tactical dark facility floor
    ctx.fillStyle = '#070b18';
    ctx.fillRect(0, 0, W, H);

    // Subtle grid
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 20; x < W; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 40); ctx.lineTo(x, H - 40); ctx.stroke();
    }
    for (let y = 40; y < H; y += 40) {
      ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(W - 20, y); ctx.stroke();
    }

    // Facility boundary
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.4)';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 40, W - 40, H - 80);

    // Exit zone
    ctx.save();
    ctx.beginPath();
    ctx.arc(state.exit.x, state.exit.y, state.exit.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.28)';
    ctx.fill();
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('EXIT', state.exit.x, state.exit.y + 4);
    ctx.restore();

    // Walls
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    state.walls.forEach(w => {
      ctx.fillRect(w.x, w.y, w.w, w.h);
      ctx.strokeRect(w.x, w.y, w.w, w.h);
    });

    // Doors
    state.doors.forEach(d => {
      ctx.save();
      ctx.fillStyle = d.open ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.45)';
      ctx.strokeStyle = d.open ? '#10b981' : '#f43f5e';
      ctx.lineWidth = 2;
      if (d.open) ctx.setLineDash([4, 4]);
      ctx.fillRect(d.x, d.y, d.w, d.h);
      ctx.strokeRect(d.x, d.y, d.w, d.h);
      ctx.restore();
    });

    // Switches
    state.switches.forEach(sw => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = sw.active ? '#10b981' : '#00f0ff';
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 9px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SWITCH', sw.x, sw.y - 18);
      ctx.restore();
    });

    // Decoys
    state.decoys.forEach(dc => {
      ctx.save();
      if (dc.active) {
        ctx.beginPath();
        ctx.arc(dc.x, dc.y, 38, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(dc.x, dc.y, 12, 0, Math.PI * 2);
      ctx.fillStyle = dc.active ? '#fbbf24' : '#d97706';
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 9px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DECOY', dc.x, dc.y - 16);
      ctx.restore();
    });

    // Movable Crates (highlight when operative is close enough to push)
    state.boxes.forEach(b => {
      ctx.fillStyle = '#b45309';
      ctx.fillRect(b.x, b.y, b.w, b.h);
      const nearBox = Math.hypot(state.player.x - (b.x + b.w / 2), state.player.y - (b.y + b.h / 2)) < 54;
      ctx.strokeStyle = b.selected ? '#00f0ff' : nearBox ? '#34d399' : '#fcd34d';
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x, b.y, b.w, b.h);
    });

    // Guard Patrol Route Lines
    state.guards.forEach(g => {
      if (g.waypoints.length >= 2) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(g.waypoints[0].x, g.waypoints[0].y);
        for (let i = 1; i < g.waypoints.length; i++) ctx.lineTo(g.waypoints[i].x, g.waypoints[i].y);
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.2)';
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
    });

    // Guard Vision Cones (raycasted against walls, doors & pushed boxes) & Guards
    state.guards.forEach(g => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      const rays = 24;
      for (let i = 0; i <= rays; i++) {
        const a = g.angle - g.fov / 2 + (i / rays) * g.fov;
        let rx = g.x;
        let ry = g.y;
        const step = 8;
        for (let d = step; d <= g.range; d += step) {
          const tx = g.x + Math.cos(a) * d;
          const ty = g.y + Math.sin(a) * d;
          if (pointBlocked(tx, ty)) {
            rx = tx;
            ry = ty;
            break;
          }
          rx = tx;
          ry = ty;
        }
        ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(244, 63, 94, 0.24)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(g.x, g.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = g.distractedBy ? '#fbbf24' : '#f43f5e';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (state.detection > 25) {
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 14px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('!', g.x, g.y - 20);
      }
      ctx.restore();
    });

    // Player Operative
    const p = state.player;
    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  canvas.addEventListener('click', e => {
    if (state.mode !== 'playing') return;
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * W;
    const my = ((e.clientY - rect.top) / rect.height) * H;

    // Click decoy to trigger if close enough
    for (const dc of state.decoys) {
      if (Math.hypot(mx - dc.x, my - dc.y) < 26) {
        if (Math.hypot(state.player.x - dc.x, state.player.y - dc.y) < 120) {
          dc.active = true;
          dc.timer = 4.5;
          audio.alert();
          state.guards.forEach(g => {
            if (Math.hypot(g.x - dc.x, g.y - dc.y) < 340) g.distractedBy = { x: dc.x, y: dc.y };
          });
        }
        return;
      }
    }

    // Click crate to select/highlight
    state.boxes.forEach(b => {
      b.selected = mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h;
    });
  });

  window.addEventListener('keydown', e => {
    state.keys[e.code] = true;
    if (e.repeat) return;
    if (e.code === 'KeyE' || e.code === 'Space') {
      if (e.code === 'Space') e.preventDefault();
      interactNearby();
    } else if (e.code === 'KeyR' && (state.mode === 'playing' || state.mode === 'gameover')) {
      loadLevel(state.levelIdx, state.mode === 'playing');
      state.mode = 'playing';
      endOverlay.classList.add('hidden');
      pauseOverlay.classList.add('hidden');
    }
  });

  window.addEventListener('keyup', e => {
    state.keys[e.code] = false;
  });

  document.getElementById('startBtn').addEventListener('click', () => {
    audio.click();
    menuOverlay.classList.add('hidden');
    window.addEventListener('keydown', e => {
    if (e.repeat) return;
    if ((e.code === 'Escape' || e.code === 'KeyP') && (state.mode === 'playing' || state.mode === 'paused')) {
      document.getElementById('pauseBtn').click();
    }
  });

  loadLevel(0, false);
    state.mode = 'playing';
  });

  document.getElementById('menuInstrBtn').addEventListener('click', () => {
    audio.click();
    instrOverlay.classList.remove('hidden');
  });

  document.getElementById('instructionsBtn').addEventListener('click', () => {
    audio.click();
    if (state.mode === 'playing') state.mode = 'paused';
    instrOverlay.classList.remove('hidden');
  });

  document.getElementById('closeInstrBtn').addEventListener('click', () => {
    audio.click();
    instrOverlay.classList.add('hidden');
    if (menuOverlay.classList.contains('hidden') && pauseOverlay.classList.contains('hidden') && endOverlay.classList.contains('hidden')) {
      state.mode = 'playing';
    }
  });

  document.getElementById('pauseBtn').addEventListener('click', () => {
    if (state.mode === 'playing') {
      audio.click();
      state.mode = 'paused';
      pauseOverlay.classList.remove('hidden');
    } else if (state.mode === 'paused') {
      audio.click();
      pauseOverlay.classList.add('hidden');
      state.mode = 'playing';
    }
  });

  document.getElementById('resumeBtn').addEventListener('click', () => {
    audio.click();
    pauseOverlay.classList.add('hidden');
    state.mode = 'playing';
  });

  document.getElementById('restartBtn').addEventListener('click', () => {
    audio.click();
    menuOverlay.classList.add('hidden');
    pauseOverlay.classList.add('hidden');
    endOverlay.classList.add('hidden');
    loadLevel(state.levelIdx, false);
    state.mode = 'playing';
  });

  document.getElementById('pauseRestartBtn').addEventListener('click', () => {
    audio.click();
    pauseOverlay.classList.add('hidden');
    loadLevel(state.levelIdx, false);
    state.mode = 'playing';
  });

  document.getElementById('pauseMenuBtn').addEventListener('click', () => {
    audio.click();
    pauseOverlay.classList.add('hidden');
    menuOverlay.classList.remove('hidden');
    state.mode = 'menu';
  });

  nextLevelBtn.addEventListener('click', () => {
    audio.click();
    endOverlay.classList.add('hidden');
    loadLevel(state.levelIdx + 1, true);
    state.mode = 'playing';
  });

  document.getElementById('retryBtn').addEventListener('click', () => {
    audio.click();
    endOverlay.classList.add('hidden');
    window.addEventListener('keydown', e => {
    if (e.repeat) return;
    if ((e.code === 'Escape' || e.code === 'KeyP') && (state.mode === 'playing' || state.mode === 'paused')) {
      document.getElementById('pauseBtn').click();
    }
  });

  loadLevel(0, false);
    state.mode = 'playing';
  });

  const welcomeBestEl = document.getElementById('welcomeBestScore');
  if (welcomeBestEl) {
    welcomeBestEl.textContent = `Best: ${window.GameHub.GameStorage.getHighScore(GAME_ID)}`;
  }

  window.addEventListener('blur', () => {
    if (state.mode === 'playing') {
      state.mode = 'paused';
      pauseOverlay.classList.remove('hidden');
    }
  });

  window.GameHub.initStandaloneShell({
    audio,
    onPlay: () => {
      audio.click();
      menuOverlay.classList.add('hidden');
      pauseOverlay.classList.add('hidden');
      endOverlay.classList.add('hidden');
      window.addEventListener('keydown', e => {
    if (e.repeat) return;
    if ((e.code === 'Escape' || e.code === 'KeyP') && (state.mode === 'playing' || state.mode === 'paused')) {
      document.getElementById('pauseBtn').click();
    }
  });

  loadLevel(0, false);
      state.mode = 'playing';
    },
    onReturnWelcome: () => {
      pauseOverlay.classList.add('hidden');
      endOverlay.classList.add('hidden');
      state.mode = 'menu';
    }
  });

  window.addEventListener('keydown', e => {
    if (e.repeat) return;
    if ((e.code === 'Escape' || e.code === 'KeyP') && (state.mode === 'playing' || state.mode === 'paused')) {
      document.getElementById('pauseBtn').click();
    }
  });

  loadLevel(0, false);
  requestAnimationFrame(loop);
})();
