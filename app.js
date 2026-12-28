'use strict';
const Q = new URLSearchParams(location.search);
let P = chuanMa(Q.get('p')).slice(0, 4), S = null, dot = {}, mo = null, dangChieu = null, daVao = false;
const app = $('#app'), dem = $('#tep'), canh = $('#canh');
const xem = () => doc('xem:' + P, {});

/* ---------- trang ---------- */
const dau = nho => `<header class="dau${nho ? ' gon' : ''}"><div><h1>404<i>.jp</i></h1><p>Ở đây không ai cần tên.</p></div><span class="doc" lang="ja" aria-hidden="true">怪談掲示板</span></header>`;
function cong(loi) { app.innerHTML = `${dau()}<main class="cong"><p class="to">Bản sao lưu của diễn đàn 404.jp.</p><form id="vao"><label for="ma">Mã phòng, bốn ký tự</label><input id="ma" name="ma" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(P)}"><button>Vào phòng</button></form><p class="he" role="alert">${loi || 'NGƯỜI DẪN ĐANG GIỮ MÃ PHÒNG. HẾT TIN.'}</p></main>`;
  $('#vao').onsubmit = e => { e.preventDefault(); const m = chuanMa($('#ma').value); if (m.length !== 4) return cong('MÃ PHÒNG CÓ ĐỦ BỐN KÝ TỰ. HẾT TIN.'); P = m; Q.set('p', P); history.replaceState(null, '', '?' + Q); bia(); }; }
function bia() { app.innerHTML = `${dau()}<main class="cong"><p class="so-dem" lang="ja" aria-hidden="true">四時四分</p><p class="to">Đêm thứ ba mươi kể từ 04:04.</p><p>Tài khoản Kuro vừa gửi cho bạn một đường dẫn. Không kèm lời nào.</p><button id="mo" class="nut">Mở đường dẫn</button><p class="chu">Nên bật tiếng. Có đoạn màn hình tối đột ngột và có tiếng động mạnh.</p></main>`;
  $('#mo').onclick = () => { ac(); keu(1318, 0, .4, .05); daVao = true; nghe(); ve(); }; }
const MA = ['Gọi vào số của chính mình, có người nhấc máy', 'Nhà ga không có tên trên bản đồ', 'Đừng quay lại khi nghe gọi tên lần thứ ba'];
// câu hỏi lớn của màn đang chơi: lấy ở đợt mới nhất có kèm câu hỏi, cất đi lúc GLITCH và sau khi chốt phiếu
const cauHoi = () => { const k = Object.keys(BL.dot).filter(k => dot[k]?.hoi).pop(); if (!k || dot.chot || (dot.glitch && k < 'd3')) return ''; const d = dot[k]; return `<section class="hoi"><h2>Bàn cần trả lời<span>${esc(d.luc)}</span></h2><ol>${d.hoi.map(t => `<li>${esc(t)}</li>`).join('')}</ol><p><b>Cuối màn cần có:</b> ${esc(d.chot)}</p></section>`; };
function ve() { if (!daVao || !P) return; const x = xem(), ds = Object.keys(BL.dot).filter(k => dot[k] && !dot[k].canh && !dot[k].an).reverse();
  document.body.classList.toggle('chet', !!dot.glitch); document.body.classList.toggle('mo-loc', !!dot.chot);
  app.innerHTML = `${dau(1)}<main>${dot.glitch ? `<p class="ghim">${esc(dot.glitch.ghim)}</p>` : ''}${cauHoi()}
  ${ds.length ? ds.map((k, i) => `<section class="dot"><h2>${esc(dot[k].ten)}<span>${esc(dot[k].luc)}</span></h2><ul>${tepCua(k).map(t => `<li><button data-t="${t.id}"><span class="kj" lang="ja" aria-hidden="true">${t.kanji}</span><span><b>${esc(t.ten)}</b><small>${t.id}</small></span>${x[t.k] ? '' : '<em>MỚI</em>'}</button></li>`).join('')}</ul></section>`).join('') : `<section class="dot cho"><h2>Bài cũ</h2><ul>${MA.map(m => `<li><button data-mat><span class="kj" lang="ja" aria-hidden="true">怪</span><span><b>${m}</b><small>không khôi phục được</small></span></button></li>`).join('')}</ul></section><p class="he">ĐANG KHÔI PHỤC. XIN CHỜ. HẾT TIN.</p>`}
  <details class="tay"><summary>Mạng yếu? Nhập mã đợt bằng tay</summary><form id="tay"><label for="mt">Mã người dẫn đọc cho bạn</label><input id="mt" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX"><button>Mở</button><p role="alert"></p></form></details></main>
  <footer class="chan"><span>Phòng ${esc(P)}</span><span id="noi">${mang.tot === false ? 'MẤT KẾT NỐI. ĐANG THỬ LẠI. HẾT TIN.' : ''}</span></footer>`;
  $$('[data-t]').forEach(b => b.onclick = () => moTep(b.dataset.t)); $$('[data-mat]').forEach(b => b.onclick = () => bao('BÀI VIẾT KHÔNG TỒN TẠI. HẾT TIN.'));
  $('#tay').onsubmit = async e => { e.preventDefault(); const o = $('#tay p'), m = chuanMa($('#mt').value); if (m.length !== 8) { o.textContent = 'MÃ CÓ ĐỦ TÁM KÝ TỰ. HẾT TIN.'; return; } o.textContent = 'ĐANG THỬ. HẾT TIN.'; for (const k in BL.dot) { try { const d = await giaiMa(BL.dot[k], m); await nhan(k, d, m); if (d.canh) chieu(k); return; } catch { } } o.textContent = 'MÃ KHÔNG ĐÚNG. HẾT TIN.'; }; }
