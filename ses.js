// Komik sesler. Önce hesapla üretilen yedekler, sonda Wikimedia Commons'tan gelen gerçek kayıtlar.
const HZ = 24000;
const SES = (() => {
  const T = 2 * Math.PI, bos = s => new Float32Array(s * HZ | 0), gur = () => Math.random() * 2 - 1;
  // noktalar arası düz geçiş: yol([[0, 300], [.5, 100]])
  const yol = n => t => { if (t <= n[0][0]) return n[0][1]; for (let i = 1; i < n.length; i++) if (t < n[i][0]) { const [a, x] = n[i - 1], [b, y] = n[i]; return x + (y - x) * (t - a) / (b - a); } return n[n.length - 1][1]; };
  const kat = (a, b, bas = 0, g = 1) => { const k = bas * HZ | 0; for (let i = 0; i < b.length && i + k < a.length; i++) a[i + k] += b[i] * g; return a; };
  // zamanla kayan bant geçiren süzgeç
  const suz = (x, f, q) => { const y = new Float32Array(x.length); let a = 0, b = 0; for (let i = 0; i < x.length; i++) { const g = Math.tan(Math.PI * Math.min(f(i / HZ), HZ * .45) / HZ), k = 1 / q, d = 1 / (1 + g * (g + k)), v = (x[i] - a * (g + k) - b) * d, bp = v * g + a, lp = bp * g + b; a = v * g + bp; b = bp * g + lp; y[i] = bp * k; } return y; };
  const AA = [[800, 1], [1200, .7], [2700, .35]], II = [[320, 1], [2300, .5], [3000, .3]], OO = [[480, 1], [850, .6], [2500, .15]], EE = [[550, 1], [1850, .6], [2600, .3]], UU = [[330, 1], [750, .4], [2300, .1]];
  // insan sesi benzeri: gırtlak darbesi + ünlü süzgeçleri; b verilirse a'dan b'ye kayar
  const gir = (s, f0, zarf, a, b = a, boy = 1, hisir = .04, titre = 0) => {
    const x = bos(s); let p = 0; for (let i = 0; i < x.length; i++) { const t = i / HZ; p += f0(t) * (1 + titre * Math.sin(T * 6 * t) + .012 * gur()) / HZ; p -= p | 0; x[i] = ((p < .6 ? Math.sin(Math.PI * p / .6) ** 2 : 0) - (p > .55 && p < .63 ? .9 : 0) + hisir * gur()) * zarf(t); }
    const y = bos(s); a.forEach(([f, g], k) => kat(y, suz(x, t => boy * (f + (b[k][0] - f) * Math.min(1, t / s)), 7), 0, g)); return y;
  };
  const ton = (s, f, z, dalga = p => Math.sin(T * p)) => { const x = bos(s); let p = 0; for (let i = 0; i < x.length; i++) { const t = i / HZ; p += f(t) / HZ; x[i] = dalga(p) * z(t); } return x; };
  const testere = p => 2 * (p - Math.floor(p)) - 1, son = (s, h = 8) => t => Math.min(1, t * 90) * Math.exp(-h * t) * Math.min(1, Math.max(0, (s - t) * 40));
  const zarf = (s, a = .02, b = .08) => t => Math.max(0, Math.min(1, t / a, (s - t) / b));
  const bakir = (s, f, z) => { let v = ton(s, t => f(t) * (1 + .012 * Math.sin(T * 5.5 * t) * Math.min(1, t * 3)), z, testere); return suz(kat(v, ton(s, t => f(t) * 1.004, z, testere)), t => 500 + 1300 * z(t), .8); };
  const hisirti = (s, f, q, z) => { const x = bos(s); for (let i = 0; i < x.length; i++) x[i] = gur() * z(i / HZ); return suz(x, t => f, q); };
  const gulus = (n, f, boy, ara, un) => { const x = bos(n * ara + .3); for (let i = 0; i < n; i++) { const g = f * (1.25 - .45 * i / n); kat(x, hisirti(.07, 1800 * boy, 1, zarf(.07)), i * ara, .35); kat(x, gir(ara * .72, yol([[0, g * 1.15], [ara, g * .85]]), zarf(ara * .72, .015, .06), un, un, boy, .1), i * ara + .035); } return x; };
  const zil = (s, f, h) => { const x = bos(s); [1, 2, 3.01, 4.2].forEach((k, i) => kat(x, ton(s, () => f * k, son(s, h * (1 + i * .5))), 0, 1 / (i + 1))); return x; };
  return [
    ["Faaah", () => { const x = bos(1.5); kat(x, hisirti(.16, 5200, .7, zarf(.16, .03, .05)), 0, .5); return kat(x, gir(1.34, yol([[0, 300], [.12, 520], [.5, 470], [1.34, 190]]), zarf(1.34, .03, .35), AA, AA, 1.05, .18, .03), .11, 1.4); }],
    ["Pırt", () => { const s = .95, f = yol([[0, 95], [.15, 130], [.5, 80], [.75, 120], [.95, 60]]), x = ton(s, t => f(t) * (1 + .25 * Math.sin(T * 11 * t)), zarf(s, .01, .12), p => (p % 1 < .35 ? 1 : -.4) * (.7 + .3 * Math.random())); return kat(suz(x, () => 420, .9), suz(x, () => 1100, 1.5), 0, .6); }],
    ["Geğirti", () => { const s = 1.1; return gir(s, t => yol([[0, 70], [.3, 95], [1.1, 48]])(t) * (1 + .3 * gur()), zarf(s, .04, .2), OO, AA, .85, .25); }],
    ["Boing", () => { const s = 1; return ton(s, t => 170 + 150 * t + 95 * Math.sin(T * 13 * t) * Math.exp(-2.5 * t), son(s, 3.2), p => Math.sin(T * p) + .4 * Math.sin(T * 2 * p) + .2 * Math.sin(T * 3 * p)); }],
    ["Hüsran", () => { const x = bos(2.3), n = [[0, 311, .38], [.42, 294, .38], [.84, 277, .38], [1.26, 262, 1]]; n.forEach(([b, f, s], i) => kat(x, bakir(s, t => i === 3 ? f * (1 - .1 * t + .03 * Math.sin(T * 5 * t)) : f, zarf(s, .04, .1)), b)); return x; }],
    ["Kötü kahkaha", () => gulus(7, 135, .85, .25, AA)],
    ["Cin kahkahası", () => gulus(12, 520, 1.45, .115, II)],
    ["Korna", () => { const x = bos(1.5); [[0, .16], [.21, .16], [.42, 1]].forEach(([b, s]) => [466, 587, 470].forEach(f => kat(x, ton(s, t => f * (1 + .04 * Math.exp(-t * 25)), zarf(s, .008, .06), testere), b, .5))); return x; }],
    ["Ba dum tıs", () => { const x = bos(1.4), d = f => ton(.25, t => f * (.6 + .6 * Math.exp(-t * 30)), son(.25, 16)); kat(x, d(210), 0, 1.2); kat(x, d(150), .16, 1.3); kat(x, d(75), .4, 1.2); return kat(x, hisirti(.95, 7000, .5, son(.95, 5)), .4, 1.3); }],
    ["Cırcır böceği", () => { const x = bos(2); for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) kat(x, ton(.035, () => 4300, zarf(.035, .008, .015)), k * .62 + i * .055); return x; }],
    ["Tadaa", () => { const x = bos(1.5); [[0, .13], [.17, 1.25]].forEach(([b, s]) => [392, 494, 587, 784].forEach(f => kat(x, bakir(s, () => f, zarf(s, .015, s > 1 ? .5 : .04)), b, .5))); return x; }],
    ["Düşüş", () => { const x = bos(1.6); kat(x, ton(1.15, yol([[0, 1500], [1.15, 260]]), zarf(1.15, .03, .05), p => Math.sin(T * p) + .15 * Math.sin(T * 2 * p)), 0, .7); kat(x, ton(.4, t => 70 + 90 * Math.exp(-t * 25), son(.4, 9)), 1.17, 1.3); return kat(x, hisirti(.3, 700, .6, son(.3, 14)), 1.17, 1.2); }],
    ["Dan dan daaan", () => { const x = bos(2.6); [[0, 196, .3], [.36, 196, .3], [.72, 156, 1.8]].forEach(([b, f, s]) => [f / 2, f, f * 1.2].forEach(g => kat(x, bakir(s, () => g, zarf(s, .02, s > 1 ? .7 : .06)), b, .6))); return x; }],
    ["Miyav", () => { const x = bos(1.05); kat(x, gir(.55, yol([[0, 430], [.25, 680], [.55, 640]]), zarf(.55, .06, .02), II, AA, 1.35, .05, .02)); return kat(x, gir(.5, yol([[0, 640], [.5, 380]]), zarf(.5, .02, .25), AA, UU, 1.35, .05, .02), .53); }],
    ["Horoz", () => { const x = bos(1.95); [[0, .14, 520, 560], [.18, .16, 640, 690], [.38, .3, 720, 860], [.72, 1.15, 880, 520]].forEach(([b, s, f, g]) => kat(x, gir(s, yol([[0, f], [s * .4, Math.max(f, g) * 1.05], [s, g]]), zarf(s, .02, s > 1 ? .4 : .04), EE, OO, 1.4, .16, .025), b)); return x; }],
    ["Alkış", () => { const s = 2.2, x = bos(s); for (let i = 0; i < 170; i++) { const b = Math.random() * (s - .1), g = Math.min(1, b * 4, (s - b) * 1.6); kat(x, hisirti(.045, 900 + 1300 * Math.random(), 1.2, son(.045, 70)), b, g * (.5 + Math.random())); } return x; }],
    ["Pop", () => ton(.13, t => 320 + 900 * Math.min(1, t * 12), son(.13, 22))],
    ["Çan", () => zil(1.4, 880, 3.2)],
  ].map(([ad, uret]) => ({ ad, uret: () => { const x = uret(); let m = 1e-6; for (const v of x) m = Math.max(m, Math.abs(v)); for (let i = 0; i < x.length; i++) x[i] = Math.tanh(1.7 * x[i] / m) * .8; return x; } }));
})();
const sesNo = ad => SES.findIndex(s => s.ad === ad);
// Gerçek kayıtlar: serbest lisanslı, ilk açılışta indirilip telefonda saklanır. İnmediyse hesapla üretilen ses çalar.
// [ad, adres, dosya, kaydeden, lisans, başlangıç sn, süre sn, yedek ses]
const KAYIT = [
  ["Pırt", "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/cf/Fart.ogg/Fart.ogg.mp3", "Fart.ogg", "El Charpi", "CC BY-SA 4.0", 0, 2, "Pırt"],
  ["Geğirti", "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/54/Burp.ogg/Burp.ogg.mp3", "Burp.ogg", "ezwa", "Kamu malı", 0, 2, "Geğirti"],
  ["Boing", "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/Boing_raw.ogg/Boing_raw.ogg.mp3", "Boing raw.ogg", "cfork", "CC BY 4.0", 0, 2, "Boing"],
  ["Hüsran", "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/35/Sad_Trombone-Joe_Lamb-665429450.ogg/Sad_Trombone-Joe_Lamb-665429450.ogg.mp3", "Sad Trombone-Joe Lamb-665429450.ogg", "Joe Lamb", "CC BY 3.0", 0, 4.3, "Hüsran"],
  ["Ba dum tıs", "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_assorted_rimshots_-_Kdum-keesh.wav/Kevin_MacLeod_assorted_rimshots_-_Kdum-keesh.wav.mp3", "Kevin MacLeod assorted rimshots - Kdum-keesh.wav", "Kevin MacLeod", "CC BY 3.0", 0, 3, "Ba dum tıs"],
  ["Miyav", "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/62/Meow.ogg/Meow.ogg.mp3", "Meow.ogg", "Dcrosby", "CC BY-SA 3.0", 0, 1, "Miyav"],
  ["Horoz", "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c5/Small_rooster_crowing.ogg/Small_rooster_crowing.ogg.mp3", "Small rooster crowing.ogg", "alys", "Kamu malı", 0, 3.5, "Horoz"],
  ["Alkış", "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6d/277021_sandermotions_applause-2.wav/277021_sandermotions_applause-2.wav.mp3", "277021 sandermotions applause-2.wav", "Sandermotions", "CC0", 0, 4, "Alkış"],
  ["Uzun pırt", "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d1/Flatulence.wav/Flatulence.wav.mp3", "Flatulence.wav", "JohnSumisu", "CC BY-SA 3.0", 0, 3.5, "Pırt"],
  ["Kahkaha", "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/69/Laugh.wav/Laugh.wav.mp3", "Laugh.wav", "Abduhlamidala", "CC BY-SA 4.0", 0, 1.5, "Kötü kahkaha"],
  ["Toplu gülme", "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/af/Menschen-Lachen.ogg/Menschen-Lachen.ogg.mp3", "Menschen-Lachen.ogg", "Geckomove", "CC BY-SA 4.0", 0, 4.8, "Cin kahkahası"],
  ["Kıkırdama", "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d8/Giggling.ogg/Giggling.ogg.mp3", "Giggling.ogg", "Jeuwre", "CC BY-SA 4.0", 0, 4, "Cin kahkahası"],
  ["Çığlık", "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d9/Wilhelm_Scream.ogg/Wilhelm_Scream.ogg.mp3", "Wilhelm Scream.ogg", "Sheb Wooley (muhtemelen)", "CC0", 0, 1.7, "Faaah"],
  ["Aaah", "https://upload.wikimedia.org/wikipedia/commons/3/32/UncleSigmund_-_ahhh_%28cc0%29_%28freesound%29.mp3", "UncleSigmund - ahhh (cc0) (freesound).mp3", "UncleSigmund", "CC0", 0, 2.7, "Faaah"],
  ["Keçi çığlığı", "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f8/Ch%C3%A8vre_Angora_cri.ogg/Ch%C3%A8vre_Angora_cri.ogg.mp3", "Chèvre Angora cri.ogg", "Pitchpanther", "CC BY-SA 4.0", 0, 1.6, "Faaah"],
  ["Eşek", "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/25/157763_felix-blume_a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav/157763_felix-blume_a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav.mp3", "157763 felix-blume a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav", "felix-blume", "CC0", 0, 5, "Horoz"],
  ["Sırtlan", "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/de/Giggling_call_of_a_spotted_hyena_%28Crocuta_crocuta%29_-_1472-6785-10-9-S4.oga/Giggling_call_of_a_spotted_hyena_%28Crocuta_crocuta%29_-_1472-6785-10-9-S4.oga.mp3", "Giggling call of a spotted hyena (Crocuta crocuta) - 1472-6785-10-9-S4.oga", "Mathevon N. ve ark.", "CC BY 2.0", 0, 1.1, "Cin kahkahası"],
  ["Kaz sürüsü", "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/15/Screaming_geese.ogg/Screaming_geese.ogg.mp3", "Screaming geese.ogg", "Filo gèn'", "CC BY-SA 4.0", 0, 4, "Korna"],
  ["Yaşasın", "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1b/Clapping_hurray_%28cropped%29.oga/Clapping_hurray_%28cropped%29.oga.mp3", "Clapping hurray (cropped).oga", "Starlite", "Kamu malı", 0, 4, "Alkış"],
];
// yeni adlar sona eklenir ki eski sürümlü telefonlarla ses numaraları karışmasın
KAYIT.forEach(([ad, url, , , , bas, sur, yedek]) => { let s = SES[sesNo(ad)]; if (!s) SES.push(s = { ad, uret: SES[sesNo(yedek)].uret }); s.kayit = { url, bas, sur }; });
