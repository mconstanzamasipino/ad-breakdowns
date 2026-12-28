/* Data of the node board: 4 ad ideas x 9 occasions x 3 products. 'ai' = [image, name, idea, occasion]; 'ads' = [file, idea, headline]; 'starts' holds only the beginning of each prompt. */
window.SYSTEM={
 "shots": [
  {
   "name": "Before and after",
   "about": "The mess on one side, the kit on the other. Nobody has to read to get it."
  },
  {
   "name": "Everything included",
   "about": "Every piece in the box, each one with its name."
  },
  {
   "name": "Bad idea, good idea",
   "about": "A useless invention next to the tool that solves it."
  },
  {
   "name": "One big line",
   "about": "A single product and a headline that does the selling."
  }
 ],
 "moments": [
  "New Year",
  "Valentine’s",
  "Easter",
  "Mother’s Day",
  "Spring",
  "Travel",
  "Autumn",
  "Halloween",
  "Christmas"
 ],
 "products": [
  {
   "name": "Mini Watercolor Kit",
   "ref": "ref-mini-kit",
   "what": "Sketchbook, walnut palette, 12 tubes, water brush, wristband, clip and box.",
   "ai": [
    [
     "ads/ai-mess",
     "The mess",
     0,
     null
    ],
    [
     "mini-kit-inside",
     "The pieces",
     1,
     null
    ],
    [
     "mini-kit-mothers-day",
     "Mother’s Day",
     null,
     3
    ]
   ],
   "ads": [
    [
     "kit-before-after",
     0,
     "Before Tobio’s, after Tobio’s"
    ],
    [
     "kit-seven-things",
     1,
     "7 things in the box. Talent isn’t one of them"
    ]
   ],
   "starts": [
    [
     "Top-down photo, thin gold ribbon and dried white petals around a painting table gone wrong: a tipped jar of muddy water, burst paint…",
     "Top-down photo, red rose petals and a kraft envelope around a painting table gone wrong: a tipped jar of muddy water, burst paint tubes…",
     "Top-down photo, small speckled eggs and daffodil petals around a painting table gone wrong: a tipped jar of muddy water, burst paint…",
     "Top-down photo, peony petals and a loose cotton ribbon around a painting table gone wrong: a tipped jar of muddy water, burst paint…",
     "Top-down photo, daisies and fresh green leaves around a painting table gone wrong: a tipped jar of muddy water, burst paint tubes, a…",
     "Top-down photo, a paper map corner and a few pebbles around a painting table gone wrong: a tipped jar of muddy water, burst paint tubes…",
     "Top-down photo, dry orange leaves and acorns around a painting table gone wrong: a tipped jar of muddy water, burst paint tubes, a…",
     "Top-down photo, mini pumpkins and dark dry leaves around a painting table gone wrong: a tipped jar of muddy water, burst paint tubes, a…",
     "Top-down photo, pine branches, pinecones and a little snow around a painting table gone wrong: a tipped jar of muddy water, burst paint…"
    ],
    [
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, thin gold…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, red rose…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, small…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, peony…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, daisies…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, a paper…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, dry…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, mini…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, pine…"
    ],
    [
     "Catalog photo of a useless invention: a party horn with a paintbrush taped to the end that sprays paint when you blow. Front view…",
     "Catalog photo of a useless invention: a dozen long paintbrushes tied up like a rose bouquet, impossible to hold. Front view, centered…",
     "Catalog photo of a useless invention: a paintbrush tied to a boiled egg as a handle. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a teapot with a paintbrush glued to the spout. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a garden hose clamped to a tiny paintbrush. Front view, centered, whole object in the frame, plain…",
     "Catalog photo of a useless invention: a full art easel strapped to a carry-on suitcase. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a garden rake with a paintbrush tied to every tooth. Front view, centered, whole object in the…",
     "Catalog photo of a useless invention: a carved pumpkin used as a water jar, leaking through its eyes. Front view, centered, whole object…",
     "Catalog photo of a useless invention: a paintbrush wrapped in so many string lights that nobody can grip it. Front view, centered, whole…"
    ],
    [
     "Front view of the gift box, closed, label facing the camera, alone on an even pale gold background, with thin gold ribbon and dried white…",
     "Front view of the gift box, closed, label facing the camera, alone on an even coral background, with red rose petals and a kraft envelope…",
     "Front view of the gift box, closed, label facing the camera, alone on an even butter yellow background, with small speckled eggs and…",
     "Front view of the gift box, closed, label facing the camera, alone on an even soft pink background, with peony petals and a loose cotton…",
     "Front view of the gift box, closed, label facing the camera, alone on an even sage green background, with daisies and fresh green leaves…",
     "Front view of the gift box, closed, label facing the camera, alone on an even sky blue background, with a paper map corner and a few…",
     "Front view of the gift box, closed, label facing the camera, alone on an even burnt orange background, with dry orange leaves and acorns…",
     "Front view of the gift box, closed, label facing the camera, alone on an even deep purple background, with mini pumpkins and dark dry…",
     "Front view of the gift box, closed, label facing the camera, alone on an even dark green background, with pine branches, pinecones and a…"
    ]
   ]
  },
  {
   "name": "50 Watercolor Set",
   "ref": "ref-set-50",
   "what": "Metal tin with 50 colors, two brushes, sponge and box.",
   "ai": [
    [
     "ads/ai-invention",
     "Useless invention",
     2,
     null
    ],
    [
     "set-50-valentines",
     "Valentine’s",
     null,
     1
    ],
    [
     "set-50-easter",
     "Easter",
     null,
     2
    ],
    [
     "set-50-spring",
     "Spring",
     null,
     4
    ]
   ],
   "ads": [
    [
     "set-invention",
     2,
     "Invented by someone who doesn’t paint, invented by someone who does"
    ],
    [
     "set-favorite",
     3,
     "Pick a favorite. We’ll wait."
    ]
   ],
   "starts": [
    [
     "Top-down photo, thin gold ribbon and dried white petals around a cheap paint set gone wrong: dried-out pans all mixed to brown, a brush…",
     "Top-down photo, red rose petals and a kraft envelope around a cheap paint set gone wrong: dried-out pans all mixed to brown, a brush with…",
     "Top-down photo, small speckled eggs and daffodil petals around a cheap paint set gone wrong: dried-out pans all mixed to brown, a brush…",
     "Top-down photo, peony petals and a loose cotton ribbon around a cheap paint set gone wrong: dried-out pans all mixed to brown, a brush…",
     "Top-down photo, daisies and fresh green leaves around a cheap paint set gone wrong: dried-out pans all mixed to brown, a brush with bent…",
     "Top-down photo, a paper map corner and a few pebbles around a cheap paint set gone wrong: dried-out pans all mixed to brown, a brush with…",
     "Top-down photo, dry orange leaves and acorns around a cheap paint set gone wrong: dried-out pans all mixed to brown, a brush with bent…",
     "Top-down photo, mini pumpkins and dark dry leaves around a cheap paint set gone wrong: dried-out pans all mixed to brown, a brush with…",
     "Top-down photo, pine branches, pinecones and a little snow around a cheap paint set gone wrong: dried-out pans all mixed to brown, a…"
    ],
    [
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, thin gold…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, red rose…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, small…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, peony…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, daisies…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, a paper…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, dry…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, mini…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, pine…"
    ],
    [
     "Catalog photo of a useless invention: a party horn with a paintbrush taped to the end that sprays paint when you blow. Front view…",
     "Catalog photo of a useless invention: a dozen long paintbrushes tied up like a rose bouquet, impossible to hold. Front view, centered…",
     "Catalog photo of a useless invention: a paintbrush tied to a boiled egg as a handle. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a teapot with a paintbrush glued to the spout. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a garden hose clamped to a tiny paintbrush. Front view, centered, whole object in the frame, plain…",
     "Catalog photo of a useless invention: a full art easel strapped to a carry-on suitcase. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a garden rake with a paintbrush tied to every tooth. Front view, centered, whole object in the…",
     "Catalog photo of a useless invention: a carved pumpkin used as a water jar, leaking through its eyes. Front view, centered, whole object…",
     "Catalog photo of a useless invention: a paintbrush wrapped in so many string lights that nobody can grip it. Front view, centered, whole…"
    ],
    [
     "Front view of the metal tin, open, all 50 colors facing the camera, alone on an even pale gold background, with thin gold ribbon and…",
     "Front view of the metal tin, open, all 50 colors facing the camera, alone on an even coral background, with red rose petals and a kraft…",
     "Front view of the metal tin, open, all 50 colors facing the camera, alone on an even butter yellow background, with small speckled eggs…",
     "Front view of the metal tin, open, all 50 colors facing the camera, alone on an even soft pink background, with peony petals and a loose…",
     "Front view of the metal tin, open, all 50 colors facing the camera, alone on an even sage green background, with daisies and fresh green…",
     "Front view of the metal tin, open, all 50 colors facing the camera, alone on an even sky blue background, with a paper map corner and a…",
     "Front view of the metal tin, open, all 50 colors facing the camera, alone on an even burnt orange background, with dry orange leaves and…",
     "Front view of the metal tin, open, all 50 colors facing the camera, alone on an even deep purple background, with mini pumpkins and dark…",
     "Front view of the metal tin, open, all 50 colors facing the camera, alone on an even dark green background, with pine branches, pinecones…"
    ]
   ]
  },
  {
   "name": "Tobio the Cat",
   "ref": "ref-tobio-cat",
   "what": "Bamboo hoop, printed fabric, thread, needles, threader, scissors and box.",
   "ai": [
    [
     "ads/ai-pieces",
     "The pieces",
     1,
     null
    ],
    [
     "tobio-cat-mothers-day",
     "Mother’s Day",
     null,
     3
    ],
    [
     "tobio-cat-autumn",
     "Autumn",
     null,
     6
    ],
    [
     "tobio-cat-halloween",
     "Halloween",
     null,
     7
    ]
   ],
   "ads": [
    [
     "cat-already-drawn",
     0,
     "The hard part’s already drawn"
    ],
    [
     "cat-assembly",
     1,
     "One cat. Some assembly required"
    ]
   ],
   "starts": [
    [
     "Top-down photo, thin gold ribbon and dried white petals around an embroidery project gone wrong: thread in one big knot, wrinkled fabric…",
     "Top-down photo, red rose petals and a kraft envelope around an embroidery project gone wrong: thread in one big knot, wrinkled fabric, a…",
     "Top-down photo, small speckled eggs and daffodil petals around an embroidery project gone wrong: thread in one big knot, wrinkled fabric…",
     "Top-down photo, peony petals and a loose cotton ribbon around an embroidery project gone wrong: thread in one big knot, wrinkled fabric…",
     "Top-down photo, daisies and fresh green leaves around an embroidery project gone wrong: thread in one big knot, wrinkled fabric, a bent…",
     "Top-down photo, a paper map corner and a few pebbles around an embroidery project gone wrong: thread in one big knot, wrinkled fabric, a…",
     "Top-down photo, dry orange leaves and acorns around an embroidery project gone wrong: thread in one big knot, wrinkled fabric, a bent…",
     "Top-down photo, mini pumpkins and dark dry leaves around an embroidery project gone wrong: thread in one big knot, wrinkled fabric, a…",
     "Top-down photo, pine branches, pinecones and a little snow around an embroidery project gone wrong: thread in one big knot, wrinkled…"
    ],
    [
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, thin gold…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, red rose…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, small…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, peony…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, daisies…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, a paper…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, dry…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, mini…",
     "Every piece of the kit seen from above, sharp and well apart, on an even pale grey background, ready to cut out. In one corner, pine…"
    ],
    [
     "Catalog photo of a useless invention: a needle glued to a party horn. Front view, centered, whole object in the frame, plain grey studio…",
     "Catalog photo of a useless invention: an embroidery hoop bent into a heart, so the fabric hangs loose. Front view, centered, whole object…",
     "Catalog photo of a useless invention: an egg cup full of needles, points up. Front view, centered, whole object in the frame, plain grey…",
     "Catalog photo of a useless invention: an oven mitt with a needle sewn to the thumb. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a garden trowel with a thread hole drilled in it. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: an embroidery hoop taped inside an open suitcase. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a rake threaded with yarn like a giant needle. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a plastic skeleton hand taped around a needle. Front view, centered, whole object in the frame…",
     "Catalog photo of a useless invention: a candy cane with a thread hole drilled in it. Front view, centered, whole object in the frame…"
    ],
    [
     "Front view of the bamboo hoop with the cat drawn in blue on the fabric, alone on an even pale gold background, with thin gold ribbon and…",
     "Front view of the bamboo hoop with the cat drawn in blue on the fabric, alone on an even coral background, with red rose petals and a…",
     "Front view of the bamboo hoop with the cat drawn in blue on the fabric, alone on an even butter yellow background, with small speckled…",
     "Front view of the bamboo hoop with the cat drawn in blue on the fabric, alone on an even soft pink background, with peony petals and a…",
     "Front view of the bamboo hoop with the cat drawn in blue on the fabric, alone on an even sage green background, with daisies and fresh…",
     "Front view of the bamboo hoop with the cat drawn in blue on the fabric, alone on an even sky blue background, with a paper map corner and…",
     "Front view of the bamboo hoop with the cat drawn in blue on the fabric, alone on an even burnt orange background, with dry orange leaves…",
     "Front view of the bamboo hoop with the cat drawn in blue on the fabric, alone on an even deep purple background, with mini pumpkins and…",
     "Front view of the bamboo hoop with the cat drawn in blue on the fabric, alone on an even dark green background, with pine branches…"
    ]
   ]
  }
 ]
};
