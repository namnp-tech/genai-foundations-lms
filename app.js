"use strict";
const KEY = "genai-lms-v1";
const $ = s => document.querySelector(s);
const main = $("#main");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MOCK = { title: "Thi mô phỏng", sub: "45 câu lấy ngẫu nhiên từ cả 4 lĩnh vực", pass: 80, mins: 50, count: 45 };

/* ---------- Lưu trữ trên trình duyệt ---------- */
const blank = () => ({ done: {}, hist: {}, last: {}, cur: {}, drafts: {}, custom: {}, stat: {}, drill: null });
let S = blank(), storageOk = true;
try { S = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { storageOk = false; }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; } catch { storageOk = false; }
  return storageOk;
}

/* ---------- Tra cứu nội dung ---------- */
const DRILL = { title: "Luyện điểm yếu", sub: "", pass: 90, get count() { return S.drill?.length || 0; } };
const getQuiz = id => id === "mock" ? MOCK : id === "drill" ? DRILL : (QUIZZES[id] || S.custom[id]);
const getQ = ref => { const [id, i] = ref.split("#"); return getQuiz(id)?.qs?.[i]; };
const kind = id => PAGES[id] ? "page" : ASSIGNMENTS[id] ? "task" : "quiz";
const titleOf = id => { const m = /^l(\d)-/.exec(id); return (m ? `[Buổi ${m[1]}] ` : "") + (PAGES[id] || ASSIGNMENTS[id] || getQuiz(id)).title; };
const best = id => Math.max(-1, ...(S.hist[id] || []).map(h => h.pct));
const isDone = id => kind(id) === "quiz" ? best(id) >= getQuiz(id).pass : !!S.done[id];
const ORDER = COURSE.flatMap(s => s.items);
const BANK = Object.entries(QUIZZES).flatMap(([id, z]) => z.qs.map((q, i) => ({ ref: `${id}#${i}`, obj: q.obj })));
const log = items => items.forEach(it => { if (getQ(it.ref)?.obj) S.stat[it.ref] = score(it); });
const secOf = id => COURSE.findIndex(s => s.items.includes(id));
const rich = (q, s) => q.html ? s : esc(s);
const date = t => new Date(t).toLocaleString("vi-VN", { dateStyle: "full", timeStyle: "short" });
const num = x => x.toLocaleString("vi-VN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const countQ = z => z.count || z.qs.length;

/* ---------- Biểu tượng hoạt động (tự vẽ) ---------- */
const ICON = {
  lesson: '<path d="M2 6h8l2 2h10v12H2z" fill="#5aa9dd"/><path d="M2 10h20v10H2z" fill="#8ecbf0"/><path d="M10 12l5 3-5 3z" fill="#fff"/>',
  quiz: '<path d="M6 3h15v18H6z" fill="#dcecf8" stroke="#9dbcd4"/><path d="M3 12l6 7L19 4" fill="none" stroke="#e2632f" stroke-width="3.400"/>',
  task: '<path d="M8 2h10v13H8z" fill="#dcecf8" stroke="#9dbcd4"/><path d="M10 6h6M10 9h6" stroke="#7ea3bf"/><path d="M1 15q5-3 8 0h6q2 1 0 2.500H9l7 .500 6-3q2 1-1 3l-7 4H1z" fill="#eebb86" stroke="#c98f57" stroke-width=".700"/>',
  page: '<path d="M4 2h12l4 4v16H4z" fill="#fff" stroke="#9aa4ad"/><path d="M7 9h10M7 12h10M7 15h10M7 18h6" stroke="#6f9fc4"/>'
};
const icoOf = id => id === "guide" ? "page" : id[0] === "l" ? "lesson" : id[0] === "z" ? "page" : kind(id);
const ico = (id, s = 24) => `<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${ICON[icoOf(id)]}</svg>`;

/* ---------- Khung trang ---------- */
let route = "", timer = null, view = "";
const block = (title, body, cls = "") => `<section class="block ${cls}"><h2>${title}</h2>${body}</section>`;
function crumbs() {
  const parts = [`<a href="#/">Trang chủ</a>`];
  const known = PAGES[route] || ASSIGNMENTS[route] || getQuiz(route);
  if (known) {
    const s = secOf(route);
    if (route !== "drill") parts.push(s >= 0 ? `<a href="#/s${s}">${esc(COURSE[s].title)}</a>` : `<a href="#/import">Quiz đã nhập</a>`);
    parts.push(view && view !== "intro" ? `<a href="#/${route}" data-act="intro">${esc(titleOf(route))}</a>` : esc(titleOf(route)));
    if (view === "sum") parts.push("Tóm tắt bài làm");
    if (view === "result") parts.push("Xem lại");
  } else if (route === "results") parts.push("Kết quả của tôi");
  else if (route === "import") parts.push("Nhập quiz từ Moodle");
  else parts.push("Nền tảng AI tạo sinh");
  $("#crumb").innerHTML = `<ol>${parts.map(p => `<li>${p}</li>`).join("")}</ol>`;
}
function quizBlock() {
  const inAttempt = (view === "attempt" || view === "sum") && S.cur[route];
  const list = inAttempt ? S.cur[route].items : view === "result" ? S.last[route].items : null;
  if (!list) return "";
  const btns = list.map((it, i) => {
    const s = inAttempt ? 0 : score(it);
    const cls = inAttempt ? (answered(it) ? "ans" : "") : s >= 1 ? "good" : s > 0 ? "part" : "wrong";
    const state = inAttempt ? (answered(it) ? "đã trả lời" : "chưa trả lời") : s >= 1 ? "đúng" : s > 0 ? "đúng một phần" : "sai";
    const here = view === "attempt" && S.cur[route].at === i;
    return `<button class="qn ${cls} ${it.flag ? "flagged" : ""}" data-act="${inAttempt ? "jump" : "torev"}" data-i="${i}" ${here ? 'aria-current="true"' : ""} aria-label="Câu hỏi ${i + 1}, ${state}${it.flag ? ", đã đặt cờ" : ""}">${i + 1}</button>`;
  }).join("");
  return block("Bảng câu hỏi", `<div class="qns">${btns}</div>${inAttempt ? `<button class="textlink" data-act="sum">Hoàn thành bài làm...</button>${S.cur[route].end ? `<p class="timeleft">Thời gian còn lại <time id="clock"></time></p>` : ""}` : `<button class="textlink" data-act="intro">Dừng xem lại</button>`}`);
}
function drawChrome() {
  const n = ORDER.filter(isDone).length, p = Math.round(100 * n / ORDER.length);
  $("#prog").innerHTML = `<span>Đã hoàn thành <b>${n}/${ORDER.length}</b> hoạt động</span><div class="bar" aria-hidden="true"><i style="width:${p}%"></i></div>`;
  const here = secOf(route);
  const link = id => `<li><a href="#/${id}" class="${isDone(id) ? "done" : ""}" ${route === id ? 'aria-current="page"' : ""}>${ico(id, 16)}<span>${esc(titleOf(id))}</span></a></li>`;
  const custom = Object.keys(S.custom);
  const tree = (title, items, open) => `<details ${open ? "open" : ""}><summary>${esc(title)}</summary><ul>${items.map(link).join("")}</ul></details>`;
  $("#side").innerHTML = quizBlock() +
    block("Điều hướng", `<a class="root" href="#/">Nền tảng AI tạo sinh</a>${COURSE.map((s, i) => tree(s.title, s.items, i === here)).join("")}${custom.length ? tree("Quiz đã nhập", custom, custom.includes(route)) : ""}`, "tree") +
    block("Khu vực quản lý", `<ul class="plain"><li><a href="#/drill">Luyện điểm yếu</a></li><li><a href="#/results">Kết quả theo mục tiêu thi</a></li><li><a href="#/import">Nhập quiz từ Moodle</a></li><li><button class="textlink" data-act="reset">Xóa toàn bộ tiến độ</button></li></ul>`);
  crumbs();
}
function show(html, focus = true) {
  main.innerHTML = (storageOk ? "" : `<div class="warn" role="alert">Trình duyệt không lưu được tiến độ, có thể do bộ nhớ đầy hoặc đang ở chế độ ẩn danh. Kết quả sẽ mất khi đóng trang.</div>`) + html;
  main.querySelectorAll("table").forEach(t => { const d = document.createElement("div"); d.className = "scroll"; t.replaceWith(d); d.append(t); });
  if (!focus) return;
  main.focus({ preventScroll: true });
  // khi chuyển câu hỏi, giữ câu hỏi trong tầm nhìn thay vì nhảy về đầu trang
  if (view === "attempt" || view === "sum") $("#crumb").scrollIntoView(); else scrollTo(0, 0);
}
function closeMenu() { $("#topmenu").classList.remove("open"); $(".menu").setAttribute("aria-expanded", "false"); }
function go() {
  clearInterval(timer);
  try { route = decodeURIComponent(location.hash.replace(/^#\/?/, "")); } catch { route = "?"; }
  view = ""; closeMenu();
  const known = PAGES[route] || ASSIGNMENTS[route] || getQuiz(route), sec = /^s(\d)$/.exec(route);
  document.title = (known ? titleOf(route) + " | " : route === "import" ? "Nhập quiz | " : route === "results" ? "Kết quả | " : "") + "Nền tảng AI tạo sinh";
  if (!route || (sec && COURSE[sec[1]])) { home(); if (sec) $("#sec" + sec[1]).scrollIntoView(); }
  else if (route === "import") importer();
  else if (route === "results") results();
  else if (route === "drill") S.cur.drill ? attempt("drill") : drill();
  else if (route.startsWith("find/")) find(route.slice(5));
  else if (PAGES[route]) page(route);
  else if (ASSIGNMENTS[route]) task(route);
  else if (known) S.cur[route] ? attempt(route) : intro(route);
  else show(`<h1>Không tìm thấy trang</h1><p>Mục này không có trong khóa học. <a href="#/">Về trang chủ</a></p>`);
  drawChrome();
}
// thanh chuyển hoạt động ở cuối trang
function actNav(id) {
  const i = ORDER.indexOf(id); if (i < 0) return "";
  const a = ORDER[i - 1], b = ORDER[i + 1];
  return `<nav class="actnav" aria-label="Chuyển hoạt động"><div>${a ? `<a href="#/${a}">◄ ${esc(titleOf(a))}</a>` : ""}</div>
  <select id="jumpto" aria-label="Chuyển tới"><option value="">Chuyển tới...</option>${COURSE.map(s => `<optgroup label="${esc(s.title)}">${s.items.filter(x => x !== id).map(x => `<option value="${x}">${esc(titleOf(x))}</option>`).join("")}</optgroup>`).join("")}</select>
  <div>${b ? `<a href="#/${b}">${esc(titleOf(b))} ►</a>` : ""}</div></nav>`;
}
const doneBtn = id => `<button class="mark ${S.done[id] ? "on" : ""}" data-act="done" data-id="${id}" aria-pressed="${!!S.done[id]}">${S.done[id] ? "✓ Đã xong" : "Đánh dấu đã xong"}</button>`;
function status(id) {
  if (kind(id) !== "quiz") return doneBtn(id);
  const b = best(id), z = getQuiz(id);
  return `<p class="opened"><b>Yêu cầu:</b> ${countQ(z)} câu, đạt từ ${z.pass}%${z.mins ? `, ${z.mins} phút` : ""}</p>` + (S.cur[id] ? `<span class="mark">Đang làm dở</span>` : b < 0 ? `<span class="mark">Chưa làm</span>` : `<span class="mark ${b >= z.pass ? "on" : ""}">${b >= z.pass ? "✓ Đã đạt, " : "Chưa đạt, "}cao nhất ${b}%</span>`);
}

/* ---------- Trang khóa học ---------- */
const BANNER = `<svg class="banner" viewBox="0 0 800 250" role="img" aria-label="Nền tảng AI tạo sinh: hiểu, viết prompt, kiểm chứng, sử dụng có trách nhiệm">
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#00333b"/><stop offset="1" stop-color="#007a86"/></linearGradient></defs><rect width="800" height="250" fill="url(#bg)"/>
<g stroke="#7fd3d8" stroke-opacity=".5" fill="none">${[[560, 60], [560, 125], [560, 190]].flatMap(a => [[640, 45], [640, 98], [640, 152], [640, 205]].map(b => `<path d="M${a}L${b}"/>`)).join("")}${[[640, 45], [640, 98], [640, 152], [640, 205]].flatMap(a => [[720, 90], [720, 160]].map(b => `<path d="M${a}L${b}"/>`)).join("")}</g>
<g fill="#ff6c38">${[[560, 60], [560, 125], [560, 190], [720, 90], [720, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join("")}</g><g fill="#fff">${[45, 98, 152, 205].map(y => `<circle cx="640" cy="${y}" r="9"/>`).join("")}</g>
<g fill="#fff" font-family="Open Sans,Segoe UI,sans-serif"><text x="36" y="66" font-size="17" fill="#8fe0e4">Khóa ôn tập 4 buổi</text><text x="36" y="116" font-size="42" font-weight="700">NỀN TẢNG</text><text x="36" y="164" font-size="42" font-weight="700" fill="#ff9a73">AI TẠO SINH</text><text x="36" y="206" font-size="17">Hiểu, viết prompt, kiểm chứng, dùng có trách nhiệm</text></g></svg>`;
function home() {
  const row = (id, i, sec) => {
    const test = /^[ak]/.test(id) && !/^[ak]/.test(sec.items[i - 1] || "") ? `<li class="sub">Bài kiểm tra:</li>` : "";
    return `${test}<li class="act ${kind(id) === "page" ? "" : "in"}"><a href="#/${id}">${ico(id)}<span>${esc(titleOf(id))}</span></a>${status(id)}</li>`;
  };
  show(`<h1 class="sr">Nền tảng AI tạo sinh</h1>${BANNER}${COURSE.map((s, i) => `<section class="sec" id="sec${i}">${i ? `<h2>${esc(s.title)}</h2>` : ""}
  ${s.intro ? `<div class="label"><p><b>${esc(s.heading)}</b></p><p>${esc(s.intro)}</p><ul>${s.points.map(([a, b]) => `<li>${esc(a)}: ${esc(b)}</li>`).join("")}</ul></div>` : ""}
  <ul class="acts">${s.items.map((id, k) => row(id, k, s)).join("")}</ul></section>`).join("")}`);
}
function results() {
  show(`<h1>Kết quả của tôi</h1><p>Bảng này tính theo lần trả lời gần nhất của mỗi câu, chia theo mục tiêu của kỳ thi.</p>${objectiveTable(BANK.filter(b => b.ref in S.stat).map(b => ({ obj: b.obj, s: S.stat[b.ref] })))}
  <p><a href="#/drill">Luyện những câu còn sai</a></p>
  <h2>Điểm từng quiz</h2><table><thead><tr><th>Quiz</th><th class="n">Số lần làm</th><th class="n">Cao nhất</th><th>Trạng thái</th></tr></thead><tbody>${[...ORDER.filter(i => kind(i) === "quiz"), ...Object.keys(S.custom)].map(id => { const b = best(id), ok = b >= getQuiz(id).pass; return `<tr><td><a href="#/${id}">${esc(titleOf(id))}</a></td><td class="n">${(S.hist[id] || []).length}</td><td class="n">${b < 0 ? "-" : b + "%"}</td><td class="${b < 0 ? "" : ok ? "pass" : "fail"}">${b < 0 ? "Chưa làm" : ok ? "Đạt" : "Chưa đạt"}</td></tr>`; }).join("")}</tbody></table>
  <p class="small">Tiến độ chỉ lưu trên trình duyệt này.</p>`);
}
function objectiveTable(res) {
  const m = {};
  for (const r of res) if (r.obj) { (m[r.obj] ||= [0, 0]); m[r.obj][0] += r.s; m[r.obj][1]++; }
  const keys = Object.keys(m).sort();
  if (!keys.length) return `<p>Làm quiz đầu tiên để xem bạn mạnh và yếu ở mục tiêu nào.</p>`;
  return `<table><thead><tr><th>Mục tiêu</th><th class="n">Số câu</th><th class="n">Tỉ lệ đúng</th></tr></thead><tbody>${keys.map(k => { const p = Math.round(100 * m[k][0] / m[k][1]); return `<tr><td>${k} ${esc(OBJECTIVES[k])}</td><td class="n">${m[k][1]}</td><td class="n ${p >= 90 ? "pass" : p < 70 ? "fail" : ""}">${p}%</td></tr>`; }).join("")}</tbody></table>`;
}
function drill() {
  view = "intro";
  const wrong = BANK.filter(b => S.stat[b.ref] < 1), seen = BANK.filter(b => b.ref in S.stat);
  const ok = seen.length - wrong.length;
  show(`<h1>Luyện điểm yếu</h1><table class="facts"><tbody>
  <tr><th>Đã làm</th><td>${seen.length}/${BANK.length} câu trong ngân hàng</td></tr>
  <tr><th>Đang đúng</th><td>${ok} câu${seen.length ? ` (${Math.round(100 * ok / seen.length)}%)` : ""}</td></tr>
  <tr><th>Cần ôn lại</th><td>${wrong.length} câu</td></tr></tbody></table>
  <p class="mid"><button class="btn go" data-act="drill" data-obj="wrong" ${wrong.length ? "" : "disabled"}>Ôn câu sai (tối đa 20)</button> <button class="btn" data-act="drill" data-obj="new" ${seen.length < BANK.length ? "" : "disabled"}>Làm câu mới (tối đa 20)</button></p>
  ${wrong.length ? "" : `<p class="small mid">${seen.length ? "Bạn không còn câu sai nào. Hãy làm câu mới." : "Câu trả lời sai ở bất kỳ quiz nào sẽ được gom về đây."}</p>`}
  <h2>Luyện theo mục tiêu thi</h2><table><thead><tr><th>Mục tiêu</th><th class="n">Đã làm</th><th class="n">Tỉ lệ đúng</th><th>Luyện</th></tr></thead><tbody>${Object.keys(OBJECTIVES).map(o => {
    const all = BANK.filter(b => b.obj === o), s = all.filter(b => b.ref in S.stat), p = s.length ? Math.round(100 * s.reduce((x, b) => x + S.stat[b.ref], 0) / s.length) : null;
    return `<tr><td>${o} ${esc(OBJECTIVES[o])}</td><td class="n">${s.length}/${all.length}</td><td class="n ${p === null ? "" : p >= 90 ? "pass" : p < 70 ? "fail" : ""}">${p === null ? "-" : p + "%"}</td><td><button class="textlink" data-act="drill" data-obj="${o}" aria-label="Luyện mục tiêu ${o}">Luyện</button></td></tr>`; }).join("")}</tbody></table>`);
}
function find(term) {
  // bỏ dấu để tìm được cả khi gõ không dấu
  const flat = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
  const t = flat(term.trim());
  const hits = t ? ORDER.filter(id => flat(titleOf(id) + " " + ((PAGES[id] || ASSIGNMENTS[id] || {}).body || getQuiz(id)?.sub || "").replace(/<[^>]+>/g, " ")).includes(t)) : [];
  show(`<h1>Kết quả tìm kiếm</h1><p>${hits.length ? `${hits.length} mục có “${esc(term)}”.` : `Không có mục nào chứa “${esc(term)}”. Hãy thử từ ngắn hơn.`}</p><ul class="acts">${hits.map(id => `<li class="act"><a href="#/${id}">${ico(id)}<span>${esc(titleOf(id))}</span></a></li>`).join("")}</ul>`);
}
const lmsLinks = list => `<div class="links"><b>Tài liệu gốc trên LMS</b> (cần đăng nhập và có quyền vào khóa học)<ul>${list.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul></div>`;
function page(id) {
  const p = PAGES[id];
  const meta = [p.mins && `<b>Thời lượng:</b> khoảng ${p.mins} phút`, p.obj && `<b>Mục tiêu thi:</b> ${p.obj.join(", ")}`].filter(Boolean).join("<br>");
  show(`<article class="prose"><h1>${esc(titleOf(id))}</h1>${meta ? `<p class="meta">${meta}</p>` : ""}${doneBtn(id)}${p.body}${lmsLinks(p.lms)}</article>${actNav(id)}`);
}
function task(id) {
  const a = ASSIGNMENTS[id], d = S.drafts[id] || { text: "", checks: [] };
  show(`<article class="prose"><h1>${esc(a.title)}</h1>${doneBtn(id)}${a.body}</article>
  <h2><label for="draft">Bài làm của bạn</label></h2>
  <textarea id="draft" data-id="${id}" aria-describedby="wc">${esc(d.text)}</textarea><p class="small msg" id="wc"></p>
  <h2>Tự đánh giá trước khi nộp</h2>
  ${a.rubric.map((r, i) => `<label class="check"><input type="checkbox" data-rubric="${i}" ${d.checks[i] ? "checked" : ""}><span>${esc(r)}</span></label>`).join("")}
  <p class="mid"><button class="btn go" data-act="download" data-id="${id}">Tải bài làm (.txt)</button></p>
  ${lmsLinks([["Nộp bài chính thức trên LMS", a.lms]])}
  <p class="small">Đề bài này được biên soạn mới. Hãy đọc yêu cầu chính thức trên LMS trước khi nộp.</p>${actNav(id)}`);
  words();
}
function words() { const t = $("#draft").value.trim(); $("#wc").textContent = `${t ? t.split(/\s+/).length : 0} từ. Bản nháp tự lưu trên trình duyệt này.`; }

/* ---------- Làm quiz ---------- */
function intro(id) {
  if (id === "drill") return drill();
  view = "intro";
  const z = getQuiz(id), h = S.hist[id] || [], b = best(id);
  show(`<h1>${esc(z.title)}</h1><p>${esc(z.sub || "")}</p>
  <div class="mid"><p>Số câu hỏi: ${countQ(z)}</p>${z.mins ? `<p>Thời gian làm bài: ${z.mins} phút</p>` : ""}<p>Cách chấm điểm: Lần cao nhất</p><p>Mức đạt: ${z.pass}%</p>${z.mins ? `<p class="small">Đồng hồ chạy ngay khi bắt đầu, kể cả khi bạn rời trang. Hết giờ, bài tự nộp.</p>` : ""}</div>
  ${h.length ? `<h2>Tóm tắt các lần làm bài trước của bạn</h2><table><thead><tr><th>Lần làm bài</th><th>Trạng thái</th><th class="n">Điểm / 100</th><th>Xem lại</th></tr></thead><tbody>${h.map((x, i) => `<tr><td>${i + 1}</td><td>Đã xong<br><span class="small">Đã nộp ${date(x.at)}</span></td><td class="n">${x.pct}</td><td>${i === h.length - 1 && S.last[id] ? `<button class="textlink" data-act="review" data-id="${id}">Xem lại</button>` : ""}</td></tr>`).join("")}</tbody></table><p class="mid big">Điểm cao nhất: <span class="${b >= z.pass ? "pass" : "fail"}">${b} / 100</span></p>` : ""}
  <p class="mid"><button class="btn go" data-act="start" data-id="${id}">${h.length ? "Thực hiện lại đề thi" : "Bắt đầu làm bài"}</button></p>
  ${S.custom[id] ? `<p class="mid"><button class="btn" data-act="delquiz" data-id="${id}">Xóa quiz này</button></p>` : ""}${actNav(id)}`);
}
function start(id) {
  const z = getQuiz(id);
  let refs;
  if (id === "mock") {
    // chia đều 4 lĩnh vực, câu dư rơi vào lĩnh vực ngẫu nhiên
    const extra = shuffle(["1", "2", "3", "4"]).slice(0, z.count % 4);
    refs = shuffle(["1", "2", "3", "4"].flatMap(d => shuffle(BANK.filter(b => b.obj[0] === d)).slice(0, Math.floor(z.count / 4) + extra.includes(d)))).map(b => b.ref);
  } else if (id === "drill") refs = shuffle(S.drill);
  else refs = shuffle(z.qs.map((_, i) => `${id}#${i}`));
  S.cur[id] = {
    at: 0, sum: false, from: Date.now(), end: z.mins ? Date.now() + z.mins * 60000 : null,
    items: refs.map(ref => { const q = getQ(ref), idx = (q.o || q.choices || []).map((_, i) => i); return { ref, ord: q.fixed ? idx : shuffle(idx), ans: q.t === "choice" || q.t === "match" ? [] : "", flag: false }; })
  };
  save(); go();
}
const need = q => q.exact ? q.o.filter(o => o.f > 0).length : 1;
function answered(it) {
  const q = getQ(it.ref); if (!q) return false;
  if (q.t === "choice") return it.ans.length >= need(q);
  if (q.t === "match") return q.pairs.every((_, i) => it.ans[i]);
  return it.ans.trim() !== "";
}
function score(it) {
  const q = getQ(it.ref); if (!q) return 0;
  if (q.t === "choice") {
    if (q.exact) return it.ans.length === need(q) && it.ans.every(i => q.o[i].f > 0) ? 1 : 0;
    return Math.min(1, Math.max(0, it.ans.reduce((s, i) => s + q.o[i].f, 0)));
  }
  if (q.t === "match") return q.pairs.filter((p, i) => it.ans[i] === p.r).length / q.pairs.length;
  if (q.t === "num") {
    const v = it.ans.trim() ? Number(it.ans.trim().replace(",", ".")) : NaN;
    return Math.max(0, ...q.a.filter(a => a.v === "*" || Math.abs(v - Number(a.v)) <= a.tol + 1e-9).map(a => a.f));
  }
  const norm = s => { s = s.trim().replace(/\s+/g, " ").normalize("NFC"); return q.cs ? s : s.toLowerCase(); };
  if (!it.ans.trim()) return 0;
  const hit = q.a.find(a => new RegExp("^" + norm(a.v).split("*").map(x => x.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join("[\\s\\S]*") + "$").test(norm(it.ans)));
  return hit ? Math.max(0, hit.f) : 0;
}
const FLAG = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 1v14" stroke="#555" stroke-width="1.500"/><path class="fl" d="M4 2h9l-2.500 3L13 8H4z" stroke="#c0392b"/></svg>';
const stem = (q, text, body) => `<div class="formu"><fieldset><legend class="qtext">${rich(q, text)}</legend>${body}</fieldset></div>`;
function attempt(id, focus = true) {
  const c = S.cur[id];
  if (c.items.some(it => !getQ(it.ref))) { delete S.cur[id]; save(); return intro(id); }
  if (c.end && Date.now() >= c.end) return finish(id);
  const n = c.items.length, h = `<h1>${esc(getQuiz(id).title)}</h1>`;
  view = c.sum ? "sum" : "attempt";
  if (c.sum) {
    show(h + `<h2>Tóm tắt bài làm</h2><table class="sum"><thead><tr><th>Câu hỏi</th><th>Trạng thái</th></tr></thead><tbody>${c.items.map((it, i) => `<tr><td><button class="textlink" data-act="jump" data-i="${i}">${i + 1}</button>${it.flag ? ` <span class="flagged">${FLAG}<span class="sr">đã đặt cờ</span></span>` : ""}</td><td class="${answered(it) ? "" : "fail"}">${answered(it) ? "Câu trả lời đã được lưu" : "Chưa trả lời"}</td></tr>`).join("")}</tbody></table>
    <p class="mid"><button class="btn" data-act="jump" data-i="${c.at}">Trở lại lần làm bài</button></p><p class="mid"><button class="btn go" data-act="finish">Nộp bài và kết thúc</button></p>`, focus);
  } else {
    const it = c.items[c.at], q = getQ(it.ref);
    show(h + `<div class="que"><div class="info"><h2>Câu hỏi <b>${c.at + 1}</b></h2><p id="qstate">${answered(it) ? "Đã trả lời" : "Chưa trả lời"}</p><p>Đạt điểm 1,00</p><button class="textlink flag ${it.flag ? "flagged" : ""}" data-act="flag" aria-pressed="${it.flag}">${FLAG} ${it.flag ? "Gỡ cờ" : "Đặt cờ"}</button></div>${stem(q, q.q, field(q, it))}</div>
    <div class="pager">${c.at ? `<button class="btn" data-act="jump" data-i="${c.at - 1}">Trang trước</button>` : ""}<button class="btn pri end" ${c.at < n - 1 ? `data-act="jump" data-i="${c.at + 1}"` : `data-act="sum"`}>${c.at < n - 1 ? "Trang tiếp" : "Hoàn thành bài làm..."}</button></div>`, focus);
  }
  drawChrome();
  clearInterval(timer);
  if (c.end) { tick(id); timer = setInterval(() => tick(id), 1000); }
}
function tick(id) {
  const c = S.cur[id], el = $("#clock"); if (!c || !el) return clearInterval(timer);
  const s = Math.max(0, Math.ceil((c.end - Date.now()) / 1000));
  el.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  el.classList.toggle("low", s <= 120);
  if (!s) finish(id);
}
const letter = i => String.fromCharCode(97 + i) + ". ";
function field(q, it) {
  const prompt = q.t === "choice" ? (q.exact && q.multi ? `Chọn ${need(q)}:` : q.multi ? "Chọn một hoặc nhiều hơn:" : "Chọn một:") : q.t === "match" ? "" : "Trả lời:";
  const p = prompt ? `<p class="ask">${prompt}</p>` : "";
  if (q.t === "choice") return p + it.ord.map((i, k) => `<label class="opt"><input type="${q.multi ? "checkbox" : "radio"}" name="a" value="${i}" ${it.ans.includes(i) ? "checked" : ""}><span class="lt">${q.fixed ? "" : letter(k)}</span><div>${rich(q, q.o[i].h)}</div></label>`).join("");
  if (q.t === "match") return q.pairs.map((x, i) => `<div class="pair"><div>${x.l}</div><select data-pair="${i}" aria-label="Ghép cho mục ${i + 1}"><option value="">Chọn...</option>${it.ord.map(k => `<option ${it.ans[i] === q.choices[k] ? "selected" : ""} value="${esc(q.choices[k])}">${esc(q.choices[k])}</option>`).join("")}</select></div>`).join("");
  return p + `<input type="text" id="txt" aria-label="Câu trả lời" autocomplete="off" ${q.t === "num" ? 'inputmode="decimal"' : ""} value="${esc(it.ans)}">`;
}
function finish(id) {
  clearInterval(timer);
  const c = S.cur[id], total = c.items.reduce((s, it) => s + score(it), 0);
  // làm tròn xuống để 89,9% không bị tính thành đạt 90%
  const pct = Math.floor(100 * total / c.items.length + 1e-6), at = Date.now();
  (S.hist[id] ||= []).push({ at, pct });
  S.last[id] = { items: c.items, pct, total, at, from: c.from };
  log(c.items);
  delete S.cur[id]; save(); result(id);
}
function result(id) {
  view = "result";
  const z = getQuiz(id), l = S.last[id], n = l.items.length, ok = l.pct >= z.pass;
  const secs = l.from ? Math.round((l.at - l.from) / 1000) : 0;
  const items = l.items.filter(it => getQ(it.ref));
  show(`<h1>${esc(z.title)}</h1><table class="facts"><tbody>
  ${l.from ? `<tr><th>Bắt đầu vào lúc</th><td>${date(l.from)}</td></tr>` : ""}<tr><th>Trạng thái</th><td>Đã xong</td></tr>${l.at ? `<tr><th>Kết thúc lúc</th><td>${date(l.at)}</td></tr>` : ""}
  ${l.from ? `<tr><th>Thời gian thực hiện</th><td>${Math.floor(secs / 60)} phút ${secs % 60} giây</td></tr>` : ""}
  <tr><th>Điểm</th><td>${num(l.total)}/${num(n)}</td></tr><tr><th>Điểm quy đổi</th><td><b class="score ${ok ? "pass" : "fail"}">${l.pct}%</b> (${ok ? "đạt" : "chưa đạt, cần " + z.pass + "%"})</td></tr></tbody></table>
  ${items.map((it, i) => review(it, i)).join("")}
  ${items.some(i => getQ(i.ref).obj) ? `<h2>Kết quả theo mục tiêu thi</h2>${objectiveTable(items.map(it => ({ obj: getQ(it.ref).obj, s: score(it) })))}` : ""}
  <div class="pager"><button class="btn" data-act="start" data-id="${id}">Thực hiện lại đề thi</button><button class="btn pri end" data-act="intro">Dừng xem lại</button></div>${actNav(id)}`);
  drawChrome();
}
const YES = '<svg class="tick" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M2 8l4 5 8-10" fill="none" stroke="#2f8a3b" stroke-width="2.600"/></svg>', NO = '<svg class="tick" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="#c0392b" stroke-width="2.600"/></svg>';
function review(it, i) {
  const q = getQ(it.ref), s = score(it), done = answered(it);
  let body, right;
  if (q.t === "choice") {
    body = it.ord.map((k, j) => { const o = q.o[k], mine = it.ans.includes(k);
      return `<div class="opt ${mine ? (o.f > 0 ? "r" : "w") : ""}"><input type="${q.multi ? "checkbox" : "radio"}" disabled ${mine ? "checked" : ""} aria-label="${mine ? "Bạn đã chọn" : "Không chọn"}"><span class="lt">${q.fixed ? "" : letter(j)}</span><div>${rich(q, o.h)} ${mine ? (o.f > 0 ? YES : NO) + `<span class="sr">${o.f > 0 ? "đúng" : "sai"}</span>` : ""}${mine && o.e ? `<div class="small">${o.e}</div>` : ""}</div></div>`; }).join("");
    right = q.o.filter(o => o.f > 0).map(o => rich(q, o.h)).join(q.html ? " " : "; ");
  } else if (q.t === "match") {
    body = q.pairs.map((p, k) => `<div class="opt ${it.ans[k] === p.r ? "r" : "w"}"><div>${p.l} → ${esc(it.ans[k] || "chưa chọn")} ${it.ans[k] === p.r ? YES : NO}</div></div>`).join("");
    right = q.pairs.map(p => `${p.l} → ${esc(p.r)}`).join("; ");
  } else { body = `<div class="opt ${s >= 1 ? "r" : "w"}"><div>Trả lời: ${esc(it.ans || "chưa trả lời")} ${s >= 1 ? YES : NO}</div></div>`; right = esc(q.a.filter(a => a.f >= 1).map(a => a.v).join(" hoặc ")); }
  const state = !done ? (it.ans.length ? "Trả lời chưa đủ" : "Không trả lời") : s >= 1 ? "Đúng" : s > 0 ? "Đúng một phần" : "Sai";
  return `<div class="que" id="rev${i}" tabindex="-1"><div class="info"><h2>Câu hỏi <b>${i + 1}</b></h2><p class="${s >= 1 ? "pass" : "fail"}">${state}</p><p>Đạt điểm ${num(s)} trên 1,00</p>${q.obj ? `<p>Mục tiêu ${q.obj}</p>` : ""}</div><div class="content">${stem(q, q.q, body)}
  <div class="outcome">${q.e ? `<div>${q.html ? q.e : esc(q.e)}</div>` : ""}<div class="rightans">${q.multi ? "Các câu trả lời đúng là" : "Câu trả lời đúng là"}: ${right}</div></div></div></div>`;
}

/* ---------- Nhập Moodle XML ---------- */
let pending = null;
function importer() {
  pending = null;
  show(`<article class="prose"><h1>Nhập quiz từ Moodle</h1><p>Dùng tệp Moodle XML mà bạn có quyền sử dụng. Tệp được đọc ngay trên máy, không gửi đi đâu.</p>
  <h2>Cách xuất tệp trên LMS</h2><ol><li>Vào khóa học bằng tài khoản có quyền quản lý ngân hàng câu hỏi.</li><li>Mở Ngân hàng câu hỏi, chọn Xuất.</li><li>Chọn định dạng Moodle XML và danh mục cần lấy.</li></ol></article>
  <section class="panel"><p><label for="xml"><strong>Tệp Moodle XML</strong></label></p><input type="file" id="xml" accept=".xml,text/xml,application/xml"><div id="imp" aria-live="polite" class="msg"></div></section>
  <p class="small">Hỗ trợ câu nhiều lựa chọn, đúng/sai, trả lời ngắn, số và ghép cặp. Ảnh nhúng trong tệp được giữ lại.</p>`);
}
async function readXml(file) {
  const out = $("#imp"); pending = null;
  try {
    const { qs, skipped } = parseMoodleXml(await file.text());
    const sk = Object.entries(skipped).map(([t, n]) => `${esc(t)} (${n})`).join(", ");
    if (!qs.length) { out.innerHTML = `<p class="fail">Không có câu hỏi nào dùng được trong tệp này.${sk ? ` Loại chưa hỗ trợ: ${sk}.` : ""}</p>`; return; }
    pending = qs;
    out.innerHTML = `<p>Đọc được ${qs.length} câu.${sk ? ` Bỏ qua loại chưa hỗ trợ: ${sk}.` : ""}</p>
    <p><label for="qn">Tên quiz</label><input type="text" id="qn" value="${esc(file.name.replace(/\.xml$/i, ""))}"></p>
    <p><label for="qp">Mức đạt (%)</label><input type="text" inputmode="numeric" id="qp" value="70"></p>
    <button class="btn pri" data-act="addquiz">Thêm quiz</button><p id="imperr" class="fail"></p>`;
  } catch (e) { out.innerHTML = `<p class="fail">${esc(e.message)}</p>`; }
}

/* ---------- Sự kiện ---------- */
const armed = (b, text) => { if (b.dataset.armed) return true; b.dataset.armed = 1; const old = b.textContent; b.textContent = text; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = old; } }, 5000); return false; };
const ACTS = {
  skip: (b, e) => { e.preventDefault(); main.focus(); },
  menu: b => b.setAttribute("aria-expanded", $("#topmenu").classList.toggle("open")),
  done: b => { const id = b.dataset.id; S.done[id] ? delete S.done[id] : S.done[id] = 1; save(); b.outerHTML = doneBtn(id); main.querySelector(`[data-act="done"][data-id="${id}"]`).focus(); drawChrome(); },
  start: b => { if (route !== b.dataset.id) location.hash = "#/" + b.dataset.id; start(b.dataset.id); },
  review: b => result(b.dataset.id),
  intro: (b, e) => { e.preventDefault(); go(); },
  jump: b => { const c = S.cur[route]; c.at = +b.dataset.i; c.sum = false; save(); attempt(route); },
  sum: () => { S.cur[route].sum = true; save(); attempt(route); },
  flag: () => { const c = S.cur[route], it = c.items[c.at]; it.flag = !it.flag; save(); attempt(route, false); main.querySelector('[data-act="flag"]').focus(); },
  finish: () => finish(route),
  drill: b => {
    const o = b.dataset.obj, pool = BANK.filter(x => o === "wrong" ? S.stat[x.ref] < 1 : o === "new" ? !(x.ref in S.stat) : x.obj === o);
    S.drill = shuffle(pool).slice(0, o.includes(".") ? pool.length : 20).map(x => x.ref);
    start("drill");
  },
  torev: b => { const el = $("#rev" + b.dataset.i); el.scrollIntoView(); el.focus({ preventScroll: true }); },
  download: b => { const id = b.dataset.id, a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + ASSIGNMENTS[id].title + "\r\n\r\n" + $("#draft").value.replace(/\n/g, "\r\n")], { type: "text/plain" })); a.download = id + ".txt"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); },
  reset: b => { if (!armed(b, "Bấm lần nữa để xóa, không thể khôi phục")) return; const custom = S.custom; S = { ...blank(), custom }; save(); go(); },
  delquiz: b => { if (!armed(b, "Bấm lần nữa để xóa quiz")) return; const id = b.dataset.id; for (const k of ["custom", "hist", "last", "cur"]) delete S[k][id]; save(); location.hash = "#/import"; },
  addquiz: () => {
    const title = $("#qn").value.trim(), pass = Number($("#qp").value), err = $("#imperr");
    if (!title) return err.textContent = "Hãy nhập tên quiz.";
    if (!(pass >= 1 && pass <= 100)) return err.textContent = "Mức đạt phải từ 1 đến 100.";
    const id = "c" + Date.now(); S.custom[id] = { title, sub: "Quiz nhập từ Moodle", pass, qs: pending };
    if (!save()) { delete S.custom[id]; save(); return err.textContent = "Tệp quá lớn để lưu trên trình duyệt. Hãy xuất từng danh mục nhỏ hơn."; }
    location.hash = "#/" + id;
  }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (b && !b.disabled) ACTS[b.dataset.act](b, e); });
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "draft" || t.dataset.rubric) {
    const id = $("#draft").dataset.id;
    S.drafts[id] = { text: $("#draft").value, checks: [...document.querySelectorAll("[data-rubric]")].map(c => c.checked) };
    save(); words(); return;
  }
  const c = S.cur[route]; if (!c || c.sum) return;
  const it = c.items[c.at], q = getQ(it.ref);
  if (t.name === "a") {
    let v = [...document.querySelectorAll('input[name="a"]:checked')].map(x => +x.value);
    // câu yêu cầu đúng số lượng: bỏ lựa chọn cũ nhất khi chọn quá số
    if (q.multi && q.exact && v.length > need(q)) { v = [...it.ans.slice(1), +t.value]; document.querySelectorAll('input[name="a"]').forEach(x => x.checked = v.includes(+x.value)); }
    else if (q.multi) v = [...it.ans.filter(x => v.includes(x)), ...v.filter(x => !it.ans.includes(x))];
    it.ans = v;
  } else if (t.dataset.pair) it.ans[+t.dataset.pair] = t.value;
  else if (t.id === "txt") it.ans = t.value;
  else return;
  save();
  const ok = answered(it);
  $("#qstate").textContent = ok ? "Đã trả lời" : "Chưa trả lời";
  const b = document.querySelector(`.qn[data-i="${c.at}"]`);
  b.classList.toggle("ans", ok); b.setAttribute("aria-label", `Câu hỏi ${c.at + 1}, ${ok ? "đã" : "chưa"} trả lời${it.flag ? ", đã đặt cờ" : ""}`);
});
document.addEventListener("change", e => { if (e.target.id === "xml" && e.target.files[0]) readXml(e.target.files[0]); if (e.target.id === "jumpto" && e.target.value) location.hash = "#/" + e.target.value; });
document.addEventListener("submit", e => { if (e.target.id !== "search") return; e.preventDefault(); const t = e.target.querySelector("input").value.trim(); if (t) location.hash = "#/find/" + encodeURIComponent(t); });
history.scrollRestoration = "manual";
// người học cũ chưa có thống kê từng câu: dựng lại từ lần làm gần nhất
if (!Object.keys(S.stat).length) Object.values(S.last).forEach(l => log(l.items));
addEventListener("hashchange", go);
go();
