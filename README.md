# Clash Layouts

A static site with Clash of Clans base layouts and attack plans. English by default, Arabic with one tap on the button in the header.

Live: https://mostafa26422.github.io/clash-layouts/

No build step, no framework, no dependencies. The browser loads `index.html`, `styles.css`, `data.js` and `app.js` as they are, and GitHub Pages serves the folder straight from the `main` branch.

---

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page shell. Text that changes with the language is filled in by `app.js`. |
| `styles.css` | All styling. |
| `app.js` | The logic: filters, search, favorites, language toggle, tabs. You do not need to touch it to add content. |
| `data.js` | **All the content.** Every base and every attack plan lives here. |
| `sprite.jpg` | The base pictures, in one sheet: 6 columns, 400×250 pixels per picture. |
| `manifest.json` + `icon-192.png` / `icon-512.png` | What makes the site installable on a phone home screen. |

---

## The data file, in one minute

`data.js` sets `window.COC_DATA` with four lists:

```js
window.COC_DATA = {
  updated: "2026-12-22",      // shown in the footer
  defaultLang: "en",          // "en" or "ar"
  sprite: { cols: 6, rows: 21 },
  categories: [ ... ],        // the filter chips
  tags: [ ... ],              // the style filter chips
  bases: [ ... ],             // every layout
  strategies: [ ... ]         // every attack plan
};
```

Every base and every strategy carries **both languages**, in `en: {}` and `ar: {}`. In-game names stay English in both: troop, spell, hero, equipment and pet names, and the TH/BH levels.

### A base

```js
{
  id: "th19farming0",                       // unique, any text you like
  th: "TH19",                               // "TH19" or "BH10"
  cat: "farming",                           // farming | hybrid | funny | war | cwl | legend | builder
  sprite: 0,                                // which picture in sprite.jpg (0 = first, left to right)
  link: "https://link.clashofclans.com/en?action=OpenLayout&id=...",
  creator: "XLR8",                          // who made the layout
  copies: "941",                            // copies at the source when it was checked
  tags: ["ground", "queenwalk"],            // ids from the tags list
  en: {
    name: "TH19 Farming — Storages in the Core",
    desc: "A square outer wall with every storage stacked in the middle...",
    beats: "What beats it: ..."             // war and CWL bases only
  },
  ar: {
    name: "فارم TH19 — خزائن في النص",
    desc: "جدار خارجي مربع، والخزائن متجمعة في وسط القاعدة...",
    beats: "اللي بيكسرها: ..."
  }
}
```

`tags` ids today: `air` (anti-air), `anti3` (anti 3-star), `dragon` (anti-dragon), `queenwalk` (anti Queen Walk), `hog` (anti-hog), `lalo` (anti LavaLoon), `ground` (anti-ground).

### A strategy

```js
{
  th: "TH12",
  title: "Zap Dragons",                     // attack names stay English in both languages
  armyLink: "https://link.clashofclans.com/?action=CopyArmy&army=...",   // "" = no button shown
  troops: ["10 Dragon", "9 Balloon"],
  spells: ["4 Lightning Spell", "2 Earthquake Spell"],
  en: { style: "Air", cc: "...", heroes: "...", steps: ["...", "..."] },
  ar: { style: "جوي", cc: "...", heroes: "...", steps: ["...", "..."] },
  source: "1337Wiki — October 2026 update",
  sourceUrl: "https://clash-of-clans.1337wiki.com/th12-attack-strategy/"
}
```

If `armyLink` is empty the plan still shows the troops and spells as text, and no copy button appears.

---

## Adding a base

1. Take a screenshot of the layout, crop it to 16:10 (for example 400×250) and add it to the end of `sprite.jpg`. The sheet is 6 pictures per row, so the next picture after 421 goes at column 4 of row 71 (row = ceil(index / 6)). Keep the grid, or the pictures will line up wrong.
2. Update `sprite: { cols: 6, rows: N }` if you added a whole new row.
3. Copy the layout link from the game (Share → Copy Link) and check that it opens the layout.
4. Add one object to the `bases` list with the number of the new picture in `sprite`, both languages, and the tags it deserves.
5. Commit to `main`. Pages rebuilds by itself in a minute or two.

