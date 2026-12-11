"use strict";
const KEY = "genai-lms-v1";
const $ = s => document.querySelector(s);
const main = $("#main");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MOCK = { title: "Thi mô phỏng", sub: "40 câu từ cả 4 lĩnh vực", pass: 90, mins: 50, count: 40 };

/* ---------- Lưu trữ trên trình duyệt ---------- */
const blank = () => ({ done: {}, hist: {}, last: {}, cur: {}, drafts: {}, custom: {} });
let S = blank(), storageOk = true;
try { S = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { storageOk = false; }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; } catch { storageOk = false; }
  return storageOk;
}

/* ---------- Tra cứu nội dung ---------- */
const getQuiz = id => id === "mock" ? MOCK : (QUIZZES[id] || S.custom[id]);
const getQ = ref => { const [id, i] = ref.split("#"); return getQuiz(id)?.qs?.[i]; };
const kind = id => PAGES[id] ? "page" : ASSIGNMENTS[id] ? "task" : "quiz";
const titleOf = id => (PAGES[id] || ASSIGNMENTS[id] || getQuiz(id)).title;
const best = id => Math.max(-1, ...(S.hist[id] || []).map(h => h.pct));
const isDone = id => kind(id) === "quiz" ? best(id) >= getQuiz(id).pass : !!S.done[id];
const ORDER = COURSE.flatMap(s => s.items);
const rich = (q, s) => q.html ? s : esc(s);
const pctOf = ids => Math.round(100 * ids.filter(isDone).length / ids.length);
const bar = p => `<div class="bar" aria-hidden="true"><i style="width:${p}%"></i></div>`;
const date = t => new Date(t).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });

/* ---------- Khung trang ---------- */
let route = "", timer = null;
function drawChrome() {
  const n = ORDER.filter(isDone).length;
  $("#prog").innerHTML = `<span>Đã xong ${n}/${ORDER.length}</span>${bar(pctOf(ORDER))}`;
  const link = id => `<li><a href="#/${id}" class="${kind(id) === "quiz" ? "quiz" : ""} ${isDone(id) ? "done" : ""}" ${route === id ? 'aria-current="page"' : ""}>${esc(titleOf(id))}${isDone(id) ? '<span class="skip">, đã hoàn thành</span>' : ""}</a></li>`;
  const custom = Object.keys(S.custom);
  $("#side").innerHTML = COURSE.map(s => `<h2>${esc(s.title)}</h2><ul>${s.items.map(link).join("")}</ul>`).join("") +
    (custom.length ? `<h2>Quiz đã nhập</h2><ul>${custom.map(link).join("")}</ul>` : "") +
    `<h2>Công cụ</h2><ul><li><a href="#/import" ${route === "import" ? 'aria-current="page"' : ""}>Nhập quiz từ Moodle</a></li></ul>`;
}
function show(html, focus = true) {
  main.innerHTML = (storageOk ? "" : `<div class="warn" role="alert">Trình duyệt không lưu được tiến độ, có thể do bộ nhớ đầy hoặc đang ở chế độ ẩn danh. Kết quả sẽ mất khi đóng trang.</div>`) + html;
  main.querySelectorAll("table").forEach(t => { const d = document.createElement("div"); d.className = "scroll"; t.replaceWith(d); d.append(t); });
  if (focus) { main.focus({ preventScroll: true }); scrollTo(0, 0); }
}
function go() {
  clearInterval(timer);
  route = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  $("#side").classList.remove("open"); $(".menu").setAttribute("aria-expanded", "false");
  const known = PAGES[route] || ASSIGNMENTS[route] || getQuiz(route);
  document.title = (known ? known.title + " | " : route === "import" ? "Nhập quiz | " : "") + "Nền tảng AI tạo sinh";
  if (!route) home();
  else if (route === "import") importer();
  else if (PAGES[route]) page(route);
  else if (ASSIGNMENTS[route]) task(route);
  else if (known) S.cur[route] ? attempt(route) : intro(route);
  else show(`<h1>Không tìm thấy trang</h1><p>Mục này không có trong khóa học. <a href="#/">Về trang đầu</a></p>`);
  drawChrome();
}
const nextLink = id => { const n = ORDER[ORDER.indexOf(id) + 1]; return ORDER.includes(id) && n ? `<a class="btn end" href="#/${n}">Tiếp theo: ${esc(titleOf(n))}</a>` : ""; };

