/*  App logic. No content here: every base and strategy lives in data.js  */
(function () {
  const D = window.COC_DATA;
  const COLS = (D.sprite && D.sprite.cols) || 6;
  const ROWS = (D.sprite && D.sprite.rows) || 9;
  const FAV_KEY = "coc_favs_v1";
  const LANG_KEY = "coc_lang_v1";

  const STR = {
    en: {
      title: "Clash Layouts",
      sub: "Base layouts + attack plans",
      search: "Search by base name or creator…",
      all: "All",
      allLevels: "All levels",
      allTags: "All styles",
      bases: "Bases",
      strats: "Attack plans",
      favs: "Favorites",
      empty: "Nothing matches this filter. Try another category or clear the search.",
      emptyFavs: "No favorites yet. Tap the heart on any base.",
      copyBase: "Copy base in game",
      copyArmy: "Copy army in game",
      troops: "Troops",
      spells: "Spells",
      cc: "Clan Castle",
      heroes: "Heroes, equipment & pets",
      order: "Attack order",
      source: "Source",
      by: "by",
      copies: "copies",
      baseCount: (n) => n + (n === 1 ? " base" : " bases"),
      inCat: (c) => " in " + c,
      atLevel: (t) => " · " + t,
      favCount: (n) => n + " saved on this device",
      stratCount: (n, t) => n + " plans across " + t + " Town Halls",
      stratGroup: (t) => t + " attack plans",
      updated: "Data last updated",
      foot1: "Images and layouts from Clashly. Strategy sources are linked under each plan.",
      foot2: "This material is unofficial and is not endorsed by Supercell. For more information see Supercell's Fan Content Policy: www.supercell.com/fan-content-policy",
      langBtn: "العربية"
    },
    ar: {
      title: "خطط كلاش",
      sub: "قواعد جاهزة + استراتيجيات هجوم",
      search: "ابحث باسم القاعدة أو صاحب التصميم…",
      all: "الكل",
      allLevels: "كل المستويات",
      allTags: "كل الأنواع",
      bases: "الخطط",
      strats: "الاستراتيجيات",
      favs: "المفضلة",
      empty: "مفيش نتايج بالفلتر ده. جرّب قسم تاني أو امسح البحث.",
      emptyFavs: "لسه مفيش قواعد في المفضلة. دوس على القلب في أي كارت.",
      copyBase: "نسخ القاعدة في اللعبة",
      copyArmy: "نسخ الجيش في اللعبة",
      troops: "القوات",
      spells: "التعاويذ",
      cc: "قلعة الكلان",
      heroes: "الهيروز والمعدات والحيوانات",
      order: "ترتيب الهجوم",
      source: "المصدر",
      by: "بواسطة",
      copies: "نسخة",
      baseCount: (n) => n + " قاعدة",
      inCat: (c) => " في " + c,
      atLevel: (t) => " — " + t,
      favCount: (n) => n + " قاعدة في المفضلة (محفوظة على جهازك)",
      stratCount: (n, t) => n + " استراتيجية لـ" + t + " تاون هول",
      stratGroup: (t) => "استراتيجيات " + t,
      updated: "آخر تحديث للبيانات",
      foot1: "الصور والتخطيطات من موقع Clashly، ومصادر الاستراتيجيات مكتوبة تحت كل استراتيجية.",
      foot2: "This material is unofficial and is not endorsed by Supercell. For more information see Supercell's Fan Content Policy: www.supercell.com/fan-content-policy",
      langBtn: "English"
    }
  };

  const state = {
    cat: "all",
    th: "all",
    tag: "all",
    q: "",
    tab: "bases",
    lang: loadLang(),
    favs: loadFavs()
  };

  function loadLang() {
    try { return localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en"; }
    catch (e) { return "en"; }
  }
  function saveLang() { try { localStorage.setItem(LANG_KEY, state.lang); } catch (e) {} }
  function loadFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveFavs() { try { localStorage.setItem(FAV_KEY, JSON.stringify(state.favs)); } catch (e) {} }
  function isFav(id) { return state.favs.indexOf(id) !== -1; }
  function toggleFav(id) {
    const i = state.favs.indexOf(id);
    if (i === -1) state.favs.push(id); else state.favs.splice(i, 1);
    saveFavs();
  }

  const T = () => STR[state.lang];
  const isAr = () => state.lang === "ar";

  /* wraps latin words and digits in an isolate so mixed Arabic text keeps its direction */
  function rich(text) {
    if (!isAr()) return String(text);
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

  function catName(id) {
    const c = D.categories.find((x) => x.id === id);
    return c ? c[state.lang] : id;
  }
  function tagName(id) {
    const t = D.tags.find((x) => x.id === id);
    return t ? t[state.lang] : id;
  }

  /* ---------- chips ---------- */
  function chip(label, on, fn) {
    const b = el("button", "chip" + (on ? " on" : ""), label);
    b.onclick = fn;
    return b;
  }

  function renderCatChips() {
    const box = $("catChips");
    box.innerHTML = "";
    box.appendChild(chip(T().all, state.cat === "all", () => { state.cat = "all"; state.th = "all"; renderAll(); }));
    D.categories.forEach((c) => {
      box.appendChild(chip(c[state.lang], state.cat === c.id, () => { state.cat = c.id; state.th = "all"; renderAll(); }));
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
    box.appendChild(chip(T().allLevels, state.th === "all", () => { state.th = "all"; renderAll(); }));
    thListForCurrentCat().forEach((t) => {
      box.appendChild(chip(t, state.th === t, () => { state.th = t; renderAll(); }));
    });
  }

  function renderTagChips() {
    const box = $("tagChips");
    box.innerHTML = "";
    box.appendChild(chip(T().allTags, state.tag === "all", () => { state.tag = "all"; renderAll(); }));
    D.tags.forEach((t) => {
      box.appendChild(chip(t[state.lang], state.tag === t.id, () => { state.tag = t.id; renderAll(); }));
    });
  }

  /* ---------- cards ---------- */
  function matches(b) {
    if (state.cat !== "all" && b.cat !== state.cat) return false;
    if (state.th !== "all" && b.th !== state.th) return false;
    if (state.tag !== "all" && (b.tags || []).indexOf(state.tag) === -1) return false;
    if (state.q) {
      const q = state.q.toLowerCase();
      const L = b[state.lang] || {};
      const hay = (L.name + " " + L.desc + " " + (L.beats || "") + " " + b.creator + " " + b.th + " " +
        catName(b.cat) + " " + (b.tags || []).map(tagName).join(" ")).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  }

  function card(b) {
    const L = b[state.lang] || b.en;
    const c = el("article", "card");
    c.tabIndex = 0;
    c.setAttribute("role", "button");

    const thumb = el("div", "thumb");
    const col = b.sprite % COLS, row = Math.floor(b.sprite / COLS);
    thumb.style.backgroundImage = "url('sprite.jpg')";
    thumb.style.backgroundSize = (COLS * 100) + "% " + (ROWS * 100) + "%";
    thumb.style.backgroundPosition =
      (col / (COLS - 1) * 100) + "% " + (row / (ROWS - 1) * 100) + "%";

    const HEART = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1Z"/></svg>';
    const fav = el("button", "fav" + (isFav(b.id) ? " on" : ""));
    fav.innerHTML = HEART;
    fav.setAttribute("aria-label", "favorite");
    fav.onclick = (e) => {
      e.stopPropagation();
      toggleFav(b.id);
      fav.className = "fav" + (isFav(b.id) ? " on" : "");
      if (state.tab === "favs") renderFavs();
    };
    thumb.appendChild(el("span", "th-badge", b.th));
    thumb.appendChild(fav);

    const body = el("div", "body");
    body.appendChild(el("h3", "name", L.name));
    body.appendChild(el("p", "meta oneline", catName(b.cat) + " · " + T().by + " " + b.creator));

    c.appendChild(thumb);
    c.appendChild(body);
    c.onclick = () => openBase(b);
    c.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBase(b); } };
    return c;
  }

  function spriteStyle(node, index) {
    const col = index % COLS, row = Math.floor(index / COLS);
    node.style.backgroundImage = "url('sprite.jpg')";
    node.style.backgroundSize = (COLS * 100) + "% " + (ROWS * 100) + "%";
    node.style.backgroundPosition =
      (col / (COLS - 1) * 100) + "% " + (row / (ROWS - 1) * 100) + "%";
  }

  function renderBases() {
    const grid = $("grid");
    grid.innerHTML = "";
    const list = D.bases.filter(matches);
    list.forEach((b) => grid.appendChild(card(b)));
    $("emptyBases").hidden = list.length > 0;
    $("countBases").textContent = T().baseCount(list.length) +
      (state.cat === "all" ? "" : T().inCat(catName(state.cat))) +
      (state.th === "all" ? "" : T().atLevel(state.th));
  }

  function renderFavs() {
    const grid = $("favGrid");
    grid.innerHTML = "";
    const list = D.bases.filter((b) => isFav(b.id));
    list.forEach((b) => grid.appendChild(card(b)));
    $("emptyFavs").hidden = list.length > 0;
    $("countFavs").textContent = T().favCount(list.length);
  }

  /* ---------- strategies ---------- */
  function stratCard(s) {
    const L = s[state.lang] || s.en;
    const c = el("article", "scard");
    c.tabIndex = 0;
    c.setAttribute("role", "button");
    const head = el("div", "shead");
    head.appendChild(el("h3", "stitle", s.title));
    head.appendChild(el("span", "style", L.style));
    c.appendChild(head);
    c.appendChild(el("p", "sline", s.troops.slice(0, 3).join(", ") + (s.troops.length > 3 ? "…" : "")));
    c.onclick = () => openStrat(s);
    c.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStrat(s); } };
    return c;
  }

  function renderStrats() {
    const box = $("strats");
    box.innerHTML = "";
    const byTh = {};
    D.strategies.forEach((s) => { (byTh[s.th] = byTh[s.th] || []).push(s); });
    const order = (t) => parseInt(t.replace(/\D/g, ""), 10) || 0;
    const ths = Object.keys(byTh).sort((a, b) => order(b) - order(a));

    ths.forEach((th) => {
      const g = el("section", "sgroup");
      g.appendChild(el("h2", null, T().stratGroup(th)));
      byTh[th].forEach((s) => g.appendChild(stratCard(s)));
      box.appendChild(g);
    });
    $("countStrats").textContent = T().stratCount(D.strategies.length, ths.length);
  }

  /* ---------- detail sheet ---------- */
  function sheetNode() {
    let sh = $("sheet");
    if (!sh) {
      sh = el("div", "sheet");
      sh.id = "sheet";
      sh.innerHTML = '<div class="sheet-backdrop"></div><div class="sheet-panel" role="dialog" aria-modal="true">' +
        '<button class="sheet-close" aria-label="close">×</button><div class="sheet-body"></div></div>';
      document.body.appendChild(sh);
      sh.querySelector(".sheet-backdrop").onclick = closeSheet;
      sh.querySelector(".sheet-close").onclick = closeSheet;
    }
    return sh;
  }

  function openSheet(build) {
    const sh = sheetNode();
    const body = sh.querySelector(".sheet-body");
    body.innerHTML = "";
    build(body);
    sh.classList.add("open");
    document.body.classList.add("locked");
    sh.querySelector(".sheet-panel").scrollTop = 0;
  }

  function closeSheet() {
    const sh = $("sheet");
    if (!sh) return;
    sh.classList.remove("open");
    document.body.classList.remove("locked");
  }

  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

  function zoomable(b) {
    const wrap = el("div", "zoomer");
    const img = el("img", "zoomimg");
    img.alt = (b[state.lang] || b.en).name;
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.style.backgroundImage = "url('sprite.jpg')";
    img.style.backgroundSize = (COLS * 100) + "% " + (ROWS * 100) + "%";
    const col = b.sprite % COLS, row = Math.floor(b.sprite / COLS);
    img.style.backgroundPosition = (col / (COLS - 1) * 100) + "% " + (row / (ROWS - 1) * 100) + "%";
    img.src = b.img || "";
    wrap.appendChild(img);
    wrap.appendChild(el("span", "zoomhint", isAr() ? "دوس للتكبير · اسحب للتحريك" : "Tap to zoom · drag to pan"));

    let scale = 1, tx = 0, ty = 0, startDist = 0, startScale = 1, dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;

    const apply = () => {
      img.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + scale + ")";
      wrap.classList.toggle("is-zoomed", scale > 1.02);
    };
    const clamp = () => {
      const r = wrap.getBoundingClientRect();
      const maxX = (r.width * (scale - 1)) / 2, maxY = (r.height * (scale - 1)) / 2;
      tx = Math.max(-maxX, Math.min(maxX, tx));
      ty = Math.max(-maxY, Math.min(maxY, ty));
    };
    const setScale = (v, cx, cy) => {
      const r = wrap.getBoundingClientRect();
      const next = Math.max(1, Math.min(4, v));
      if (cx != null) {
        const px = cx - r.left - r.width / 2, py = cy - r.top - r.height / 2;
        tx = tx - px * (next / scale - 1);
        ty = ty - py * (next / scale - 1);
      }
      scale = next;
      if (scale <= 1.02) { scale = 1; tx = 0; ty = 0; }
      clamp();
      apply();
    };

    wrap.addEventListener("click", (e) => {
      if (wrap.dataset.moved === "1") { wrap.dataset.moved = "0"; return; }
      if (scale > 1.02) setScale(1); else setScale(2.2, e.clientX, e.clientY);
    });
    wrap.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        startDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        startScale = scale;
      } else if (e.touches.length === 1 && scale > 1.02) {
        dragging = true; sx = e.touches[0].clientX; sy = e.touches[0].clientY; ox = tx; oy = ty;
      }
    }, { passive: true });
    wrap.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && startDist) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        setScale(startScale * (d / startDist), cx, cy);
        wrap.dataset.moved = "1";
        if (e.cancelable) e.preventDefault();
      } else if (dragging && e.touches.length === 1) {
        tx = ox + (e.touches[0].clientX - sx);
        ty = oy + (e.touches[0].clientY - sy);
        clamp(); apply();
        wrap.dataset.moved = "1";
        if (e.cancelable) e.preventDefault();
      }
    }, { passive: false });
    wrap.addEventListener("touchend", () => { dragging = false; startDist = 0; });
    return wrap;
  }

  function openBase(b) {
    const L = b[state.lang] || b.en;
    openSheet((body) => {
      body.appendChild(zoomable(b));

      const head = el("div", "dhead");
      const h = el("h2", "dtitle", L.name);
      head.appendChild(h);
      const HEART = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1Z"/></svg>';
      const fav = el("button", "fav big" + (isFav(b.id) ? " on" : ""));
      fav.innerHTML = HEART;
      fav.setAttribute("aria-label", "favorite");
      fav.onclick = () => {
        toggleFav(b.id);
        fav.className = "fav big" + (isFav(b.id) ? " on" : "");
        renderBases();
        if (state.tab === "favs") renderFavs();
      };
      head.appendChild(fav);
      body.appendChild(head);

      const meta = el("p", "meta");
      meta.appendChild(el("span", "th-pill", b.th));
      meta.appendChild(el("span", null, catName(b.cat)));
      meta.appendChild(el("span", null, T().by + " " + b.creator));
      if (b.copies) meta.appendChild(el("span", null, b.copies + " " + T().copies));
      body.appendChild(meta);

      if ((b.tags || []).length) {
        const tags = el("p", "tagrow");
        b.tags.forEach((t) => tags.appendChild(el("span", "minitag", tagName(t))));
        body.appendChild(tags);
      }

      body.appendChild(el("p", "ddesc", rich(L.desc)));

      if (L.beats) body.appendChild(el("p", "beats", rich(L.beats)));

      const copy = el("a", "copy", T().copyBase);
      copy.href = b.link;
      copy.rel = "noopener";
      copy.onclick = () => {
        try { navigator.clipboard && navigator.clipboard.writeText(b.link); } catch (e) {}
      };
      body.appendChild(copy);
    });
  }

  function openStrat(s) {
    const L = s[state.lang] || s.en;
    openSheet((body) => {
      const head = el("div", "dhead");
      head.appendChild(el("h2", "dtitle", s.title));
      body.appendChild(head);

      const meta = el("p", "meta");
      meta.appendChild(el("span", "th-pill", s.th));
      meta.appendChild(el("span", null, L.style));
      body.appendChild(meta);

      const addTags = (title, items) => {
        if (!items || !items.length) return;
        const b = el("div", "block");
        b.appendChild(el("h3", null, title));
        const tags = el("div", "tags");
        items.forEach((t) => { const tg = el("span", "tag", t); tg.dir = "ltr"; tags.appendChild(tg); });
        b.appendChild(tags);
        body.appendChild(b);
      };
      addTags(T().troops, s.troops);
      addTags(T().spells, s.spells);

      if (L.cc) {
        const b = el("div", "block");
        b.appendChild(el("h3", null, T().cc));
        b.appendChild(el("p", "desc", isAr() ? ("\u2068" + L.cc + "\u2069") : L.cc));
        body.appendChild(b);
      }
      if (L.heroes) {
        const b = el("div", "block");
        b.appendChild(el("h3", null, T().heroes));
        b.appendChild(el("p", "desc", rich(L.heroes)));
        body.appendChild(b);
      }
      if (L.steps && L.steps.length) {
        const b = el("div", "block");
        b.appendChild(el("h3", null, T().order));
        const ol = el("ol", "steps");
        L.steps.forEach((st) => ol.appendChild(el("li", null, rich(st))));
        b.appendChild(ol);
        body.appendChild(b);
      }
      if (s.armyLink) {
        const a = el("a", "copy", T().copyArmy);
        a.href = s.armyLink;
        a.rel = "noopener";
        a.onclick = () => {
          try { navigator.clipboard && navigator.clipboard.writeText(s.armyLink); } catch (e) {}
        };
        body.appendChild(a);
      }
      const src = el("p", "src");
      src.appendChild(document.createTextNode(T().source + ": "));
      if (s.sourceUrl) {
        const a = el("a", null, s.source);
        a.href = s.sourceUrl;
        a.target = "_blank";
        a.rel = "noopener";
        src.appendChild(a);
      } else {
        src.appendChild(document.createTextNode(s.source || "—"));
      }
      body.appendChild(src);
    });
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
    renderTagChips();
    renderBases();
  }

  /* ---------- language ---------- */
  function applyLang() {
    const ar = isAr();
    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.title = ar ? "خطط كلاش — قواعد واستراتيجيات" : "Clash Layouts — bases & attack plans";
    $("h1").textContent = T().title;
    $("sub").textContent = T().sub;
    $("q").placeholder = T().search;
    $("langBtn").textContent = T().langBtn;
    $("foot1").textContent = T().foot1;
    $("foot2").textContent = T().foot2;
    $("updatedLabel").textContent = T().updated;
    document.querySelectorAll(".tab").forEach((t) => {
      t.querySelector(".tlabel").textContent = T()[t.dataset.tab];
    });
    $("emptyBases").textContent = T().empty;
    $("emptyFavs").textContent = T().emptyFavs;
  }

  /* ---------- init ---------- */
  $("updated").textContent = D.updated;
  $("q").addEventListener("input", (e) => {
    state.q = e.target.value.trim();
    renderBases();
  });
  $("langBtn").addEventListener("click", () => {
    state.lang = isAr() ? "en" : "ar";
    saveLang();
    applyLang();
    renderAll();
    renderStrats();
    renderFavs();
  });
  document.querySelectorAll(".tab").forEach((t) => {
    t.addEventListener("click", () => showTab(t.dataset.tab));
  });

  applyLang();
  renderAll();
  renderStrats();
  renderFavs();
  showTab("bases");
})();
