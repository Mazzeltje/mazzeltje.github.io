// 't Mazzeltje: feestelijk welkomstscherm bij het openen van de app.
// Kerst (15 t/m 26 dec), jaarwisseling (27 t/m 31 dec), nieuwjaar (1 t/m 8 jan), Pasen (Goede Vrijdag t/m 2e Paasdag) en je eigen verjaardag.
// Op de verjaardag zelf "Gefeliciteerd"; wie die dag niet keek, krijgt de 2 dagen erna één keer "Nog gefeliciteerd".
// Plus eigen welkomstschermen (foto of filmpje) die de wedstrijdleider plaatst.
// Eén welkomstscherm per dag; tik ergens (of wacht een paar seconden) en de app gaat gewoon verder.
// Bekijken op een andere dag: zet ?feest=kerst (of jaarwisseling, nieuwjaar, pasen, jarig, nog) achter de link.
(function () {
  // logo naast feest.js, ook als het scorebord (map scorebord/) dit bestand laadt
  const LOGO = new URL('logo.png', (document.currentScript && document.currentScript.src) || location.href).href;
  const pad = n => String(n).padStart(2, '0');
  const dag = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

  // Paaszondag (algoritme van Meeus)
  function pasen(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mnd = Math.floor((h + l - 7 * m + 114) / 31), dg = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mnd - 1, dg);
  }

  // welk feest is het vandaag? (verjaardag gaat voor)
  function welk(nu, jarig) {
    if (jarig) return 'jarig';
    const m = nu.getMonth() + 1, d = nu.getDate();
    if (m === 12 && d >= 15 && d <= 26) return 'kerst';
    if (m === 12 && d >= 27) return 'jaarwisseling';
    if (m === 1 && d <= 8) return 'nieuwjaar';
    const p = pasen(nu.getFullYear()), van = new Date(p), tot = new Date(p);
    van.setDate(p.getDate() - 2); tot.setDate(p.getDate() + 1);
    const vd = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate());
    if (vd >= van && vd <= tot) return 'pasen';
    return null;
  }

  const css = `
#feest{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;
 font-family:"Nunito Sans","Segoe UI",Arial,sans-serif;color:#fff;text-align:center;opacity:0;transition:opacity .45s;-webkit-tap-highlight-color:transparent}
#feest.aan{opacity:1}#feest.weg{opacity:0}
#feest canvas{position:absolute;inset:0;width:100%;height:100%}
#feest .fz{position:relative;z-index:2;padding:24px;max-width:560px;perspective:700px;pointer-events:none}
#feest .fl{width:86px;height:auto;background:#fff;border-radius:16px;padding:6px 10px;box-shadow:0 6px 24px #0006;margin-bottom:14px;animation:fIn .8s both}
#feest .f3{display:block;font-weight:900;line-height:1.02;letter-spacing:.01em;transform-style:preserve-3d;animation:fDraai 4.5s ease-in-out infinite,fOp .9s .15s both}
#feest .f3 span{display:block}
#feest .ft{font-size:20px;font-weight:700;margin-top:14px;text-shadow:0 2px 8px #0008;animation:fIn .9s .5s both}
#feest .fn{font-size:15px;opacity:.9;margin-top:10px;animation:fIn .9s .8s both}
#feest .fv{position:absolute;z-index:2;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom));font-size:14px;opacity:.75;animation:fIn 1s 1.5s both}
@keyframes fIn{from{opacity:0;transform:translateY(18px) scale(.92)}to{opacity:1}}
@keyframes fOp{from{opacity:0}to{opacity:1}}
@keyframes fDraai{0%,100%{transform:rotateY(-16deg) rotateX(8deg)}50%{transform:rotateY(16deg) rotateX(-4deg)}}
#feest.kerst{background:radial-gradient(ellipse at 50% 30%,#173a7a 0%,#0b1f6b 45%,#050c2c 100%)}
#feest.kerst .f3{font-size:clamp(40px,12vw,72px);color:#ffe600;
 text-shadow:0 1px 0 #e0b400,0 2px 0 #d1a400,0 3px 0 #c29500,0 4px 0 #b38600,0 5px 0 #a47700,0 6px 0 #956800,0 12px 24px #000a,0 0 40px #ffe60066}
#feest.jaarwisseling{background:radial-gradient(ellipse at 50% 100%,#2a1d6a 0%,#0b1f6b 50%,#050c2c 100%)}
#feest.jaarwisseling .f3{font-size:clamp(40px,12vw,70px);color:#ffe600;
 text-shadow:0 1px 0 #e0b400,0 2px 0 #d1a400,0 3px 0 #c29500,0 4px 0 #b38600,0 5px 0 #a47700,0 6px 0 #956800,0 12px 24px #000a,0 0 40px #ffe60066}
#feest.media{background:#000}
#feest.media .fm{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;animation:fOp .6s both}
#feest.media .fz{align-self:flex-end;margin-bottom:calc(56px + env(safe-area-inset-bottom))}
#feest.media .ft{background:#0009;border-radius:14px;padding:8px 14px;display:inline-block}
#feest .fgeluid{position:absolute;z-index:3;top:calc(14px + env(safe-area-inset-top));right:14px;border:0;border-radius:22px;background:#0008;color:#fff;font:inherit;font-size:15px;padding:9px 14px;cursor:pointer}
#feest.nieuwjaar{background:radial-gradient(ellipse at 50% 100%,#1d2f7a 0%,#0a1240 55%,#02040f 100%)}
#feest.nieuwjaar .f3{font-size:clamp(36px,10vw,60px)}
#feest.nieuwjaar .fj{font-size:clamp(70px,24vw,140px);color:#ffe600;
 text-shadow:0 1px 0 #e0b400,0 2px 0 #d1a400,0 3px 0 #c29500,0 4px 0 #b38600,0 5px 0 #a47700,0 6px 0 #956800,0 7px 0 #875a00,0 14px 28px #000c,0 0 50px #ffe60055}
#feest.pasen{background:linear-gradient(180deg,#bfe6ff 0%,#e9f7ff 55%,#c9eeb0 56%,#9ed97f 100%);color:#0b1f6b}
#feest.pasen .f3{font-size:clamp(44px,13vw,78px);color:#ff7eb6;
 text-shadow:0 1px 0 #f06aa5,0 2px 0 #e05a95,0 3px 0 #d04c86,0 4px 0 #c03f78,0 5px 0 #b0336b,0 10px 18px #0004}
#feest.pasen .ft{color:#0b1f6b;text-shadow:0 1px 0 #fff}
#feest.pasen .fn,#feest.pasen .fv{color:#0b1f6b;text-shadow:none}
#feest.jarig{background:radial-gradient(ellipse at 50% 35%,#3a2a8a 0%,#1a1660 50%,#090a2e 100%)}
#feest.jarig .f3{font-size:clamp(38px,11vw,66px);color:#ffe600;
 text-shadow:0 1px 0 #e0b400,0 2px 0 #d1a400,0 3px 0 #c29500,0 4px 0 #b38600,0 5px 0 #a47700,0 6px 0 #956800,0 12px 24px #000a}
#feest.jarig .fnm{font-size:clamp(34px,10vw,58px);color:#fff;text-shadow:0 1px 0 #ccc,0 2px 0 #bbb,0 3px 0 #aaa,0 4px 0 #999,0 10px 20px #000a;margin-top:6px}
#feest .fs{position:relative;height:150px;margin:0 auto 6px;width:220px;pointer-events:none}
#feest .fs svg{position:absolute;left:50%;bottom:0;width:70px;margin-left:-35px;transform-origin:50% 95%;animation:fFles 1.1s .3s both}
#feest .fs .kurk{position:absolute;left:50%;bottom:118px;width:16px;height:20px;margin-left:-8px;background:linear-gradient(#e9c38a,#b5874a);border-radius:5px 5px 3px 3px;animation:fKurk 1.6s 1.25s cubic-bezier(.2,.7,.4,1) forwards}
#feest .fs .glas{position:absolute;bottom:0;font-size:46px;animation:fProost 1.4s 2s ease-in-out both}
#feest .fs .g1{left:0;--r:18deg;--x:24px}#feest .fs .g2{right:0;--r:-18deg;--x:-24px}
@keyframes fFles{0%{transform:rotate(0) scale(.6);opacity:0}40%{opacity:1;transform:rotate(-8deg) scale(1)}60%{transform:rotate(8deg)}80%{transform:rotate(-4deg)}100%{transform:rotate(0)}}
@keyframes fKurk{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(90px,-320px) rotate(720deg);opacity:0}}
@keyframes fProost{0%{opacity:0;transform:translateX(0)}30%{opacity:1}55%{transform:translateX(var(--x)) rotate(var(--r))}70%{transform:translateX(0) rotate(0)}100%{opacity:1}}
@media (prefers-reduced-motion:reduce){#feest *{animation:none!important}#feest .fs .kurk{display:none}}
`;

  const fles = `<svg viewBox="0 0 70 150" aria-hidden="true"><defs><linearGradient id="fg" x1="0" x2="1"><stop offset="0" stop-color="#0d3b22"/><stop offset=".45" stop-color="#2a7a4a"/><stop offset="1" stop-color="#0a2a18"/></linearGradient></defs>
<path d="M28 6h14v30c0 8 16 16 16 34v72a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V70c0-18 16-26 16-34z" fill="url(#fg)"/>
<path d="M27 4h16v26H27z" fill="#e8c440"/><rect x="12" y="78" width="46" height="36" rx="3" fill="#fff8dc"/>
<text x="35" y="93" text-anchor="middle" font-size="9" font-weight="900" fill="#0b1f6b" font-family="Arial">’t</text>
<text x="35" y="106" text-anchor="middle" font-size="8" font-weight="900" fill="#0b1f6b" font-family="Arial">MAZZELTJE</text>
<path d="M18 74c3-10 8-14 8-30" stroke="#fff6" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

  function inhoud(soort, o) {
    const jaar = new Date().getFullYear() + (new Date().getMonth() === 11 ? 1 : 0);
    const logo = `<img class="fl" src="${LOGO}" alt="’t Mazzeltje">`;
    if (soort === 'kerst') return `${logo}<b class="f3"><span>Fijne</span><span>kerstdagen</span></b>
      <div class="ft">en een goede jaarwisseling!</div><div class="fn">Namens iedereen van ’t Mazzeltje 🎄</div>`;
    if (soort === 'jaarwisseling') return `${logo}<b class="f3"><span>Een fijne</span><span>jaarwisseling!</span></b>
      <div class="ft">Tot in ${jaar}! 🎆</div><div class="fn">Namens iedereen van ’t Mazzeltje 🥂</div>`;
    if (soort === 'media') return o.titel ? `<div class="ft">${String(o.titel).replace(/[<>&"]/g, '')}</div>` : '';
    if (soort === 'nieuwjaar') return `${logo}<b class="f3"><span>De beste wensen</span><span class="fj">${jaar}</span></b>
      <div class="ft">Een gezond en sportief jaar vol mooie series!</div><div class="fn">Namens iedereen van ’t Mazzeltje 🥂</div>`;
    if (soort === 'pasen') return `${logo}<b class="f3"><span>Vrolijk</span><span>Pasen!</span></b>
      <div class="ft">Fijne paasdagen gewenst 🐣</div><div class="fn">Namens iedereen van ’t Mazzeltje</div>`;
    const nm = (o.naam || '').trim(), nog = o.nog;
    return `<div class="fs"><span class="glas g1">🥂</span>${fles}<i class="kurk"></i><span class="glas g2">🥂</span></div>
      <b class="f3"><span>${nog ? 'Nog gefeliciteerd' : 'Gefeliciteerd'}${nm ? ',' : '!'}</span>${nm ? `<span class="fnm">${nm.replace(/[<>&"]/g, '')}!</span>` : ''}</b>
      <div class="ft">${nog ? (nog === 1 ? 'Gisteren' : 'Eergisteren') + ' was je jarig. Nog van harte!' : 'Van harte met je verjaardag!'} 🎂</div><div class="fn">Namens iedereen van ’t Mazzeltje 🎉</div>`;
  }

  // ---------- animaties op het canvas ----------
  const R = (a, b) => a + Math.random() * (b - a);

  function kerst(W, H) {
    // 3D-kerstboom van lichtjes die langzaam draait, met sneeuw eromheen
    const pts = [], N = 260, kl = ['#ffe600', '#ff4d4d', '#ffffff', '#5fd27d', '#ffb000', '#7fc8ff'];
    for (let i = 0; i < N; i++) { const t = i / N; pts.push({ t, a: t * Math.PI * 2 * 9, k: kl[i % kl.length], f: R(0, 6) }); }
    const groen = []; for (let i = 0; i < 380; i++) { const t = Math.sqrt(Math.random()); groen.push({ t, a: R(0, 6.283), r: R(.2, 1) }); }
    const sneeuw = []; for (let i = 0; i < 140; i++) sneeuw.push({ x: R(-1, 1), y: R(-1, 1), z: R(.2, 1), s: R(.3, 1) });
    return (c, tijd) => {
      const s = Math.min(W, H), cx = W / 2, top = H * .1, hoog = Math.min(H * .78, s * 1.25), breed = hoog * .38, rot = tijd * .0006;
      c.clearRect(0, 0, W, H);
      const proj = (t, a, rr) => { const y = top + t * hoog, r = t * breed * rr, x = Math.cos(a + rot) * r, z = Math.sin(a + rot) * r, p = 600 / (600 + z); return { x: cx + x * p, y: top + (y - top) * p + (1 - p) * hoog * .3, z, p }; };
      // groen (naalden), van achter naar voor
      const g = groen.map(o => proj(o.t, o.a, o.r)).sort((a, b) => b.z - a.z);
      g.forEach(q => { c.fillStyle = `rgba(${40 + q.p * 30},${130 + q.p * 60},${70},${.25 + (q.p - .8) * 1.5})`; c.beginPath(); c.arc(q.x, q.y, 2.4 * q.p * s / 400, 0, 7); c.fill(); });
      // lichtjes
      const l = pts.map(o => ({ o, q: proj(o.t, o.a, 1.02) })).sort((a, b) => b.q.z - a.q.z);
      l.forEach(({ o, q }) => {
        const fl = .55 + .45 * Math.sin(tijd * .004 + o.f), r = (1.6 + 2.6 * q.p) * s / 400, voor = q.z < 0;
        c.globalAlpha = voor ? fl : fl * .35; c.fillStyle = o.k; c.shadowColor = o.k; c.shadowBlur = voor ? 10 : 0;
        c.beginPath(); c.arc(q.x, q.y, r, 0, 7); c.fill();
      });
      c.shadowBlur = 0; c.globalAlpha = 1;
      // ster op de top
      const sx = cx, sy = top - 4, sr = s * .045 * (1 + .08 * Math.sin(tijd * .005));
      c.save(); c.translate(sx, sy); c.rotate(Math.sin(tijd * .001) * .2); c.fillStyle = '#ffe600'; c.shadowColor = '#ffe600'; c.shadowBlur = 25; c.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? sr * .45 : sr, a = i * Math.PI / 5 - Math.PI / 2; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      c.fill(); c.restore(); c.shadowBlur = 0;
      // sneeuw
      sneeuw.forEach(f => {
        f.y += .0018 * f.z * 3; f.x += Math.sin(tijd * .001 + f.s * 9) * .0008; if (f.y > 1.1) { f.y = -1.1; f.x = R(-1, 1); }
        c.globalAlpha = .35 + .6 * f.z; c.fillStyle = '#fff'; c.beginPath(); c.arc(W / 2 + f.x * W / 2, H / 2 + f.y * H / 2, (1 + 2.5 * f.z) * s / 500, 0, 7); c.fill();
      });
      c.globalAlpha = 1;
    };
  }

  function vuurwerk(W, H) {
    const pijlen = [], vonk = [], kl = ['#ffe600', '#ff5a5a', '#7fc8ff', '#5fd27d', '#ff8cf0', '#ffffff', '#ffb000'];
    let volgende = 0;
    return (c, tijd) => {
      c.globalCompositeOperation = 'destination-out'; c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
      if (tijd > volgende) { pijlen.push({ x: R(W * .15, W * .85), y: H, vx: R(-.6, .6), vy: -R(H * .011, H * .015), k: kl[Math.floor(R(0, kl.length))], tot: R(H * .12, H * .42) }); volgende = tijd + R(250, 600); }
      for (let i = pijlen.length - 1; i >= 0; i--) {
        const p = pijlen[i]; p.x += p.vx; p.y += p.vy; p.vy += H * .00012;
        c.fillStyle = '#fff8d0'; c.beginPath(); c.arc(p.x, p.y, 2, 0, 7); c.fill();
        if (p.y <= p.tot || p.vy >= 0) {
          pijlen.splice(i, 1); const n = 70, sn = R(2, 4.5) * Math.min(W, H) / 500, k2 = kl[Math.floor(R(0, kl.length))];
          for (let j = 0; j < n; j++) { const a = j / n * 6.283, v = sn * R(.6, 1); vonk.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, k: j % 3 ? p.k : k2, l: 1 }); }
        }
      }
      for (let i = vonk.length - 1; i >= 0; i--) {
        const v = vonk[i]; v.x += v.vx; v.y += v.vy; v.vx *= .985; v.vy = v.vy * .985 + .03; v.l -= .011;
        if (v.l <= 0) { vonk.splice(i, 1); continue; }
        c.globalAlpha = v.l; c.fillStyle = v.k; c.beginPath(); c.arc(v.x, v.y, 1.8, 0, 7); c.fill();
      }
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    };
  }

  function eieren(W, H) {
    const kl = [['#ff9ec7', '#fff'], ['#9ad7ff', '#ffe600'], ['#ffe066', '#ff7eb6'], ['#b8f2a0', '#7a5cff'], ['#c9a7ff', '#fff'], ['#ffb380', '#5fd27d']];
    const s = Math.min(W, H), ei = [];
    for (let i = 0; i < 16; i++) ei.push({ x: R(.05, .95) * W, y: -R(40, H * 1.2), vy: 0, r: R(.045, .075) * s, rot: R(-.5, .5), vr: R(-.02, .02), k: kl[i % kl.length], p: i % 3, grond: H * R(.7, .86), stil: false, dt: R(0, 6) });
    ei.sort((a, b) => a.grond - b.grond);
    function teken(c, e, tijd) {
      c.save(); c.translate(e.x, e.y); c.rotate(e.rot + (e.stil ? Math.sin(tijd * .004 + e.dt) * .12 : 0));
      const w = e.r * .78, h = e.r;
      c.beginPath(); c.ellipse(0, 0, w, h, 0, 0, 7); c.save(); c.clip();
      const g = c.createRadialGradient(-w * .4, -h * .4, 1, 0, 0, h * 1.2); g.addColorStop(0, '#fff'); g.addColorStop(.25, e.k[0]); g.addColorStop(1, e.k[0]); c.fillStyle = g; c.fillRect(-w, -h, w * 2, h * 2);
      c.fillStyle = e.k[1]; c.strokeStyle = e.k[1]; c.lineWidth = h * .12;
      if (e.p === 0) { [-.35, .15].forEach(y => { c.beginPath(); for (let x = -w; x <= w; x += w / 4) c.lineTo(x, h * y + (Math.round(x / (w / 4)) % 2 ? -h * .1 : h * .1)); c.stroke(); }); }
      if (e.p === 1) { for (let y = -h; y < h; y += h * .45) for (let x = -w; x < w; x += w * .5) { c.beginPath(); c.arc(x + (y / h * 7 % 2) * w * .25, y, h * .09, 0, 7); c.fill(); } }
      if (e.p === 2) { c.fillRect(-w, -h * .12, w * 2, h * .24); c.globalAlpha = .6; c.fillRect(-w, h * .32, w * 2, h * .1); c.fillRect(-w, -h * .45, w * 2, h * .1); c.globalAlpha = 1; }
      c.restore();
      c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-w * .35, -h * .45, w * .18, h * .12, -.5, 0, 7); c.fill();
      c.restore();
    }
    return (c, tijd) => {
      c.clearRect(0, 0, W, H);
      ei.forEach(e => {
        if (!e.stil) { e.vy += s * .0009; e.y += e.vy; e.rot += e.vr; if (e.y >= e.grond) { e.y = e.grond; e.vy = -e.vy * .42; if (Math.abs(e.vy) < s * .004) { e.stil = true; e.vy = 0; } } }
        c.fillStyle = 'rgba(30,80,20,.18)'; c.beginPath(); c.ellipse(e.x, e.grond + e.r * .95, e.r * .7 * Math.max(0, Math.min(1, e.y / e.grond)), e.r * .15, 0, 0, 7); c.fill();
        teken(c, e, tijd);
      });
      // grassprietjes vooraan
      c.strokeStyle = '#6cbf4a'; c.lineWidth = 2;
      for (let x = 0; x < W; x += 9) { const hh = 10 + (x * 7 % 13); c.beginPath(); c.moveTo(x, H); c.quadraticCurveTo(x + 3, H - hh * .6, x + 5 + Math.sin(tijd * .002 + x) * 2, H - hh); c.stroke(); }
    };
  }

  function confetti(W, H) {
    const kl = ['#ffe600', '#ff4d6d', '#4dd2ff', '#5fd27d', '#ff9f1c', '#c77dff', '#ffffff'], s = Math.min(W, H), st = [], bel = [];
    const knal = (x, y, n, sterk) => { for (let i = 0; i < n; i++) { const a = R(-Math.PI * .95, -Math.PI * .05), v = R(.4, 1) * sterk; st.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: R(0, 6.283), vr: R(-.2, .2), f: R(0, 6.283), vf: R(.08, .25), w: R(5, 10) * s / 500, h: R(8, 16) * s / 500, k: kl[i % kl.length], rond: i % 5 === 0 }); } };
    knal(W * .1, H, 90, s * .028); knal(W * .9, H, 90, s * .028);
    let pop = false, later = 1500;
    return (c, tijd) => {
      c.clearRect(0, 0, W, H);
      if (!pop && tijd > 1300) { pop = true; knal(W / 2, H * .3, 140, s * .02); for (let i = 0; i < 60; i++) bel.push({ x: W / 2 + R(-8, 8), y: H * .3, vx: R(-2.5, 2.5) * s / 500, vy: -R(1, 5) * s / 500, r: R(2, 5) * s / 500, l: 1 }); }
      if (tijd > later) { later = tijd + 900; for (let i = 0; i < 25; i++) st.push({ x: R(0, W), y: -20, vx: R(-.5, .5), vy: R(.5, 2), r: R(0, 6.283), vr: R(-.2, .2), f: R(0, 6.283), vf: R(.08, .25), w: R(5, 10) * s / 500, h: R(8, 16) * s / 500, k: kl[i % kl.length], rond: i % 5 === 0 }); }
      for (let i = st.length - 1; i >= 0; i--) {
        const p = st[i]; p.vy += s * .00018; p.vx *= .99; p.vy = Math.min(p.vy, s * .006); p.x += p.vx + Math.sin(p.f) * .6; p.y += p.vy; p.r += p.vr; p.f += p.vf;
        if (p.y > H + 30) { st.splice(i, 1); continue; }
        c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(1, Math.cos(p.f)); c.fillStyle = p.k; // draaien in 3D: kantelen om de lengteas
        if (p.rond) { c.beginPath(); c.arc(0, 0, p.w * .6, 0, 7); c.fill(); } else c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        c.restore();
      }
      bel.forEach(b => { if (b.l <= 0) return; b.x += b.vx; b.y += b.vy; b.vy += .05; b.l -= .012; c.globalAlpha = b.l; c.strokeStyle = '#fff3b0'; c.lineWidth = 1.5; c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.stroke(); });
      c.globalAlpha = 1;
    };
  }

  const ANIM = { kerst, jaarwisseling: vuurwerk, nieuwjaar: vuurwerk, pasen: eieren, jarig: confetti, media: () => () => { } };

  function toon(soort, o) {
    if (document.getElementById('feest')) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const el = document.createElement('div'); el.id = 'feest'; el.className = soort;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Feestelijk welkom');
    const film = soort === 'media' && /^video\//.test(o.mime || '');
    const media = soort === 'media' ? (film ? `<video class="fm" src="${o.src}" autoplay muted playsinline></video><button class="fgeluid" type="button">🔇 Geluid aan</button>` : `<img class="fm" src="${o.src}" alt="">`) : '';
    el.innerHTML = `<canvas></canvas>${media}<div class="fz">${inhoud(soort, o)}</div><div class="fv">Tik om verder te gaan</div>`;
    document.body.appendChild(el);
    const cv = el.querySelector('canvas'), c = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    let W, H, teken, raf, t0 = performance.now(), dicht = false;
    const maat = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); teken = ANIM[soort](W, H); };
    maat();
    const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stap = now => { teken(c, now - t0); if (!dicht && !rustig) raf = requestAnimationFrame(stap); };
    if (rustig) teken(c, 2500); else raf = requestAnimationFrame(stap);
    requestAnimationFrame(() => el.classList.add('aan'));
    const sluit = () => {
      if (dicht) return; dicht = true; clearTimeout(tm); removeEventListener('keydown', toets); removeEventListener('resize', maat);
      el.classList.add('weg'); setTimeout(() => { cancelAnimationFrame(raf); el.remove(); st.remove(); }, 450);
    };
    const toets = e => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') sluit(); };
    let duur = soort === 'jarig' ? 7500 : 6000;
    if (soort === 'media') duur = (o.duur > 0 ? o.duur : film ? 60 : 6) * 1000;
    const tm = setTimeout(sluit, duur);
    if (film) {
      const v = el.querySelector('video'), g = el.querySelector('.fgeluid');
      if (!(o.duur > 0)) v.addEventListener('ended', sluit);   // geen duur ingevuld: tot het filmpje klaar is
      else v.loop = true;
      g.addEventListener('click', e => { e.stopPropagation(); v.muted = !v.muted; if (!v.muted) v.play().catch(() => { }); g.textContent = v.muted ? '🔇 Geluid aan' : '🔊 Geluid uit'; });
    }
    if (o.klaar) el.addEventListener('transitionend', e => { if (dicht && e.target === el) o.klaar(); });
    el.addEventListener('click', sluit); addEventListener('keydown', toets); addEventListener('resize', maat);
  }

  // Aangeroepen door de app als de gegevens binnen zijn.
  // o = { naam, jarigDagen (0/1/2 of leeg), welkom: [{id,titel,mime,van,dagen,duur}], haal: async id => data-url }
  window.mzFeest = async function (o) {
    o = o || {};
    const nu = new Date(), vandaag = dag(nu), jd = o.jarigDagen;
    let test = new URLSearchParams(location.search).get('feest');
    if (test === 'nog') { test = 'jarig'; o.nog = 1; }
    if (test && ANIM[test] && test !== 'media') return toon(test, o);
    const lees = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
    const zet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
    const was = lees('mz-feest');
    // 1. verjaardag: op de dag zelf altijd (één keer), daarna (1 of 2 dagen) alleen als het nog niet gezien is
    if ((jd === 0 || jd === 1 || jd === 2) && was !== 'jarig|' + vandaag) {
      const bj = new Date(nu); bj.setDate(nu.getDate() - jd); const sleutel = dag(bj);
      if (jd === 0 || lees('mz-jarig') !== sleutel) { o.nog = jd; zet('mz-jarig', sleutel); zet('mz-feest', 'jarig|' + vandaag); return toon('jarig', o); }
    }
    // verder: hooguit één welkomstscherm per dag
    if (was.endsWith('|' + vandaag)) return;
    // 2. eigen welkomstscherm van de wedstrijdleider (het nieuwste dat vandaag te zien is)
    const actief = (o.welkom || []).filter(w => welkomActief(w, nu)).sort((a, b) => b.id - a.id)[0];
    if (actief && o.haal) {
      try {
        const src = await o.haal(actief.id);
        if (src) { zet('mz-feest', 'w' + actief.id + '|' + vandaag); return toon('media', { ...actief, src }); }
      } catch (e) { }
    }
    // 3. kerst, jaarwisseling, nieuwjaar of Pasen
    const soort = welk(nu, false);
    if (!soort) return;
    zet('mz-feest', soort + '|' + vandaag);
    toon(soort, o);
  };
  // is een eigen welkomstscherm vandaag te zien? (van = 'JJJJ-MM-DD', dagen = aantal dagen)
  function welkomActief(w, nu) {
    if (!w || !w.van) return false;
    const [y, m, d] = String(w.van).split('-').map(Number), start = new Date(y, m - 1, d), eind = new Date(y, m - 1, d + Math.max(1, +w.dagen || 1));
    const v = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate());
    return v >= start && v < eind;
  }
  // los bekijken (galerij): mzFeest.toon('kerst', {naam}) of mzFeest.toon('media', {src, mime, titel, duur})
  window.mzFeest.toon = (soort, o) => toon(soort, o || {});
  window.mzFeest.actief = welkomActief;
  window.mzFeest.soorten = [['kerst', 'Kerst', '15 t/m 26 december'], ['jaarwisseling', 'Jaarwisseling', '27 t/m 31 december'], ['nieuwjaar', 'Nieuwjaar', '1 t/m 8 januari'], ['pasen', 'Pasen', 'Goede Vrijdag t/m 2e Paasdag'], ['jarig', 'Verjaardag', 'op de dag zelf'], ['nog', 'Nog gefeliciteerd', '1 of 2 dagen later, als de jarige niet keek']];
  window.mzFeest.welk = welk; window.mzFeest.pasen = pasen; // voor testen
})();
