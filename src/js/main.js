(function () {
  'use strict';
  var WHATSAPP = '919898554542';
  var PHONE = '+91 9898 5 5454 2';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Shared helpers for the menu, lightbox and brochure dialog
  var lockScroll = function (on) { document.body.style.overflow = on ? 'hidden' : ''; };
  /** Keep Tab / Shift+Tab focus inside an open dialog. */
  var trapFocus = function (box, e) {
    if (e.key !== 'Tab') return;
    var f = $$('button, input, select, textarea, summary, a[href]', box).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };

  // Mobile menu
  var header = $('.site-header');
  var toggle = $('.menu-toggle');
  var nav = $('#nav');
  function setMenu(open) {
    header.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }
  function closeMenu() { setMenu(false); }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setMenu(!header.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('open')) { closeMenu(); toggle.focus(); }
    });
  }

  // Reveal on scroll (low threshold + 2.5s safety net)
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); } });
    }, { threshold: 0.01, rootMargin: '0px 0px -5% 0px' });
    reveals.forEach(function (el) { revealObs.observe(el); });
    setTimeout(function () { reveals.forEach(function (el) { el.classList.add('in'); }); }, 2500);
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // Floor plans: tabs, links such as floor-plans.html#plan-lower, and room highlights on the drawing
  var tabs = $$('[role=tab]');
  if (tabs.length) {
    var panelOf = function (tab) { return document.getElementById(tab.getAttribute('aria-controls')); };
    var selectTab = function (tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panelOf(t).classList.toggle('on', on);
      });
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { selectTab(t); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        var next = tabs[(i + d + tabs.length) % tabs.length];
        selectTab(next); next.focus();
      });
    });
    var openFromHash = function () {
      var match = tabs.filter(function (t) { return '#' + t.getAttribute('aria-controls') === location.hash; })[0];
      if (match) { selectTab(match); panelOf(match).scrollIntoView(); }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);

    $$('.plan').forEach(function (plan) {
      var mark = $('.room-mark', plan), rooms = $$('[data-room]', plan), held = null;
      var highlight = function (room) {
        rooms.forEach(function (r) { r.classList.toggle('on', r === room); });
        mark.classList.toggle('on', !!room);
        if (!room) return;
        var box = room.getAttribute('data-room').split(' ');
        ['x', 'y', 'width', 'height'].forEach(function (k, i) { mark.setAttribute(k, box[i]); });
      };
      rooms.forEach(function (r) {
        r.addEventListener('click', function () { held = held === r ? null : r; highlight(held); });
        r.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') highlight(r); });
        r.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') highlight(held); });
      });
    });
  }

  // Gallery filter
  var filters = $$('[data-filter]');
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      filters.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var f = b.getAttribute('data-filter');
      $$('.cell').forEach(function (c) { c.hidden = f !== 'all' && c.getAttribute('data-cat') !== f; });
    });
  });

  // Lightbox with groups
  var lb = $('#lightbox');
  if (lb) {
    var lbImg = $('img', lb), lbCap = $('figcaption', lb);
    var set = [], idx = 0, lastFocus = null;
    var show = function () {
      var a = set[idx];
      lbImg.src = a.getAttribute('href');
      var cap = a.getAttribute('data-caption') || '';
      lbImg.alt = cap;
      lbCap.textContent = cap + (set.length > 1 ? ', ' + (idx + 1) + ' of ' + set.length : '');
    };
    var close = function () {
      lb.hidden = true; lbImg.removeAttribute('src'); lockScroll(false);
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    var step = function (d) { if (set.length > 1) { idx = (idx + d + set.length) % set.length; show(); } };
    $$('.lightbox-link').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        lastFocus = a;
        var g = a.getAttribute('data-group');
        set = $$('.lightbox-link').filter(function (x) { return x.getAttribute('data-group') === g && x.offsetParent !== null; });
        idx = Math.max(0, set.indexOf(a));
        lb.classList.toggle('single', set.length < 2);
        show();
        lb.hidden = false; lockScroll(true);
        $('.lb-close', lb).focus();
      });
    });
    $('.lb-prev', lb).addEventListener('click', function () { step(-1); });
    $('.lb-next', lb).addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'FIGURE' || e.target.closest('.lb-close')) close(); });
    var downX = 0;
    lbImg.draggable = false;
    lb.addEventListener('pointerdown', function (e) { downX = e.clientX; });
    lb.addEventListener('pointerup', function (e) {
      var d = e.clientX - downX;
      if (Math.abs(d) > 60) step(d < 0 ? 1 : -1);
    });
    lb.addEventListener('keydown', function (e) { trapFocus(lb, e); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  // Leads API client: POST {api}/api/leads with JSON; resolves only on { success: true }
  var uuid = function () {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    });
  };
  var sendLead = function (api, d) {
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 12000);
    return fetch(api.replace(/\/+$/, '') + '/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-Project-Key': d.projectKey, 'Idempotency-Key': uuid() },
      body: JSON.stringify(d),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok || !j || j.success !== true) { var err = new Error(); err.status = r.status; throw err; }
        return j;
      });
    }).then(function (j) { clearTimeout(timer); return j; }, function (e) { clearTimeout(timer); throw e; });
  };

  /** Show or clear the message under a form field. */
  var setErr = function (input, msg) {
    var m = $('#' + input.id + '-err');
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    if (m) m.textContent = msg || '';
  };
  $$('.field input').forEach(function (i) { i.addEventListener('input', function () { setErr(i, ''); }); });

  // Enquiry form (contact.html): posts to the leads API.
  // If the API cannot be reached, it offers WhatsApp with the details filled in.
  var form = $('#enquiry-form');
  if (form) {
    var status = $('.form-status', form);
    var btn = $('button[type=submit]', form);
    var waBtn = $('#wa-submit', form);
    var reqToggle = $('.req-toggle', form);
    var extraFields = $('#extra-fields', form);
    var setExtraOpen = function (open) {
      if (!reqToggle || !extraFields) return;
      extraFields.hidden = !open;
      reqToggle.setAttribute('aria-expanded', String(open));
      var lbl = $('span', reqToggle);
      if (lbl) lbl.textContent = open ? 'Hide additional requirements' : 'Show additional requirements';
    };
    if (reqToggle && extraFields) {
      reqToggle.addEventListener('click', function () {
        setExtraOpen(extraFields.hidden);
      });
    }
    var dateIn = $('#f-date');
    if (dateIn) {
      var t = new Date();
      dateIn.min = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    }
    var buildPayload = function () {
      var checked = $('input[name=inquiryType]:checked', form);
      var name = form.elements.fullName, phone = form.elements.phone, email = form.elements.email;
      var budget = form.elements.budget, size = form.elements.configuration, facing = form.elements.facing, msg = form.elements.message;
      var digits = phone.value.replace(/\D/g, '');
      var d = {
        projectKey: form.getAttribute('data-project'),
        fullName: name.value.trim(),
        phone: digits,
        inquiryType: checked ? checked.value : 'Site Visit',
        sourcePage: location.pathname
      };
      if (email && email.value.trim()) d.email = email.value.trim();
      var parts = [];
      if (size && size.value) parts.push('Unit: ' + size.value);
      if (budget && budget.value) parts.push('Budget: ' + budget.value);
      if (facing && facing.value) parts.push(facing.value);
      if (msg && msg.value.trim()) parts.push(msg.value.trim());
      if (parts.length) d.configuration = parts.join(' | ').slice(0, 300);
      if (dateIn && dateIn.value) d.visitDate = dateIn.value;
      return d;
    };
    var waLink = function (d) {
      var lines = ['Hi, I am interested in The Stories, Naranpura.'];
      if (d.inquiryType) lines.push('Request: ' + d.inquiryType);
      if (d.fullName) lines.push('Name: ' + d.fullName);
      if (d.phone) lines.push('Mobile: ' + d.phone);
      if (d.email) lines.push('Email: ' + d.email);
      if (d.configuration) lines.push('Preferences: ' + d.configuration);
      if (d.visitDate) lines.push('Visit date: ' + d.visitDate);
      return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
    };
    if (waBtn) {
      waBtn.addEventListener('click', function () {
        window.open(waLink(buildPayload()), '_blank', 'noopener');
      });
    }
    var setStatus = function (cls, msg, link) {
      status.className = 'form-status ' + cls;
      status.textContent = msg;
      if (link) {
        var a = document.createElement('a');
        a.href = link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = ' Send on WhatsApp instead.';
        status.appendChild(a);
      }
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setStatus('', '');
      var name = form.elements.fullName, phone = form.elements.phone, email = form.elements.email;
      var budget = form.elements.budget, size = form.elements.configuration;
      var digits = phone.value.replace(/\D/g, '');
      var checks = [
        [name, name.value.trim().length < 2 ? 'Please enter your full name.' : ''],
        [phone, digits.length < 10 || digits.length > 15 ? 'Please enter a valid 10-digit mobile number.' : ''],
        [email, email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? 'Please enter a valid email address or leave it blank.' : '']
      ];
      if (!extraFields || !extraFields.hidden) {
        if (budget) checks.push([budget, !budget.value ? 'Please select a budget.' : '']);
        if (dateIn) checks.push([dateIn, !dateIn.value ? 'Please select a preferred site visit date.' : '']);
        if (size) checks.push([size, !size.value ? 'Please select a unit preference.' : '']);
      }
      var bad = checks.filter(function (c) { setErr(c[0], c[1]); return c[1]; });
      if (bad.length) {
        if (extraFields && extraFields.contains(bad[0][0])) setExtraOpen(true);
        bad[0][0].focus();
        return;
      }
      var d = buildPayload();
      var btnSpan = $('span', btn);
      btn.disabled = true;
      if (btnSpan) btnSpan.textContent = 'Sending…'; else btn.textContent = 'Sending…';
      sendLead(form.getAttribute('data-api'), d).then(function () {
        form.reset();
        setStatus('ok', 'Thank you! Your enquiry is confirmed. Our team will call you shortly.');
        if (window.dataLayer) window.dataLayer.push({ event: 'lead_submit', inquiry_type: d.inquiryType });
      }).catch(function (err) {
        var msg = err && err.status === 429 ? 'Too many requests. Please wait a few minutes and try again.'
          : 'We could not send your enquiry right now. Please call ' + PHONE + '.';
        setStatus('err', msg, waLink(d));
      }).then(function () {
        btn.disabled = false;
        if (btnSpan) btnSpan.textContent = 'Confirm Site Visit'; else btn.textContent = 'Confirm Site Visit';
      });
    });
  }

  // Brochure access: every [data-brochure] button asks for name + mobile first (once per browser session).
  var bm = $('#brochure-modal');
  var bf = $('#brochure-form');
  if (bm && bf) {
    var KEY = 'stories_brochure_lead';
    var pending = null, bLast = null;
    var unlocked = function () { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
    var deliver = function (p, win) {
      var isExternal = /^https?:\/\//i.test(p.file);
      if (p.mode === 'download' && !isExternal) {
        var a = document.createElement('a');
        a.href = p.file; a.download = p.name || ''; a.rel = 'noopener';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        if (win) win.close();
      } else if (win) {
        win.location.href = p.file;
      } else {
        var w = window.open(p.file, '_blank', 'noopener');
        if (!w) location.href = p.file; // pop-up blocked: open in this tab
      }
      if (window.dataLayer) window.dataLayer.push({ event: 'brochure_interaction', action: p.mode, file: p.name });
    };
    var openM = function () {
      bm.hidden = false; lockScroll(true);
      $('#b-name').focus();
    };
    var closeM = function () {
      if (bm.hidden) return;
      bm.hidden = true; lockScroll(false);
      if (bLast) bLast.focus({ preventScroll: true });
    };
    $$('[data-brochure]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        pending = { mode: b.getAttribute('data-brochure'), file: b.getAttribute('data-file'), name: b.getAttribute('data-name') };
        if (unlocked()) { deliver(pending); return; }
        bLast = b;
        if (header && header.classList.contains('open')) closeMenu();
        bStatus.className = 'form-status'; bStatus.textContent = '';
        var bBtnSpan = $('span', bBtn);
        if (bBtnSpan) bBtnSpan.textContent = 'Submit & Open Brochure'; else bBtn.textContent = 'Submit & Open Brochure';
        openM();
      });
    });
    $('.modal-close', bm).addEventListener('click', closeM);
    bm.addEventListener('click', function (e) { if (e.target === bm) closeM(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !bm.hidden) closeM(); });
    bm.addEventListener('keydown', function (e) { trapFocus(bm, e); });

    var bStatus = $('.form-status', bf), bBtn = $('button[type=submit]', bf);
    var bToggle = $('.req-toggle', bf), bExtra = $('#bro-extra', bf);
    var setBExtra = function (open) {
      if (!bToggle || !bExtra) return;
      bExtra.hidden = !open;
      bToggle.setAttribute('aria-expanded', String(open));
      var lbl = $('span', bToggle);
      if (lbl) lbl.textContent = open ? 'Hide additional requirements' : 'Show additional requirements';
    };
    if (bToggle && bExtra) {
      bToggle.addEventListener('click', function () { setBExtra(bExtra.hidden); });
    }
    // Indian mobile: 10 digits starting 6-9, optional +91 / 91 / 0 prefix
    var mobile = function (v) {
      var d = v.replace(/[\s\-().]/g, '');
      var m = /^(?:\+?91|0)?([6-9]\d{9})$/.exec(d);
      return m ? m[1] : null;
    };
    bf.addEventListener('submit', function (e) {
      e.preventDefault();
      bStatus.className = 'form-status'; bStatus.textContent = '';
      var name = bf.elements.fullName, phone = bf.elements.phone, email = bf.elements.email, size = bf.elements.configuration, msg = bf.elements.message;
      var n = name.value.trim(), ph = mobile(phone.value), em = email.value.trim();
      var bad = null;
      setErr(name, ''); setErr(phone, ''); setErr(email, '');
      if (n.length < 2) { setErr(name, 'Please enter your full name.'); bad = bad || name; }
      if (!phone.value.trim()) { setErr(phone, 'Contact number is required.'); bad = bad || phone; }
      else if (!ph) { setErr(phone, 'Enter a valid 10-digit Indian mobile number (optionally with +91).'); bad = bad || phone; }
      if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { setErr(email, 'Please enter a valid email address or leave it blank.'); bad = bad || email; }
      if (bad) {
        if (bExtra && bExtra.contains(bad)) setBExtra(true);
        bad.focus();
        return;
      }
      if (!pending) return;

      var p = pending;
      // Open the tab now, while the click still counts as a user action, so pop-up blockers allow it.
      var win = null;
      if (p.mode === 'view' || /^https?:\/\//i.test(p.file)) {
        win = window.open('', '_blank');
        if (win) { try { win.opener = null; win.document.title = 'The Stories Brochure'; win.document.body.innerHTML = '<p style="font:16px sans-serif;padding:2rem;color:#004724">Loading The Stories brochure…</p>'; } catch (x) {} }
      }
      var d = { projectKey: bf.getAttribute('data-project'), fullName: n, phone: ph, inquiryType: 'Brochure Download', sourcePage: location.pathname };
      if (em) d.email = em;
      // The leads API has no free-text message field; requirements are sent as "configuration".
      var parts = [];
      if (size && size.value) parts.push(size.value);
      if (msg && msg.value.trim()) parts.push(msg.value.trim());
      if (parts.length) d.configuration = parts.join(' | ').slice(0, 300);

      var bBtnSpan = $('span', bBtn);
      bBtn.disabled = true;
      if (bBtnSpan) bBtnSpan.textContent = 'Submitting…'; else bBtn.textContent = 'Submitting…';
      sendLead(bf.getAttribute('data-api'), d).then(function () {
        try { sessionStorage.setItem(KEY, '1'); } catch (x) {}
        if (window.dataLayer) window.dataLayer.push({ event: 'lead_submit', inquiry_type: d.inquiryType });
        bf.reset();
        bStatus.className = 'form-status ok';
        bStatus.textContent = p.mode === 'view' ? 'Thank you! The brochure is opening in a new tab.' : 'Thank you! Your download is starting.';
        deliver(p, win);
        setTimeout(closeM, 1600);
      }).catch(function (err) {
        if (win) win.close();
        bStatus.className = 'form-status err';
        bStatus.textContent = err && err.status === 429 ? 'Too many requests. Please wait a few minutes and try again.'
          : 'Sorry, we could not submit your details. Please check your connection and try again, or call ' + PHONE + '.';
      }).then(function () {
        bBtn.disabled = false;
        if (!bStatus.classList.contains('ok')) {
          if (bBtnSpan) bBtnSpan.textContent = 'Submit & Open Brochure'; else bBtn.textContent = 'Submit & Open Brochure';
        }
      });
    });
  }

  // Inline video player (replaces thumbnail in-place, no popup/modal)
  var parseVideoSource = function (rawUrl) {
    var u = String(rawUrl || '').trim();
    if (!u) return { type: 'error', message: 'Video URL is not configured.' };
    if (/drive\.google\.com\/drive\/folders\//i.test(u)) {
      return { type: 'error', message: 'This link points to a Google Drive folder instead of a playable video file.' };
    }
    var m = /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i.exec(u) ||
            /drive\.google\.com\/(?:open|uc)\b[^#]*[?&]id=([a-zA-Z0-9_-]+)/i.exec(u) ||
            /drive\.google\.com\/.*[?&]id=([a-zA-Z0-9_-]+)/i.exec(u);
    if (m && m[1]) {
      return { type: 'iframe', src: 'https://drive.google.com/file/d/' + m[1] + '/preview' };
    }
    return { type: 'video', src: u };
  };

  var hlsPromise = null;
  var loadHls = function () {
    if (window.Hls) return Promise.resolve(window.Hls);
    if (hlsPromise) return hlsPromise;
    hlsPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'js/hls.min.js';
      s.async = true;
      s.onload = function () { resolve(window.Hls); };
      s.onerror = function () { reject(new Error('Failed to load HLS player')); };
      document.head.appendChild(s);
    });
    return hlsPromise;
  };

  var playInlineCard = function (card) {
    if (!card) return;
    var existing = $('video', card);
    if (existing) {
      $$('.video-inline-stage video').forEach(function (v) { if (v !== existing) try { v.pause(); } catch (e) {} });
      try { existing.play(); } catch (e) {}
      return;
    }
    if ($('.video-inline-stage', card)) return;

    var trigger = $('.video-trigger', card);
    if (!trigger) return;

    var url = card.getAttribute('data-video');
    var title = card.getAttribute('data-video-title') || 'Video';
    var poster = card.getAttribute('data-video-poster') || '';
    var parsed = parseVideoSource(url);

    var stage = document.createElement('div');
    stage.className = 'video-inline-stage';

    var loader = document.createElement('div');
    loader.className = 'video-loading';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-live', 'polite');
    loader.innerHTML = '<span class="video-spinner" aria-hidden="true"></span><span>Loading video…</span>';

    var fallback = document.createElement('div');
    fallback.className = 'video-fallback';
    fallback.hidden = true;
    fallback.innerHTML = '<p>Unable to load this video right now. Please try again later.</p>';

    stage.appendChild(loader);
    stage.appendChild(fallback);
    card.replaceChild(stage, trigger);

    if (parsed.type === 'error') {
      loader.hidden = true;
      fallback.firstChild.textContent = parsed.message;
      fallback.hidden = false;
      return;
    }

    if (parsed.type === 'iframe') {
      var ifr = document.createElement('iframe');
      ifr.src = parsed.src;
      ifr.title = title;
      ifr.allow = 'autoplay; fullscreen; picture-in-picture';
      ifr.setAttribute('allowfullscreen', '');
      ifr.setAttribute('loading', 'eager');
      ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      var t = setTimeout(function () {
        if (!loader.hidden) { loader.hidden = true; fallback.hidden = false; }
      }, 15000);
      ifr.addEventListener('load', function () { clearTimeout(t); loader.hidden = true; });
      stage.insertBefore(ifr, loader);
      return;
    }

    $$('.video-inline-stage video').forEach(function (v) { try { v.pause(); } catch (e) {} });

    var vid = document.createElement('video');
    vid.controls = true;
    vid.playsInline = true;
    vid.preload = 'metadata';
    vid.autoplay = true;
    vid.setAttribute('controlsList', 'nodownload');
    if (poster) vid.poster = poster;
    vid.addEventListener('loadeddata', function () { loader.hidden = true; });
    vid.addEventListener('canplay', function () { loader.hidden = true; });
    vid.addEventListener('playing', function () { loader.hidden = true; });
    vid.addEventListener('waiting', function () { loader.hidden = false; });
    vid.addEventListener('error', function () { loader.hidden = true; fallback.hidden = false; });
    stage.insertBefore(vid, loader);

    if (/\.m3u8(\?|$)/i.test(parsed.src) && !vid.canPlayType('application/vnd.apple.mpegurl')) {
      loadHls().then(function (Hls) {
        if (!Hls || !Hls.isSupported()) {
          loader.hidden = true;
          fallback.hidden = false;
          return;
        }
        var hls = new Hls({ maxBufferLength: 12, maxMaxBufferLength: 24 });
        hls.loadSource(parsed.src);
        hls.attachMedia(vid);
        hls.on(Hls.Events.MANIFEST_PARSED, function () {
          try { vid.play(); } catch (e) {}
        });
        hls.on(Hls.Events.ERROR, function (_ev, data) {
          if (data && data.fatal) {
            loader.hidden = true;
            fallback.hidden = false;
          }
        });
      }).catch(function () {
        loader.hidden = true;
        fallback.hidden = false;
      });
    } else {
      vid.src = parsed.src;
    }
  };

  $$('[data-video]').forEach(function (card) {
    var trigger = $('.video-trigger', card);
    if (trigger) {
      trigger.addEventListener('click', function () { playInlineCard(card); });
    }
  });

  $$('[data-video-jump]').forEach(function (btn) {
    btn.addEventListener('click', function (ev) {
      var targetUrl = btn.getAttribute('data-video-jump');
      var match = $$('[data-video]').find(function (c) { return c.getAttribute('data-video') === targetUrl; });
      if (match) {
        ev.preventDefault();
        match.scrollIntoView({ behavior: 'smooth', block: 'center' });
        playInlineCard(match);
      }
    });
  });

  // Content & asset copy-protection deterrents (keeps form inputs usable)
  document.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  document.addEventListener('dragstart', function (ev) { ev.preventDefault(); });
  ['copy', 'cut', 'paste'].forEach(function (type) {
    document.addEventListener(type, function (ev) { ev.preventDefault(); });
  });
  document.addEventListener('keydown', function (ev) {
    var k = (ev.key || '').toLowerCase();
    var mod = ev.ctrlKey || ev.metaKey;
    if (ev.key === 'F12') { ev.preventDefault(); return; }
    if (mod && ev.shiftKey && (k === 'i' || k === 'j' || k === 'c' || k === 'k')) { ev.preventDefault(); return; }
    if (mod && (k === 'c' || k === 'x' || k === 'v' || k === 'u' || k === 's' || k === 'p' || k === 'a')) {
      ev.preventDefault();
    }
  });

  var y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
})();
