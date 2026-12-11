// Đọc tệp Moodle XML và chuyển thành câu hỏi dùng được trên website.
// Hỗ trợ: multichoice, truefalse, shortanswer, numerical, matching. Loại khác được liệt kê để người dùng biết.

// Chỉ giữ các thẻ trình bày an toàn; bỏ script, sự kiện và liên kết ngoài http(s).
function cleanHtml(html) {
  const ok = new Set("P BR B STRONG I EM U S SUB SUP UL OL LI TABLE THEAD TBODY TR TH TD CODE PRE SPAN DIV IMG A H3 H4 H5 BLOCKQUOTE".split(" "));
  const drop = new Set("SCRIPT STYLE IFRAME OBJECT EMBED SVG MATH TEMPLATE NOSCRIPT FORM LINK META".split(" "));
  const doc = new DOMParser().parseFromString(html, "text/html");
  const walk = node => {
    for (const el of [...node.children]) {
      const tag = el.tagName.toUpperCase();
      if (drop.has(tag)) { el.remove(); continue; }
      walk(el);
      if (!ok.has(tag)) { el.replaceWith(...el.childNodes); continue; }
      const src = el.getAttribute("src") || "", href = el.getAttribute("href") || "", alt = el.getAttribute("alt") || "";
      const span = [el.getAttribute("colspan"), el.getAttribute("rowspan")];
      for (const a of [...el.attributes]) el.removeAttribute(a.name);
      if (tag === "IMG") {
        if (/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(src)) { el.setAttribute("src", src); el.setAttribute("alt", alt); }
        else el.replaceWith(alt ? `[Ảnh: ${alt}]` : "[Thiếu ảnh]");
      }
      if (tag === "A" && /^https?:\/\//i.test(href)) { el.setAttribute("href", href); el.setAttribute("rel", "noopener noreferrer"); el.setAttribute("target", "_blank"); }
      if (/^\d+$/.test(span[0] || "")) el.setAttribute("colspan", span[0]);
      if (/^\d+$/.test(span[1] || "")) el.setAttribute("rowspan", span[1]);
    }
  };
  walk(doc.body);
  return doc.body.innerHTML.trim();
}

function parseMoodleXml(text) {
  const doc = new DOMParser().parseFromString(text, "application/xml");
  if (doc.querySelector("parsererror")) throw new Error("Tệp không phải XML hợp lệ. Hãy xuất lại từ ngân hàng câu hỏi với định dạng Moodle XML.");
  if (!doc.documentElement || doc.documentElement.tagName !== "quiz") throw new Error("Tệp XML này không có phần <quiz> của Moodle.");
  const kid = (el, name) => [...el.children].find(c => c.tagName === name);
  const kids = (el, name) => [...el.children].filter(c => c.tagName === name);
  const raw = (el, name) => { const k = el && kid(el, name); return k ? k.textContent : ""; };
  const rich = el => {
    if (!el) return "";
    let s = raw(el, "text");
    const f = el.getAttribute("format");
    if (f === "plain_text" || f === "moodle_auto_format") s = s.replace(/\n/g, "<br>");
    for (const file of kids(el, "file")) {
      const name = file.getAttribute("name") || "";
      const ext = (name.split(".").pop() || "").toLowerCase().replace("jpg", "jpeg");
      const url = `data:image/${ext};base64,${file.textContent.replace(/\s/g, "")}`;
      for (const n of [encodeURIComponent(name), name]) s = s.split("@@PLUGINFILE@@/" + n).join(url);
    }
    return cleanHtml(s);
  };
  const qs = [], skipped = {};
  for (const el of kids(doc.documentElement, "question")) {
    const type = el.getAttribute("type");
    if (type === "category") continue;
    const base = { html: true, q: rich(kid(el, "questiontext")), e: rich(kid(el, "generalfeedback")) };
    const answers = kids(el, "answer");
    const frac = a => Number(a.getAttribute("fraction")) / 100;
    let item = null;
    if (type === "multichoice") {
      const o = answers.map(a => ({ h: rich(a), f: frac(a), e: rich(kid(a, "feedback")) }));
      const multi = !/^(true|1)$/.test(raw(el, "single") || kid(el, "single")?.textContent || "true");
      if (o.length) item = { ...base, t: "choice", o, multi, fixed: /^(false|0)$/.test(kid(el, "shuffleanswers")?.textContent || "") };
    } else if (type === "truefalse") {
      const o = answers.map(a => ({ h: /true/i.test(raw(a, "text")) ? "Đúng" : "Sai", f: frac(a), e: rich(kid(a, "feedback")) }));
      if (o.length) item = { ...base, t: "choice", o, multi: false, fixed: true };
    } else if (type === "shortanswer") {
      item = { ...base, t: "text", cs: kid(el, "usecase")?.textContent === "1", a: answers.map(a => ({ v: raw(a, "text"), f: frac(a) })) };
    } else if (type === "numerical") {
      item = { ...base, t: "num", a: answers.map(a => ({ v: raw(a, "text"), tol: Number(kid(a, "tolerance")?.textContent || 0), f: frac(a) })) };
    } else if (type === "matching") {
      const subs = kids(el, "subquestion").map(s => ({ l: rich(s), r: raw(kid(s, "answer"), "text").trim() }));
      const pairs = subs.filter(s => s.l);
      if (pairs.length) item = { ...base, t: "match", pairs, choices: [...new Set(subs.map(s => s.r).filter(Boolean))] };
    }
    if (item && item.q) qs.push(item); else skipped[type] = (skipped[type] || 0) + 1;
  }
  return { qs, skipped };
}