function home() {
  const next = ORDER.find(id => !isDone(id));
  show(`<h1>Nền tảng AI tạo sinh</h1>
  <p class="lead">Bốn buổi học, 14 quiz và một bài thi mô phỏng, bám theo mục tiêu của kỳ thi Generative AI Foundations.</p>
  <div class="row">${next ? `<a class="btn pri" href="#/${next}">${next === ORDER[0] ? "Bắt đầu" : "Học tiếp"}: ${esc(titleOf(next))}</a>` : "<strong>Bạn đã hoàn thành toàn bộ khóa học.</strong>"}</div>
  <section class="panel">${COURSE.map(s => { const p = pctOf(s.items), t = s.items.find(i => !isDone(i)) || s.items[0];
    return `<div class="sess"><strong>${esc(s.title)}</strong>${bar(p)}<a href="#/${t}" aria-label="Mở ${esc(s.title)}">${p === 100 ? "Xem lại" : "Mở"}</a></div>`; }).join("")}</section>
  <h2>Kết quả theo mục tiêu thi</h2>${objectiveTable(allResults())}
  <p class="small">Tiến độ chỉ lưu trên trình duyệt này. Điểm ở đây không chuyển vào LMS.</p>
  <button class="btn bad" data-act="reset">Xóa toàn bộ tiến độ</button>`);
}
const allResults = () => Object.values(S.last).flatMap(l => l.items.map(it => ({ obj: getQ(it.ref)?.obj, s: score(it) })));
function objectiveTable(res) {
  const m = {};
  for (const r of res) if (r.obj) { (m[r.obj] ||= [0, 0]); m[r.obj][0] += r.s; m[r.obj][1]++; }
  const keys = Object.keys(m).sort();
  if (!keys.length) return `<p>Làm quiz đầu tiên để xem bạn mạnh và yếu ở mục tiêu nào.</p>`;
  return `<table><thead><tr><th>Mục tiêu</th><th class="n">Số câu</th><th class="n">Tỉ lệ đúng</th></tr></thead><tbody>${keys.map(k => { const p = Math.round(100 * m[k][0] / m[k][1]); return `<tr><td>${k} ${esc(OBJECTIVES[k])}</td><td class="n">${m[k][1]}</td><td class="n ${p >= 90 ? "pass" : p < 70 ? "fail" : ""}">${p}%</td></tr>`; }).join("")}</tbody></table>`;
}
const lmsLinks = list => `<div class="links"><strong>Tài liệu gốc trên LMS</strong><ul>${list.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul><p class="small">Cần đăng nhập LMS và có quyền vào khóa học.</p></div>`;
const doneBtn = id => `<button class="btn ${S.done[id] ? "" : "pri"}" data-act="done" data-id="${id}">${S.done[id] ? "Bỏ đánh dấu hoàn thành" : "Đánh dấu đã xong"}</button>`;

function page(id) {
  const p = PAGES[id];
  const meta = [p.mins && `Khoảng ${p.mins} phút đọc`, p.obj && `Mục tiêu thi: ${p.obj.join(", ")}`].filter(Boolean).join(". ");
  show(`<article class="prose"><h1>${esc(p.title)}</h1>${meta ? `<p class="meta">${meta}</p>` : ""}${p.body}${lmsLinks(p.lms)}</article><div class="row">${doneBtn(id)}${nextLink(id)}</div>`);
}
function task(id) {
  const a = ASSIGNMENTS[id], d = S.drafts[id] || { text: "", checks: [] };
  show(`<article class="prose"><h1>${esc(a.title)}</h1>${a.body}</article>
  <h2><label for="draft">Bài làm của bạn</label></h2>
  <textarea id="draft" data-id="${id}" aria-describedby="wc">${esc(d.text)}</textarea><p class="small msg" id="wc"></p>
  <h2>Tự đánh giá trước khi nộp</h2>
  ${a.rubric.map((r, i) => `<label class="check"><input type="checkbox" data-rubric="${i}" ${d.checks[i] ? "checked" : ""}><span>${esc(r)}</span></label>`).join("")}
  <div class="row"><button class="btn" data-act="download" data-id="${id}">Tải bài làm (.txt)</button>${doneBtn(id)}${nextLink(id)}</div>
  ${lmsLinks([["Nộp bài chính thức trên LMS", a.lms]])}
  <p class="small">Đề bài này được biên soạn mới. Hãy đọc yêu cầu chính thức trên LMS trước khi nộp.</p>`);
  words();
}
function words() { const t = $("#draft").value.trim(); $("#wc").textContent = `${t ? t.split(/\s+/).length : 0} từ. Bản nháp tự lưu trên trình duyệt này.`; }

