(function(){
  var VS = window.VASTU_SHASTRA;
  if (!VS) return;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'en';
  try { lang = localStorage.getItem('padmabodh_lang') || 'en'; } catch (e) {}
  if (lang !== 'hi') lang = 'en';

  var DIRS = VS.directions.filter(function(d){ return d.code !== 'C'; });
  var CENTRE = VS.directions.filter(function(d){ return d.code === 'C'; })[0];
  var byCode = {};
  VS.directions.forEach(function(d){ byCode[d.code] = d; });

  var state = {
    step: 1,
    guided: true,
    mode: 'home',
    heading: 45,
    shown: 45,
    rot: -45,
    target: 45,
    live: false,
    locked: null,
    selected: 'NE',
    assignments: {},
    plan: {},
    planPick: null
  };

  var params = new URLSearchParams(location.search);
  if (params.get('mode') && VS.modes.some(function(m){ return m.id === params.get('mode'); })) {
    state.mode = params.get('mode');
    state.guided = false;
    state.step = 2;
  }
  if (params.get('guide') === '0') { state.guided = false; state.step = 2; }

  function t(key){ return (VS.ui[lang] && VS.ui[lang][key]) || VS.ui.en[key] || key; }
  function L(obj){ if (!obj) return ''; return obj[lang] || obj.en || ''; }
  function norm(a){ a = a % 360; return a < 0 ? a + 360 : a; }
  function dir8(h){
    h = norm(h);
    var i = Math.round(h / 45) % 8;
    return DIRS[i];
  }
  function mode(){ return VS.modes.filter(function(m){ return m.id === state.mode; })[0]; }
  function grade(item, code){
    if (!code) return 'unknown';
    if (item.ideal.indexOf(code) >= 0) return 'ideal';
    if (item.acceptable.indexOf(code) >= 0) return 'acceptable';
    if (item.avoid.indexOf(code) >= 0) return 'avoid';
    return 'acceptable';
  }
  function scoreNow(){
    var items = mode().items, n = 0, sum = 0;
    items.forEach(function(it){
      var code = state.assignments[it.id];
      if (!code) return;
      n++;
      var g = grade(it, code);
      sum += g === 'ideal' ? 100 : g === 'acceptable' ? 70 : 28;
    });
    return n ? Math.round(sum / n) : null;
  }

  var $ = function(id){ return document.getElementById(id); };
  var rotor = $('vtRotor'), dial = $('vtDial'), ring = $('vtRing');

  function applyLang(){
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    document.querySelectorAll('[data-ui]').forEach(function(el){
      el.textContent = t(el.getAttribute('data-ui'));
    });
    document.querySelectorAll('[data-ui-aria]').forEach(function(el){
      el.setAttribute('aria-label', t(el.getAttribute('data-ui-aria')));
    });
    $('vtLangEn').classList.toggle('on', lang !== 'hi');
    $('vtLangHi').classList.toggle('on', lang === 'hi');
    try { localStorage.setItem('padmabodh_lang', lang); } catch (e) {}
    renderAll();
  }

  function setStep(n){
    state.step = n;
    renderAll();
    var panel = $('vtStep' + n);
    if (panel) panel.focus({ preventScroll: true });
  }

  function renderModes(){
    var host = $('vtModes');
    host.innerHTML = VS.modes.map(function(m){
      return '<button type="button" data-mode="' + m.id + '" aria-pressed="' + (m.id === state.mode ? 'true' : 'false') + '"><strong>' + L(m.name) + '</strong><span>' + L(m.blurb) + '</span></button>';
    }).join('');
    host.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        state.mode = b.dataset.mode;
        state.assignments = {};
        state.plan = {};
        renderAll();
      });
    });
    var chips = $('vtModeChips');
    chips.innerHTML = VS.modes.map(function(m){
      return '<button type="button" class="vt-chip" data-mode="' + m.id + '" aria-pressed="' + (m.id === state.mode ? 'true' : 'false') + '">' + L(m.name) + '</button>';
    }).join('');
    chips.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        state.mode = b.dataset.mode;
        state.assignments = {};
        renderAll();
      });
    });
  }

  function renderRing(){
    var s = '';
    DIRS.forEach(function(d, i){
      var a0 = (d.deg - 22.5 - 90) * Math.PI / 180;
      var a1 = (d.deg + 22.5 - 90) * Math.PI / 180;
      var x0 = 200 + 188 * Math.cos(a0), y0 = 200 + 188 * Math.sin(a0);
      var x1 = 200 + 188 * Math.cos(a1), y1 = 200 + 188 * Math.sin(a1);
      s += '<path class="wedge' + (state.selected === d.code ? ' on' : '') + '" d="M200 200 L' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A188 188 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z"/>';
      var ar = (d.deg - 90) * Math.PI / 180;
      s += '<text class="lab' + (state.selected === d.code ? ' on' : '') + '" x="' + (200 + 168 * Math.cos(ar)).toFixed(1) + '" y="' + (200 + 168 * Math.sin(ar)).toFixed(1) + '">' + d.code + '</text>';
    });
    ring.innerHTML = s;
  }

  function renderCompass(){
    var h = norm(state.shown);
    var d = dir8(h);
    if (state.selected !== 'C' || state.live || dragging) state.selected = d.code;
    $('vtDeg').textContent = Math.round(h) + '°';
    var show = byCode[state.selected] || d;
    $('vtCode').textContent = show.code === 'C' ? '◎' : show.code;
    $('vtDeva').textContent = L(show.name);
    $('vtName').textContent = lang === 'hi' ? show.name.en : show.name.hi;
    $('vtSlider').value = String(Math.round(h));
    $('vtSliderOut').textContent = Math.round(h) + '°';
    var want = -h;
    var diff = ((want - state.rot + 540) % 360) - 180;
    state.rot += diff;
    rotor.style.transform = 'rotate(' + state.rot.toFixed(2) + 'deg)';
    dial.setAttribute('aria-valuenow', String(Math.round(h)));
    dial.setAttribute('aria-valuetext', Math.round(h) + '°, ' + L(d.name));
    renderRing();
    var chips = $('vtChips');
    chips.innerHTML = VS.directions.map(function(dir){
      return '<button type="button" class="vt-chip" data-code="' + dir.code + '" aria-pressed="' + (state.selected === dir.code ? 'true' : 'false') + '" aria-label="' + L(dir.name) + '">' + (dir.code === 'C' ? t('centre') : dir.code) + '</button>';
    }).join('');
    chips.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        if (b.dataset.code === 'C') { state.selected = 'C'; renderAll(); return; }
        setManual(byCode[b.dataset.code].deg);
      });
    });
    var pill = $('vtModePill');
    pill.className = 'vt-modepill' + (state.live ? ' live' : '') + (state.locked ? ' lock' : '');
    pill.textContent = state.locked ? t('locked') + ' · ' + state.locked : (state.live ? t('live') : t('manual'));
    $('vtLock').textContent = state.locked ? t('unlockDoor') : t('lockDoor');
    $('vtEnable').textContent = state.live ? t('compassOn') : t('enableCompass');
    $('vtManual').hidden = !state.live;
    renderDirCard(show);
  }

  function evLabel(code){
    return code === 'C' ? t('classical') : code === 'D' ? t('disputed') : t('modern');
  }
  function evBadge(code){
    var k = code === 'C' || code === 'D' ? code : 'M';
    return '<span class="vt-src vt-src-' + k + '">' + evLabel(k) + '</span>';
  }
  function sourceBlock(item){
    if (!item) return '';
    var bits = [];
    if (item.sources && item.sources.length) bits.push(item.sources.join(' · '));
    if (item.remedySources && item.remedySources.length) bits.push(item.remedySources.join(' · '));
    if (item.deitySource) bits.push(L(item.deitySource));
    if (item.classicalUses) bits.push(L(item.classicalUses));
    var html = '';
    if (item.dispute) html += '<p class="vt-dispute"><b>' + t('dispute') + '.</b> ' + L(item.dispute) + '</p>';
    if (bits.length) html += '<details class="vt-source"><summary>' + t('source') + '</summary><p>' + bits.join('<br>') + '</p></details>';
    return html;
  }

  function renderDirCard(d){
    var html = '<h3>' + (d.code === 'C' ? '◎' : d.code) + ' · ' + L(d.name) + ' <span class="sk" lang="hi">' + d.name.hi + '</span></h3>';
    html += '<p>' + L(d.essence) + '</p><div class="vt-meta">';
    html += '<div><span>' + t('deity') + ' ' + evBadge(d.deityEvidence || 'C') + '</span><span>' + L(d.deity) + '</span></div>';
    html += '<div><span>' + t('graha') + ' ' + evBadge('M') + '</span><span>' + L(d.graha) + '</span></div>';
    html += '<div><span>' + t('element') + ' ' + evBadge('M') + '</span><span>' + L(d.element) + '</span></div>';
    html += '<div><span>' + t('colours') + ' ' + evBadge('M') + '</span><span>' + L(d.colours) + '</span></div></div>';
    html += '<p class="vt-note">' + t('modernChart') + '</p>';
    html += sourceBlock(d);
    $('vtDirCard').innerHTML = html;
  }

  function renderDoor(){
    var code = state.locked || dir8(state.heading).code;
    var info = VS.door[code];
    if (!info) { $('vtDoor').innerHTML = ''; return; }
    var toneKey = info.tone === 'favourable' ? 'favourable' : info.tone === 'acceptable' ? 'acceptable' : info.tone === 'mixed' ? 'mixed' : 'care';
    var note = VS.door.note;
    $('vtDoor').innerHTML = '<div class="vt-card vt-door"><span class="vt-tone ' + info.tone + '">' + t(toneKey) + '</span> ' + evBadge(info.evidence) +
      '<h3>' + L(info.title) + '</h3><p>' + L(info.reading) + '</p>' +
      (note ? '<p>' + L(note.text) + '</p>' + sourceBlock(note) : '') + '</div>';
  }

  function renderScore(){
    var sc = scoreNow();
    var circ = 2 * Math.PI * 34;
    var off = sc == null ? circ : circ * (1 - sc / 100);
    $('vtScore').innerHTML =
      '<svg class="vt-ring-score" viewBox="0 0 84 84" aria-hidden="true"><circle class="bg" cx="42" cy="42" r="34"/><circle class="fg" cx="42" cy="42" r="34" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
      '<div><b>' + (sc == null ? '—' : sc) + '</b><p>' + t('score') + '. ' + (sc == null ? t('scoreEmpty') : t('scoreHint')) + '</p></div>';
  }

  function dirOptions(selected){
    return '<option value="">' + t('unknown') + '</option>' + VS.directions.map(function(d){
      return '<option value="' + d.code + '"' + (selected === d.code ? ' selected' : '') + '>' + L(d.name) + '</option>';
    }).join('');
  }

  function renderChecklist(){
    var items = mode().items;
    var facing = state.locked || dir8(state.heading).code;
    $('vtCheck').innerHTML = items.map(function(it){
      var assigned = state.assignments[it.id] || '';
      var look = assigned || facing;
      var g = assigned ? grade(it, assigned) : grade(it, facing);
      var badge = assigned ? g : 'unknown';
      return '<article class="vt-item"><header><h3>' + L(it.name) + '</h3><span class="vt-item-tags">' + evBadge(it.evidence) + '<span class="vt-badge ' + badge + '">' + t(badge) + '</span></span></header>' +
        '<p class="dirs">' + t('ideal') + ': ' + it.ideal.join(', ') +
        (it.acceptable.length ? ' · ' + t('acceptable') + ': ' + it.acceptable.join(', ') : '') +
        (it.avoid.length ? ' · ' + t('avoid') + ': ' + it.avoid.join(', ') : '') + '</p>' +
        '<p><b>' + t('why') + '.</b> ' + L(it.why) + '</p>' +
        sourceBlock(it) +
        '<p><b>' + t('remedy') + '.</b> ' + L(it.remedies) + ' ' + evBadge(it.remedyEvidence || 'M') + '</p>' +
        '<label>' + t('assign') + '<select class="vt-assign" data-item="' + it.id + '">' + dirOptions(assigned) + '</select></label></article>';
    }).join('');
    $('vtCheck').querySelectorAll('select').forEach(function(sel){
      sel.addEventListener('change', function(){
        if (sel.value) state.assignments[sel.dataset.item] = sel.value;
        else delete state.assignments[sel.dataset.item];
        renderScore();
        renderChecklist();
      });
    });
  }

  function renderPlanner(){
    var box = $('vtPlanner');
    if (state.mode !== 'room') { box.classList.add('vt-hidden'); return; }
    box.classList.remove('vt-hidden');
    var order = ['NW','N','NE','W','C','E','SW','S','SE'];
    box.innerHTML = '<p class="lead">' + t('plannerHint') + '</p><div class="vt-grid9">' + order.map(function(code){
      var placed = Object.keys(state.plan).filter(function(id){ return state.plan[id] === code; }).map(function(id){
        var it = mode().items.filter(function(x){ return x.id === id; })[0];
        return it ? L(it.name) : id;
      }).join(', ');
      return '<button type="button" class="vt-cell" data-code="' + code + '" aria-pressed="' + (state.planPick === code ? 'true' : 'false') + '"><b>' + (code === 'C' ? '◎' : code) + '</b><small>' + (placed || L(byCode[code].name)) + '</small></button>';
    }).join('') + '</div><div class="vt-actions" style="margin-top:10px">' +
      mode().items.map(function(it){
        return '<button type="button" class="vt-btn vt-btn-line" data-place="' + it.id + '">' + L(it.name) + (state.plan[it.id] ? ' · ' + state.plan[it.id] : '') + '</button>';
      }).join('') +
      '<button type="button" class="vt-btn vt-btn-line" id="vtClearPlan">' + t('clearPlan') + '</button></div>';
    box.querySelectorAll('.vt-cell').forEach(function(c){
      c.addEventListener('click', function(){ state.planPick = c.dataset.code; renderPlanner(); });
    });
    box.querySelectorAll('[data-place]').forEach(function(b){
      b.addEventListener('click', function(){
        if (!state.planPick) return;
        if (state.plan[b.dataset.place] === state.planPick) delete state.plan[b.dataset.place];
        else {
          state.plan[b.dataset.place] = state.planPick;
          state.assignments[b.dataset.place] = state.planPick;
        }
        renderAll();
      });
    });
    var clr = $('vtClearPlan');
    if (clr) clr.addEventListener('click', function(){ state.plan = {}; state.assignments = {}; renderAll(); });
  }

  function renderSteps(){
    document.querySelectorAll('.vt-steps button').forEach(function(b){
      b.setAttribute('aria-current', b.dataset.step === String(state.step) ? 'step' : 'false');
    });
    $('vtStep1').classList.toggle('vt-hidden', state.step !== 1);
    $('vtStep2').classList.toggle('vt-hidden', state.step !== 2);
    $('vtStep3').classList.toggle('vt-hidden', state.step !== 3);
    $('vtGuideBar').classList.toggle('vt-hidden', state.guided || state.step === 1);
  }

  function renderAll(){
    renderSteps();
    renderModes();
    renderCompass();
    renderDoor();
    renderScore();
    renderChecklist();
    renderPlanner();
    $('vtModeNow').textContent = L(mode().name);
    var adapt = $('vtAdapt');
    if (adapt) {
      if (mode().adapted) { adapt.hidden = false; adapt.textContent = L(mode().adaptNote); }
      else { adapt.hidden = true; adapt.textContent = ''; }
    }
    renderAbout();
  }

  function renderAbout(){
    var box = $('vtAbout');
    if (!box || !VS.sourcesAbout) return;
    var A = VS.sourcesAbout;
    box.innerHTML = '<details class="vt-about" id="vtAboutPanel"><summary>' + L(A.title) + '</summary><p>' + L(A.lead) + '</p><ul>' +
      A.texts.map(function(x){ return '<li><b>' + L(x.name) + '.</b> ' + L(x.note) + '</li>'; }).join('') +
      '</ul>' + A.caveats.map(function(c){ return '<p>' + L(c) + '</p>'; }).join('') +
      '<p>' + L(VS.meta.scholarNote) + '</p></details>';
  }

  /* motion */
  var raf = null, inertia = null;
  function tick(){
    var diff = ((state.target - state.shown + 540) % 360) - 180;
    if (reduce || Math.abs(diff) < 0.08) { state.shown = state.target; state.heading = norm(state.target); renderCompass(); raf = null; return; }
    state.shown += diff * 0.18;
    state.heading = norm(state.shown);
    renderCompass();
    raf = requestAnimationFrame(tick);
  }
  function kick(){ if (raf == null) raf = requestAnimationFrame(tick); }
  function setManual(h){
    if (state.live) stopLive();
    state.selected = dir8(h).code;
    state.target = norm(h);
    kick();
  }

  $('vtSlider').addEventListener('input', function(){ setManual(parseFloat($('vtSlider').value)); });
  $('vtLeft').addEventListener('click', function(){ setManual(state.target - 15); });
  $('vtRight').addEventListener('click', function(){ setManual(state.target + 15); });

  var dragging = false, lastA = 0, dragH = 0, lastT = 0, vel = 0;
  function angleAt(ev){
    var r = dial.getBoundingClientRect();
    return Math.atan2(ev.clientY - (r.top + r.height / 2), ev.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
  }
  dial.addEventListener('pointerdown', function(ev){
    dragging = true; lastA = angleAt(ev); dragH = norm(state.target); lastT = performance.now(); vel = 0;
    if (state.live) stopLive();
    if (inertia) { cancelAnimationFrame(inertia); inertia = null; }
    try { dial.setPointerCapture(ev.pointerId); } catch (e) {}
    ev.preventDefault();
  });
  dial.addEventListener('pointermove', function(ev){
    if (!dragging) return;
    var a = angleAt(ev);
    var delta = ((a - lastA + 540) % 360) - 180;
    var now = performance.now();
    vel = delta / Math.max(16, now - lastT);
    lastA = a; lastT = now;
    dragH = norm(dragH - delta);
    state.target = dragH;
    state.shown = dragH;
    state.heading = dragH;
    renderCompass();
  });
  function endDrag(){
    if (!dragging) return;
    dragging = false;
    if (reduce || Math.abs(vel) < 0.02) return;
    var v = -vel * 18;
    function coast(){
      v *= 0.92;
      if (Math.abs(v) < 0.15) { inertia = null; return; }
      state.target = norm(state.target + v);
      state.shown = state.target;
      state.heading = state.target;
      renderCompass();
      inertia = requestAnimationFrame(coast);
    }
    inertia = requestAnimationFrame(coast);
  }
  dial.addEventListener('pointerup', endDrag);
  dial.addEventListener('pointercancel', endDrag);
  dial.addEventListener('keydown', function(ev){
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') { setManual(state.target - 5); ev.preventDefault(); }
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') { setManual(state.target + 5); ev.preventDefault(); }
    if (ev.key === 'Home') { setManual(0); ev.preventDefault(); }
  });

  /* sensors */
  var listening = false, got = false, timeoutId = null, absSeen = false;
  function screenAngle(){
    if (screen.orientation && typeof screen.orientation.angle === 'number') return screen.orientation.angle;
    if (typeof window.orientation === 'number') return window.orientation;
    return 0;
  }
  function headingFromEvent(e){
    if (typeof e.webkitCompassHeading === 'number' && !isNaN(e.webkitCompassHeading)) {
      return { h: norm(e.webkitCompassHeading + screenAngle()), src: 'ios' };
    }
    if (typeof e.alpha === 'number' && e.alpha !== null) {
      if (typeof e.webkitCompassAccuracy === 'number' && e.webkitCompassAccuracy < 0) return null;
      return { h: norm(360 - e.alpha + screenAngle()), src: e.absolute ? 'absolute' : 'relative', absolute: e.absolute === true || e.type === 'deviceorientationabsolute' };
    }
    return null;
  }
  function onOrient(e){
    var r = headingFromEvent(e);
    if (!r) return;
    if (r.src !== 'ios' && e.type === 'deviceorientation' && absSeen) return;
    if (r.src !== 'ios' && e.type === 'deviceorientationabsolute') absSeen = true;
    got = true;
    state.target = r.h;
    if (!state.live) { state.live = true; }
    $('vtStatus').textContent = (r.src === 'relative') ? t('relative') : t('liveHint');
    kick();
  }
  function startListening(){
    listening = true; absSeen = false; got = false;
    window.addEventListener('deviceorientationabsolute', onOrient, true);
    window.addEventListener('deviceorientation', onOrient, true);
    $('vtStatus').textContent = t('waiting');
    clearTimeout(timeoutId);
    timeoutId = setTimeout(function(){
      if (!got) { stopLive(); $('vtStatus').textContent = t('noSensor'); }
    }, 3000);
  }
  function stopLive(){
    if (listening) {
      window.removeEventListener('deviceorientationabsolute', onOrient, true);
      window.removeEventListener('deviceorientation', onOrient, true);
    }
    listening = false; state.live = false;
    clearTimeout(timeoutId);
    renderCompass();
  }
  $('vtEnable').addEventListener('click', function(){
    if (state.live) return;
    if (!window.isSecureContext) { $('vtStatus').textContent = t('insecure'); return; }
    if (!('DeviceOrientationEvent' in window)) { $('vtStatus').textContent = t('noSensor'); return; }
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission().then(function(res){
        if (res === 'granted') startListening();
        else $('vtStatus').textContent = t('denied');
      }).catch(function(){ $('vtStatus').textContent = t('denied'); });
    } else startListening();
  });
  $('vtManual').addEventListener('click', function(){ stopLive(); $('vtStatus').textContent = t('dragHint'); });
  $('vtLock').addEventListener('click', function(){
    if (state.locked) state.locked = null;
    else state.locked = dir8(state.heading).code;
    renderAll();
  });

  $('vtLang').addEventListener('click', function(){ lang = lang === 'en' ? 'hi' : 'en'; applyLang(); });
  document.querySelectorAll('.vt-steps button').forEach(function(b){
    b.addEventListener('click', function(){ setStep(+b.dataset.step); });
  });
  $('vtNext1').addEventListener('click', function(){ setStep(2); });
  $('vtNext2').addEventListener('click', function(){ setStep(3); });
  $('vtBack2').addEventListener('click', function(){ setStep(1); });
  $('vtBack3').addEventListener('click', function(){ setStep(2); });
  $('vtSkip').addEventListener('click', function(){ state.guided = false; setStep(2); });
  $('vtStart').addEventListener('click', function(){ state.guided = true; setStep(1); });

  if (!window.isSecureContext) $('vtSecure').textContent = t('insecure');
  else if (!('DeviceOrientationEvent' in window)) $('vtSecure').textContent = t('noSensor');

  applyLang();
  state.shown = 45; state.target = 45; state.heading = 45;
  renderCompass();
})();
