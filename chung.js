'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const doc = (k, d) => { try { return JSON.parse(localStorage.getItem('bl404:' + k)) ?? d; } catch { return d; } };
const ghi = (k, v) => { try { localStorage.setItem('bl404:' + k, JSON.stringify(v)); } catch { } };
const cho = ms => new Promise(r => setTimeout(r, ms));

/* ---------- mã hóa ---------- */
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const chuanMa = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const khoaTu = {};
const taoKhoa = s => khoaTu[s] ||= (async () => crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(BL.m), iterations: 250000, hash: 'SHA-256' }, await crypto.subtle.importKey('raw', new TextEncoder().encode(s), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['decrypt']))();
const giaiMa = async (o, s) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(o.i) }, await taoKhoa(s), b64(o.c))));

/* ---------- mạng: một dòng cho mỗi phòng, bản nào có rev lớn hơn thì thắng ---------- */
const mang = {
  thu: new URLSearchParams(location.search).has('local'), tot: null, rev: -1,
  h() { return { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json' }; },
  async lay(p) { if (this.thu) return doc('net:' + p, null);
    const r = await fetch(`${SUPABASE_URL}/rest/v1/room_states?room_code=eq.bl404_${p}&select=state`, { headers: this.h(), cache: 'no-store', signal: AbortSignal.timeout(8000) }); if (!r.ok) throw r.status; return (await r.json())[0]?.state ?? null; },
  async gui(p, state) { if (this.thu) { ghi('net:' + p, state); return; }
    const r = await fetch(`${SUPABASE_URL}/rest/v1/room_states?on_conflict=room_code`, { method: 'POST', headers: { ...this.h(), Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ room_code: 'bl404_' + p, state, updated_at: new Date().toISOString() }), signal: AbortSignal.timeout(8000) }); if (!r.ok) throw r.status; },
};

/* ---------- tiếng ---------- */
let _ac; const ac = () => { _ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (_ac.state === 'suspended') _ac.resume(); return _ac; };
const keu = (f, t, len, g = .15, kieu = 'sine', f2) => { const a = ac(), n = a.currentTime + t, o = a.createOscillator(), v = a.createGain(); o.type = kieu; o.frequency.setValueAtTime(f, n); if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + len); v.gain.setValueAtTime(.0001, n); v.gain.linearRampToValueAtTime(g, n + .015); v.gain.exponentialRampToValueAtTime(.0003, n + len); o.connect(v).connect(a.destination); o.start(n); o.stop(n + len + .02); };
const xi = (t, len, f, g = .1) => { const a = ac(), n = a.currentTime + t, b = a.createBuffer(1, a.sampleRate * len | 0, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(), q = a.createBiquadFilter(), v = a.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; q.Q.value = .7; v.gain.setValueAtTime(g, n); v.gain.exponentialRampToValueAtTime(.0003, n + len); s.connect(q).connect(v).connect(a.destination); s.start(n); };
const TIENG = {
  tin() { if (!_ac) return; keu(1318, 0, .5, .08); keu(987, .16, .9, .08); },
  doi() { if (!_ac) return; xi(0, .5, 2400, .3); keu(70, .1, 1, .3); },
  glitch() { if (!_ac) return; xi(0, 1.1, 1700, .5); keu(52, 0, 3.4, .5, 'sawtooth', 31); [2.2, 4.4, 6.6, 8.4].forEach((t, i) => { keu(i === 3 ? 440 : 660, t, .35, .12, 'square'); xi(t, .12, 3000, .2); }); },
  chot() { if (!_ac) return; keu(110, 0, 2.6, .35, 'triangle', 55); xi(0, .25, 900, .3); },
  k404() { if (!_ac) return; keu(180, 0, 3.2, .4, 'sawtooth', 24); xi(0, 2.6, 500, .3); },
  kmerge() { if (!_ac) return; [196, 207, 220, 233, 247, 262].forEach((f, i) => keu(f, i * .5, 7 - i * .5, .09, 'triangle')); },
  khijack() { if (!_ac) return; for (let i = 0; i < 9; i++) keu(58, i * .9, .28, .5); xi(.2, 1.4, 700, .2); },
  knham() { if (!_ac) return; keu(523, 0, 4, .1); keu(554, 1.6, 4, .1); },
  ktrue() { if (!_ac) return; keu(98, 0, 6, .22, 'sawtooth', 28); [[392, 6], [440, 7.1], [523, 8.2], [392, 9.6]].forEach(([f, t]) => keu(f, t, 2.6, .09)); },
  duam() { if (!_ac) return; keu(1318, .2, .5, .1); keu(987, .36, 1.4, .1); keu(41, 1, 5, .3); },
};
const kit = { ac, $, $$ };

/* ---------- xem một tệp ---------- */
let don = null;
function veTep(root, t) { don && don(); don = null; root.innerHTML = t.html; if (t.js) { try { don = (0, eval)('(' + t.js + ')')(root, kit) || null; } catch (e) { console.error(e); } }
  $$('figure img', root).forEach(i => { i.tabIndex = 0; i.setAttribute('role', 'button'); const f = () => phong(i); i.onclick = f; i.onkeydown = e => { if (e.key === 'Enter') f(); }; }); }
function phong(i) { const d = document.createElement('dialog'); d.className = 'phong'; d.innerHTML = `<button type="button" class="dong">Đóng ảnh</button><div class="cuon"><img src="${i.src}" alt="${esc(i.alt)}"></div>`; document.body.append(d); d.onclick = e => { if (!e.target.closest('img')) d.close(); }; d.onclose = () => d.remove(); d.showModal(); const c = $('.cuon', d); c.scrollLeft = (c.scrollWidth - c.clientWidth) / 2; }
const dungTep = () => { don && don(); don = null; };