// photo_room bản B thay chỗ bản A
const tepCua = k => (dot[k]?.tep || []).map(t => { for (const j in dot) if (dot[j].thay === t.id) return { ...dot[j].tep[0], k: t.id + '@' + j }; return { ...t, k: t.id }; });
const moi = () => Object.keys(BL.dot).filter(k => dot[k] && !dot[k].canh && !dot[k].an).flatMap(tepCua);

/* ---------- mở tệp ---------- */
function moTep(id, lich = 1) { const ds = moi(), i = ds.findIndex(t => t.id === id); if (i < 0) return; const t = ds[i]; if (lich && !mo) history.pushState({ tep: 1 }, ''); mo = id; const x = xem(); x[t.k] = 1; ghi('xem:' + P, x);
  dem.innerHTML = `<div class="thanh"><button type="button" class="ve">Về danh sách</button><span>${t.id}</span></div><article class="tep"><p class="kj-to" lang="ja" aria-hidden="true">${t.kanji}</p><h2 tabindex="-1">${esc(t.ten)}</h2><div class="nd"></div><nav class="ke">${ds[i - 1] ? `<button type="button" data-k="${ds[i - 1].id}">Trước: ${esc(ds[i - 1].ten)}</button>` : '<span></span>'}${ds[i + 1] ? `<button type="button" data-k="${ds[i + 1].id}">Sau: ${esc(ds[i + 1].ten)}</button>` : ''}</nav></article>`;
  dem.hidden = false; app.inert = true; document.body.classList.add('khoa'); veTep($('.nd', dem), t); dem.scrollTop = 0; $('h2', dem).focus({ preventScroll: true }); $('.ve', dem).onclick = () => history.back(); $$('[data-k]', dem).forEach(b => b.onclick = () => moTep(b.dataset.k, 0)); }
function dongTep() { if (!mo) return; const id = mo; mo = null; dungTep(); dem.hidden = true; dem.innerHTML = ''; app.inert = false; document.body.classList.remove('khoa'); ve(); $(`[data-t="${id}"]`)?.focus({ preventScroll: true }); }
addEventListener('popstate', dongTep);
addEventListener('keydown', e => { if (e.key === 'Escape' && mo && !$('dialog[open]')) history.back(); });

