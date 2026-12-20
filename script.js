(function () {
  'use strict';

  // ============================================================
  // DATA (Mock NH-48 Manor–Palghar–Vasai Corridor)
  // ============================================================

  const FALLBACK_LOC = {
    lat: 19.7328,
    lng: 72.9042,
    label: 'NH-48 near Manor Phata, Palghar',
    source: 'sample'
  };

  const INJURIES = [
    {
      id: 'unconscious',
      name: 'Unconscious',
      sub: 'Not waking up or breathing strangely',
      critical: true,
      needs: ['icu', 'ct'],
      prep: 'Airway kit and ICU ventilator bed ready',
      icon: '<circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M5 19c0-3.3 3.1-6 7-6s7 2.7 7 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>'
    },
    {
      id: 'bleeding',
      name: 'Heavy Bleeding',
      sub: 'Blood won’t stop soaking through',
      critical: true,
      needs: ['blood', 'or'],
      prep: 'O-negative blood crossmatch & fluid team ready',
      icon: '<path d="M12 3.5c0 0-6 6.8-6 11a6 6 0 0 0 12 0c0-4.2-6-11-6-11Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>'
    },
    {
      id: 'head',
      name: 'Head Injury',
      sub: 'Hit head, confused, or vomiting',
      critical: true,
      needs: ['ct', 'icu', 'neuro'],
      prep: 'CT scanner cleared & neurosurgery on standby',
      icon: '<path d="M12 3a7 7 0 0 0-5 11.9V18a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3.1A7 7 0 0 0 12 3Z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M9.5 9.5h5M12 7v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    },
    {
      id: 'trapped',
      name: 'Trapped',
      sub: 'Pinned inside or crushed by vehicle',
      critical: false,
      needs: ['or', 'blood'],
      prep: 'Trauma surgeon & operating theatre alerted',
      icon: '<rect x="3.5" y="10" width="17" height="7" rx="1.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6.5 10l1.8-4h7.4l1.8 4" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><circle cx="7.5" cy="17.5" r="2" fill="currentColor"/><circle cx="16.5" cy="17.5" r="2" fill="currentColor"/>'
    },
    {
      id: 'burns',
      name: 'Burns',
      sub: 'Fire, fuel, or chemical burn',
      critical: false,
      needs: ['burns', 'icu', 'blood'],
      prep: 'Burns dressing cart & warm saline prepared',
      icon: '<path d="M12 3c2.5 3 5.5 5.6 5.5 10a5.5 5.5 0 0 1-11 0c0-2.3 1-4.3 2.5-6 0 2 1 3 2 3 0-3 1-5 1-7Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>'
    }
  ];

  const CAP_NAME = {
    icu: 'ICU',
    ct: 'CT Scan',
    blood: 'Blood Bank',
    or: 'Trauma OT',
    neuro: 'Neurosurgery',
    burns: 'Burns Unit'
  };

  const FACILITIES = [
    {
      id: 'PHC-MNR',
      name: 'Manor Rural Primary Health Centre',
      shortName: 'Manor PHC',
      tier: 'Basic Village Clinic (PHC)',
      levelRank: 1,
      lat: 19.7396,
      lng: 72.9098,
      icuBeds: 0,
      phone: '+91 2525 000-101 (Mock)',
      caps: { icu: 'no', ct: 'no', blood: 'no', or: 'no', neuro: 'no', burns: 'no' }
    },
    {
      id: 'CHC-KSA',
      name: 'Kasa Block Community Health Centre',
      shortName: 'Kasa CHC',
      tier: 'Rural Health Centre (CHC)',
      levelRank: 2,
      lat: 19.8115,
      lng: 72.9278,
      icuBeds: 0,
      phone: '+91 2525 000-102 (Mock)',
      caps: { icu: 'no', ct: 'no', blood: 'no', or: 'ltd', neuro: 'no', burns: 'no' }
    },
    {
      id: 'SDH-DHN',
      name: 'Dahanu Sub-District Hospital',
      shortName: 'Dahanu SDH',
      tier: 'Sub-District Hospital',
      levelRank: 3,
      lat: 19.9735,
      lng: 72.7345,
      icuBeds: 2,
      phone: '+91 2528 000-204 (Mock)',
      caps: { icu: 'ltd', ct: 'no', blood: 'ltd', or: 'yes', neuro: 'no', burns: 'no' }
    },
    {
      id: 'DTC-PLG',
      name: 'Palghar District Trauma Centre',
      shortName: 'Palghar L2',
      tier: 'Level-2 Trauma Centre',
      levelRank: 4,
      lat: 19.6967,
      lng: 72.7654,
      icuBeds: 8,
      phone: '+91 2525 000-308 (Mock)',
      caps: { icu: 'yes', ct: 'yes', blood: 'yes', or: 'yes', neuro: 'no', burns: 'no' }
    },
    {
      id: 'ATC-VSR',
      name: 'Vasai-Virar Apex Trauma Centre',
      shortName: 'Vasai-Virar L1',
      tier: 'Level-1 Trauma Centre',
      levelRank: 5,
      lat: 19.4564,
      lng: 72.8124,
      icuBeds: 24,
      phone: '+91 250 000-911 (Mock)',
      caps: { icu: 'yes', ct: 'yes', blood: 'yes', or: 'yes', neuro: 'yes', burns: 'yes' }
    }
  ];

  // Simplified real-world geometry for offline Canvas corridor fallback
  const NH48_POLY = [
    [20.03, 72.935],
    [19.93, 72.942],
    [19.86, 72.936],
    [19.8115, 72.9278],
    [19.7328, 72.9042],
    [19.64, 72.885],
    [19.55, 72.862],
    [19.4564, 72.8124],
    [19.38, 72.825]
  ];
  const SPUR_PALGHAR = [[19.7328, 72.9042], [19.718, 72.835], [19.6967, 72.7654]];
  const SPUR_DAHANU = [[19.93, 72.942], [19.955, 72.835], [19.9735, 72.7345]];
  const COAST_POLY = [
    [20.05, 72.64],
    [19.96, 72.665],
    [19.86, 72.675],
    [19.75, 72.695],
    [19.64, 72.715],
    [19.54, 72.735],
    [19.44, 72.755],
    [19.36, 72.76]
  ];

  // ============================================================
  // STATE
  // ============================================================

  const state = {
    step: 1,
    injuries: new Set(),
    victims: 1,
    loc: { ...FALLBACK_LOC },
    note: '',
    selectedId: null,
    manualOverride: false,
    compareOpen: false,
    checklist: {},
    passNonce: String(Math.floor(1000 + Math.random() * 9000)),
    passTime: new Date(),
    ranked: [],
    outsideCorridor: false
  };

  // Map state (pure offline HTML5 Canvas corridor map)
  let canvasView = 'all'; // 'all' | 'route'
  let canvasLayout = null;
  let draggingPin = false;
  let toastTimer = null;

  // ============================================================
  // HELPERS
  // ============================================================

  function haversineKm(aLat, aLng, bLat, bLng) {
    const R = 6371;
    const dLat = ((bLat - aLat) * Math.PI) / 180;
    const dLng = ((bLng - aLng) * Math.PI) / 180;
    const s =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  }

  function estimateRoad(airKm) {
    const roadKm = Number(Math.max(0.8, airKm * 1.28).toFixed(1));
    const speed = roadKm < 6 ? 32 : roadKm < 22 ? 44 : 52;
    const etaMin = Math.max(4, Math.round((roadKm / speed) * 60 + 3));
    return { roadKm, etaMin };
  }

  function formatCoord(lat, lng) {
    return `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lng).toFixed(4)}° ${lng >= 0 ? 'E' : 'W'}`;
  }

  function victimText(n) { return n >= 6 ? '6+' : String(n); }

  function getRequiredCaps() {
    const s = new Set();
    state.injuries.forEach((id) => {
      const d = INJURIES.find((x) => x.id === id);
      if (d) d.needs.forEach((c) => s.add(c));
    });
    return Array.from(s);
  }

  function getUrgency() {
    if (state.injuries.size === 0) return { label: 'General Check', code: 'UNASSESSED', cls: 'pill', topCls: '' };
    const hasCrit = INJURIES.some((i) => state.injuries.has(i.id) && i.critical);
    if (hasCrit || state.victims >= 3) {
      return { label: 'Urgent — Call Ahead', code: 'P1', cls: 'pill pill-crimson', topCls: 'is-p1' };
    }
    return { label: 'Needs Trauma Care', code: 'P2', cls: 'pill pill-amber', topCls: 'is-p2' };
  }

  function passIdStr() {
    const d = state.passTime;
    const p = (n) => String(n).padStart(2, '0');
    return `TP-${String(d.getFullYear()).slice(-2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${state.passNonce}`;
  }

  function fmtIST(date, withDate) {
    try {
      const opts = withDate
        ? { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }
        : { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false };
      return new Intl.DateTimeFormat('en-IN', opts).format(date) + ' IST';
    } catch (_) {
      return date.toTimeString().slice(0, 5);
    }
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2800);
  }

  // ============================================================
  // RANKING (Capability match first, distance second)
  // ============================================================

  function computeRankings() {
    const reqs = getRequiredCaps();
    const isMCI = state.victims >= 3;
    state.outsideCorridor = haversineKm(state.loc.lat, state.loc.lng, FALLBACK_LOC.lat, FALLBACK_LOC.lng) > 120;

    const list = FACILITIES.map((f) => {
      const air = haversineKm(state.loc.lat, state.loc.lng, f.lat, f.lng);
      const { roadKm, etaMin } = estimateRoad(air);
      const missing = reqs.filter((c) => f.caps[c] === 'no').map((c) => CAP_NAME[c]);
      const limited = reqs.filter((c) => f.caps[c] === 'ltd').map((c) => CAP_NAME[c]);

      let status = 'full';
      let order = 0;
      if (reqs.length === 0) {
        status = f.levelRank >= 4 ? 'full' : f.levelRank === 3 ? 'partial' : 'ineligible';
        order = 0;
      } else if (missing.length === 0 && limited.length === 0) {
        status = 'full';
        order = 0;
      } else if (missing.length === 0) {
        status = 'partial';
        order = 1;
      } else if (f.levelRank >= 3 && missing.length < reqs.length) {
        status = 'partial';
        order = 2;
      } else {
        status = 'ineligible';
        order = 3;
      }

      return { ...f, roadKm, etaMin, missing, limited, status, order, mciLow: isMCI && f.icuBeds < 6 };
    });

    list.sort((a, b) => {
      if (reqs.length > 0) {
        if (a.order !== b.order) return a.order - b.order;
        if (a.missing.length !== b.missing.length) return a.missing.length - b.missing.length;
        if (isMCI && a.mciLow !== b.mciLow) return a.mciLow ? 1 : -1;
        if (a.limited.length !== b.limited.length) return a.limited.length - b.limited.length;
      }
      return a.roadKm - b.roadKm;
    });

    const nearest = [...list].sort((a, b) => a.roadKm - b.roadKm)[0];

    list.forEach((f, idx) => {
      f.rank = idx + 1;
      if (reqs.length === 0) {
        f.shortWhy = idx === 0 ? 'Closest hospital from your location.' : `${f.roadKm} km away · ${f.tier}`;
        f.heroWhy = `No injuries were selected yet, so this is simply the closest facility (${f.roadKm} km). If someone is badly hurt, tap "Edit injuries" so we can match specialists.`;
        return;
      }

      if (f.status === 'full') {
        const skipped = list.filter((x) => x.roadKm < f.roadKm - 0.5 && x.status !== 'full');
        if (idx === 0) {
          if (skipped.length > 0) {
            const names = skipped
              .sort((a, b) => a.roadKm - b.roadKm)
              .slice(0, 2)
              .map((s) => s.shortName)
              .join(' & ');
            f.heroWhy = `${names} were skipped because they can’t treat all of these injuries safely.`;
            f.shortWhy = `Best match — all ${reqs.length} needs ready (+${(f.roadKm - nearest.roadKm).toFixed(1)} km past ${nearest.shortName}).`;
          } else {
            f.heroWhy = `${f.shortName} is the closest hospital ready to treat these injuries.`;
            f.shortWhy = 'Best match — closest hospital with all needs ready.';
          }
        } else {
          f.heroWhy = `${f.shortName} can treat this crash, but it’s ${(f.roadKm - list[0].roadKm).toFixed(1)} km further than ${list[0].shortName}.`;
          f.shortWhy = `All needs ready, but +${(f.roadKm - list[0].roadKm).toFixed(1)} km further than #1.`;
        }
      } else {
        const gaps = [];
        if (f.missing.length) gaps.push(`no ${f.missing.join(', ')}`);
        if (f.limited.length) gaps.push(`limited ${f.limited.join(', ')}`);
        if (f.mciLow) gaps.push(`only ${f.icuBeds} ICU beds`);
        const gapTxt = gaps.join('; ');
        f.shortWhy = f.roadKm < list[0].roadKm - 0.5
          ? `Closer, but skipped — ${gapTxt}.`
          : `Lower rank — ${gapTxt}.`;
        f.heroWhy = `Warning: ${f.shortName} may not have everything needed (${gapTxt}). Consider switching back to ${list[0].shortName} if safe.`;
      }
    });

    state.ranked = list;
    if (!state.manualOverride || !list.some((f) => f.id === state.selectedId)) {
      state.selectedId = list[0].id;
      state.manualOverride = false;
    }
  }

  function selectedFacility() {
    return state.ranked.find((f) => f.id === state.selectedId) || state.ranked[0];
  }

  // ============================================================
  // RENDERING: STEP 1
  // ============================================================

  function renderStep1() {
    const grid = document.getElementById('injuryGrid');
    grid.innerHTML = '';

    INJURIES.forEach((inj) => {
      const active = state.injuries.has(inj.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'injury-card';
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.innerHTML = `
        <span class="injury-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24">${inj.icon}</svg>
        </span>
        <span class="injury-copy">
          <span class="injury-name">${inj.name}</span>
          <span class="injury-sub">${inj.sub}</span>
        </span>
        <span class="injury-check" aria-hidden="true">
          ${active ? '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7.2L5.5 10.2L11.5 3.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}
        </span>
      `;
      btn.addEventListener('click', () => {
        if (state.injuries.has(inj.id)) state.injuries.delete(inj.id);
        else state.injuries.add(inj.id);
        state.manualOverride = false;
        state.passTime = new Date();
        updateAll();
      });
      grid.appendChild(btn);
    });

    document.getElementById('victimVal').textContent = victimText(state.victims);
    document.getElementById('victimHelper').textContent =
      state.victims === 1 ? '1 person injured' : `${victimText(state.victims)} people injured`;
    document.getElementById('victimMinus').disabled = state.victims <= 1;
    document.getElementById('victimPlus').disabled = state.victims >= 6;
    document.getElementById('mciHint').classList.toggle('hidden', state.victims < 3);

    document.getElementById('locLabel').textContent = state.loc.label;
    const srcTag = state.loc.source === 'gps' ? 'live GPS' : state.loc.source === 'pin' ? 'moved on map' : 'sample location';
    document.getElementById('locCoords').textContent = `${formatCoord(state.loc.lat, state.loc.lng)} · ${srcTag}`;

    const noteEl = document.getElementById('noteInput');
    if (noteEl.value !== state.note) noteEl.value = state.note;

    const hint = document.getElementById('step1Hint');
    const reqs = getRequiredCaps();
    hint.textContent = reqs.length
      ? `Matching hospitals with: ${reqs.map((c) => CAP_NAME[c]).join(', ')}.`
      : 'Not sure? Tap what looks most urgent, or continue to see nearby hospitals.';
  }

  // ============================================================
  // RENDERING: STEP 2 (HERO + COLLAPSED TABLE)
  // ============================================================

  function renderStep2() {
    const f = selectedFacility();
    const top = state.ranked[0];
    const reqs = getRequiredCaps();

    // Notice banners
    const notices = [];
    if (state.outsideCorridor) {
      notices.push(`
        <div class="notice notice-amber">
          <span><strong>Outside mock area:</strong> Your GPS is far from the NH-48 sample corridor. Distances shown are real estimates from your spot.</span>
          <button type="button" class="mini-btn" id="nUseSample">Use NH-48 sample</button>
        </div>
      `);
    }
    if (state.manualOverride && f.id !== top.id && reqs.length > 0) {
      notices.push(`
        <div class="notice ${f.missing.length ? 'notice-crimson' : 'notice-amber'}">
          <span><strong>Manual choice:</strong> Showing <strong>${f.shortName}</strong> instead of our #1 match (${top.shortName}).</span>
          <button type="button" class="mini-btn" id="nUseTop">Switch back to #1</button>
        </div>
      `);
    }
    document.getElementById('routeNotice').innerHTML = notices.join('');
    const ns = document.getElementById('nUseSample');
    if (ns) ns.addEventListener('click', useSampleLoc);
    const nt = document.getElementById('nUseTop');
    if (nt) nt.addEventListener('click', () => {
      state.manualOverride = false;
      state.selectedId = top.id;
      updateAll();
      fitMap('route');
    });

    // Hero Card
    const heroCard = document.getElementById('heroCard');
    heroCard.classList.remove('is-warn', 'is-danger');
    const badge = document.getElementById('heroBadge');
    if (reqs.length === 0) {
      badge.className = 'pill';
      badge.textContent = 'Closest hospital';
    } else if (state.manualOverride && f.id !== top.id) {
      badge.className = f.missing.length ? 'pill pill-crimson' : 'pill pill-amber';
      badge.textContent = `Your choice (#${f.rank})`;
      heroCard.classList.add(f.missing.length ? 'is-danger' : 'is-warn');
    } else if (f.status === 'full') {
      badge.className = 'pill pill-teal';
      badge.textContent = 'Recommended hospital';
    } else {
      badge.className = 'pill pill-amber';
      badge.textContent = 'Best available nearby';
      heroCard.classList.add('is-warn');
    }

    document.getElementById('heroName').textContent = f.name;
    document.getElementById('heroTier').textContent = f.tier;
    document.getElementById('heroEta').textContent = `~${f.etaMin} min`;
    document.getElementById('heroDist').textContent = `${f.roadKm} km road estimate`;
    document.getElementById('heroWhy').textContent = f.heroWhy;

    // Two calm, plain-English lines instead of capability pill clutter
    const hasCore = f.caps.icu === 'yes' && f.caps.ct === 'yes' && f.caps.blood === 'yes';
    const readyEl = document.getElementById('heroReadyLine');
    if (hasCore) {
      readyEl.textContent = 'Has ICU, CT scan & blood bank';
    } else if (f.caps.icu === 'ltd' || f.caps.blood === 'ltd') {
      readyEl.textContent = 'Limited ICU & blood storage — no CT scan';
    } else {
      readyEl.textContent = 'Basic first-aid only — no ICU, CT or blood bank';
    }
    const callBtn = document.getElementById('heroCallLink');
    callBtn.textContent = `Call mock ER · ${f.phone.replace(' (Mock)', '')}`;
    callBtn.dataset.phone = f.phone;

    // Comparison Table
    const tbody = document.getElementById('compareTbody');
    tbody.innerHTML = '';
    const cell = (v) => v === 'yes' ? '<span class="yes-t">Yes</span>' : v === 'ltd' ? '<span class="ltd-t">Limited</span>' : '<span class="no-t">No</span>';

    state.ranked.forEach((h) => {
      const tr = document.createElement('tr');
      if (h.id === f.id) {
        tr.className = h.missing.length && reqs.length ? 'is-sel-bad' : h.status === 'partial' && reqs.length ? 'is-sel-warn' : 'is-sel';
      }
      tr.tabIndex = 0;
      tr.innerHTML = `
        <td class="mono" style="font-weight:700;">#${h.rank}</td>
        <td><strong>${h.name}</strong><br><span style="font-size:12px;color:var(--ink-3);">${h.tier}</span></td>
        <td class="mono" style="white-space:nowrap;"><strong>${h.roadKm} km</strong><br><span style="font-size:11.5px;color:var(--ink-3);">~${h.etaMin} min</span></td>
        <td>${cell(h.caps.icu)} <span style="color:var(--ink-3);">(${h.icuBeds})</span></td>
        <td>${cell(h.caps.ct)}</td>
        <td>${cell(h.caps.blood)}</td>
        <td style="font-size:12px;white-space:nowrap;">N: ${cell(h.caps.neuro)}<br>B: ${cell(h.caps.burns)}</td>
        <td style="font-size:12.5px;max-width:230px;">${h.shortWhy}</td>
      `;
      const pick = () => {
        state.selectedId = h.id;
        state.manualOverride = h.rank !== 1;
        updateAll();
        fitMap('route');
      };
      tr.addEventListener('click', pick);
      tr.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
      tbody.appendChild(tr);
    });
  }

  // ============================================================
  // OFFLINE HTML5 CANVAS CORRIDOR MAP (Zero external map tiles)
  // ============================================================

  // Compute clean screen-space offsets so close pins (like Crash & #5 Manor PHC) never touch
  function computeScreenOffsets(points, minDist) {
    const offsets = {};
    points.forEach((p) => { offsets[p.id] = { dx: 0, dy: 0 }; });

    for (let iter = 0; iter < 14; iter++) {
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i];
          const b = points[j];
          const ax = a.x + offsets[a.id].dx;
          const ay = a.y + offsets[a.id].dy;
          const bx = b.x + offsets[b.id].dx;
          const by = b.y + offsets[b.id].dy;
          let vx = bx - ax;
          let vy = by - ay;
          let d = Math.hypot(vx, vy);
          if (d < minDist) {
            if (d < 0.5) { vx = 0.85; vy = -0.52; d = 1; }
            const push = minDist - d;
            const ux = vx / d;
            const uy = vy / d;
            if (a.fixed && !b.fixed) {
              offsets[b.id].dx += ux * push;
              offsets[b.id].dy += uy * push;
            } else if (!a.fixed && b.fixed) {
              offsets[a.id].dx -= ux * push;
              offsets[a.id].dy -= uy * push;
            } else {
              offsets[a.id].dx -= ux * push * 0.5;
              offsets[a.id].dy -= uy * push * 0.5;
              offsets[b.id].dx += ux * push * 0.5;
              offsets[b.id].dy += uy * push * 0.5;
            }
          }
        }
      }
    }
    return offsets;
  }

  function getCanvasBounds() {
    const lats = [state.loc.lat, ...FACILITIES.map((f) => f.lat)];
    const lngs = [state.loc.lng, ...FACILITIES.map((f) => f.lng)];
    if (canvasView === 'route') {
      const sel = selectedFacility();
      const near = [...state.ranked].sort((a, b) => a.roadKm - b.roadKm)[0];
      const rLats = [state.loc.lat, sel.lat, near.lat];
      const rLngs = [state.loc.lng, sel.lng, near.lng];
      return padBounds(Math.min(...rLats), Math.max(...rLats), Math.min(...rLngs), Math.max(...rLngs), 0.28);
    }
    return padBounds(Math.min(...lats, 19.44), Math.max(...lats, 20.0), Math.min(...lngs, 72.68), Math.max(...lngs, 72.97), 0.14);
  }

  function padBounds(minLat, maxLat, minLng, maxLng, frac) {
    const dLat = Math.max(0.08, maxLat - minLat);
    const dLng = Math.max(0.08, maxLng - minLng);
    return {
      minLat: minLat - dLat * frac,
      maxLat: maxLat + dLat * frac,
      minLng: minLng - dLng * frac,
      maxLng: maxLng + dLng * frac
    };
  }

  function drawCanvasMap() {
    const canvas = document.getElementById('corridorCanvas');
    const stage = document.getElementById('mapStage');
    const w = stage.clientWidth || 460;
    const h = stage.clientHeight || 360;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const b = getCanvasBounds();
    // Aspect-preserving projection (cos(19.7 deg) ~ 0.941)
    const cosLat = Math.cos((19.73 * Math.PI) / 180);
    const pad = 28;
    const worldW = (b.maxLng - b.minLng) * cosLat;
    const worldH = b.maxLat - b.minLat;
    const scale = Math.min((w - pad * 2) / worldW, (h - pad * 2) / worldH);
    const ox = (w - worldW * scale) / 2;
    const oy = (h - worldH * scale) / 2;

    const toXY = (lat, lng) => ({
      x: ox + (lng - b.minLng) * cosLat * scale,
      y: oy + (b.maxLat - lat) * scale
    });
    const toLL = (x, y) => ({
      lat: b.maxLat - (y - oy) / scale,
      lng: b.minLng + (x - ox) / (cosLat * scale)
    });

    // Background (warm paper land)
    ctx.fillStyle = '#F2EFE8';
    ctx.fillRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = 'rgba(24, 28, 35, 0.055)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    // Arabian Sea polygon (west edge)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    COAST_POLY.forEach(([lat, lng]) => {
      const p = toXY(lat, lng);
      ctx.lineTo(p.x, p.y);
    });
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = '#DFE8EA';
    ctx.fill();
    ctx.strokeStyle = '#B8C9CE';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Spur roads
    const strokePoly = (poly, color, width, dash) => {
      ctx.save();
      ctx.beginPath();
      poly.forEach(([lat, lng], i) => {
        const p = toXY(lat, lng);
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      if (dash) ctx.setLineDash(dash);
      ctx.stroke();
      ctx.restore();
    };

    strokePoly(SPUR_PALGHAR, '#CFCAC0', 3.5);
    strokePoly(SPUR_DAHANU, '#CFCAC0', 3.5);

    // NH-48 Highway casing + centerline
    strokePoly(NH48_POLY, '#B9B2A4', 9);
    strokePoly(NH48_POLY, '#FFFFFF', 6);
    strokePoly(NH48_POLY, '#D8C798', 1.5, [6, 5]);

    // NH-48 label
    const hwMid = toXY(19.63, 72.885);
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#6C6450';
    ctx.fillText('NH-48', hwMid.x + 10, hwMid.y + 4);

    // Route lines
    const sel = selectedFacility();
    const crashPt = toXY(state.loc.lat, state.loc.lng);
    const selPt = toXY(sel.lat, sel.lng);
    const near = [...state.ranked].sort((a, b) => a.roadKm - b.roadKm)[0];

    if (near && near.id !== sel.id && state.injuries.size > 0) {
      strokePoly([[state.loc.lat, state.loc.lng], [near.lat, near.lng]], '#7D828C', 2, [4, 5]);
    }

    const routeColor = sel.missing.length && state.injuries.size ? '#C81E1E' : sel.status === 'partial' && state.injuries.size ? '#8A5300' : '#0F6E6E';
    // Crisp white halo under thicker dashed polyline so the route to #1 stands out immediately
    strokePoly([[state.loc.lat, state.loc.lng], [sel.lat, sel.lng]], 'rgba(255,255,255,0.92)', 9);
    strokePoly(
      [[state.loc.lat, state.loc.lng], [sel.lat, sel.lng]],
      routeColor,
      5,
      [11, 7]
    );

    // Collision-offset facility pins
    const minSep = w < 420 ? 50 : 48;
    const rawPts = [{ id: '__CRASH__', x: crashPt.x, y: crashPt.y, fixed: true }];
    state.ranked.forEach((f) => {
      const p = toXY(f.lat, f.lng);
      rawPts.push({ id: f.id, x: p.x, y: p.y, fixed: false });
    });
    const offs = computeScreenOffsets(rawPts, minSep);

    const drawnPins = [];
    const compactLabels = w < 430;

    // Draw leader lines + facility pins + non-overlapping labels
    state.ranked.forEach((f) => {
      const base = toXY(f.lat, f.lng);
      const o = offs[f.id];
      let px = Math.max(22, Math.min(w - 22, base.x + o.dx));
      let py = Math.max(20, Math.min(h - 20, base.y + o.dy));
      const isSel = f.id === sel.id;

      // Keep #4 / #5 pins safely clear of the CRASH pill below the red pin
      if (Math.hypot(px - crashPt.x, py - (crashPt.y + 24)) < 36) {
        py = Math.max(20, py - 24);
      }

      if (Math.hypot(px - base.x, py - base.y) > 6) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(base.x, base.y);
        ctx.lineTo(px, py);
        ctx.strokeStyle = '#6C727D';
        ctx.lineWidth = 1.25;
        ctx.setLineDash([2, 3]);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#6C727D';
        ctx.beginPath();
        ctx.arc(base.x, base.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      const fill = f.status === 'full' ? '#0F6E6E' : f.status === 'partial' ? '#8A5300' : '#6B7280';
      const bw = isSel ? 34 : 30;
      const bh = isSel ? 26 : 23;

      ctx.fillStyle = fill;
      roundRect(ctx, px - bw / 2, py - bh / 2, bw, bh, 5);
      ctx.fill();
      ctx.lineWidth = isSel ? 2.5 : 1.75;
      ctx.strokeStyle = isSel ? '#181C23' : '#FFFFFF';
      ctx.stroke();

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('#' + f.rank, px, py + 0.5);

      // Smart side placement: coastal west facilities label LEFT, NH-48 east facilities label RIGHT
      const labelOnLeft = f.lng < 72.80;
      const labelNudgeY = f.id === 'PHC-MNR' ? 4 : f.id === 'CHC-KSA' ? -10 : 0;
      ctx.font = isSel ? '700 11.5px Inter, sans-serif' : '600 11px Inter, sans-serif';
      const shortLbl = f.shortName.replace(' Primary', '').replace(' Trauma', '');
      const txt = compactLabels ? shortLbl : `${f.shortName} (${f.roadKm} km)`;
      const tw = ctx.measureText(txt).width;

      let lx = labelOnLeft ? px - bw / 2 - 7 - tw : px + bw / 2 + 7;
      let ly = py + labelNudgeY;

      // If a right-side label would clip the edge, tuck cleanly below/above the pin without touching CRASH
      if (!labelOnLeft && lx + tw > w - 8) {
        lx = Math.max(8, Math.min(w - tw - 8, px - tw / 2));
        ly = f.id === 'CHC-KSA' ? py - bh / 2 - 12 : py + bh / 2 + 12;
      } else if (labelOnLeft && lx < 8) {
        lx = Math.max(8, Math.min(w - tw - 8, px - tw / 2));
        ly = py - bh / 2 - 12;
      }
      ly = Math.max(14, Math.min(h - 14, ly));

      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      roundRect(ctx, lx - 4, ly - 9, tw + 8, 17, 3);
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.fillStyle = isSel ? '#181C23' : '#3C424B';
      ctx.fillText(txt, lx, ly);

      drawnPins.push({ id: f.id, x: px, y: py, r: 22, rank: f.rank });
    });

    // Draw Crash pin on top
    ctx.beginPath();
    ctx.arc(crashPt.x, crashPt.y, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#C81E1E';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(crashPt.x, crashPt.y, 15.5, 0, Math.PI * 2);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#181C23';
    ctx.stroke();

    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('X', crashPt.x, crashPt.y + 0.5);

    // Crash pill label tucked safely below-left
    ctx.font = '700 10px "JetBrains Mono", monospace';
    const cTxt = 'CRASH';
    const cw = ctx.measureText(cTxt).width;
    const cx = Math.max(6, crashPt.x - cw / 2);
    const cy = Math.min(h - 14, crashPt.y + 24);
    ctx.fillStyle = '#181C23';
    roundRect(ctx, cx - 5, cy - 8, cw + 10, 15, 3);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(cTxt, cx + cw / 2, cy);

    // Sea label
    if (canvasView === 'all') {
      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillStyle = '#6D858D';
      ctx.textAlign = 'left';
      ctx.fillText('ARABIAN SEA', 12, h - 14);
    }

    canvasLayout = { crashPt, drawnPins, toLL };
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function bindCanvasInteractions() {
    const canvas = document.getElementById('corridorCanvas');
    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (!canvasLayout) return;
      const p = getPos(e);
      // Check crash pin drag
      if (Math.hypot(p.x - canvasLayout.crashPt.x, p.y - canvasLayout.crashPt.y) <= 24) {
        draggingPin = true;
        canvas.setPointerCapture(e.pointerId);
        return;
      }
      // Check hospital pin click
      for (const pin of canvasLayout.drawnPins) {
        if (Math.hypot(p.x - pin.x, p.y - pin.y) <= pin.r) {
          state.selectedId = pin.id;
          state.manualOverride = pin.rank !== 1;
          updateAll();
          return;
        }
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!draggingPin || !canvasLayout) return;
      const p = getPos(e);
      const ll = canvasLayout.toLL(p.x, p.y);
      state.loc = {
        lat: Number(Math.max(19.35, Math.min(20.08, ll.lat)).toFixed(5)),
        lng: Number(Math.max(72.65, Math.min(73.02, ll.lng)).toFixed(5)),
        label: 'Moved on map',
        source: 'pin'
      };
      state.manualOverride = false;
      computeRankings();
      renderStep2();
      renderStep1();
      drawCanvasMap();
    });

    const endDrag = () => {
      if (!draggingPin) return;
      draggingPin = false;
      state.passTime = new Date();
      toast('Location moved — routes recalculated');
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
  }

  function renderMap() {
    drawCanvasMap();
  }

  function fitMap(mode) {
    canvasView = mode || 'all';
    drawCanvasMap();
  }

  function toggleZoomReset() {
    canvasView = canvasView === 'all' ? 'route' : 'all';
    drawCanvasMap();
    toast(canvasView === 'route' ? 'Zoomed to selected route' : 'Reset to full NH-48 corridor');
  }

  // ============================================================
  // RENDERING: STEP 3 (ER PASS + QR)
  // ============================================================

  function buildPayload() {
    const sel = selectedFacility();
    return {
      pass: passIdStr(),
      ts: state.passTime.toISOString(),
      urgency: getUrgency().code,
      victims: victimText(state.victims),
      injuries: Array.from(state.injuries),
      gps: { lat: Number(state.loc.lat.toFixed(5)), lng: Number(state.loc.lng.toFixed(5)) },
      note: state.note.trim(),
      hospital: sel ? { id: sel.id, name: sel.shortName, km: sel.roadKm, etaMin: sel.etaMin } : null,
      mock: true
    };
  }

  function checklistItems() {
    const list = [{ key: 'bay', text: 'Emergency bay & basic trauma kit ready' }];
    INJURIES.forEach((i) => {
      if (state.injuries.has(i.id)) list.push({ key: 'i_' + i.id, text: i.prep });
    });
    if (state.victims >= 3) list.push({ key: 'mci', text: `Prepare multiple bays (${victimText(state.victims)} victims)` });
    list.push({ key: 'desk', text: 'Skip bystander deposit or ID check during emergency care' });
    return list;
  }

  function renderStep3() {
    const sel = selectedFacility();
    const urg = getUrgency();

    document.getElementById('passId').textContent = passIdStr();
    document.getElementById('passTime').textContent = fmtIST(state.passTime, true);
    const top = document.getElementById('passTop');
    top.className = 'pass-top ' + urg.topCls;
    const ub = document.getElementById('passUrgency');
    ub.className = urg.cls;
    ub.textContent = urg.label;

    document.getElementById('passVictims').textContent = victimText(state.victims);
    document.getElementById('passGps').textContent = formatCoord(state.loc.lat, state.loc.lng);
    document.getElementById('passNote').textContent = state.note.trim() || 'None added';

    const injEl = document.getElementById('passInjuries');
    injEl.innerHTML = state.injuries.size
      ? INJURIES.filter((i) => state.injuries.has(i.id))
          .map((i) => `<span class="pill ${i.critical ? 'pill-crimson' : 'pill-amber'}">${i.name}</span>`)
          .join('')
      : '<span class="pill">No specific injuries selected</span>';

    document.getElementById('passDestName').textContent = sel.name;
    document.getElementById('passDestMeta').textContent = `${sel.tier} · ${sel.phone}`;
    document.getElementById('passEta').textContent = `~${sel.etaMin} min`;
    document.getElementById('passDist').textContent = `${sel.roadKm} km road est.`;

    // Checklist
    const items = checklistItems();
    const cl = document.getElementById('passChecklist');
    cl.innerHTML = '';
    const updateCount = () => {
      const done = items.filter((it) => state.checklist[it.key]).length;
      document.getElementById('chkCount').textContent = `${done}/${items.length} ready`;
    };
    items.forEach((it) => {
      const checked = Boolean(state.checklist[it.key]);
      const row = document.createElement('label');
      row.className = 'chk-row' + (checked ? ' is-on' : '');
      row.innerHTML = `<input type="checkbox" ${checked ? 'checked' : ''} /><span>${it.text}</span>`;
      row.querySelector('input').addEventListener('change', (e) => {
        state.checklist[it.key] = e.target.checked;
        row.classList.toggle('is-on', e.target.checked);
        updateCount();
      });
      cl.appendChild(row);
    });
    updateCount();

    // QR Code
    const payload = buildPayload();
    document.getElementById('payloadPre').textContent = JSON.stringify(payload, null, 2);
    const qrBox = document.getElementById('qrBox');
    const qrNote = document.getElementById('qrNote');
    qrBox.innerHTML = '';
    if (typeof QRCode !== 'undefined') {
      try {
        new QRCode(qrBox, {
          text: JSON.stringify(payload),
          width: 170,
          height: 170,
          colorDark: '#181C23',
          colorLight: '#FFFFFF',
          correctLevel: QRCode.CorrectLevel.M
        });
        qrNote.textContent = 'Generated locally on this device';
      } catch (_) {
        qrBox.innerHTML = '<div class="mono" style="font-size:11px;color:#6C727D;">QR unavailable</div>';
        qrNote.textContent = 'Tap "View QR data" below';
      }
    } else {
      qrBox.innerHTML = '<div class="mono" style="font-size:11px;text-align:center;color:#6C727D;">QR library offline<br>Tap View QR data</div>';
      qrNote.textContent = 'Works offline via JSON summary';
    }
  }

  // ============================================================
  // NAVIGATION & ACTIONS
  // ============================================================

  function goToStep(step) {
    state.step = step;
    [1, 2, 3].forEach((n) => {
      const tab = document.getElementById('tab-' + n);
      const panel = document.getElementById('panel-' + n);
      tab.setAttribute('aria-selected', n === step ? 'true' : 'false');
      tab.classList.toggle('is-done', n < step);
      panel.classList.toggle('is-active', n === step);
    });

    if (step === 2) {
      canvasView = 'all';
      renderMap();
      setTimeout(renderMap, 60);
    } else if (step === 3) {
      renderStep3();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateAll() {
    computeRankings();
    renderStep1();
    renderStep2();
    if (state.step === 2) renderMap();
    if (state.step === 3) renderStep3();
  }

  function useSampleLoc() {
    state.loc = { ...FALLBACK_LOC };
    state.manualOverride = false;
    state.passTime = new Date();
    updateAll();
    if (state.step === 2) fitMap('all');
    toast('Using NH-48 sample location');
  }

  function captureGps() {
    const btn = document.getElementById('gpsBtn');
    if (!navigator.geolocation) {
      useSampleLoc();
      toast('GPS unavailable — using NH-48 sample');
      return;
    }
    btn.disabled = true;
    btn.textContent = 'Finding location…';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        btn.disabled = false;
        btn.textContent = 'Use my GPS';
        state.loc = {
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
          label: 'Your current GPS location',
          source: 'gps'
        };
        state.manualOverride = false;
        state.passTime = new Date();
        updateAll();
        toast('GPS location captured');
      },
      () => {
        btn.disabled = false;
        btn.textContent = 'Use my GPS';
        state.loc = { ...FALLBACK_LOC };
        state.manualOverride = false;
        updateAll();
        toast('Could not get GPS — using NH-48 sample');
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 15000 }
    );
  }

  function loadRuralDemo() {
    state.injuries = new Set(['unconscious', 'bleeding', 'head']);
    state.victims = 2;
    state.loc = { ...FALLBACK_LOC };
    state.note = 'KM 114 northbound near Manor Phata';
    state.manualOverride = false;
    state.checklist = {};
    state.passNonce = String(Math.floor(1000 + Math.random() * 9000));
    state.passTime = new Date();
    updateAll();
    goToStep(2);
    toast('Loaded rural NH-48 crash example');
  }

  function copySummary() {
    const sel = selectedFacility();
    const inj = state.injuries.size
      ? INJURIES.filter((i) => state.injuries.has(i.id)).map((i) => i.name).join(', ')
      : 'Unassessed';
    const txt = [
      `TraumaPass [${passIdStr()}]`,
      `Victims: ${victimText(state.victims)}`,
      `Injuries: ${inj}`,
      `Location: ${state.loc.lat.toFixed(5)}, ${state.loc.lng.toFixed(5)} (${state.note.trim() || state.loc.label})`,
      `Hospital: ${sel.name} (${sel.roadKm} km, ~${sel.etaMin} min)`,
      `Time: ${fmtIST(state.passTime, true)}`,
      `Note: Mock PoC data. Call 112/108 in real emergencies.`
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast('Summary copied')).catch(() => fallbackCopy(txt));
    } else {
      fallbackCopy(txt);
    }
  }

  function fallbackCopy(txt) {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast('Summary copied'); }
    catch (_) { toast('Copy failed — try Download JSON'); }
    document.body.removeChild(ta);
  }

  function downloadJson() {
    const data = buildPayload();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = data.pass.toLowerCase() + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast('Downloaded ' + a.download);
  }

  function resetAll() {
    state.injuries = new Set();
    state.victims = 1;
    state.loc = { ...FALLBACK_LOC };
    state.note = '';
    state.manualOverride = false;
    state.checklist = {};
    state.compareOpen = false;
    state.passNonce = String(Math.floor(1000 + Math.random() * 9000));
    state.passTime = new Date();
    document.getElementById('compareBody').classList.add('hidden');
    document.getElementById('compareToggleBtn').setAttribute('aria-expanded', 'false');
    document.getElementById('payloadPre').classList.add('hidden');
    document.getElementById('payloadBtn').setAttribute('aria-expanded', 'false');
    document.getElementById('payloadBtn').textContent = 'View QR data';
    updateAll();
    goToStep(1);
    toast('Started a new incident');
  }

  // ============================================================
  // WIRE EVENTS
  // ============================================================

  document.querySelectorAll('.step-btn').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.step)));
  });
  document.getElementById('brandHome').addEventListener('click', (e) => { e.preventDefault(); goToStep(1); });
  document.getElementById('loadDemoBtn').addEventListener('click', loadRuralDemo);

  document.getElementById('victimMinus').addEventListener('click', () => {
    if (state.victims > 1) { state.victims--; updateAll(); }
  });
  document.getElementById('victimPlus').addEventListener('click', () => {
    if (state.victims < 6) { state.victims++; updateAll(); }
  });
  document.getElementById('gpsBtn').addEventListener('click', captureGps);
  document.getElementById('sampleBtn').addEventListener('click', useSampleLoc);
  document.getElementById('noteInput').addEventListener('input', (e) => { state.note = e.target.value; });
  document.getElementById('findHospitalBtn').addEventListener('click', () => goToStep(2));

  document.getElementById('backStep1Btn').addEventListener('click', () => goToStep(1));
  document.getElementById('openPassBtn').addEventListener('click', () => {
    state.passTime = new Date();
    goToStep(3);
  });
  document.getElementById('heroCallLink').addEventListener('click', (e) => {
    const phone = e.currentTarget.dataset.phone || '';
    toast(`Mock ER desk (${phone.replace(' (Mock)', '')}) — call 112 / 108 in real emergencies`);
  });
  document.getElementById('zoomResetBtn').addEventListener('click', toggleZoomReset);

  document.getElementById('compareToggleBtn').addEventListener('click', (e) => {
    state.compareOpen = !state.compareOpen;
    document.getElementById('compareBody').classList.toggle('hidden', !state.compareOpen);
    e.currentTarget.setAttribute('aria-expanded', state.compareOpen ? 'true' : 'false');
  });

  document.getElementById('printBtn').addEventListener('click', () => window.print());
  document.getElementById('copyBtn').addEventListener('click', copySummary);
  document.getElementById('downloadBtn').addEventListener('click', downloadJson);
  document.getElementById('backStep2Btn').addEventListener('click', () => goToStep(2));
  document.getElementById('resetBtn').addEventListener('click', resetAll);

  document.getElementById('payloadBtn').addEventListener('click', (e) => {
    const pre = document.getElementById('payloadPre');
    const show = pre.classList.contains('hidden');
    pre.classList.toggle('hidden', !show);
    e.currentTarget.setAttribute('aria-expanded', show ? 'true' : 'false');
    e.currentTarget.textContent = show ? 'Hide QR data' : 'View QR data';
  });

  window.addEventListener('resize', () => {
    if (state.step === 2) drawCanvasMap();
  });

  bindCanvasInteractions();

  const tickClock = () => { document.getElementById('liveClock').textContent = fmtIST(new Date(), false); };
  tickClock();
  setInterval(tickClock, 15000);

  updateAll();
})();
