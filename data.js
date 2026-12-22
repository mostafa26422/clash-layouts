/*
  ملف البيانات الوحيد للأب.
  كل حاجة بتتعدل من هنا: القواعد، الاستراتيجيات، والأقسام.
  مفيش أي كود محتاج يتغير لما تضيف قاعدة أو استراتيجية.

  شكل القاعدة:
  {
    id:       "معرّف فريد بالنص",
    name:     "اسم القاعدة اللي يظهر على الكارت",
    th:       "TH19" أو "BH10",
    cat:      "farming" | "hybrid" | "funny" | "war" | "cwl" | "legend" | "builder",
    desc:     "وصف قصير: القاعدة دي بتعمل إيه وليه مبنية كده",
    link:     "لينك نسخ القاعدة (link.clashofclans.com...action=OpenLayout)",
    creator:  "اسم صاحب التصميم",
    copies:   "عدد مرات النسخ وقت التحقق (نص، مش مهم يكون رقم)",
    sprite:   رقم صورة القاعدة جوه sprite.jpg (يبدأ من 0)
  }

  شكل الاستراتيجية:
  {
    th:      "TH19",
    title:   "اسم الاستراتيجية",
    style:   "جوي" | "أرضي" | "هجين",
    troops:  ["16 Balloon Squad", ...],
    spells:  ["3 Earthquake", ...],
    cc:      "اللي بيتاخد من قلعة الكلان",
    heroes:  "المعدات والحيوانات الأليفة لو مؤثرة",
    steps:   ["خطوة", "خطوة", ...],
    source:  "اسم المصدر",
    sourceUrl: "لينك الصفحة"
  }
*/
window.COC_DATA = {
  updated: "2026-12-22",

  categories: [
    { id: "farming", name: "فارم", village: "main" },
    { id: "hybrid",  name: "تقدّم / استعراض", village: "main" },
    { id: "funny",   name: "استعراض وتصميم", village: "main" },
    { id: "war",     name: "حرب", village: "main" },
    { id: "cwl",     name: "دوري القبائل", village: "main" },
    { id: "legend",  name: "رانكد", village: "main" },
    { id: "builder", name: "المدينة الليلية", village: "builder" }
  ],

  bases: [
    { id: "f19a", name: "فارم TH19 — خزائن في النص", th: "TH19", cat: "farming", sprite: 0,
      desc: "جدار خارجي مربع، والخزائن متجمعة في وسط القاعدة محاطة بصفين دفاع. المهاجم لازم يكسر الجدار الخارجي ويعدّي على الدفاعات قبل ما يوصل للموارد.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH19%3AHV%3AAAAABAAAAAMqCOSqOXANU6zJ7G8UFAuj",
      creator: "XLR8", copies: "941" },

    { id: "f18a", name: "فارم TH18 — ماسة بنواة", th: "TH18", cat: "farming", sprite: 1,
      desc: "شكل ماسة والنواة في النص فيها الخزائن، والدفاعات موزعة على الأضلاع. أي هجوم من أي جنب بياخد وقت في الفتح، وده اللي بيحمي الموارد.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH18%3AHV%3AAAAAQgAAAAI-c5J9dOBpPK2dSHVddptW&s=09",
      creator: "XLR8", copies: "1.4K" },

    { id: "f17a", name: "فارم TH17 — شبكة حجرات", th: "TH17", cat: "farming", sprite: 2,
      desc: "شبكة ماسات صغيرة، كل خزنة في حجرة لوحدها. ده بيمنع إن سحب واحد بالبالون أو الهاگ ياخد كل الموارد في ضربة واحدة.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH17%3AWB%3AAAAAKAAAAAJrHUkLRmdt4YdKbU6B8tgQ",
      creator: "™ANIK_♚100", copies: "2.2K" },

    { id: "f17b", name: "فارم TH17 — ماسة واسعة", th: "TH17", cat: "farming", sprite: 3,
      desc: "ماسة واسعة بجدران قطرية طويلة والنواة في النص. البناءات الفاضية على الأطراف بتشتت أول ضربة وتخلي القوات تلف بدل ما تدخل على طول.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH17%3AHV%3AAAAAQwAAAAIrgHfNSURmlisa8OCU4XHx",
      creator: "Bj Raihan", copies: "1.4K" },

    { id: "f16a", name: "فارم TH16 — ماسة كبيرة", th: "TH16", cat: "farming", sprite: 4,
      desc: "ماسة كبيرة والتاون هول في النص، والخزائن موزعة على الحلقات الداخلية بدل ما تتجمع في حجرة واحدة، فالموارد مش كلها في مكان واحد.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH16%3AWB%3AAAAANAAAAAJQZlfi9hqpvO1t5e0wZ6wy",
      creator: "TROY", copies: "2.9K" },

    { id: "f15a", name: "فارم TH15 — حجرات متداخلة", th: "TH15", cat: "farming", sprite: 5,
      desc: "ماسات متداخلة بحجرات صغيرة كتير، والهدف تأخير القوات على الجدران لحد ما الوقت يخلص قبل ما توصل للخزائن.",
      link: "https://link.clashofclans.com/id?action=OpenLayout&id=TH15%3AHV%3AAAAADAAAAAK0uFmdCd38MBc9AHO4kx8D",
      creator: "`★★★`", copies: "2.2K" },

    { id: "f14a", name: "فارم TH14 — بلوك مركزي", th: "TH14", cat: "farming", sprite: 6,
      desc: "مربع بجدار سميك وبلوك مركزي فيه الخزائن، والدفاعات البعيدة مدوّرة حوله. الفكرة إن أي قوة تدخل النص تلاقي نفسها وسط الدفاعات.",
      link: "https://link.clashofclans.com/id?action=OpenLayout&id=TH14%3AHV%3AAAAADgAAAAHqmV5QcZHN1Yg8aNa0Kt28",
      creator: "TReX", copies: "6.2K" },

    { id: "f13a", name: "فارم TH13 — نواة مركزية", th: "TH13", cat: "farming", sprite: 7,
      desc: "ماسة بجدران تخينة ونواة مركزية. أشهر شكل فارم لـTH13 وأكتر واحد بيتنسخ، لأن النواة محمية من كل الاتجاهات بنفس القوة.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH13%3AWB%3AAAAAEQAAAAG46dTPZbaRmRkFahVUxWkl",
      creator: "TReX", copies: "17.7K" },

    { id: "h19a", name: "هجين TH19 — حجرات متراكبة", th: "TH19", cat: "hybrid", sprite: 8,
      desc: "حجرات متراكبة فوق بعض بدل حلقة واحدة، والدفاعات الرئيسية في الحلقة الوسطى عشان تغطي الموارد والتاون هول في نفس الوقت.",
      link: "https://link.clashofclans.com/jp/?action=OpenLayout&id=TH19%3AWB%3AAAAADwAAAALwXGeGgzaGAQwUDKcsibpk",
      creator: "bavaria", copies: "261" },

    { id: "h18a", name: "هجين TH18 — بلوكات", th: "TH18", cat: "hybrid", sprite: 9,
      desc: "مربع مقسوم بلوكات، والتاون هول على جنب والدفاعات متوزعة. الشكل ده بيشتغل في الحرب والرانكد في نفس الوقت.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH18%3AWB%3AAAAAJAAAAAK5-QKtoOBuYZxu6dnfzjuM",
      creator: "Th19", copies: "451" },

    { id: "h17a", name: "هجين TH17 — نواة بجدارين", th: "TH17", cat: "hybrid", sprite: 10,
      desc: "ماسة بحجرات داخلية، والنواة محمية بجدارين والدفاعات على المحيط عشان تكسر الفانل قبل ما القوات توصل للنص.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH17%3AHV%3AAAAADQAAAAKaBSS5XXRoMFHXVsUWrGwb",
      creator: "ye", copies: "969" },

    { id: "h17b", name: "هجين TH17 — شبكة دقيقة", th: "TH17", cat: "hybrid", sprite: 11,
      desc: "شبكة من الحجرات الصغيرة على شكل ماسات، كل دفاع معزول بحجرة. مناسبة لو عايز تبطّئ الهجوم الجوي اللي بيلف حول القاعدة.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH17%3AHV%3AAAAAAAAAAALdIHIjoGnLzMuobGPcvFYJ",
      creator: "XLR8", copies: "1.4K" },

    { id: "h16a", name: "هجين TH16 — ماسة رملي", th: "TH16", cat: "hybrid", sprite: 12,
      desc: "ماسة بحجرات متساوية والتاون هول في النص. توزيع الدفاعات متوازن، فمفيش جنب أضعف من التاني يقدر المهاجم يبدأ منه.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH16%3AWB%3AAAAAGQAAAAJ0zrmqTNNXy9hyLUyN_ewo",
      creator: "Atilla The Pun", copies: "1.8K" },

    { id: "h15a", name: "هجين TH15 — حلقتين", th: "TH15", cat: "hybrid", sprite: 13,
      desc: "حلقتين جدران متداخلين، الحلقة الداخلية فيها التاون هول والدفاعات الثقيلة، والخارجية بتشتت القوات وتمنع الـfunnel النضيف.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH15%3AHV%3AAAAAVwAAAAGR_o6qwoU2dJb0maEFRBWh",
      creator: "AloneIntheDark", copies: "3.1K" },

    { id: "h14a", name: "هجين TH14 — ماسة جليدية", th: "TH14", cat: "hybrid", sprite: 14,
      desc: "ماسة بحجرات داخلية والدفاعات موزعة على الأطراف. الأطراف الضعيفة ظاهرياً بتخلي المهاجم يبدأ منها ويلاقي نفسه في وش دفاعات النص.",
      link: "https://link.clashofclans.com/id?action=OpenLayout&id=TH14%3AHV%3AAAAAKQAAAAKT9xb850OCGg3nYLhpxMst",
      creator: "Liya Amelia", copies: "5.3K" },

    { id: "h13a", name: "هجين TH13 — شبكة داكنة", th: "TH13", cat: "hybrid", sprite: 15,
      desc: "شبكة حجرات داكنة بحوائط قصيرة، بتقسّم القاعدة لأجزاء كل واحد فيه دفاع. القوات بتتوه بين الحجرات بدل ما تروح على النواة.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH13%3AWB%3AAAAAUwAAAAHRJWGZz898F7I5sJQJsnny",
      creator: "MUSKAN", copies: "10K" },

    { id: "s19a", name: "استعراض TH19 — نجمة رملية", th: "TH19", cat: "funny", sprite: 16,
      desc: "تصميم زخرفي على شكل نجمة/ورقة في النص، مبني أساساً للشكل مش للحرب. حلو للبروفايل وللصور، مش للدفاع.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH19%3AHV%3AAAAARQAAAAJUy_s4sNBKv1WA9RY8sYmi",
      creator: "XLR8", copies: "1.6K" },

    { id: "s18a", name: "استعراض TH18 — شبكة مربعات", th: "TH18", cat: "funny", sprite: 17,
      desc: "شبكة مربعات متساوية على القاعدة كلها، الجدران بترسم نمط مرئي أكتر ما هي دفاع. مناسبة لعرض التصميم في الكلان.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH18%3AHV%3AAAAADwAAAALCUuHTxlQKV3kZ6I2rBPYI",
      creator: "XLR8", copies: "2.4K" }
,

    { id: "s17a", name: "استعراض TH17 — صفوف جليدية", th: "TH17", cat: "funny", sprite: 18,
      desc: "صفوف متكررة على أرضية جليدية، الجدران بترسم نمط مرئي أكتر ما هي خط دفاع، والتصميم معمول للشكل.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH17%3AHV%3AAAAALQAAAAJXJ7JUvUsFPGatgxuzTToE",
      creator: "XLR8", copies: "2.8K" },

    { id: "s17b", name: "استعراض TH17 — زخرفة كثيفة", th: "TH17", cat: "funny", sprite: 19,
      desc: "قاعدة مليانة بناءات وزخارف، الشكل هو الهدف، والدفاعات متبعترة من غير خطة دفاعية واضحة.",
      link: "https://link.clashofclans.com/id?action=OpenLayout&id=TH17%3AHV%3AAAAAHAAAAAKcMn57PP2ehc4TL7ATDeby",
      creator: "Crownless", copies: "2.1K" },

    { id: "s16a", name: "استعراض TH16 — تصميم داكن", th: "TH16", cat: "funny", sprite: 20,
      desc: "تصميم داكن صغير بزخرفة في النص، بيتصوّر حلو في البروفايل ومش متظبط للدفاع.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH16%3AHV%3AAAAASwAAAAHvKbFhaB3h5RXy4d4JiiOw",
      creator: "Bumblebee", copies: "1.5K" },

    { id: "s15a", name: "استعراض TH15 — شكل ورقة", th: "TH15", cat: "funny", sprite: 21,
      desc: "شكل ورقة معمول من الجدران والتماثيل على أرضية رملية. تصميم استعراض صريح، كل الجهد في الشكل مش في الدفاع.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH15%3AWB%3AAAAAJAAAAAINAbIbM4nV3WOZf_tSlW2V",
      creator: "@Scarlett08", copies: "2.8K" },

    { id: "s14a", name: "استعراض TH14 — شبكة صفوف", th: "TH14", cat: "funny", sprite: 22,
      desc: "صفوف من البناءات مرصوصة على شكل شبكة، الشكل منتظم أكتر منه دفاعي، وده اللي بيخليه يبان حلو في الصور.",
      link: "https://link.clashofclans.com/id?action=OpenLayout&id=TH14%3AHV%3AAAAAKwAAAAJyv75HvWmKiaqkQpi6ix8O",
      creator: "Arjun", copies: "3.9K" },

    { id: "s13a", name: "استعراض TH13 — مربع مرسوم", th: "TH13", cat: "funny", sprite: 23,
      desc: "مربع كبير مرسوم بالجدران على القاعدة كلها، والبناءات متوزعة جوه الإطار. تصميم مرئي للعرض.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH13%3AHV%3AAAAASgAAAAFCXWsSniCZnnho1jYebqqP",
      creator: "TReX", copies: "6.4K" },

    { id: "w19a", name: "حرب TH19 — ماسة بحجرات", th: "TH19", cat: "war", sprite: 24,
      desc: "ماسة بحجرات، التاون هول في النص والدفاعات موزعة على الأضلاع عشان تمنع أي مسار نضيف للقوات قبل ما توصل للنواة.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH19%3AWB%3AAAAADQAAAALkAanBJd-e-uidIqnkcP-f",
      creator: "bavaria", copies: "5.4K" },

    { id: "w18a", name: "حرب TH18 — ماسة داكنة", th: "TH18", cat: "war", sprite: 25,
      desc: "ماسة داكنة بحجرات داخلية، وأكتر قاعدة حرب TH18 نسخاً على المصدر بأكتر من ٢١ ألف نسخة. النواة محمية والدخول عليها محتاج فتحين.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH18%3AHV%3AAAAAQgAAAAI-c63tObjhTvo5omELNeLM&s=09",
      creator: "XLR8", copies: "21.7K" },

    { id: "w17a", name: "حرب TH17 — ماسة رملية", th: "TH17", cat: "war", sprite: 26,
      desc: "ماسة رملية بحجرات، النواة في النص محمية والدفاعات على المحيط. من أكتر قواعد TH17 استخداماً في الحرب.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH17%3AWB%3AAAAANgAAAAI_qNCKlCq82vxnz5-FxXFe",
      creator: "ong Naga", copies: "17.6K" },

    { id: "w17b", name: "حرب TH17 — شبكة دقيقة", th: "TH17", cat: "war", sprite: 27,
      desc: "شبكة حجرات صغيرة، بتبطّئ الهجوم الأرضي وتخلي الهاگ والمينر يلفوا بين الحجرات بدل ما يروحوا على النواة.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH17%3AHV%3AAAAAOgAAAAJOL_0Yk9P8N_sxJd4gGmIh",
      creator: "SANCHARINI", copies: "9.4K" },

    { id: "w16a", name: "حرب TH16 — ماسة رملي", th: "TH16", cat: "war", sprite: 28,
      desc: "ماسة بحجرات وتوزيع دفاعات متوازن، مفيش جنب أضعف من التاني، فأي دخول من أي اتجاه بيكلف نفس المجهود.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH16%3AWB%3AAAAAJAAAAAJCU5GmCLGrjaXLrXHYULjS",
      creator: "XLR8", copies: "10.1K" },

    { id: "w15a", name: "حرب TH15 — حلقتين", th: "TH15", cat: "war", sprite: 29,
      desc: "حلقتين جدران والتاون هول في النص. الحلقة الخارجية بتأخر القوات، والداخلية بتحمي الدفاعات الثقيلة لحد ما يخلص الوقت.",
      link: "https://link.clashofclans.com/ar?action=OpenLayout&id=TH15%3AWB%3AAAAARAAAAAIS-HJ3nNT_fmbiy8yCqoZF",
      creator: "Mustafa", copies: "7K" },

    { id: "w14a", name: "حرب TH14 — لافا", th: "TH14", cat: "war", sprite: 30,
      desc: "ماسة بحجرات على أرضية لافا، من أشهر قواعد الحرب لـTH14 وأكترها نسخاً على المصدر.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH14%3AWB%3AAAAAGwAAAAHS8lGRuna_jVuAAJvLGSey",
      creator: "TReX", copies: "17.5K" },

    { id: "w13a", name: "حرب TH13 — نواة مزحزحة", th: "TH13", cat: "war", sprite: 31,
      desc: "ماسة بحجرات والتاون هول مزحزح عن النص. إزاحة التاون هول بتكسر خطط الهجوم اللي بتحسب النواة في المنتصف، وهي أكتر قاعدة TH13 حرب نسخاً.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH13%3AWB%3AAAAAGgAAAAGy53XWs_-7sAN2Xghl124P",
      creator: "TReX", copies: "37.7K" },

    { id: "c19a", name: "دوري القبائل TH19 — بلوك جانبي", th: "TH19", cat: "cwl", sprite: 32,
      desc: "شكل غير متماثل: بلوك دفاعي كبير على جنب والتاون هول على الجنب التاني، فالمهاجم لازم يختار أي جنب يبدأ منه ويخسر التاني.",
      link: "https://link.clashofclans.com/fa?action=OpenLayout&id=TH19%3AWB%3AAAAAEAAAAALnnzbxtPn3GVfZzYqG_CXt",
      creator: "NAZARI / HITMAN", copies: "1.8K" },

    { id: "c18a", name: "دوري القبائل TH18 — ماسة رملية", th: "TH18", cat: "cwl", sprite: 33,
      desc: "ماسة رملية بحجرات، معمولة لدوري القبائل: النواة محمية والدفاعات متوزعة عشان تمنع الثلاث نجوم.",
      link: "https://link.clashofclans.com/tr?action=OpenLayout&id=TH18%3AHV%3AAAAAEQAAAALeJNZmjCmW2rjUxKeM-4n-",
      creator: "ديوان الملوك", copies: "5.2K" },

    { id: "c17a", name: "دوري القبائل TH17 — شبكة رملية", th: "TH17", cat: "cwl", sprite: 34,
      desc: "شبكة حجرات رملية بأحجام مختلفة، بتخلي القوات تتوزع وتضيع الوقت بدل ما تركز على النواة.",
      link: "https://link.clashofclans.com/fa?action=OpenLayout&id=TH17%3AWB%3AAAAAVwAAAAHWNg6qZfHrxPd4E42kabrn",
      creator: "ERFAN_TAiLL", copies: "8.5K" },

    { id: "c17b", name: "دوري القبائل TH17 — ماسة داكنة", th: "TH17", cat: "cwl", sprite: 35,
      desc: "ماسة داكنة بحجرات داخلية، الدفاعات على الأطراف والنواة في النص، مناسبة لمواجهة الهجمات الجوية اللي بتيجي من جنب واحد.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH17%3AWB%3AAAAANAAAAAJdor7OD8QU6ACfFC2_Mj54",
      creator: "XLR8", copies: "1.9K" },

    { id: "c16a", name: "دوري القبائل TH16 — ماسة بنفسجية", th: "TH16", cat: "cwl", sprite: 36,
      desc: "ماسة بحجرات على أرضية داكنة، الدفاعات موزعة والنواة في النص. الشكل ده بيقسّم القوات ويمنع ضربة واحدة تاخد القاعدة.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH16%3AWB%3AAAAARwAAAAIsWY84CQbYl1iyDjrpzV_a",
      creator: "Jastineeex", copies: "1.9K" },

    { id: "c15a", name: "دوري القبائل TH15 — حلقة رملية", th: "TH15", cat: "cwl", sprite: 37,
      desc: "حلقة جدران خارجية والقاعدة متقسّمة لدوائر داخلية، الحلقة بتشتت الهجوم والدفاعات في النص بتغطي التاون هول.",
      link: "https://link.clashofclans.com/id?action=OpenLayout&id=TH15%3AWB%3AAAAADAAAAAK0nMg2IWdoaVpwguhT06xI",
      creator: "`★★★`", copies: "2.5K" },

    { id: "c14a", name: "دوري القبائل TH14 — نواة على جنب", th: "TH14", cat: "cwl", sprite: 38,
      desc: "التاون هول والدفاعات الرئيسية على جنب، والموارد والبناءات الفاضية على الجنب التاني. إزاحة النواة بتكسر حساب مسار القوات.",
      link: "https://link.clashofclans.com/id?action=OpenLayout&id=TH14%3AWB%3AAAAAKQAAAAKVhNNeKYZcrBk_FfJYuUkF",
      creator: "Liya Amelia", copies: "4.1K" },

    { id: "c13a", name: "دوري القبائل TH13 — ماسة خضراء", th: "TH13", cat: "cwl", sprite: 39,
      desc: "ماسة بحجرات داخلية والنواة في النص، توزيع الدفاعات بيمنع الهجوم الجوي من إنه يلف حول القاعدة بسهولة.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH13%3AHV%3AAAAAWQAAAAHntKn8kO-r--8wUh0OZxme",
      creator: "BD SAHED", copies: "3.6K" },

    { id: "l19a", name: "رانكد TH19 — نواة على الطرف", th: "TH19", cat: "legend", sprite: 40,
      desc: "القاعدة مبنية ببلوكات والتاون هول مش في المنتصف، فاللي بيهجم مش عارف يبدأ منين، والدفاعات على الطرف التاني بتضرب القوات وهي لسة داخلة.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH19%3AWB%3AAAAAPAAAAAJp8ERsH4rrZ6BKwRD_YOya",
      creator: "bavaria", copies: "3.2K" },

    { id: "l19b", name: "رانكد TH19 — ماسة لافا", th: "TH19", cat: "legend", sprite: 41,
      desc: "ماسة بحجرات داخلية على أرضية لافا، الدفاعات موزعة عشان تمنع الهجوم اللي بيلف حول القاعدة ويكسر جنب واحد.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH19%3AWB%3AAAAASAAAAAIx49bPA41vltYRK2QpR3wh",
      creator: "bavaria", copies: "1K" },

    { id: "l18a", name: "رانكد TH18 — حلقة داكنة", th: "TH18", cat: "legend", sprite: 42,
      desc: "حلقة جدران مزدوجة والنواة في النص، فالقوات بتاخد وقت في الفتح والدفاعات الداخلية بتضرب طول الوقت.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH18%3AWB%3AAAAAMQAAAAKMGvD-plG6R2jXQ0vRvk7G",
      creator: "rifat", copies: "1.2K" },

    { id: "l17a", name: "رانكد TH17 — ماسة رملية", th: "TH17", cat: "legend", sprite: 43,
      desc: "ماسة بحجرات على أرضية رملية، الدفاعات مش متكدسة في النص، فمفيش مكان واحد تخسره فيه كل الدفاعات.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH17%3AWB%3AAAAAFwAAAAK4qp7xuhgsduHG9bu4YSgS",
      creator: "Anukhra", copies: "104" },

    { id: "l16a", name: "رانكد TH16 — ماسة داكنة", th: "TH16", cat: "legend", sprite: 44,
      desc: "ماسة بحجرات داخلية على أرضية داكنة، الهدف تفتيت القوات وتمنع الثلاث نجوم في الرانكد.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH16%3AHV%3AAAAAHgAAAAK8NrOWbmbisThR-V-v_5pO",
      creator: "~ULTRA_BOT~", copies: "406" },

    { id: "l15a", name: "رانكد TH15 — حجرات لافا", th: "TH15", cat: "legend", sprite: 45,
      desc: "حجرات صغيرة متداخلة على أرضية لافا، بتخلي أي هجوم يفتح جدار تلو التاني ويتأخر.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH15%3AWB%3AAAAAEwAAAALXqrR-E0Uin0MMaBdXoOn5",
      creator: "Anukhra", copies: "48" },

    { id: "l14a", name: "رانكد TH14 — ماسة خضراء", th: "TH14", cat: "legend", sprite: 46,
      desc: "ماسة بحجرات خضراء والنواة في النص، توزيع متوازن للدفاعات بيمنع الهجوم من جنب واحد.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH14%3AHV%3AAAAASAAAAAIv8lP5fxP9jfvcO2fTcvNj",
      creator: "Chill", copies: "1K" },

    { id: "l13a", name: "رانكد TH13 — نواة على جنب", th: "TH13", cat: "legend", sprite: 47,
      desc: "التاون هول على جنب والدفاعات على الجنب التاني، فالمهاجم بيكسر النواة ويطلع بدون ما ياخد الدفاعات الرئيسية.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH13%3AHV%3AAAAAKAAAAAK19McOIPkRVU3MQzImION8",
      creator: "XLR8", copies: "373" },

    { id: "b10a", name: "مدينة ليلية BH10 — بلوكين", th: "BH10", cat: "builder", sprite: 48,
      desc: "القاعدة مقسومة نصين بجدار، كل نص فيه دفاعاته، والقوات لازم تختار نص وتدخل من بره الحدود.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH10%3ABB2%3AAAAARgAAAAHbeAtgeRcYt1p1r3QkBWoM",
      creator: "XLR8", copies: "5.7K" },

    { id: "b10b", name: "مدينة ليلية BH10 — نواة ماسة", th: "BH10", cat: "builder", sprite: 49,
      desc: "ماسة صغيرة والنواة في النص، الجدران قصيرة عشان البيلدر بيلد ما فيهوش مساحة، فالتقسيم بيعمل فرق أكبر من التخانة.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH10%3ABB2%3AAAAABAAAAAKUQ3D4mbPsob9pMen7Jd5e",
      creator: "TReX", copies: "2.3K" },

    { id: "b10c", name: "مدينة ليلية BH10 — نصين متساويين", th: "BH10", cat: "builder", sprite: 50,
      desc: "نصين متساويين بكل نص دفاعاته، فأي هجوم على نص واحد بيسيب النص التاني شغال ويضرب في القوات.",
      link: "https://link.clashofclans.com/en/?action=OpenLayout&id=TH10%3ABB2%3AAAAAVwAAAAGTPUUstbW8WnNlItNgd8Hi",
      creator: "AloneIntheDark", copies: "1.3K" },

    { id: "b9a", name: "مدينة ليلية BH9 — حجرات كبيرة", th: "BH9", cat: "builder", sprite: 51,
      desc: "جدران بتعمل حجرات كبيرة والدفاعات موزعة عليها. أكتر قاعدة BH9 نسخاً على المصدر.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH9%3ABB2%3AAAAAHgAAAAI0gP5ZpkLQV9GJhTuD6jpm",
      creator: "User", copies: "6.7K" },

    { id: "b9b", name: "مدينة ليلية BH9 — نواة محيطة", th: "BH9", cat: "builder", sprite: 52,
      desc: "النواة في النص محاطة بحلقة جدران ودفاعات، والأطراف مفتوحة عشان تسحب القوات بعيد عن النواة.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH9%3ABB2%3AAAAANwAAAAJZDZU0w8l-toYbYsOv7mHC",
      creator: "SuperiorTejas", copies: "3K" },

    { id: "b9c", name: "مدينة ليلية BH9 — بلوكين", th: "BH9", cat: "builder", sprite: 53,
      desc: "بلوكين منفصلين بجدران، الدفاعات مقسومة بينهم، فالقوات اللي بتدخل بلوك بتفضل تحت ضرب التاني.",
      link: "https://link.clashofclans.com/en?action=OpenLayout&id=TH9%3ABB2%3AAAAASAAAAAHPJCiYHtlwhKEt0Wrig9I3",
      creator: "Dans", copies: "1.8K" },

  ],

  strategies: [
    { th: "TH19", title: "Balloon Squad + Minions", style: "جوي",
      troops: ["16 Balloon Squad", "4 Minion", "3 Inferno Dragon", "1 Ice Hound", "1 Sky Wagon", "3 Archer"],
      spells: ["3 Earthquake", "3 Freeze", "2 Totem", "1 Overgrowth", "1 Poison"],
      cc: "1 Balloon + 1 Inferno Dragon + 1 Ice Hound، ومعاهم ٤ Haste",
      heroes: "الدوق: Rocket Backpack + Monolith Arrow مع Phoenix · الملكة: Action Figure + Giant Arrow مع Frosty · الواردن: Eternal Tome + Life Gem مع Sneezy · مينيون برنس: Dark Crown + Dark Orb مع Greedy Raven",
      steps: [
        "ابص على الدفاعات الجوية الأول: أي Air Defense أو Sweeper قريب من الحرف هو أول هدف.",
        "تعويذة Earthquake تفتح حجرة الدفاعات الجوية، وبعدها الآيس هاوند ينزل لوحده ياخد الضرب.",
        "Balloon Squad والإنفيرنو دراجون يدخلوا ورا الآيس هاوند على نفس الخط.",
        "تعويذة Freeze على Scattershot أو Multi-Inferno اللي بيضرب الجروب، وتعويذة Totem على الدفاعات اللي بترمي من بعيد.",
        "الدوق ياخد Air Defense بعيد، والملكة والواردن يغطوا الضهر، وتعويذة Overgrowth يجمّد الدفاعات اللي القوات هتعدي عليها."
      ],
      source: "CoC-Prime — ٨٧٪ ثلاث نجوم في ٩٣ هجمة مسجلة",
      sourceUrl: "https://www.coc-prime.com/army-library/th19" },

    { th: "TH19", title: "Super Bowler + Healer", style: "أرضي",
      troops: ["5 Super Bowler", "5 Healer", "2 Ruin Witch", "1 Ice Golem", "1 Valkyrie", "1 Apprentice Warden", "2 Super Wall Breaker", "2 Baby Dragon", "1 Archer", "1 Troop Launcher"],
      spells: ["4 Ice Block", "2 Rage", "1 Totem", "1 Poison", "1 Freeze"],
      cc: "1 Super Valkyrie + 1 Super Yeti + 1 Balloon، ومعاهم ٢ Revive",
      heroes: "الملك: Spiky Ball + Snake Bracelet مع Spirit Fox · الملكة: Magic Mirror + Action Figure مع Frosty · الواردن: Heroic Torch + Eternal Tome مع Poison Lizard · الدوق: Revenge Deck + Fire Heart مع Phoenix",
      steps: [
        "الآيس جولم والبيبي دراجون يبدأوا من جنب واحد ويعملوا فانل ويشيلوا البناءات الطرفية.",
        "السوبر بولرز مع الهيلرز يدخلوا من نص القاعدة بعد ما الفانل يبقى نضيف، والـApprentice Warden وراهم.",
        "تعويذة Ice Block على الدفاعات اللي بتضرب الجروب، وتعويذة Rage لما القوات تدخل النص.",
        "السوبر ول بريكرز يفتحوا الحجرة اللي بعدها، والـTroop Launcher يرمّي القوات على النواة.",
        "الدوق والملكة على الأطراف يخلصوا الدفاعات الباقية، وتعويذة Revive لو وقع هيرو مهم."
      ],
      source: "CoC-Prime — ٥١٪ ثلاث نجوم في ١٥٨ هجمة مسجلة",
      sourceUrl: "https://www.coc-prime.com/army-library/th19" },

    { th: "TH18", title: "Dragon Duke Charge Hydra", style: "جوي",
      troops: ["8 Dragon Rider", "3 Inferno Dragon", "1 Lava Hound", "7 Rocket Balloon", "1 Baby Dragon", "1 Wizard", "3 Archer", "2 Minion"],
      spells: ["6 Invisibility", "2 Totem", "2 Freeze", "1 Poison"],
      cc: "2 Dragon Rider + 1 Balloon، ومعاهم Revive وSkeleton وTotem، وSky Wagon",
      heroes: "الدوق: Electro Fangs + Fire Heart مع Spirit Fox · الملكة: Giant Arrow + Action Figure مع Frosty · الواردن: Eternal Tome + Rage Gem مع Sneezy · مينيون برنس: Meteor Staff + Dark Orb مع Angry Jelly",
      steps: [
        "الدوق يبدأ على جنب لوحده، وتعويذة Invisibility تغطي الفراغات اللي Spirit Fox بيغيب فيها.",
        "البيبي دراجون يوجّه الفانل، وبعده الـLava Hound يدخل الأول وياخد الضرب.",
        "Dragon Riders والإنفيرنو دراجون يدخلوا ورا الهاوند، والـRocket Balloons على الدفاعات الطرفية.",
        "Freeze على دفاع Air Defense اللي بيفضل شغال، وتعويذة Totem على الدفاعات اللي بتحرق الجروب.",
        "تعويذة Poison للسكلتون أو الهيرو المعادي، والواردن يدخل مع القوات في النص."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th18-attack-strategy/" },

    { th: "TH18", title: "Rocket Backpack Throwers", style: "أرضي",
      troops: ["11 Thrower", "5 Healer", "1 Ice Golem", "1 Druid", "1 Headhunter", "4 Super Barbarian", "2 Super Wall Breaker", "3 Wall Breaker", "3 Balloon", "1 Baby Dragon", "2 Archer"],
      spells: ["3 Lightning", "3 Totem", "1 Overgrowth", "1 Freeze", "1 Poison", "1 Skeleton"],
      cc: "1 Super Yeti + 1 Super Valkyrie، ومعاهم Revive و٢ Earthquake، وLog Launcher",
      heroes: "الدوق: Flame Blower + Rocket Backpack مع Angry Jelly · الملكة: Giant Arrow + Action Figure مع Frosty · الواردن: Life Gem + Rage Gem مع Sneezy · الرشامبيون: Rocket Spear + Seeking Shield مع Phoenix",
      steps: [
        "الدوق يتوجه لجروب دفاعات، ولمن يبقى جنبه يضرب Earthquake ويستخدم الأبيليتي.",
        "تعويذة Lightning مع Earthquake التاني على خط الدفاعات اللي الداش ضعفه، كده الفانل جاهز.",
        "الآيس جولم الأول، وبعده كل Throwers مع الهيلرز.",
        "الرشامبيون يمد الفانل، والملكة على الجنب التاني بأبيليتيها.",
        "Overgrowth على الدفاعات اللي عايز تسكتها، والـLog Launcher يفتح ناحية التاون هول."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th18-attack-strategy/" },

    { th: "TH17", title: "Dragon Duke Charge Super Bowlers", style: "أرضي",
      troops: ["6 Super Bowler", "5 Healer", "2 Super Wall Breaker", "1 Ice Golem", "1 Apprentice Warden", "1 Baby Dragon", "3 Balloon", "2 Wizard", "2 Minion", "2 Archer"],
      spells: ["5 Invisibility", "2 Rage", "1 Totem", "1 Freeze"],
      cc: "1 Super Yeti + 1 Super Valkyrie، ومعاهم Revive وSkeleton، وSky Wagon",
      heroes: "الدوق: Fire Heart + Electro Fangs مع Spirit Fox · مينيون برنس: Metal Pants + Dark Orb مع Electro Owl · الملكة: Magic Mirror + Action Figure مع Unicorn · الواردن: Eternal Tome + Heroic Torch مع Sneezy",
      steps: [
        "الدوق يبدأ من جنب بعيد عن التاون هول والقلعة، وتعويذة Invisibility تغطي الفراغات.",
        "لو مفيش وحدات جوية معاه في ٦ مربعات بيدخل Royal Rampage: دبل دامج وسرعة أعلى.",
        "البيبي دراجون يوجّه الفانل، والسوبر بولرز يدخلوا النص مع الهيلرز.",
        "تعويذة Rage في النص، وتعويذة Freeze على الدفاع اللي بيمنع الدخول.",
        "الـHeroic Torch أو الـEternal Tome في النص التاني عشان الحماية."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th17-attack-strategy/" },

    { th: "TH17", title: "Warden Walk Throwers", style: "أرضي",
      troops: ["12 Thrower", "5 Healer", "2 Furnace", "1 Ice Golem", "1 Super Wall Breaker", "2 Balloon", "1 Wizard", "1 Minion", "3 Archer"],
      spells: ["6 Totem", "1 Rage", "1 Freeze", "1 Skeleton", "1 Poison"],
      cc: "1 Super Yeti + 1 Super Valkyrie، ومعاهم ٣ Totem، و٢ Log Launcher",
      heroes: "الملك: Earthquake Boots + Spiky Ball مع Frosty · الملكة: Magic Mirror + Action Figure مع Unicorn · الواردن: Life Gem + Rage Gem مع Sneezy · الرشامبيون: Rocket Spear + Electro Boots مع Phoenix",
      steps: [
        "الواردن يمشي مع الـFurnaces على جنب ويشيل الدفاعات اللي هتوجع Throwers.",
        "Throwers بيرموا من ٦ مربعات، فبيدخلوا ورا الآيس جولم وهم بعيدين عن الضرب.",
        "تعويذة Totem يتوزع على طول الهجمة عشان يمتص الضرب بدل القوات.",
        "الهيلرز ورا Throwers على مسافة آمنة.",
        "Rage وFreeze في النص، وتعويذة Poison لأي سكلتون أو هيرو معادي."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th17-attack-strategy/" }
,

    { th: "TH16", title: "RC Walk Dragons", style: "جوي",
      troops: ["11 Dragon", "2 Baby Dragon", "5 Rocket Balloon", "1 Super Wall Breaker", "1 Ice Golem", "1 Headhunter", "1 Wizard", "3 Minion", "1 Archer"],
      spells: ["10 Invisibility", "1 Earthquake"],
      cc: "2 Dragon Rider، ومعاهم ٢ Totem وFreeze، وSky Wagon",
      heroes: "الرشامبيون: Haste Vial + Electro Boots مع Spirit Fox · الملكة: Action Figure + Giant Arrow مع Frosty · الواردن: Eternal Tome + Healing Tome مع Electro Owl · مينيون برنس: Meteor Staff + Dark Orb مع Phoenix",
      steps: [
        "الرشامبيون تمشي جوه بتعويذة Invisibility وتشيل الدفاعات اللي بتوجع الدارجونز، وتعمل فانل على شكل L.",
        "Earthquake على حجرة الدفاعات الجوية.",
        "الدارجونز تدخل ورا الفانل مع Baby Dragons.",
        "الـRocket Balloons على الدفاعات الطرفية، وتعويذة Freeze على دفاع Air Defense الباقي.",
        "الواردن يدخل مع القوات، والـHeadhunter لو فيه هيرو معادي."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th16-attack-strategy/" },

    { th: "TH16", title: "Jetpack Dragon Riders", style: "جوي",
      troops: ["8 Dragon Rider", "4 Inferno Dragon", "5 Rocket Balloon", "1 Baby Dragon", "1 Wizard", "2 Minion", "2 Archer"],
      spells: ["3 Lightning", "3 Totem", "2 Freeze", "1 Overgrowth", "1 Skeleton"],
      cc: "2 Dragon Rider، ومعاهم ٣ Earthquake، وSky Wagon",
      heroes: "الدوق: Flame Blower + Rocket Backpack مع Angry Jelly · الرشامبيون: Rocket Spear + Seeking Shield مع Spirit Fox · الواردن: Eternal Tome + Healing Tome مع Electro Owl · مينيون برنس: Meteor Staff + Dark Orb مع Phoenix",
      steps: [
        "الدوق يفتح بالـRocket Backpack ويعدي جوه القاعدة وهو بيرمي نار.",
        "تعويذة Lightning مع تعويذة Earthquake يشيلوا حجرة تانية من الدفاعات.",
        "Dragon Riders والإنفيرنو دراجون يدخلوا والباقي من القاعدة واقع.",
        "تعويذة Totem وتعويذة Freeze على الدفاعات الجوية اللي فاضلة.",
        "تعويذة Overgrowth على الدفاعات اللي القوات هتعدي عليها."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th16-attack-strategy/" },

    { th: "TH15", title: "RC Walk Root Riders", style: "أرضي",
      troops: ["5 Healer", "4 Root Rider", "5 Valkyrie", "1 Ice Golem", "1 Apprentice Warden", "4 Rocket Balloon", "5 Super Barbarian", "2 Balloon", "1 Baby Dragon", "1 Wizard", "2 Headhunter", "1 Minion"],
      spells: ["5 Invisibility", "1 Recall", "1 Overgrowth", "1 Freeze", "1 Poison"],
      cc: "1 Root Rider + 2 Rocket Balloon + 2 Balloon + 2 Minion، ومعاهم Totem وOvergrowth، وSky Wagon",
      heroes: "الرشامبيون: Rocket Spear + Electro Boots مع Phoenix · الملك: Spiky Ball + Snake Bracelet مع Diggy · الملكة: Action Figure + Giant Arrow مع Unicorn · الواردن: Eternal Tome + Rage Gem مع Frosty",
      steps: [
        "الرشامبيون تمشي بتعويذة Invisibility وتشيل الدفاعات اللي هتوقف البوش.",
        "تعويذة Recall يرجعها عشان تدخل مع الجروب في النص.",
        "Root Riders يدخلوا الأول ويفتحوا الجدران، والفالكنز وراهم.",
        "تعويذة Overgrowth وتعويذة Freeze على الدفاعات الثقيلة، وتعويذة Poison للسكلتون.",
        "الهيلرز ورا Root Riders على مسافة آمنة."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th15-attack-strategy/" },

    { th: "TH15", title: "RC Walk Dragons", style: "جوي",
      troops: ["12 Dragon", "2 Baby Dragon", "6 Rocket Balloon", "1 Wizard", "3 Minion", "2 Archer"],
      spells: ["11 Invisibility"],
      cc: "4 Super Minion + 1 Minion، ومعاهم ٢ Totem وEarthquake، وSky Wagon",
      heroes: "الرشامبيون: Rocket Spear + Electro Boots مع Diggy · الدوق: Fire Heart + Flame Blower مع Frosty · الواردن: Eternal Tome + Rage Gem مع Electro Owl · مينيون برنس: Dark Crown + Dark Orb مع Phoenix",
      steps: [
        "الرشامبيون تفتح بتعويذة Invisibility وتشيل الدفاعات الجوية.",
        "الدوق يعمل الفانل التاني من الجنب التاني.",
        "الدارجونز تيجي على الطريق الجاهز من غير ما تلف.",
        "تعويذة Totem مع الدارجونز عشان يمتصوا الضرب.",
        "تعويذة Earthquake على حجرة الدفاعات الجوية اللي فاضلة."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th15-attack-strategy/" },

    { th: "TH14", title: "Zap Dragons", style: "جوي",
      troops: ["12 Dragon", "8 Balloon", "1 Baby Dragon", "2 Wizard", "2 Archer"],
      spells: ["6 Lightning", "1 Overgrowth", "1 Rage", "1 Freeze"],
      cc: "3 Super Minion + Rocket Balloon + Archer، ومعاهم Poison و٢ Totem",
      heroes: "الملكة: Giant Arrow + Action Figure مع Unicorn · الملك: Earthquake Boots + Spiky Ball مع Mighty Yak · الواردن في وضع الجو: Eternal Tome + Rage Gem مع Electro Owl · مينيون برنس: Henchmen Puppet + Dark Orb",
      steps: [
        "تعويذة Lightning تمحي Air Defense كامل قبل ما تنزّل أي دراجون.",
        "البيبي دراجون والبالونز يفتحوا الأطراف.",
        "الدارجونز تدخل مع الواردن من النص.",
        "تعويذة Overgrowth على دفاع Air Defense الباقي، وتعويذة Freeze على Scattershot."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th14-attack-strategy/" },

    { th: "TH14", title: "Fireball Electro Titans", style: "أرضي",
      troops: ["4 Electro Titan", "5 Healer", "1 Ice Golem", "1 Apprentice Warden", "3 Super Wall Breaker", "3 Balloon", "2 Headhunter", "1 Baby Dragon", "1 Wizard", "2 Archer"],
      spells: ["3 Invisibility", "2 Rage", "2 Earthquake", "1 Jump"],
      cc: "5 Valkyrie + Hog Rider، ومعاهم ٢ Freeze وSkeleton",
      heroes: "الملك: Earthquake Boots + Spiky Ball مع Mighty Yak · الواردن: Fireball + Rage Gem مع Electro Owl · الملكة: Magic Mirror + Action Figure مع Unicorn · الرشامبيون: Electro Boots + Hog Rider Puppet مع L.A.S.S.I",
      steps: [
        "الواردن يمشي على جنب ويضرب الـFireball على Multi-Inferno أو Eagle قبل البوش.",
        "الملكة مع Siege Barracks تظبط الجنب التاني.",
        "التايتنز والهيلرز والآيس جولم يدخلوا النص مع بعض.",
        "السوبر ول بريكرز وتعويذة Jump يفتحوا الطريق ادامهم.",
        "الملك والدوق يعدوا من الأجناب والتايتنز ثابتين في النص."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th14-attack-strategy/" },

    { th: "TH13", title: "Queen Charge Hybrid", style: "هجين",
      troops: ["16 Miner", "9 Hog Rider", "5 Healer", "3 Super Wall Breaker", "3 Balloon", "2 Headhunter", "2 Wizard", "1 Yeti", "1 Baby Dragon", "1 Minion"],
      spells: ["3 Rage", "2 Healing", "1 Freeze"],
      cc: "9 Hog Rider + Freeze + Poison، وSiege Barracks (أو Flame Flinger من كلان أعلى)",
      heroes: "الملك: Giant Gauntlet + Rage Vial · الملكة: Frozen Arrow + Invisibility Vial · الواردن: Eternal Tome + Healing Tome · الرشامبيون: Seeking Shield + Royal Gem",
      steps: [
        "كوين تشارج: الملكة والهيلرز تفتح طريق على التاون هول والدفاعات الخطيرة.",
        "Miner وHog Rider يدخلوا ورا الطريق اللي اتفتح.",
        "تعويذة Healing على Hogs وسط الدفاعات، وتعويذة Freeze على Inferno.",
        "Headhunters ورا هيرو الخصم لو موجود."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th13-attack-strategy/" },

    { th: "TH13", title: "P.E.K.K.A Smash", style: "أرضي",
      troops: ["4 P.E.K.K.A", "6 Bowler", "5 Healer", "1 Ice Golem", "1 Apprentice Warden", "2 Super Wall Breaker", "2 Headhunter", "3 Balloon", "1 Baby Dragon", "1 Wizard", "1 Minion"],
      spells: ["2 Rage", "2 Freeze", "2 Skeleton", "1 Jump", "1 Poison"],
      cc: "Super Miner + 4 Hog Rider + Archer، وSiege Barracks",
      heroes: "الملك: Earthquake Boots + Spiky Ball · الملكة: Giant Arrow + Healer Puppet · الواردن: Eternal Tome + Rage Gem · الرشامبيون: Rocket Spear + Electro Boots",
      steps: [
        "الملك والواردن يفتحوا الجناب، وP.E.K.K.A والبولرز يدخلوا النص.",
        "تعويذة Jump يفتح الحجرة اللي في النص.",
        "تعويذة Rage جوه النص، وتعويذة Freeze على Inferno.",
        "تعويذة Skeleton تسحب ضرب الدفاعات، وتعويذة Poison للسكلتون المضاد."
      ],
      source: "1337Wiki — تحديث أكتوبر ٢٠٢٦",
      sourceUrl: "https://clash-of-clans.1337wiki.com/th13-attack-strategy/" }
  ]
};
