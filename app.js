/*  منطق الأب — مفيش أي محتوى هنا. كل البيانات في data.js  */
(function () {
  const D = window.COC_DATA;
  const SPRITE_COLS = 6, SPRITE_ROWS = 9;
  const FAV_KEY = "coc_favs_v1";

  const state = {
    cat: "all",
    th: "all",
    q: "",
    tab: "bases",
    favs: loadFavs()
  };

  function loadFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); }
    catch (e) { return []; }
  }
  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(state.favs)); } catch (e) {}
  }
  function isFav(id) { return state.favs.indexOf(id) !== -1; }
  function toggleFav(id) {
    const i = state.favs.indexOf(id);
    if (i === -1) state.favs.push(id); else state.favs.splice(i, 1);
    saveFavs();
  }


  /* يعزل الكلمات اللاتينية والأرقام جوه النص العربي عشان الاتجاه ميتقلبش */
  function rich(text) {
    return String(text).replace(/[A-Za-z][A-Za-z0-9._+\-×'’]*(?: [A-Za-z0-9._+\-×'’]+)*/g,
      (m) => '\u2066' + m + '\u2069');
  }

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  };

  /* ---------- chips ---------- */
  function catName(id) {
    const c = D.categories.find((x) => x.id === id);
    return c ? c.name : id;
  }

  function renderCatChips() {
    const box = $("catChips");
    box.innerHTML = "";
    const all = el("button", "chip" + (state.cat === "all" ? " on" : ""), "الكل");
    all.onclick = () => { state.cat = "all"; state.th = "all"; renderAll(); };
    box.appendChild(all);
    D.categories.forEach((c) => {
      const b = el("button", "chip" + (state.cat === c.id ? " on" : ""), c.name);
      b.onclick = () => { state.cat = c.id; state.th = "all"; renderAll(); };
      box.appendChild(b);
    });
  }

  function thListForCurrentCat() {
    const pool = D.bases.filter((b) => state.cat === "all" || b.cat === state.cat);
    const order = (t) => {
      const m = /^([A-Z]+)(\d+)$/.exec(t);
      return m ? [m[1], parseInt(m[2], 10)] : [t, 0];
    };
    return [...new Set(pool.map((b) => b.th))].sort((a, b) => {
      const A = order(a), B = order(b);
      if (A[0] !== B[0]) return A[0] === "TH" ? -1 : 1;
      return B[1] - A[1];
    });
  }

  function renderThChips() {
    const box = $("thChips");
    box.innerHTML = "";
    const list = thListForCurrentCat();
    const all = el("button", "chip" + (state.th === "all" ? " on" : ""), "كل المستويات");
    all.onclick = () => { state.th = "all"; renderAll(); };
    box.appendChild(all);
    list.forEach((t) => {
      const b = el("button", "chip" + (state.th === t ? " on" : ""), t);
      b.onclick = () => { state.th = t; renderAll(); };
      box.appendChild(b);
    });
  }

  /* ---------- cards ---------- */
  function matches(b) {
    if (state.cat !== "all" && b.cat !== state.cat) return false;
    if (state.th !== "all" && b.th !== state.th) return false;
    if (state.q) {
      const q = state.q.toLowerCase();
      const hay = (b.name + " " + b.desc + " " + b.creator + " " + b.th + " " + catName(b.cat)).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  }

  function card(b) {
    const c = el("article", "card");

    const thumb = el("div", "thumb");
    const col = b.sprite % SPRITE_COLS, row = Math.floor(b.sprite / SPRITE_COLS);
    thumb.style.backgroundImage = "url('sprite.jpg')";
    thumb.style.backgroundSize = (SPRITE_COLS * 100) + "% " + (SPRITE_ROWS * 100) + "%";
    thumb.style.backgroundPosition =
      (col / (SPRITE_COLS - 1) * 100) + "% " + (row / (SPRITE_ROWS - 1) * 100) + "%";

    const badge = el("span", "th-badge", b.th);
    const HEART = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1Z"/></svg>';
    const fav = el("button", "fav" + (isFav(b.id) ? " on" : ""));
    fav.innerHTML = HEART;
    fav.setAttribute("aria-label", "المفضلة");
    fav.onclick = (e) => {
      e.stopPropagation();
      toggleFav(b.id);
      fav.className = "fav" + (isFav(b.id) ? " on" : "");
      if (state.tab === "favs") renderFavs();
    };
    thumb.appendChild(badge);
    thumb.appendChild(fav);

    const body = el("div", "body");
    body.appendChild(el("h3", "name", b.name));
    body.appendChild(el("p", "desc", rich(b.desc)));

    const meta = el("p", "meta");
    meta.appendChild(el("span", null, catName(b.cat)));
    meta.appendChild(el("span", null, "بواسطة " + b.creator));
    if (b.copies) meta.appendChild(el("span", null, b.copies + " نسخة"));
    body.appendChild(meta);

    const copy = el("a", "copy", "نسخ القاعدة في اللعبة");
    copy.href = b.link;
    copy.rel = "noopener";
    copy.onclick = () => {
      try { navigator.clipboard && navigator.clipboard.writeText(b.link); } catch (e) {}
    };
    body.appendChild(copy);

    c.appendChild(thumb);
    c.appendChild(body);
    return c;
  }

  function renderBases() {
    const grid = $("grid");
    grid.innerHTML = "";
    const list = D.bases.filter(matches);
    list.forEach((b) => grid.appendChild(card(b)));
    $("emptyBases").hidden = list.length > 0;
    $("countBases").textContent = list.length + " قاعدة" +
      (state.cat === "all" ? "" : " في " + catName(state.cat)) +
      (state.th === "all" ? "" : " — " + state.th);
  }

  function renderFavs() {
    const grid = $("favGrid");
    grid.innerHTML = "";
    const list = D.bases.filter((b) => isFav(b.id));
    list.forEach((b) => grid.appendChild(card(b)));
    $("emptyFavs").hidden = list.length > 0;
    $("countFavs").textContent = list.length + " قاعدة في المفضلة (محفوظة على جهازك)";
  }

  /* ---------- strategies ---------- */
  function renderStrats() {
    const box = $("strats");
    box.innerHTML = "";
    const byTh = {};
    D.strategies.forEach((s) => { (byTh[s.th] = byTh[s.th] || []).push(s); });
    const order = (t) => parseInt(t.replace(/\D/g, ""), 10) || 0;
    const ths = Object.keys(byTh).sort((a, b) => order(b) - order(a));

    ths.forEach((th) => {
      const g = el("section", "sgroup");
      g.appendChild(el("h2", null, "استراتيجيات " + th));
      byTh[th].forEach((s) => {
        const d = el("details", "strat");
        const sum = el("summary");
        sum.appendChild(el("span", "stitle", s.title));
        sum.appendChild(el("span", "style", s.style));
        d.appendChild(sum);

        const inner = el("div", "inner");
        const addBlock = (title, items) => {
          if (!items || !items.length) return;
          const b = el("div", "block");
          b.appendChild(el("h3", null, title));
          const tags = el("div", "tags");
          items.forEach((t) => { const tg = el("span", "tag", t); tg.dir = "ltr"; tags.appendChild(tg); });
          b.appendChild(tags);
          inner.appendChild(b);
        };
        addBlock("القوات", s.troops);
        addBlock("التعاويذ", s.spells);

        if (s.cc) {
          const b = el("div", "block");
          b.appendChild(el("h3", null, "قلعة الكلان"));
          b.appendChild(el("p", "desc", "\u2068" + s.cc + "\u2069"));
          inner.appendChild(b);
        }
        if (s.heroes) {
          const b = el("div", "block");
          b.appendChild(el("h3", null, "الهيروز والمعدات والحيوانات"));
          b.appendChild(el("p", "desc", rich(s.heroes)));
          inner.appendChild(b);
        }
        if (s.steps && s.steps.length) {
          const b = el("div", "block");
          b.appendChild(el("h3", null, "ترتيب الهجوم"));
          const ol = el("ol", "steps");
          s.steps.forEach((st) => ol.appendChild(el("li", null, rich(st))));
          b.appendChild(ol);
          inner.appendChild(b);
        }
        const src = el("p", "src");
        src.appendChild(document.createTextNode("المصدر: "));
        if (s.sourceUrl) {
          const a = el("a", null, s.source);
          a.href = s.sourceUrl;
          a.target = "_blank";
          a.rel = "noopener";
          src.appendChild(a);
        } else {
          src.appendChild(document.createTextNode(s.source || "—"));
        }
        inner.appendChild(src);
        d.appendChild(inner);
        g.appendChild(d);
      });
      box.appendChild(g);
    });
    $("countStrats").textContent = D.strategies.length + " استراتيجية لـ" + ths.length + " تاون هول";
  }

  /* ---------- tabs ---------- */
  function showTab(tab) {
    state.tab = tab;
    $("view-bases").hidden = tab !== "bases";
    $("view-strats").hidden = tab !== "strats";
    $("view-favs").hidden = tab !== "favs";
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === tab);
    });
    if (tab === "favs") renderFavs();
    window.scrollTo({ top: 0 });
  }

  function renderAll() {
    renderCatChips();
    renderThChips();
    renderBases();
  }

  /* ---------- init ---------- */
  $("updated").textContent = D.updated;
  $("q").addEventListener("input", (e) => {
    state.q = e.target.value.trim();
    renderBases();
  });
  document.querySelectorAll(".tab").forEach((t) => {
    t.addEventListener("click", () => showTab(t.dataset.tab));
  });

  renderAll();
  renderStrats();
  renderFavs();
  showTab("bases");
})();