## Adding an attack plan

1. Add one object to the `strategies` list with the troops, spells, clan castle, heroes and steps in both languages.
2. Get the copy-army link from the site you took the army from (it starts with `https://link.clashofclans.com/?action=CopyArmy&army=`). Open it once in a phone browser to confirm the game loads the army. If there is no such link, leave `armyLink: ""` and the button will not appear.
3. Commit to `main`.

## How the site deploys

The repository is public and GitHub Pages is set to **Deploy from a branch → `main` → `/ (root)`**. Every commit to `main` is published at https://mostafa26422.github.io/clash-layouts/ within a couple of minutes. No Actions workflow, no build.

## Language

The button in the header switches between English and Arabic and remembers the choice on the device. It changes the direction of the page (LTR/RTL), all labels, and the base and strategy text. Data for both languages comes from the same entry, so a base without an Arabic `desc` falls back to nothing useful: always fill both.

## Sources and credit

Layouts and pictures come from [Clashly](https://clashly.app). Attack plans are built from 1337Wiki (TH12–TH18), CoC-Prime's army library (TH7–TH11 and TH19) and the copy-army links those pages publish. Each plan shows its source.

This material is unofficial and is not endorsed by Supercell. For more information see Supercell's Fan Content Policy: www.supercell.com/fan-content-policy

---

## بالعربي — إزاي تضيف قاعدة أو استراتيجية

كل المحتوى في ملف واحد: `data.js`. مفيش أي كود محتاج تعديل.

**إضافة قاعدة:**
1. خد صورة القاعدة من اللعبة (أو من موقع المصدر) وقصّها 16:10، مثلاً 400×250.
2. ضيفها في آخر `sprite.jpg`. الصور بترتيب 6 في الصف، فالصورة اللي بعد 421 تبقى رابع صورة في الصف 71.
3. لو زوّدت صف جديد، عدّل `sprite: { cols: 6, rows: 22 }`.
4. انسخ لينك التخطيط من اللعبة (مشاركة → نسخ الرابط) وجرّبه يفتح.
5. ضيف كائن واحد في `bases` فيه: `id` فريد، `th`، `cat`، رقم الصورة في `sprite`، `link`، `creator`، `copies`، `tags`، وبعدين `en` و`ar` في كل واحد `name` و`desc` (و`beats` لو القاعدة حرب أو دوري).
6. اعمل commit على `main`، والموقع بيتحدث لوحده في دقيقة أو اتنين.

**إضافة استراتيجية:**
1. ضيف كائن واحد في `strategies`: `th`، `title`، `armyLink`، `troops`، `spells`، وبعدين `en` و`ar` في كل واحد `style` و`cc` و`heroes` و`steps`.
2. لينك الجيش بيبدأ بـ `https://link.clashofclans.com/?action=CopyArmy&army=...` وبتجيبه من نفس الصفحة اللي خدت منها الجيش. جرّبه على الموبايل مرة يتأكد إن اللعبة فتحت الجيش. لو مفيش لينك، سيب `armyLink: ""` والزرار مش هيظهر.
3. المصدر (`source` و`sourceUrl`) مطلوب، عشان أي حد يتأكد من الأرقام.

**مهم:** أسماء القوات والتعاويذ والهيروز والمعدات والحيوانات ومستويات التاون هول بتفضل إنجليزي في اللغتين، زي ما هي في اللعبة.

**النشر:** المستودع عام وGitHub Pages مضبوط على `main` والمجلد `/ (root)`. أي commit على `main` بينشر على https://mostafa26422.github.io/clash-layouts/ في دقيقة أو اتنين، من غير أي build.

**اللغة:** زرار في الهيدر بيحوّل بين الإنجليزي والعربي وبيحفظ الاختيار على الجهاز، وبيغيّر اتجاه الصفحة وكل النصوص.
