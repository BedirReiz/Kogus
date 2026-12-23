// Tepki kartlarının çizimi: karakter + göz + ağız + ek
const ZEMIN = ["#ff7a59", "#2f9c95", "#f4b400", "#5b5fc7", "#e85d8a", "#d8412f", "#3b7dd8", "#7fae3c"];
const K = "#1d1320", st = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const GOVDE = {
  kedi: `<path d="M48 78 42 26 78 52Q100 45 122 52L158 26 152 78Q166 112 152 150 140 190 100 190 60 190 48 150 34 112 48 78Z" fill="#f3ede2" ${st}/><path d="M42 26 78 52 50 74Z" fill="#b98a5e"/><path d="M122 52Q150 60 152 78L158 26Z" fill="#b98a5e"/><path d="M26 118 50 122M26 138 50 134M174 118 150 122M174 138 150 134" ${st} stroke-width="3"/>`,
  yumurta: `<path d="M100 22C140 22 164 82 164 122 164 164 136 190 100 190S36 164 36 122C36 82 60 22 100 22Z" fill="#fff7ea" ${st}/><path d="M42 160 62 154 80 168 100 156 120 168 138 154 158 160Q142 190 100 190T42 160Z" fill="#9ad1f5" ${st}/>`,
  kirpi: `<path d="M100 14 114 34 136 20 142 44 168 40 164 66 188 76 174 96 192 116 172 128 180 154 154 156 146 188H54L46 156 20 154 28 128 8 116 26 96 12 76 36 66 32 40 58 44 64 20 86 34Z" fill="#7a4b32" ${st}/><ellipse cx="100" cy="122" rx="56" ry="60" fill="#f6d7ae" ${st}/>`,
  cay: `<path d="M62 30H138Q146 66 130 100 122 128 144 180H56Q78 128 70 100 54 66 62 30Z" fill="#fff" fill-opacity=".55" ${st}/><path d="M61 52H139Q142 78 130 100 122 128 142 176H58Q78 128 70 100 58 78 61 52Z" fill="#c8391b"/><path d="M62 30H138Q146 66 130 100 122 128 144 180H56Q78 128 70 100 54 66 62 30Z" fill="none" ${st}/><ellipse cx="100" cy="184" rx="70" ry="11" fill="#fff" ${st}/>`,
  robot: `<path d="M100 40V16" ${st}/><circle cx="100" cy="14" r="8" fill="#ffd23f" ${st}/><rect x="18" y="86" width="18" height="40" rx="6" fill="#8b97a8" ${st}/><rect x="164" y="86" width="18" height="40" rx="6" fill="#8b97a8" ${st}/><rect x="34" y="40" width="132" height="126" rx="22" fill="#c9d3df" ${st}/><rect x="48" y="58" width="104" height="90" rx="14" fill="#f2f7fb"/><path d="M70 168V190M130 168V190" ${st} stroke-width="12"/>`,
  tost: `<path d="M40 74Q20 34 66 30H134Q180 34 160 74V176Q160 188 148 188H52Q40 188 40 176Z" fill="#c98236" ${st}/><path d="M54 78Q38 46 70 44H130Q162 46 146 78V166Q146 174 138 174H62Q54 174 54 166Z" fill="#ffe2a8"/><path d="M40 176H160V186Q152 204 144 188 130 198 118 188H52Q40 188 40 176Z" fill="#ffc928" ${st}/>`,
  baykus: `<path d="M44 34 74 48Q100 40 126 48L156 34Q170 90 158 140 146 190 100 190 54 190 42 140 30 90 44 34Z" fill="#8d6b9f" ${st}/><circle cx="74" cy="92" r="31" fill="#f1e6d2"/><circle cx="126" cy="92" r="31" fill="#f1e6d2"/><path d="M34 112Q22 150 48 168M166 112Q178 150 152 168" fill="none" ${st}/>`,
  patates: `<path d="M62 34Q104 8 144 42 176 72 166 118 160 176 108 190 56 196 38 146 24 74 62 34Z" fill="#d9a55c" ${st}/><g fill="#a87434"><ellipse cx="62" cy="62" rx="5" ry="3"/><ellipse cx="146" cy="142" rx="6" ry="4"/><ellipse cx="66" cy="162" rx="5" ry="4"/><ellipse cx="128" cy="42" rx="4" ry="3"/></g>`,
  horoz: `<path d="M70 44Q62 10 84 20 92 0 104 18 124 4 124 24 144 20 132 48Z" fill="#e02b2b" ${st}/><path d="M100 38Q152 40 154 100 172 188 100 190 28 188 46 100 48 40 100 38Z" fill="#fff" ${st}/><path d="M86 146Q78 176 92 176 100 176 100 156 100 176 108 176 122 176 114 146Z" fill="#e02b2b" ${st}/>`,
  kaktus: `<path d="M64 106H44Q30 106 30 90V74M136 126H158Q172 126 172 110V88" fill="none" ${st} stroke-width="32"/><path d="M64 106H44Q30 106 30 90V74M136 126H158Q172 126 172 110V88" fill="none" stroke="#5fa845" stroke-width="22" stroke-linecap="round"/><path d="M54 160V74Q54 26 100 26T146 74V160Z" fill="#5fa845" ${st}/><path d="M46 156H154L144 192H56Z" fill="#c9603a" ${st}/><circle cx="100" cy="24" r="11" fill="#ff8fb8" ${st}/>`,
  hayalet: `<path d="M38 186V96Q38 24 100 24T162 96V186L142 170 121 188 100 170 79 188 58 170Z" fill="#f4f1ff" ${st}/>`,
};
const goz = (x, y, r, p, dx = 0) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.1}" fill="#fff" ${st} stroke-width="4"/><circle cx="${x + dx}" cy="${y}" r="${p}" fill="${K}"/>`;
const GOZ = {
  yan: goz(76, 92, 15, 6, 8) + goz(124, 92, 15, 6, 8),
  yuvarlak: goz(76, 92, 15, 6) + goz(124, 92, 15, 6),
  dev: goz(73, 90, 21, 4) + goz(127, 90, 21, 4),
  donuk: goz(76, 92, 16, 5, -7) + goz(124, 92, 16, 5, 7),
  kapali: `<path d="M60 92Q75 106 90 92M110 92Q125 106 140 92" fill="none" ${st}/>`,
  kizgin: goz(76, 95, 14, 6, 3) + goz(124, 95, 14, 6, -3) + `<path d="M54 72 92 86M146 72 108 86" ${st} stroke-width="8"/>`,
  bikkin: goz(76, 92, 15, 6) + goz(124, 92, 15, 6) + `<path d="M58 87H94M106 87H142" ${st} stroke-width="8"/>`,
  yas: goz(76, 92, 16, 9) + goz(124, 92, 16, 9) + `<circle cx="80" cy="87" r="4" fill="#fff"/><circle cx="128" cy="87" r="4" fill="#fff"/><path d="M58 70 84 62M142 70 116 62" ${st}/>`,
  gozluk: `<path d="M48 78H152L146 104Q142 112 128 112 110 112 106 90H94Q90 112 72 112 58 112 54 104Z" fill="${K}" ${st}/><path d="M64 86 78 100M118 86 132 100" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
};
const AGIZ = {
  duz: `<path d="M84 132H116" ${st}/>`, gul: `<path d="M76 126Q100 150 124 126" fill="none" ${st}/>`,
  asik: `<path d="M80 140Q100 120 120 140" fill="none" ${st}/>`, o: `<ellipse cx="100" cy="136" rx="11" ry="14" fill="${K}"/>`,
  dalga: `<path d="M72 134Q79 124 86 134T100 134 114 134 128 134" fill="none" ${st}/>`,
  sirit: `<path d="M72 124Q100 132 128 124 124 150 100 150T72 124Z" fill="#fff" ${st}/><path d="M86 129V147M100 130V150M114 129V147" stroke="${K}" stroke-width="3"/>`,
  bagir: `<path d="M74 122H126Q132 164 100 164T74 122Z" fill="#7a1022" ${st}/><path d="M84 154Q100 140 116 154 110 164 100 164T84 154Z" fill="#ff7d8f"/>`,
  kahkaha: `<path d="M68 120H132Q130 158 100 158T68 120Z" fill="#7a1022" ${st}/><path d="M74 122H126V131H74Z" fill="#fff"/><path d="M82 150Q100 138 118 150 110 158 100 158T82 150Z" fill="#ff7d8f"/>`,
};
const EK = {
  ter: `<path d="M168 40Q182 60 168 68 154 60 168 40Z" fill="#8fdcff" ${st} stroke-width="4"/>`,
  yas: `<path d="M62 112Q52 134 62 142 74 134 62 112ZM140 112Q130 134 140 142 152 134 140 112Z" fill="#6cc9ff" ${st} stroke-width="3"/>`,
  soru: `<path d="M164 34Q164 18 178 18T190 32Q190 42 178 46V56" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="178" cy="70" r="5" fill="#fff"/>`,
  z: `<path d="M156 30H174L156 50H174M178 6H192L178 22H192" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`,
  yildiz: ["22 36", "180 30", "16 150"].map(p => `<path transform="translate(${p})" d="M0-15 4-4 15 0 4 4 0 15-4 4-15 0-4-4Z" fill="#fff"/>`).join(""),
  alev: `<path d="M70 26Q60 4 78-8 78 6 88 4 90-14 104-20 102-2 114 0 122-6 122-12 138 6 128 26Q100 14 70 26Z" fill="#ffb21e" ${st}/>`,
  buhar: `<path d="M76 16Q66 4 76-8T76-30M100 14Q90 2 100-10T100-32M124 16Q114 4 124-8T124-30" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>`,
  cizgi: `<path d="M-14 70H18M-22 104H10M-14 138H18" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
};
const isin = Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7, f = q => (100 + 330 * Math.cos(q)).toFixed(0) + " " + (105 + 330 * Math.sin(q)).toFixed(0); return `M100 105 ${f(a)} ${f(a + .22)}Z`; }).join("");
const cizKarakter = k => GOVDE[k.c] + GOZ[k.e] + AGIZ[k.m] + (EK[k.x] || "") + (k.c === "horoz" ? `<path d="M88 108 100 100 112 108 100 119Z" fill="#ffb21e" ${st} stroke-width="4"/>` : "") + (k.c === "baykus" && k.m !== "o" ? `<path d="M93 106H107L100 117Z" fill="#ffb21e" ${st} stroke-width="3"/>` : "");
const cizKart = k => `<svg viewBox="-20 -40 240 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-200" y="-200" width="700" height="700" fill="${ZEMIN[k.b]}"/><path d="${isin}" fill="#fff" opacity=".13"/><ellipse cx="100" cy="194" rx="66" ry="9" fill="#000" opacity=".22"/>${cizKarakter(k)}</svg>`;