/* ---------- Làm quiz ---------- */
function intro(id) {
  const z = getQuiz(id), h = S.hist[id] || [], b = best(id);
  show(`<h1>${esc(z.title)}</h1><p class="lead">${esc(z.sub || "")}</p>
  <section class="panel"><dl class="facts">
    <div><dt>Số câu</dt><dd>${z.count || z.qs.length}</dd></div>
    <div><dt>Thời gian</dt><dd>${z.mins ? z.mins + " phút" : "Không giới hạn"}</dd></div>
    <div><dt>Mức đạt</dt><dd>${z.pass}%</dd></div>
    <div><dt>Điểm cao nhất</dt><dd class="${b >= z.pass ? "pass" : ""}">${b < 0 ? "Chưa làm" : b + "%"}</dd></div></dl>
    <p>Bạn có thể làm lại nhiều lần, hệ thống giữ điểm cao nhất. ${z.mins ? "Đồng hồ chạy ngay khi bắt đầu, kể cả khi bạn rời trang. Hết giờ, bài tự nộp." : "Bài đang làm dở được lưu lại nếu bạn rời trang."}</p>
    <button class="btn pri" data-act="start" data-id="${id}">${h.length ? "Làm lại" : "Bắt đầu làm bài"}</button>
    ${S.last[id] ? `<button class="btn" data-act="review" data-id="${id}">Xem lại lần gần nhất</button>` : ""}</section>
  ${h.length ? `<h2>Các lần làm bài</h2><table><thead><tr><th>Lần</th><th>Thời điểm nộp</th><th class="n">Điểm</th></tr></thead><tbody>${h.map((x, i) => `<tr><td>${i + 1}</td><td>${date(x.at)}</td><td class="n">${x.pct}%</td></tr>`).reverse().join("")}</tbody></table>` : ""}
  <div class="row">${S.custom[id] ? `<button class="btn bad" data-act="delquiz" data-id="${id}">Xóa quiz này</button>` : ""}${nextLink(id)}</div>`);
}
function start(id) {
  const z = getQuiz(id);
  let refs;
  if (id === "mock") {
    const bank = Object.entries(QUIZZES).flatMap(([k, v]) => v.qs.map((q, i) => ({ ref: `${k}#${i}`, d: q.obj[0] })));
    refs = shuffle(["1", "2", "3", "4"].flatMap(d => shuffle(bank.filter(b => b.d === d)).slice(0, z.count / 4))).map(b => b.ref);
  } else refs = shuffle(z.qs.map((_, i) => `${id}#${i}`));
  S.cur[id] = {
    at: 0, sum: false, end: z.mins ? Date.now() + z.mins * 60000 : null,
    items: refs.map(ref => { const q = getQ(ref), idx = (q.o || q.choices || []).map((_, i) => i); return { ref, ord: q.fixed ? idx : shuffle(idx), ans: q.t === "choice" || q.t === "match" ? [] : "", flag: false }; })
  };
  save(); go();
}
const need = q => q.exact ? q.o.filter(o => o.f > 0).length : 1;
function answered(it) {
  const q = getQ(it.ref);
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
function attempt(id, focus = true) {
  const c = S.cur[id];
  if (c.items.some(it => !getQ(it.ref))) { delete S.cur[id]; save(); return intro(id); }
  if (c.end && Date.now() >= c.end) return finish(id);
  const n = c.items.length, ans = c.items.filter(answered).length;
  const top = `<div class="exam-top"><span>${c.sum ? "Tổng kết bài làm" : `Câu ${c.at + 1} / ${n}`}</span>${c.end ? `<time id="clock"></time>` : `<span>Đã trả lời ${ans}</span>`}</div>${bar(100 * ans / n)}`;
  const h = `<h1>${esc(getQuiz(id).title)}</h1>`;
  if (c.sum) {
    show(h + `<section class="exam sum">${top}<div class="exam-body"><p>${ans} câu đã trả lời, ${n - ans} câu chưa trả lời, ${c.items.filter(i => i.flag).length} câu cần xem lại. Chọn một câu để quay lại.</p>
    <table><thead><tr><th>Câu</th><th>Nội dung</th><th>Trạng thái</th></tr></thead><tbody>${c.items.map((it, i) => { const t = getQ(it.ref), d = document.createElement("div"); if (t.html) d.innerHTML = t.q; else d.textContent = t.q; const s = d.textContent.trim();
      return `<tr><td>${i + 1}</td><td><button data-act="jump" data-i="${i}">${esc(s.length > 70 ? s.slice(0, 70) + "…" : s || "Câu hỏi có hình")}</button></td><td>${answered(it) ? "Đã trả lời" : '<span class="todo">Chưa trả lời</span>'}${it.flag ? ', <span class="flag">xem lại</span>' : ""}</td></tr>`; }).join("")}</tbody></table></div>
    <div class="exam-nav"><div class="end"><button class="btn" data-act="jump" data-i="${c.at}">Quay lại câu ${c.at + 1}</button><button class="btn pri" data-act="finish">Nộp bài</button></div></div></section>`, focus);
  } else {
    const it = c.items[c.at], q = getQ(it.ref);
    show(h + `<section class="exam">${top}<div class="exam-body"><fieldset><legend class="q">${rich(q, q.q)}</legend>${field(q, it)}</fieldset></div>
    <div class="exam-nav"><button class="link" data-act="sum">Đến tổng kết</button><button class="link" data-act="flag" aria-pressed="${it.flag}">${it.flag ? "Đã đánh dấu xem lại" : "Đánh dấu xem lại"}</button>
    <div class="end"><button class="btn" data-act="jump" data-i="${c.at - 1}" ${c.at ? "" : "disabled"}>Câu trước</button>${c.at < n - 1 ? `<button class="btn pri" data-act="jump" data-i="${c.at + 1}">Câu sau</button>` : `<button class="btn pri" data-act="sum">Tổng kết</button>`}</div></div></section>`, focus);
  }
  clearInterval(timer);
  if (c.end) { tick(id); timer = setInterval(() => tick(id), 1000); }
}
function tick(id) {
  const c = S.cur[id], el = $("#clock"); if (!c || !el) return clearInterval(timer);
  const s = Math.max(0, Math.ceil((c.end - Date.now()) / 1000));
  el.textContent = `Còn lại ${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  el.classList.toggle("low", s <= 120);
  if (!s) finish(id);
}
function field(q, it) {
  if (q.t === "choice") return (q.multi && !q.exact ? `<p class="small">Có thể chọn nhiều đáp án.</p>` : "") + it.ord.map(i =>
    `<label class="opt"><input type="${q.multi ? "checkbox" : "radio"}" name="a" value="${i}" ${it.ans.includes(i) ? "checked" : ""}><div>${rich(q, q.o[i].h)}</div></label>`).join("");
  if (q.t === "match") return q.pairs.map((p, i) => `<div class="pair"><div>${p.l}</div><select data-pair="${i}" aria-label="Ghép cho mục ${i + 1}"><option value="">Chọn</option>${it.ord.map(k => `<option ${it.ans[i] === q.choices[k] ? "selected" : ""} value="${esc(q.choices[k])}">${esc(q.choices[k])}</option>`).join("")}</select></div>`).join("");
  return `<input type="text" id="txt" aria-label="Câu trả lời" autocomplete="off" ${q.t === "num" ? 'inputmode="decimal"' : ""} value="${esc(it.ans)}">`;
}
function finish(id) {
  clearInterval(timer);
  const c = S.cur[id], total = c.items.reduce((s, it) => s + score(it), 0);
  // làm tròn xuống để 89,9% không bị tính thành đạt 90%
  const pct = Math.floor(100 * total / c.items.length + 1e-6);
  (S.hist[id] ||= []).push({ at: Date.now(), pct });
  S.last[id] = { items: c.items, pct, total };
  delete S.cur[id]; save(); result(id); drawChrome();
}
function result(id) {
  const z = getQuiz(id), l = S.last[id], items = l.items.filter(it => getQ(it.ref)), ok = l.pct >= z.pass;
  const pts = Number(l.total.toFixed(2)).toLocaleString("vi-VN");
  show(`<h1>Kết quả: ${esc(z.title)}</h1>
  <section class="panel"><p class="score ${ok ? "pass" : "fail"}">${l.pct}%</p><p>${pts} / ${l.items.length} điểm. ${ok ? `Bạn đã đạt mức ${z.pass}%.` : `Cần ${z.pass}% để đạt. Hãy xem giải thích bên dưới rồi làm lại.`}</p>
  <button class="btn ${ok ? "" : "pri"}" data-act="start" data-id="${id}">Làm lại</button></section>
  ${items.some(i => getQ(i.ref).obj) ? `<h2>Theo mục tiêu thi</h2>${objectiveTable(items.map(it => ({ obj: getQ(it.ref).obj, s: score(it) })))}` : ""}
  <h2>Xem lại từng câu</h2>${items.map((it, i) => review(it, i)).join("")}
  <div class="row"><a class="btn" href="#/${id}" data-act="intro" data-id="${id}">Về trang quiz</a>${nextLink(id)}</div>`);
}
function review(it, i) {
  const q = getQ(it.ref), s = score(it);
  let body;
  if (q.t === "choice") body = `<ul>${it.ord.map(k => { const o = q.o[k], mine = it.ans.includes(k), r = o.f > 0;
    return `<li class="${r ? "r" : mine ? "w" : ""}">${rich(q, o.h)}${r || mine ? ` <span class="tag">(${[mine && "Bạn chọn", r ? "Đáp án đúng" : "Chưa đúng"].filter(Boolean).join(". ")})</span>` : ""}${mine && o.e ? `<div class="small">${o.e}</div>` : ""}</li>`; }).join("")}</ul>`;
  else if (q.t === "match") body = `<ul>${q.pairs.map((p, k) => `<li class="${it.ans[k] === p.r ? "r" : "w"}">${p.l}<div>Bạn chọn: ${esc(it.ans[k] || "chưa chọn")}. Đáp án: ${esc(p.r)}</div></li>`).join("")}</ul>`;
  else body = `<ul><li class="${s >= 1 ? "r" : "w"}">Bạn trả lời: ${esc(it.ans || "chưa trả lời")}</li><li>Đáp án: ${esc(q.a.filter(a => a.f >= 1).map(a => a.v).join(" hoặc "))}</li></ul>`;
  return `<section class="rev"><p class="tag ${s >= 1 ? "pass" : "fail"}">Câu ${i + 1}: ${s >= 1 ? "Đúng" : s > 0 ? `Đúng một phần (${Math.round(s * 100)}%)` : "Sai"}${q.obj ? `. Mục tiêu ${q.obj}` : ""}</p><div class="q">${rich(q, q.q)}</div>${body}${q.e ? `<div class="prose">${q.html ? q.e : `<p>${esc(q.e)}</p>`}</div>` : ""}</section>`;
}

/* ---------- Nhập Moodle XML ---------- */
let pending = null;
function importer() {
  pending = null;
  show(`<article class="prose"><h1>Nhập quiz từ Moodle</h1><p class="lead">Dùng tệp Moodle XML mà bạn có quyền sử dụng. Tệp được đọc ngay trên máy, không gửi đi đâu.</p>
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
  menu: b => b.setAttribute("aria-expanded", $("#side").classList.toggle("open")),
  done: b => { const id = b.dataset.id; S.done[id] ? delete S.done[id] : S.done[id] = 1; save(); b.outerHTML = doneBtn(id); main.querySelector('[data-act="done"]').focus(); drawChrome(); },
  start: b => { if (route !== b.dataset.id) location.hash = "#/" + b.dataset.id; start(b.dataset.id); },
  review: b => result(b.dataset.id),
  intro: (b, e) => { e.preventDefault(); go(); },
  jump: b => { const c = S.cur[route]; c.at = +b.dataset.i; c.sum = false; save(); attempt(route); },
  sum: () => { S.cur[route].sum = true; save(); attempt(route); },
  flag: () => { const c = S.cur[route], it = c.items[c.at]; it.flag = !it.flag; save(); attempt(route, false); main.querySelector('[data-act="flag"]').focus(); },
  finish: () => finish(route),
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
  const n = c.items.filter(answered).length;
  main.querySelector(".exam .bar i").style.width = 100 * n / c.items.length + "%";
  if (!c.end) main.querySelector(".exam-top span:last-child").textContent = `Đã trả lời ${n}`;
});
document.addEventListener("change", e => { if (e.target.id === "xml" && e.target.files[0]) readXml(e.target.files[0]); });
addEventListener("hashchange", go);
go();
