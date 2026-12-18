// Endfield Industrial Equipment 2.5D Models (~1-tile operator scale)
// Designed directly from user screenshots: Electric Pylon (供電樁) & Water Pump / Seawater Filter (水泵/海水過濾器)
window.EndfieldModels = {
  drawElectricPylon(ctx, x, y, s, animTime = 0, energized = true) {
    // s = 1 tile pixel scale (~64-78px); height matches tall slender operator silhouette (~1.15 * s)
    ctx.save();
    ctx.translate(x, y);

    // 1. Ground shadow + octagonal industrial anchor pad
    ctx.fillStyle = 'rgba(2, 8, 16, 0.52)';
    ctx.beginPath();
    ctx.ellipse(0, s * 0.04, s * 0.30, s * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Base dark steel drum & yellow hazard collar
    const baseW = s * 0.34;
    const baseH = s * 0.13;
    ctx.fillStyle = '#1f252d';
    ctx.strokeStyle = '#38414e';
    ctx.lineWidth = Math.max(1, s * 0.018);
    ctx.beginPath();
    ctx.ellipse(0, 0, baseW * 0.5, baseH * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Dark vertical drum body
    ctx.fillStyle = '#252c36';
    ctx.fillRect(-baseW * 0.44, -s * 0.12, baseW * 0.88, s * 0.12);
    // Yellow ring collar
    ctx.fillStyle = '#eab308';
    ctx.fillRect(-baseW * 0.42, -s * 0.14, baseW * 0.84, s * 0.028);

    // 4 white/grey angled truss legs around base
    const legCols = ['#dce3eb', '#b8c2cf', '#8c97a6', '#b8c2cf'];
    const legOffsets = [
      [-0.22, 0.02, -0.09, -0.27],
      [0.22, 0.02, 0.09, -0.27],
      [-0.14, -0.04, -0.06, -0.27],
      [0.14, -0.04, 0.06, -0.27]
    ];
    legOffsets.forEach(([x0, y0, x1, y1], i) => {
      ctx.strokeStyle = legCols[i];
      ctx.lineWidth = Math.max(2, s * 0.045);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0 * s, y0 * s);
      ctx.lineTo(x1 * s, y1 * s);
      ctx.stroke();
    });

    // Black coupler collar at waist
    ctx.fillStyle = '#20262e';
    ctx.fillRect(-s * 0.09, -s * 0.31, s * 0.18, s * 0.065);

    // 2. Tall white polygonal pylon tower shaft
    const shaftBot = -s * 0.30;
    const shaftTop = -s * 1.04;
    const sw = s * 0.11;
    // Left bright bevel + right shaded face
    ctx.fillStyle = '#e7edf3';
    ctx.beginPath();
    ctx.moveTo(-sw * 0.65, shaftBot);
    ctx.lineTo(0, shaftBot);
    ctx.lineTo(0, shaftTop);
    ctx.lineTo(-sw * 0.52, shaftTop);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#aeb9c7';
    ctx.beginPath();
    ctx.moveTo(0, shaftBot);
    ctx.lineTo(sw * 0.65, shaftBot);
    ctx.lineTo(sw * 0.52, shaftTop);
    ctx.lineTo(0, shaftTop);
    ctx.closePath();
    ctx.fill();

    // Vertical dark conduit spine detail on right side
    ctx.fillStyle = '#2d3540';
    ctx.fillRect(sw * 0.30, shaftTop + s * 0.08, s * 0.018, s * 0.56);

    // 3. Top energized yellow core + crossbars
    const pulse = energized ? (0.72 + 0.28 * Math.sin(animTime * 4.5)) : 0.25;
    ctx.fillStyle = '#272f3a';
    ctx.fillRect(-s * 0.068, shaftTop - s * 0.05, s * 0.136, s * 0.06);

    // Glowing amber/yellow power beacon cylinder
    ctx.fillStyle = energized ? `rgba(250, 204, 21, ${pulse})` : '#64748b';
    ctx.fillRect(-s * 0.042, shaftTop - s * 0.13, s * 0.084, s * 0.08);
    if (energized) {
      const rg = ctx.createRadialGradient(0, shaftTop - s * 0.09, 0, 0, shaftTop - s * 0.09, s * 0.18);
      rg.addColorStop(0, `rgba(254, 240, 138, ${0.65 * pulse})`);
      rg.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, shaftTop - s * 0.09, s * 0.18, 0, Math.PI * 2);
      ctx.fill();
    }

    // Twin horizontal cross-bar antennae at top
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = Math.max(1.4, s * 0.025);
    ctx.beginPath();
    ctx.moveTo(-s * 0.22, shaftTop - s * 0.085);
    ctx.lineTo(s * 0.22, shaftTop - s * 0.085);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-s * 0.02, shaftTop - s * 0.17, s * 0.04, s * 0.04);
    ctx.restore();
  },

  drawWaterPumpFilter(ctx, x, y, s, animTime = 0, active = true) {
    // Matches the 4 uploaded Water Pump angles (~1.0 tile height & footprint):
    // White upper turbine housing + yellow circular pressure gauge + 4-legged A-frame + side elbow suction pipe dropping down into ocean
    ctx.save();
    ctx.translate(x, y);

    // 1. Footprint shadow
    ctx.fillStyle = 'rgba(2, 10, 22, 0.54)';
    ctx.beginPath();
    ctx.ellipse(0, s * 0.05, s * 0.38, s * 0.17, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Heavy dark suction pipe curving out right and vertically down into seawater
    ctx.strokeStyle = '#39414a';
    ctx.lineWidth = Math.max(3, s * 0.105);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(s * 0.12, -s * 0.56);
    ctx.lineTo(s * 0.44, -s * 0.56);
    ctx.lineTo(s * 0.44, s * 0.08);
    ctx.stroke();

    // Highlight stripe along elbow pipe
    ctx.strokeStyle = '#64707d';
    ctx.lineWidth = Math.max(1, s * 0.028);
    ctx.beginPath();
    ctx.moveTo(s * 0.14, -s * 0.59);
    ctx.lineTo(s * 0.42, -s * 0.59);
    ctx.lineTo(s * 0.42, s * 0.06);
    ctx.stroke();

    // Yellow pipe coupling collar
    ctx.fillStyle = '#eab308';
    ctx.fillRect(s * 0.15, -s * 0.62, s * 0.055, s * 0.12);

    // 3. Base circular dark drum & corner mounting feet
    ctx.fillStyle = '#222831';
    ctx.beginPath();
    ctx.ellipse(0, -s * 0.02, s * 0.28, s * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = Math.max(1, s * 0.016);
    ctx.stroke();

    // 4-leg dark grey industrial A-frame tripod
    const legs = [
      [-0.31, 0.02, -0.11, -0.52, '#64707c'],
      [0.31, 0.02, 0.11, -0.52, '#47515c'],
      [-0.19, -0.05, -0.07, -0.52, '#818c98'],
      [0.19, -0.05, 0.07, -0.52, '#535e69']
    ];
    legs.forEach(([x0, y0, x1, y1, col]) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(2.2, s * 0.055);
      ctx.beginPath();
      ctx.moveTo(x0 * s, y0 * s);
      ctx.lineTo(x1 * s, y1 * s);
      ctx.stroke();
      // Corner pad foot
      ctx.fillStyle = '#1f252d';
      ctx.fillRect(x0 * s - s * 0.04, y0 * s - s * 0.03, s * 0.08, s * 0.06);
    });

    // Central dark filtration core cylinder
    ctx.fillStyle = '#2f3742';
    ctx.fillRect(-s * 0.10, -s * 0.48, s * 0.20, s * 0.34);
    ctx.fillStyle = '#475569';
    ctx.fillRect(-s * 0.07, -s * 0.46, s * 0.06, s * 0.30);

    // 4. Upper white cylindrical motor/filter housing ('ENDFIELD' industrial unit)
    const capBot = -s * 0.56;
    const capTop = -s * 0.96;
    ctx.fillStyle = '#e5ebf1';
    ctx.beginPath();
    ctx.roundRect(-s * 0.17, capTop, s * 0.34, capBot - capTop, s * 0.04);
    ctx.fill();
    // Shaded right half for 3D cylindrical volume
    ctx.fillStyle = 'rgba(100, 116, 139, 0.26)';
    ctx.beginPath();
    ctx.roundRect(0, capTop, s * 0.17, capBot - capTop, [0, s * 0.04, s * 0.04, 0]);
    ctx.fill();

    // Top louver vents (slanted dark ribs)
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = Math.max(1, s * 0.016);
    for (let v = -3; v <= 3; v++) {
      ctx.beginPath();
      ctx.moveTo(v * s * 0.042 - s * 0.01, capTop + s * 0.025);
      ctx.lineTo(v * s * 0.042 + s * 0.01, capTop + s * 0.075);
      ctx.stroke();
    }

    // Active status indicator + pressure gauge dial on front
    const flowGlow = active ? (0.7 + 0.3 * Math.sin(animTime * 5)) : 0.3;
    ctx.fillStyle = active ? `rgba(56, 189, 248, ${flowGlow})` : '#f59e0b';
    ctx.fillRect(-s * 0.015, -s * 0.72, s * 0.03, s * 0.065);

    // Iconic front yellow circular pressure valve
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.arc(0, -s * 0.53, s * 0.105, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(0, -s * 0.53, s * 0.075, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = Math.max(1, s * 0.014);
    ctx.beginPath();
    ctx.moveTo(-s * 0.05, -s * 0.53);
    ctx.lineTo(s * 0.05, -s * 0.53);
    ctx.stroke();

    // Filtered clean water droplets / cyan suction ripple at pipe mouth when active
    if (active) {
      const rp = (animTime * 1.4) % 1.0;
      ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - rp) * 0.65})`;
      ctx.lineWidth = Math.max(1, s * 0.016);
      ctx.beginPath();
      ctx.ellipse(s * 0.44, s * 0.09, s * (0.08 + rp * 0.14), s * (0.04 + rp * 0.07), 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  },

  drawProtocolCore(ctx, x, y, s, animTime = 0, active = true) {
    // Official Arknights: Endfield Protocol Anchor-Core (協議核心 ZMD-003) scaled to ~1 tile (~1.26*s tall)
    ctx.save();
    ctx.translate(x, y);

    const pulse = active ? (0.76 + 0.24 * Math.sin(animTime * 3.8)) : 0.25;

    // 1. Wide stepped dark gunmetal industrial base platform with chamfered diamond footprint
    ctx.fillStyle = 'rgba(2, 6, 14, 0.58)';
    ctx.beginPath();
    ctx.ellipse(0, s * 0.06, s * 0.50, s * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    // Base isometric diamond slab (#252932)
    const bw = s * 0.46;
    const bh = s * 0.22;
    const slabH = s * 0.065;
    // Front-left & front-right chamfered skirt faces with I/O ports & chevrons
    ctx.fillStyle = '#1e222a';
    ctx.beginPath();
    ctx.moveTo(-bw, 0); ctx.lineTo(0, bh); ctx.lineTo(bw, 0);
    ctx.lineTo(bw, slabH); ctx.lineTo(0, bh + slabH); ctx.lineTo(-bw, slabH);
    ctx.closePath();
    ctx.fill();

    // Top deck plate
    ctx.fillStyle = '#2d323c';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = Math.max(1, s * 0.014);
    ctx.beginPath();
    ctx.moveTo(0, -bh); ctx.lineTo(bw, 0); ctx.lineTo(0, bh); ctx.lineTo(-bw, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Subtle I/O port ribs + white chevrons along front skirt edges
    for (let k = 1; k <= 4; k++) {
      const t = k / 5;
      const lx = -bw * (1 - t);
      const ly = bh * t + slabH * 0.45;
      ctx.fillStyle = '#11151b';
      ctx.fillRect(lx - s * 0.02, ly - s * 0.018, s * 0.04, s * 0.032);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(lx - s * 0.012, ly + s * 0.016, s * 0.024, s * 0.01);

      const rx = bw * (1 - t);
      const ry = bh * t + slabH * 0.45;
      ctx.fillStyle = '#11151b';
      ctx.fillRect(rx - s * 0.02, ry - s * 0.018, s * 0.04, s * 0.032);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(rx - s * 0.012, ry + s * 0.016, s * 0.024, s * 0.01);
    }

    // Inner grey-white cruciform plinth bordered with thin yellow trim
    const pw = bw * 0.62, ph = bh * 0.62;
    ctx.fillStyle = '#525b68';
    ctx.beginPath();
    ctx.moveTo(0, -ph); ctx.lineTo(pw, 0); ctx.lineTo(0, ph); ctx.lineTo(-pw, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(234, 179, 8, 0.72)';
    ctx.lineWidth = Math.max(0.8, s * 0.012);
    ctx.stroke();

    // Glowing golden core aperture at base center
    if (active) {
      const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.22);
      cg.addColorStop(0, `rgba(253, 224, 71, ${0.88 * pulse})`);
      cg.addColorStop(0.55, `rgba(245, 158, 11, ${0.42 * pulse})`);
      cg.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.22, s * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Olive-gunmetal lower core housing + 4 diagonal white struts + hydraulic pistons
    ctx.fillStyle = '#474a38';
    ctx.fillRect(-s * 0.065, -s * 0.28, s * 0.13, s * 0.26);

    const struts = [
      [-0.27, 0.01, -0.075, -0.34, '#e2e8f0'],
      [0.27, 0.01, 0.075, -0.34, '#cbd5e1'],
      [-0.16, -0.09, -0.055, -0.34, '#94a3b8'],
      [0.16, -0.09, 0.055, -0.34, '#94a3b8']
    ];
    struts.forEach(([x0, y0, x1, y1, col], idx) => {
      // Main white structural strut
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(2, s * 0.050);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0 * s, y0 * s);
      ctx.lineTo(x1 * s, y1 * s);
      ctx.stroke();

      // Flanking slim silver hydraulic piston + thin yellow sleeve band (front pair)
      if (idx < 2) {
        const px0 = x0 * 0.90 + (idx === 0 ? -0.03 : 0.03);
        const px1 = x1 * 1.05;
        ctx.strokeStyle = '#9ca3af';
        ctx.lineWidth = Math.max(1.2, s * 0.022);
        ctx.beginPath();
        ctx.moveTo(px0 * s, (y0 - 0.03) * s);
        ctx.lineTo(px1 * s, (y1 - 0.02) * s);
        ctx.stroke();
        const mx = (px0 + px1) * 0.5 * s;
        const my = ((y0 - 0.03) + (y1 - 0.02)) * 0.5 * s;
        ctx.fillStyle = '#facc15';
        ctx.fillRect(mx - s * 0.018, my - s * 0.008, s * 0.036, s * 0.016);
      }
    });

    // Waist mechanical collar hub + catwalk yellow triangle emblem
    ctx.fillStyle = '#262b34';
    ctx.fillRect(-s * 0.11, -s * 0.37, s * 0.22, s * 0.075);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = Math.max(1, s * 0.014);
    ctx.beginPath();
    ctx.moveTo(-s * 0.035, -s * 0.36);
    ctx.lineTo(s * 0.035, -s * 0.36);
    ctx.lineTo(0, -s * 0.30);
    ctx.closePath();
    ctx.stroke();

    // 3. Tall twin tapering parallel white/off-white armor pylons + dark inner gantry
    const topY = -s * 1.24;
    const botY = -s * 0.36;
    // Dark charcoal central structural shaft
    ctx.fillStyle = '#1b1f27';
    ctx.beginPath();
    ctx.moveTo(-s * 0.072, botY); ctx.lineTo(s * 0.072, botY);
    ctx.lineTo(s * 0.052, topY); ctx.lineTo(-s * 0.052, topY);
    ctx.closePath();
    ctx.fill();

    // Rotating helical golden-amber Originium crystal spire inside open central channel
    if (active) {
      const crystalG = ctx.createLinearGradient(0, topY + s * 0.08, 0, botY);
      crystalG.addColorStop(0, `rgba(254, 240, 138, ${0.92 * pulse})`);
      crystalG.addColorStop(0.5, `rgba(250, 204, 21, ${0.98 * pulse})`);
      crystalG.addColorStop(1, `rgba(245, 158, 11, ${0.95 * pulse})`);
      ctx.fillStyle = crystalG;
      ctx.beginPath();
      const wob = Math.sin(animTime * 3.0) * s * 0.008;
      ctx.moveTo(-s * 0.022 + wob, topY + s * 0.09);
      ctx.lineTo(s * 0.022 - wob, topY + s * 0.09);
      ctx.lineTo(s * 0.030 + wob, (topY + botY) * 0.5);
      ctx.lineTo(s * 0.024, botY);
      ctx.lineTo(-s * 0.024, botY);
      ctx.lineTo(-s * 0.030 - wob, (topY + botY) * 0.5);
      ctx.closePath();
      ctx.fill();

      // Subtle soft golden glow aura around central core
      const auraG = ctx.createRadialGradient(0, (topY + botY) * 0.55, 0, 0, (topY + botY) * 0.55, s * 0.24);
      auraG.addColorStop(0, `rgba(253, 224, 71, ${0.32 * pulse})`);
      auraG.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = auraG;
      ctx.fillRect(-s * 0.22, topY, s * 0.44, botY - topY);
    }

    // Left white segmented armor pylon (with yellow vertical stripe)
    ctx.fillStyle = '#e8eef5';
    ctx.beginPath();
    ctx.moveTo(-s * 0.092, botY);
    ctx.lineTo(-s * 0.038, botY);
    ctx.lineTo(-s * 0.028, topY + s * 0.03);
    ctx.lineTo(-s * 0.068, topY + s * 0.03);
    ctx.closePath();
    ctx.fill();

    // Right shaded off-white segmented armor pylon
    ctx.fillStyle = '#b9c4d1';
    ctx.beginPath();
    ctx.moveTo(s * 0.038, botY);
    ctx.lineTo(s * 0.092, botY);
    ctx.lineTo(s * 0.068, topY + s * 0.03);
    ctx.lineTo(s * 0.028, topY + s * 0.03);
    ctx.closePath();
    ctx.fill();

    // Thin bright yellow vertical conduit accent stripes on both pylons
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = Math.max(1, s * 0.015);
    ctx.beginPath();
    ctx.moveTo(-s * 0.072, botY - s * 0.04); ctx.lineTo(-s * 0.054, topY + s * 0.08);
    ctx.moveTo(s * 0.072, botY - s * 0.04); ctx.lineTo(s * 0.054, topY + s * 0.08);
    ctx.stroke();

    // 4. Top dark charcoal gantry crown cap + sensor nubs
    ctx.fillStyle = '#232831';
    ctx.fillRect(-s * 0.075, topY - s * 0.025, s * 0.15, s * 0.06);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(-s * 0.045, topY - s * 0.05, s * 0.018, s * 0.028);
    ctx.fillRect(s * 0.027, topY - s * 0.05, s * 0.018, s * 0.028);

    ctx.restore();
  },

  /**
   * 明日方舟：終末地 官方風格「斷電 / 未通電」警告標誌（懸浮於未供電水泵與設備上方）
   * 菱角工業黑底徽章 + 閃爍橘紅警示邊框 + 斷開的兩極插頭與斷電閃電符號
   */
  drawNoPowerBadge(ctx, x, y, s, animTime = 0) {
    const bob = Math.sin(animTime * 4.2) * s * 0.035;
    const pulse = 0.65 + 0.35 * Math.sin(animTime * 6.0);
    const r = Math.max(11, s * 0.24);
    ctx.save();
    ctx.translate(x, y - s * 0.92 + bob);

    // 外圈橘紅警告發光
    const glow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.65);
    glow.addColorStop(0, `rgba(255, 110, 48, ${0.42 * pulse})`);
    glow.addColorStop(1, 'rgba(255, 60, 20, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, r * 1.65, 0, Math.PI * 2); ctx.fill();

    // 終末地工業斜切八角深色警告牌
    const c = r * 0.32;
    ctx.fillStyle = 'rgba(13, 18, 28, 0.92)';
    ctx.beginPath();
    ctx.moveTo(-r + c, -r); ctx.lineTo(r - c, -r);
    ctx.lineTo(r, -r + c); ctx.lineTo(r, r - c);
    ctx.lineTo(r - c, r); ctx.lineTo(-r + c, r);
    ctx.lineTo(-r, r - c); ctx.lineTo(-r, -r + c);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = `rgba(255, 138, 42, ${0.72 + 0.28 * pulse})`;
    ctx.lineWidth = Math.max(1.5, r * 0.14);
    ctx.stroke();

    // 中央閃電＋插頭斷裂圖示（先繪亮琥珀閃電，再用深斜槓＋紅線切斷）
    ctx.save();
    ctx.scale(r / 14, r / 14);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(1.5, -8.5);
    ctx.lineTo(-5.5, 0.8);
    ctx.lineTo(-0.8, 0.8);
    ctx.lineTo(-2.2, 8.5);
    ctx.lineTo(5.8, -1.0);
    ctx.lineTo(0.9, -1.0);
    ctx.closePath();
    ctx.fill();

    // 終末地風格斜切斷裂縫（黑邊襯底＋警示紅橘斜槓）
    ctx.strokeStyle = '#0d121c';
    ctx.lineWidth = 3.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -8); ctx.lineTo(8, 8);
    ctx.stroke();

    ctx.strokeStyle = '#ff4d4f';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-7.5, -7.5); ctx.lineTo(7.5, 7.5);
    ctx.stroke();
    ctx.restore();

    // 底部倒三角指示箭頭指向設備
    ctx.fillStyle = `rgba(255, 138, 42, ${0.85 * pulse})`;
    ctx.beginPath();
    ctx.moveTo(-r * 0.28, r + 1.5);
    ctx.lineTo(r * 0.28, r + 1.5);
    ctx.lineTo(0, r + r * 0.36);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  },

  _thumbCache: {},
  getCardThumb(kind) {
    if (this._thumbCache[kind]) return this._thumbCache[kind];
    const cv = document.createElement('canvas');
    cv.width = 128; cv.height = 128;
    const c2 = cv.getContext('2d');
    const bg = c2.createLinearGradient(0, 0, 0, 128);
    bg.addColorStop(0, kind === 'PYLON' ? '#1b2636' : '#0e283b');
    bg.addColorStop(1, '#080e18');
    c2.fillStyle = bg;
    c2.fillRect(0, 0, 128, 128);
    if (kind === 'PYLON') this.drawElectricPylon(c2, 64, 108, 70, 0.4, true);
    else this.drawWaterPumpFilter(c2, 64, 102, 74, 0.4, true);
    this._thumbCache[kind] = cv.toDataURL('image/png');
    return this._thumbCache[kind];
  }
};