/* ---------- nhận đợt mới ---------- */
let hBao; function bao(t) { const e = $('#bao'); e.textContent = t; e.classList.add('on'); clearTimeout(hBao); hBao = setTimeout(() => e.classList.remove('on'), 5200); }
async function nhan(k, d, ma, im) { dot[k] = d; const m = doc('mo:' + P, {}); m[k] = ma; ghi('mo:' + P, m); if (im || d.canh) { ve(); return; } bao(d.tin + ' HẾT TIN.'); navigator.vibrate?.(d.an ? [90, 60, 220] : 120); d.an ? TIENG.doi() : TIENG.tin(); if (!mo) ve(); else if (d.thay === mo) { dem.classList.add('giat'); setTimeout(() => { dem.classList.remove('giat'); if (mo === d.thay) moTep(d.thay, 0); }, 650); } }
let ban = 0; async function theo(s, im) { if (!s) return; if ((s.rev || 0) <= mang.rev) return; if (ban) return; ban = 1; try {
    if (S && s.dem !== S.dem) { dot = {}; ghi('mo:' + P, {}); ghi('xem:' + P, {}); dangChieu = null; canh.hidden = true; if (mo) history.back(); im = true; }
    S = s; mang.rev = s.rev; const o = s.mo || {}; for (const k of Object.keys(dot)) if (!o[k]) { delete dot[k]; const m = doc('mo:' + P, {}); delete m[k]; ghi('mo:' + P, m); }
    for (const k of Object.keys(BL.dot)) if (o[k] && !dot[k]) { try { await nhan(k, await giaiMa(BL.dot[k], chuanMa(o[k])), chuanMa(o[k]), im); } catch { mang.rev = -1; } }
    const c = s.canh, giu = c && /^(k|duam)/.test(c.id); if (!c) { if (dangChieu) tatCanh(); } else if (dot[c.id] && doc('canh:' + P, '') !== c.n + '' || (giu && !dangChieu)) { ghi('canh:' + P, c.n + ''); if (!(im && !giu)) chieu(c.id); } ve(); } finally { ban = 0; } }
async function nghe() { let dauTien = true; for (;;) { const p = P; try { const s = await mang.lay(p); if (p !== P) continue; doiNoi(true); await theo(s, dauTien && !!s && Object.keys(s.mo || {}).length > 1); dauTien = false; } catch { doiNoi(false); } await cho(mang.thu ? 500 : document.hidden ? 6000 : 1800); } }
function doiNoi(v) { if (mang.tot === v) return; mang.tot = v; const e = $('#noi'); if (e) e.textContent = v ? '' : 'MẤT KẾT NỐI. ĐANG THỬ LẠI. HẾT TIN.'; }

/* ---------- cảnh phủ kín màn hình ---------- */
let hCanh = []; function chieu(k) { const d = dot[k]; if (!d) return; hCanh.forEach(clearTimeout); hCanh = []; dangChieu = k; $$('dialog[open]').forEach(x => x.close()); dungTep(); canh.className = 'canh ' + (d.mau || k); canh.innerHTML = d.html + '<button type="button" class="tat" hidden>Đóng</button>'; canh.hidden = false; document.body.classList.add('khoa'); document.body.classList.toggle('tat-may', k === 'k404'); navigator.vibrate?.(k === 'glitch' ? [60, 40, 60, 40, 400] : 200); (TIENG[k] || (() => { }))(); const nut = $('.tat', canh); nut.onclick = tatCanh;
  if (k === 'glitch' || k === 'chot') hCanh.push(setTimeout(tatCanh, k === 'glitch' ? 15000 : 9000)); else if (k !== 'k404') hCanh.push(setTimeout(() => nut.hidden = false, 14000)); ve(); }
function tatCanh() { hCanh.forEach(clearTimeout); canh.hidden = true; canh.innerHTML = ''; dangChieu = S?.canh && /^(k|duam)/.test(S.canh.id) ? dangChieu : null; if (!mo) document.body.classList.remove('khoa'); document.body.classList.remove('tat-may'); }

/* ---------- vào ---------- */
(async () => { if (!window.crypto?.subtle) { app.innerHTML = '<main class="cong"><p class="he">TRÌNH DUYỆT NÀY QUÁ CŨ, HOẶC TRANG KHÔNG MỞ BẰNG HTTPS. HẾT TIN.</p></main>'; return; }
  if (P.length !== 4) return cong(); const m = doc('mo:' + P, {}); bia(); for (const k in m) try { dot[k] = await giaiMa(BL.dot[k], m[k]); } catch { } })();
