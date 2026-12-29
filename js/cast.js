/* The cast. Every face is SVG built from code, so any character can pull any face.
   Cast.draw(id, mood, outfit) gives a waist-up figure, Cast.close(id, mood) the panel close-up. */
const Cast = (() => {
  const INK = '#1c1433';
  let uid = 0;
  const pa = (d, f, s = 3.4, x = '') => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
  const li = (d, s = 2.4, c = INK, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
  const fl = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
  const clip = (d, inner) => { const id = 'k' + (++uid); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
  /* cel shading: the shape in its shadow colour, the same shape shifted towards the light on top */
  const cel = (d, base, shade, o = {}) => `<path d="${d}" fill="${shade}"/>` + clip(d, `<path d="${d}" fill="${base}" transform="translate(${o.dx ?? -9},${o.dy ?? -8})"/>` + (o.in || '')) + li(d, o.s ?? 3.6);
  const mir = s => `<g transform="translate(400,0) scale(-1,1)">${s}</g>`;

  /* ------------------------------------------------------------- moods */
  const MOODS = {
    neutral: {},
    smile: { m: 'smile', by: -2 },
    soft: { m: 'smile', by: -3, bt: -5, blush: 1 },
    grin: { m: 'grin', by: -4 },
    laugh: { e: 'happy', m: 'laugh', by: -6 },
    smug: { e: 'half', m: 'smirk', by: -2, up: 1 },
    flat: { e: 'half', m: 'flat', bt: 0, by: 3 },
    think: { m: 'small', look: 6, up: 1 },
    angry: { m: 'grit', bt: 16, by: 5, open: .82, vein: 1 },
    shout: { m: 'roar', bt: 18, by: 3, iris: .72, vein: 1, open: 1.15 },
    shock: { e: 'wide', m: 'gasp', by: -14, bt: -8, sweat: 1 },
    horror: { e: 'dread', m: 'scream', by: -10, bt: -14, gloom: 1, sweat: 2, dread: 1 },
    blank: { e: 'white', m: 'tri', by: -10, bt: -10, gloom: 1 },
    cry: { e: 'squeeze', m: 'wail', by: -2, bt: -20, tears: 1 },
    drunk: { e: 'half', m: 'loopy', by: -6, bt: -8, flush: 1, bubbles: 1, cross: 1 },
    sick: { e: 'wide', m: 'hold', by: -8, bt: -18, green: 1, sweat: 2 },
    evil: { e: 'glint', m: 'fangs', bt: 14, by: 4, gloom: 1 },
    sparkle: { e: 'star', m: 'grin', by: -8, bt: -6, blush: 1, twinkle: 1 },
    sleepy: { e: 'closed', m: 'small', by: -2 }
  };

  /* -------------------------------------------------------------- eyes */
  const ir = (g, sx) => rig ? `<g class="ir" data-s="${sx}">${g}</g>` : g;
  function eye(c, m, side) {
    const E = c.eye, sx = side === 'L' ? 1 : -1, dx = E.dx || 33, x = 200 + (side === 'L' ? -dx : dx), y = E.y || 218;
    const h = (E.h || 13) * (m.open || 1), type = m.e || (E.type || 'open'), r = (E.r || 10.5) * (m.iris || 1), col = E.c || '#6b4a2f', col2 = E.c2 || '#d9a05b', lash = E.lash ?? .8, g = [];
    const look = (m.look || 0) * sx + (m.cross ? (side === 'L' ? 5 : -1) : 0);
    const lidTop = (H, w = 1) => `M${-26 - lash * 3},${7 + lash} C-20,${-H - 3} -5,${-H - 8 * w} 8,${-H - 3} C15,${-H + 1} 19.5,0 20,6.5 C15,${-H + 7.5} 6,${-H + 3} -3,${-H + 2} C-13,${-H + 1.5} -18,${-H + 8} -21,6Z`;
    const ball = (H, low = 14) => `M-22,5 C-17,${-H} -4,${-H - 3} 7,${-H + 1} C14,${-H + 5} 17,1 18,6 C9,${low - 1} -9,${low} -22,5Z`;
    const iris = (R, H) => `<ellipse cx="${-1 + look}" cy="0" rx="${R}" ry="${R * 1.22}" fill="${col}"/><path d="M${-1 - R + look},1 a${R},${R * 1.22} 0 0 0 ${2 * R},0Z" fill="${col2}" opacity=".9"/><ellipse cx="${-1 + look}" cy="0" rx="${R}" ry="${R * 1.22}" fill="none" stroke="${INK}" stroke-width="1.8"/><ellipse cx="${-1 + look}" cy="-1" rx="${R * .45}" ry="${R * .6}" fill="${INK}"/>`;
    const shine = (R, k = 1) => `<circle cx="${(-R * .42) * sx - 1 + look}" cy="${-R * .5}" r="${R * .34 * k}" fill="#fff"/><circle cx="${(R * .4) * sx - 1 + look}" cy="${R * .55}" r="${R * .17 * k}" fill="#fff"/>`;
    if (type === 'happy') g.push(li('M-20,6 C-12,-10 8,-11 18,5', 5.2));
    else if (type === 'closed') g.push(li('M-21,0 C-11,10 8,10 18,1', 4.6), li('M-15,5 l-4,5 M-6,8 l-2,6', 2.4));
    else if (type === 'squeeze') g.push(li('M-20,-9 L14,1 L-19,10', 5.4));
    else if (type === 'white') g.push(`<circle cx="-1" cy="-1" r="19" fill="#fff" stroke="${INK}" stroke-width="3.6"/>`);
    else if (type === 'dread') {
      const b = 'M-24,2 C-22,-20 -8,-27 3,-26 C16,-24 22,-10 21,3 C18,16 8,21 -3,21 C-15,20 -23,13 -24,2Z';
      g.push(pa(b, '#fff', 4), clip(b, `<path d="M-26,-28 H24 V-14 C8,-20 -12,-20 -26,-10Z" fill="${INK}" opacity=".3"/>` + li('M-22,-4 l9,3 M-21,6 l8,-2 M19,-6 l-8,4 M20,6 l-9,-2 M-14,17 l5,-7 M12,17 l-5,-7', 1.4, '#c23b4a')), `<circle cx="-1" cy="-1" r="4.6" fill="${INK}"/><circle cx="${-2.6 * sx - 1}" cy="-2.6" r="1.5" fill="#fff"/>`, li('M-27,-8 C-20,-30 -6,-33 4,-32 C15,-31 23,-22 25,-10', 3.2), li('M-22,27 C-10,33 6,33 18,26 M-17,34 C-8,38 4,38 12,34', 1.8));
    } else if (type === 'wide') {
      const b = 'M-23,3 C-20,-18 -6,-23 4,-22 C16,-20 20,-8 19,4 C14,17 -14,19 -23,3Z', R = r * .56;
      g.push(`<path d="${b}" fill="#fff"/>`, clip(b, `<path d="M-26,-26 H24 V-13 H-26Z" fill="${INK}" opacity=".16"/>`), ir(`<ellipse cx="${-1 + look}" cy="0" rx="${R}" ry="${R * 1.15}" fill="${col}" stroke="${INK}" stroke-width="2"/><circle cx="${-R * .3 * sx - 1 + look}" cy="${-R * .4}" r="${R * .32}" fill="#fff"/>`, sx), `<path d="M-28,5 C-22,-23 -6,-29 5,-27 C17,-25 23,-9 21,4 C17,-9 11,-19 3,-20 C-9,-21 -18,-10 -23,4Z" fill="${INK}"/>`, li('M-15,16 C-6,20 6,20 12,14', 2));
    } else if (type === 'glint') {
      const b = 'M-23,2 C-12,-10 6,-10 19,4 C8,10 -12,10 -23,2Z';
      g.push(pa(b, INK, 3), `<ellipse cx="0" cy="0" rx="7" ry="6" fill="${E.glow || '#ffd23c'}"/><circle cx="${-2 * sx}" cy="-2" r="2" fill="#fff"/>`);
    } else {
      const H = type === 'half' ? h : type === 'star' ? h * 1.18 : h, b = ball(H);
      g.push(`<path d="${b}" fill="#fff"/>`);
      if (type === 'star') g.push(clip(b, ir(iris(r * 1.15, H) + `<path d="M${-1},-10 l3,7 l7,3 l-7,3 l-3,7 l-3,-7 l-7,-3 l7,-3Z" fill="#fff"/>`, sx)));
      else g.push(clip(b, ir(iris(r, H) + shine(r), sx) + `<path d="M-26,${-H - 8} H24 V${-H + 6} H-26Z" fill="${INK}" opacity=".25"/>`));
      if (type === 'half') {
        const k = E.lid ?? .1, yy = -H * k;
        g.push(clip(b, `<path d="M-28,${-H - 10} H24 V${yy} C10,${yy - 2.5} -12,${yy - 2.5} -28,${yy + 2}Z" fill="${c.skinS}"/>`), li(`M${-25 - lash * 3},${yy + 5} C-14,${yy - 2.5} 8,${yy - 2.5} 20,${yy + 3}`, 5), li(`M-19,${-H - 2} C-8,${-H - 7} 6,${-H - 6} 14,${-H - 1}`, 1.8));
      } else g.push(`<path d="${lidTop(H)}" fill="${INK}"/>`, lash > 1.5 ? li(`M-24,2 l-8,-4 M-20,-5 l-7,-6`, 2.6) : '', li(`M-18,${-H - 8} C-8,${-H - 14} 5,${-H - 13} 13,${-H - 7}`, 1.7));
      g.push(li('M-13,13.5 C-5,16 4,15 11,12', 1.9));
    }
    if (E.shadow && type !== 'white') g.unshift(`<path d="M-24,6 C-20,${-h - 14} 14,${-h - 14} 21,4 C10,-4 -12,-4 -24,6Z" fill="${E.shadow}" opacity=".55"/>`);
    if (E.tired) g.push(li('M-18,20 C-8,27 6,26 14,19', 1.8));
    return `<g transform="translate(${x},${y}) scale(${sx},1) rotate(${E.tilt || 0})">${g.join('')}</g>`;
  }
  function brow(c, m, side) {
    const B = c.brow, sx = side === 'L' ? 1 : -1, dx = B.dx || (c.eye.dx || 33), up = m.up && side === 'R' ? -9 : 0;
    const y = (B.y || 189) + (m.by || 0) + up, t = 'bt' in m ? m.bt + (B.t || 0) * .3 : (B.t || 0), w = B.w || 5, L = B.l || 21;
    return `<g transform="translate(${200 + (side === 'L' ? -dx : dx)},${y}) scale(${sx},1) rotate(${t + (up ? -8 : 0)})"><path d="M${-L - 3},3 C${-L * .4},${-w - 3} ${L * .5},${-w - 1.5} ${L},0 C${L * .5},0 ${-L * .4},${w * .15 - 1} ${-L - 3},3Z" fill="${B.c || c.hairS}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></g>`;
  }

  /* ------------------------------------------------------------- mouths */
  const IN = '#6d1830', TON = '#ef6f78', TE = '#fff';
  const MOUTH = {
    flat: y => li(`M184,${y} C194,${y + 2} 206,${y + 2} 216,${y}`, 3.2),
    small: y => li(`M192,${y} C197,${y + 2} 203,${y + 2} 208,${y}`, 3.2),
    smile: y => li(`M181,${y - 4} C190,${y + 8} 210,${y + 8} 219,${y - 4}`, 3.4) + li(`M194,${y + 10} h12`, 1.8),
    smirk: y => li(`M184,${y + 2} C196,${y + 6} 210,${y + 2} 220,${y - 8}`, 3.4) + li(`M219,${y - 12} l5,5`, 2.2),
    grin: y => { const d = `M174,${y - 7} C190,${y - 2} 210,${y - 2} 226,${y - 7} C224,${y + 14} 210,${y + 19} 200,${y + 19} C190,${y + 19} 176,${y + 14} 174,${y - 7}Z`; return `<path d="${d}" fill="${IN}"/>` + clip(d, `<path d="M170,${y - 10} H230 V${y + 5} H170Z" fill="${TE}"/><ellipse cx="200" cy="${y + 21}" rx="16" ry="8" fill="${TON}"/>`) + li(d, 3.4); },
    laugh: y => { const d = `M168,${y - 10} C186,${y - 5} 214,${y - 5} 232,${y - 10} C234,${y + 20} 216,${y + 32} 200,${y + 32} C184,${y + 32} 166,${y + 20} 168,${y - 10}Z`; return `<path d="${d}" fill="${IN}"/>` + clip(d, `<path d="M160,${y - 14} H240 V${y + 1} H160Z" fill="${TE}"/><ellipse cx="200" cy="${y + 32}" rx="22" ry="13" fill="${TON}"/>`) + li(d, 3.6); },
    grit: y => { const d = `M174,${y + 3} C184,${y - 8} 216,${y - 8} 226,${y + 3} C224,${y + 14} 212,${y + 15} 200,${y + 14} C188,${y + 15} 176,${y + 14} 174,${y + 3}Z`; return `<path d="${d}" fill="${TE}"/>` + clip(d, li(`M170,${y + 4} H230 M186,${y - 8} V${y + 18} M200,${y - 8} V${y + 18} M214,${y - 8} V${y + 18}`, 1.8)) + li(d, 3.4); },
    roar: y => { const d = `M172,${y - 6} C184,${y - 16} 216,${y - 16} 228,${y - 6} C234,${y + 16} 226,${y + 36} 200,${y + 37} C174,${y + 36} 166,${y + 16} 172,${y - 6}Z`; return `<path d="${d}" fill="${IN}"/>` + clip(d, `<path d="M160,${y - 20} H240 V${y} C220,${y - 4} 180,${y - 4} 160,${y}Z" fill="${TE}"/><path d="M160,${y + 44} H240 V${y + 30} C220,${y + 26} 180,${y + 26} 160,${y + 30}Z" fill="${TE}"/><ellipse cx="200" cy="${y + 22}" rx="16" ry="9" fill="${TON}"/>`) + li(d, 3.8); },
    gasp: y => { const d = `M186,${y - 3} C190,${y - 11} 210,${y - 11} 214,${y - 3} C218,${y + 14} 210,${y + 21} 200,${y + 21} C190,${y + 21} 182,${y + 14} 186,${y - 3}Z`; return `<path d="${d}" fill="${IN}"/>` + clip(d, `<ellipse cx="200" cy="${y + 22}" rx="13" ry="8" fill="${TON}"/>`) + li(d, 3.4); },
    scream: y => { const d = `M164,${y - 12} C180,${y - 20} 220,${y - 20} 236,${y - 12} C238,${y + 10} 232,${y + 36} 222,${y + 42} C206,${y + 48} 194,${y + 48} 178,${y + 42} C168,${y + 36} 162,${y + 10} 164,${y - 12}Z`; return `<path d="${d}" fill="${IN}"/>` + clip(d, `<path d="M156,${y - 24} H244 V${y} C224,${y - 5} 176,${y - 5} 156,${y}Z" fill="${TE}"/><path d="M156,${y + 52} H244 V${y + 32} C224,${y + 28} 176,${y + 28} 156,${y + 32}Z" fill="${TE}"/>` + li(`M176,${y - 20} V${y} M188,${y - 20} V${y - 2} M200,${y - 20} V${y - 3} M212,${y - 20} V${y - 2} M224,${y - 20} V${y} M180,${y + 30} V${y + 50} M193,${y + 28} V${y + 50} M207,${y + 28} V${y + 50} M220,${y + 30} V${y + 50}`, 1.7) + `<ellipse cx="200" cy="${y + 24}" rx="17" ry="8" fill="${TON}"/>`) + li(d, 4); },
    tri: y => pa(`M190,${y + 13} L200,${y - 4} L210,${y + 13}Z`, IN, 3),
    wail: y => { const d = `M172,${y + 16} C170,${y - 8} 184,${y - 16} 200,${y - 16} C216,${y - 16} 230,${y - 8} 228,${y + 16} C222,${y + 24} 214,${y + 18} 207,${y + 23} C200,${y + 27} 192,${y + 18} 186,${y + 23} C180,${y + 25} 174,${y + 22} 172,${y + 16}Z`; return `<path d="${d}" fill="${IN}"/>` + clip(d, `<path d="M160,${y - 20} H240 V${y - 7} H160Z" fill="${TE}"/><ellipse cx="200" cy="${y + 20}" rx="18" ry="9" fill="${TON}"/>`) + li(d, 3.6); },
    loopy: y => li(`M174,${y + 1} C180,${y - 8} 186,${y + 8} 193,${y} C200,${y - 8} 206,${y + 8} 213,${y} C218,${y - 6} 222,${y + 2} 226,${y - 5}`, 3.4),
    hold: y => pa(`M168,${y - 6} C160,${y + 2} 162,${y + 16} 174,${y + 16} C190,${y + 18} 210,${y + 18} 226,${y + 16} C238,${y + 16} 240,${y + 2} 232,${y - 6} C220,${y - 14} 180,${y - 14} 168,${y - 6}Z`, '#a9c98a', 2.6) + li(`M182,${y + 3} C186,${y - 3} 191,${y + 8} 196,${y + 3} C201,${y - 3} 205,${y + 8} 210,${y + 3} C214,${y - 2} 217,${y + 5} 219,${y + 2}`, 3.4),
    fangs: y => { const d = `M166,${y - 10} C186,${y} 214,${y} 234,${y - 10} C230,${y + 14} 216,${y + 22} 200,${y + 22} C184,${y + 22} 170,${y + 14} 166,${y - 10}Z`; return `<path d="${d}" fill="${TE}"/>` + clip(d, li(`M160,${y + 7} C186,${y + 12} 214,${y + 12} 240,${y + 7} M178,${y - 8} V${y + 18} M189,${y - 4} V${y + 24} M200,${y - 4} V${y + 24} M211,${y - 4} V${y + 24} M222,${y - 8} V${y + 18}`, 1.8)) + li(d, 3.8); }
  };

  /* ---------------------------------------------------------- over-face */
  function overlays(c, m, face) {
    const g = [], my = c.my || 276, ey = c.eye.y || 218;
    if (m.green) g.push(clip(face, `<path d="M100,60 H300 V340 H100Z" fill="#8fc46a" opacity=".34"/>`));
    if (m.gloom) g.push(clip(face, `<path d="M110,80 H290 V${ey - 2} C240,${ey + 14} 160,${ey + 14} 110,${ey - 2}Z" fill="#3a2f8c" opacity=".34"/>` + li(Array.from({ length: 15 }, (_, i) => `M${142 + i * 8.4},130 V${ey - 26 + (i * 7) % 19}`).join(' '), 1.7, INK, 'opacity=".55"')));
    if (m.blush || c.rosy) g.push(`<ellipse cx="156" cy="${ey + 27}" rx="14" ry="7" fill="${c.blush || '#f0707a'}" opacity=".42"/><ellipse cx="244" cy="${ey + 27}" rx="14" ry="7" fill="${c.blush || '#f0707a'}" opacity=".42"/>`);
    if (m.flush) g.push(clip(face, `<path d="M130,${ey + 14} C160,${ey + 4} 240,${ey + 4} 270,${ey + 14} C262,${ey + 40} 138,${ey + 40} 130,${ey + 14}Z" fill="#f0525e" opacity=".5"/>`), li(`M148,${ey + 30} l7,-11 M158,${ey + 31} l7,-11 M235,${ey + 31} l7,-11 M245,${ey + 30} l7,-11`, 2.2, '#b8283c'));
    if (m.dread) g.push(clip(face, li(`M150,${my - 26} C146,${my - 6} 148,${my + 14} 158,${my + 28} M250,${my - 26} C254,${my - 6} 252,${my + 14} 242,${my + 28} M160,${my - 34} C154,${my - 22} 152,${my - 12} 152,${my - 2} M240,${my - 34} C246,${my - 22} 248,${my - 12} 248,${my - 2}`, 2.2) + li(Array.from({ length: 9 }, (_, i) => `M${139 + i * 1.4},${ey + 20 + i * 8} l${15 - i * .6},${7} M${261 - i * 1.4},${ey + 20 + i * 8} l${-15 + i * .6},${7}`).join(' '), 1.5) + li('M176,150 C188,145 212,145 224,150 M172,160 C188,155 212,155 228,160 M180,170 C192,166 208,166 220,170', 1.7) + li(`M190,${ey - 16} l3,14 M210,${ey - 16} l-3,14`, 2)));
    if (m.sweat) g.push(pa('M262,166 C258,178 255,186 262,190 C269,190 270,180 262,166Z', '#bfe9ff', 2.2));
    if (m.sweat > 1) g.push(pa('M136,176 C132,188 129,196 136,200 C143,200 144,190 136,176Z', '#bfe9ff', 2.2), pa('M272,206 C269,215 267,221 272,224 C277,224 278,216 272,206Z', '#bfe9ff', 2));
    if (m.vein) g.push(`<g transform="translate(248,150) rotate(12)">${li('M-9,-3 C-3,-3 -3,-3 -3,-9 M3,-9 C3,-3 3,-3 9,-3 M9,3 C3,3 3,3 3,9 M-3,9 C-3,3 -3,3 -9,3', 4.4, '#e0262f')}</g>`);
    if (m.tears) g.push(pa(`M150,${ey + 6} C144,${ey + 40} 146,${ey + 70} 158,${ey + 92} L172,${ey + 96} C166,${ey + 70} 168,${ey + 40} 172,${ey + 8}Z`, '#a7dcff', 2.2, 'opacity=".9"'), pa(`M250,${ey + 6} C256,${ey + 40} 254,${ey + 70} 242,${ey + 92} L228,${ey + 96} C234,${ey + 70} 232,${ey + 40} 228,${ey + 8}Z`, '#a7dcff', 2.2, 'opacity=".9"'));
    if (m.bubbles) g.push(`<g fill="#ffe9a8" stroke="${INK}" stroke-width="2.2"><circle cx="286" cy="130" r="9"/><circle cx="304" cy="106" r="6"/><circle cx="294" cy="86" r="4"/></g>`);
    if (m.twinkle) g.push([[96, 130, 1], [310, 170, .8], [300, 92, 1.1], [104, 210, .6]].map(([x, y, s]) => `<path transform="translate(${x},${y}) scale(${s})" d="M0,-18 L4,-4 L18,0 L4,4 L0,18 L-4,4 L-18,0 L-4,-4Z" fill="#fff" stroke="${INK}" stroke-width="2"/>`).join(''));
    return g.join('');
  }

  /* --------------------------------------------------------------- faces */
  const FACE = {
    soft: 'M137,178 C134,222 145,256 169,281 C181,294 191,301 200,301 C209,301 219,294 231,281 C255,256 266,222 263,178 C262,112 138,112 137,178Z',
    lean: 'M138,178 C136,226 145,258 166,285 C179,301 190,310 200,310 C210,310 221,301 234,285 C255,258 264,226 262,178 C261,112 139,112 138,178Z',
    big: 'M124,175 C122,232 130,264 149,290 C166,311 184,319 200,319 C216,319 234,311 251,290 C270,264 278,232 276,175 C274,100 126,100 124,175Z',
    long: 'M140,172 C137,226 144,264 164,293 C178,313 190,321 200,321 C210,321 222,313 236,293 C256,264 263,226 260,172 C258,108 142,108 140,172Z'
  };
  const ear = (c, x = 65, y = 222) => { const d = `M${200 - x},${y - 18} C${200 - x - 16},${y - 26} ${200 - x - 15},${y + 20} ${200 - x + 6},${y + 24}Z`; return [d, null].filter(Boolean).map(q => pa(q, c.skin, 3) + li(`M${200 - x - 6},${y - 10} C${200 - x - 9},${y} ${200 - x - 4},${y + 8} ${200 - x},${y + 12}`, 1.7)).join(''); };
  const ears = (c, x, y) => ear(c, x, y) + mir(ear(c, x, y));
  const elfEar = c => pa('M138,208 C112,196 78,176 52,150 C58,186 92,226 140,240Z', c.skin, 3) + li('M128,214 C108,204 90,190 74,176', 2) + fl('M134,216 C112,206 94,194 80,182 C94,206 116,222 136,230Z', c.skinS, .8);
  const nose = (c, m) => c.nose === 'big' ? li('M204,226 C208,240 214,248 208,252 C202,255 196,254 193,251', 2.6) : c.nose === 'sharp' ? li('M203,230 L208,250 L199,252', 2.2) : li('M201,244 l4,7 l-6,2', 2.2);

  /* -------------------------------------------------------------- bodies */
  const trunk = w => `M${200 - w - 6},680 C${200 - w - 8},560 ${200 - w - 4},446 ${200 - w + 22},414 C${200 - w + 44},392 164,384 170,340 L230,340 C236,384 ${200 + w - 44},392 ${200 + w - 22},414 C${200 + w + 4},446 ${200 + w + 8},560 ${200 + w + 6},680Z`;
  const neck = (c, w = 27) => { const d = `M${200 - w},270 L${200 - w - 1},372 C190,400 210,400 ${200 + w + 1},372 L${200 + w},270Z`; return `<path d="${d}" fill="${c.skin}"/>` + clip(d, `<path d="M160,284 C180,336 220,336 240,284 L240,336 C214,352 186,352 160,330Z" fill="${c.skinS}"/>`) + li(`M${200 - w},284 L${200 - w - 1},368 M${200 + w},284 L${200 + w + 1},368`, 3.2); };
  const arms = (w, k = 40) => li(`M${200 - w + k},500 C${200 - w + k - 6},560 ${200 - w + k - 6},620 ${200 - w + k - 2},680 M${200 + w - k},500 C${200 + w - k + 6},560 ${200 + w - k + 6},620 ${200 + w - k + 2},680`, 3);
  const btn = (x, y, r = 6.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc53d" stroke="${INK}" stroke-width="2.4"/><circle cx="${x - 1.6}" cy="${y - 1.8}" r="${r * .3}" fill="#fff6d0"/>`;
  const fist = (c, x, y, s = 1, glove) => `<g transform="translate(${x},${y}) scale(${s})">${pa('M-24,-16 C-26,-30 20,-32 24,-18 C28,-4 26,18 18,24 C4,30 -18,28 -24,20 C-29,10 -27,-4 -24,-16Z', glove || c.skin, 3.2)}${li('M-24,-4 C-14,-1 -6,-1 0,-5 M-25,8 C-14,11 -6,11 0,7 M-21,18 C-12,21 -4,21 1,18 M-22,-15 C-12,-13 -4,-13 2,-16', 2.2)}</g>`;

  /* a hand held upright, wrist at 0,0: thumb to the right, seen from the back when it has nails */
  const hand = (skin, shade, o = {}) => {
    const s = o.s || 3, fg = (x, y, w, L, r, k) => { const d = `M${-w},6 C${-w * 1.04},${-L * .35} ${-w * .9},${-L * .7} ${-w * .74},${-L + w * .8} C${-w * .56},${-L - w * .3} ${w * .56},${-L - w * .3} ${w * .74},${-L + w * .8} C${w * .9},${-L * .7} ${w * 1.04},${-L * .35} ${w},6Z`;
      return `<g transform="translate(${x},${y}) rotate(${r})">${cel(d, skin, shade, { dx: -w * .34, dy: -1.4, s })}${o.nail ? `<path d="M${-w * .46},${-L + w * 1.5} C${-w * .54},${-L + w * .2} ${w * .54},${-L + w * .2} ${w * .46},${-L + w * 1.5} C${w * .3},${-L + w * 1.9} ${-w * .3},${-L + w * 1.9} ${-w * .46},${-L + w * 1.5}Z" fill="${o.nail}" stroke="${INK}" stroke-width="${s * .5}"/><path d="M${-w * .2},${-L + w * 1.2} V${-L + w * .75}" stroke="#fff" stroke-width="${s * .6}" stroke-linecap="round"/>` : ''}${k ? li(`M${-w * .5},${-L * .5} q${w * .5},2 ${w},0`, s * .5, shade) + (o.nail ? li(`M${-w * .4},${-L * .46} q${w * .4},1.6 ${w * .8},0`, s * .4, shade) : '') : ''}</g>`; };
    const pl = 'M-15,14 C-17,-8 -30,-28 -28,-56 C-22,-67 22,-68 28,-57 C30,-51 30.5,-46 29.5,-41 L35,-33 L23.6,-11.4 C20,-3 17,6 16,14Z';
    return fg(21, -20, 8, 47, 40, 1) + fg(-21, -52, 6.2, 41, -12, 1) + fg(-8.4, -57, 7, 56, -4, 1) + fg(6, -58, 7.3, 62, 2, 1) + fg(20, -54, 7, 54, 9, 1) +
      `<path d="${pl}" fill="${shade}"/>` + clip(pl, `<path d="${pl}" fill="${skin}" transform="translate(-3.4,-2)"/>`) + li('M-15,14 C-17,-8 -30,-28 -28,-56 M28,-55 C30,-50 30.5,-45 29.3,-41 M23.4,-11 C20,-3 17,6 16,14', s) + (o.nail ? li('M-20,-52 q-1,10 1,18 M-7,-56 q-1,12 0,20 M7,-56 q0,12 -1,20 M19,-52 q-1,10 -4,18', s * .5, shade) : li('M-20,-34 C-8,-42 10,-42 20,-36 M-22,-22 C-8,-28 4,-26 12,-14', s * .6, shade));
  };
  /* ears by Grubb, of Grubb's Pies. Shortcrust */
  const pieEar = (steam = 1) => cel('M140,206 C112,198 76,176 46,144 C42,160 50,176 58,184 C54,190 62,204 72,206 C72,214 86,226 96,226 C100,236 124,244 140,240Z', '#efbc6c', '#b87334', { dx: -4, dy: -6 }) + li('M56,166 l10,-6 M66,186 l9,-8 M82,204 l8,-9 M102,220 l6,-11 M124,232 l3,-12', 3, '#8a4a2c') + fl('M132,214 C112,208 92,196 76,180 C90,204 112,220 132,226Z', '#fbdc9a') + `<circle cx="98" cy="206" r="4" fill="#7fae45" stroke="${INK}" stroke-width="1.6"/>` + (steam ? li('M44,130 c-6,-10 6,-14 0,-26 M62,124 c-5,-9 5,-12 0,-22', 3, '#fff', 'opacity=".8"') : '');
  const WEAR = {
    elf(c) { return WEAR.celes(c); }, elf1(c) { return WEAR.celes(c); },
    /* a gown with its own postcode */
    royal(c, a = '#fff8f4', b = '#dfb4c8', p = '#ff9db4', q = '#d9607f') {
      const w = c.w, d = trunk(w), puff = `M${200 - w + 34},404 C${200 - w - 6},388 ${200 - w - 42},420 ${200 - w - 38},462 C${200 - w - 40},500 ${200 - w - 10},522 ${200 - w + 20},514 C${200 - w + 44},506 ${200 - w + 50},440 ${200 - w + 34},404Z`;
      return cel(d, a, b) + neck(c, 24) + pa('M150,404 C160,392 168,384 172,372 C190,392 210,392 228,372 C232,384 240,392 250,404 L240,440 C222,462 178,462 160,440Z', c.skin, 2.6) + cel('M150,398 C140,420 144,452 158,470 C172,486 188,490 200,500 C212,490 228,486 242,470 C256,452 260,420 250,398 C262,424 262,470 252,500 L268,690 H132 L148,500 C138,470 138,424 150,398Z', p, q, { dx: -7, dy: -4 }) + li('M200,500 V690', 2.4) + [530, 570, 610, 650].map((y, i) => li(`M${180 - i * 4},${y} L${220 + i * 4},${y + 14} M${220 + i * 4},${y} L${180 - i * 4},${y + 14}`, 3.4, '#ffd76a')).join('') +
        [0, 1, 2, 3, 4, 5, 6].map(i => { const t = i / 6, x = 152 + t * 96, y = 410 + Math.sin(t * Math.PI) * 44; return `<circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="${INK}" stroke-width="2.6"/>`; }).join('') + cel(puff, a, b) + mir(cel(puff, a, b)) + li(`M${200 - w - 20},430 C${200 - w - 26},460 ${200 - w - 18},490 ${200 - w - 4},508 M${200 - w + 8},410 C${200 - w - 4},440 ${200 - w},486 ${200 - w + 14},510`, 2.2) + mir(li(`M${200 - w - 20},430 C${200 - w - 26},460 ${200 - w - 18},490 ${200 - w - 4},508`, 2.2)) +
        cel('M200,496 C176,470 142,476 140,498 C138,524 172,524 200,506 C228,524 262,524 260,498 C258,476 224,470 200,496Z', '#5fb4ea', '#2e6fb5', { dx: -4, dy: -4 }) + `<path d="M200,480 l6,12 l14,2 l-10,9 l3,14 l-13,-7 l-13,7 l3,-14 l-10,-9 l14,-2Z" fill="#ffd76a" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>` +
        `<path d="M168,372 C180,384 220,384 232,372" fill="none" stroke="${INK}" stroke-width="7"/><path d="M168,372 C180,384 220,384 232,372" fill="none" stroke="#ffd76a" stroke-width="3.6"/><circle cx="200" cy="386" r="6" fill="#5fb4ea" stroke="${INK}" stroke-width="2.4"/>`;
    },
    ball(c) { return WEAR.royal(c, '#ffe9b8', '#e09a6c', '#fff4e6', '#e6b6c8'); },
    /* livery. It's hereditary, and so is the moth */
    livery(c) { const w = c.w, d = trunk(w); return cel(d, '#5b4bb0', '#32286f') + arms(w) + neck(c, 24) + pa('M160,392 L200,690 L240,392 L226,372 L200,400 L174,372Z', '#fff4df', 3) + li('M200,420 V690', 2.2) + [450, 500, 550, 600].map(y => btn(158 - (y - 450) * .02, y) + btn(242 + (y - 450) * .02, y)).join('') + li(`M${200 - w + 30},420 L160,690 M${200 + w - 30},420 L240,690`, 5, '#ffc53d') +
      cel('M120,372 C108,352 124,338 140,346 C146,326 168,326 176,340 C186,326 214,326 224,340 C232,326 254,326 260,346 C276,338 292,352 280,372 C294,386 282,406 264,400 C256,418 234,418 224,404 C214,420 186,420 176,404 C166,418 144,418 136,400 C118,406 106,386 120,372Z', '#fff', '#c3bde0') + li('M140,350 l10,40 M176,344 l4,56 M224,344 l-4,56 M260,350 l-10,40', 2.2); },
    /* a cardigan, and the entire authority of the parish */
    parish(c) { const w = c.w, d = trunk(w); return cel(d, '#4f9c8f', '#2a6468') + arms(w) + neck(c, 30) + pa('M160,390 L200,520 L240,390 L228,368 L200,404 L172,368Z', '#fff4df', 3) + li('M200,520 V690', 3) + [548, 590, 632].map(y => btn(212, y, 6)).join('') + li('M96,470 q14,10 28,0 q14,-10 28,0 M250,470 q14,10 28,0 q14,-10 28,0 M90,610 q14,10 28,0 q14,-10 28,0 M254,610 q14,10 28,0 q14,-10 28,0', 4, '#8fd6c4') +
      Array.from({ length: 11 }, (_, i) => { const t = i / 10, x = 124 + t * 152, y = 402 + Math.sin(t * Math.PI) * 118; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="9.5" fill="#ffc53d" stroke="${INK}" stroke-width="3"/>`; }).join('') + `<g transform="translate(200,540)"><circle r="27" fill="#ffc53d" stroke="${INK}" stroke-width="4"/>${pa('M-14,8 V-4 L0,-15 L14,-4 V8Z', '#e0523c', 2.6)}${li('M-18,8 H18', 3)}</g>` + `<g transform="translate(284,452)">${pa('M-9,14 L-16,52 L-2,40 L10,52 L8,14Z', '#c5432f', 2.6)}<circle r="20" fill="#e0523c" stroke="${INK}" stroke-width="3"/><circle r="11" fill="#fff4df" stroke="${INK}" stroke-width="2.4"/><text y="5" text-anchor="middle" font-family="'Dela Gothic One',Impact,sans-serif" font-size="13" fill="${INK}">1st</text></g>`; },
    pinny(c) { const w = c.w, d = trunk(w); return cel(d, '#e0862e', '#9c5327') + arms(w) + neck(c, 24) + cel('M150,404 C168,430 232,430 250,404 L262,690 H138Z', '#fff4df', '#cdbcd6') + li('M150,404 C150,392 160,384 166,378 M250,404 C250,392 240,384 234,378', 6, '#fff4df') + pa('M172,520 h56 v44 c0,10 -56,10 -56,0Z', '#fff4df', 2.8) + li('M184,470 c10,-12 20,8 30,-4', 5, '#e0523c'); },
    /* Veyrholt: brick red, brass, too many buttons */
    veyr(c) {
      const w = c.w, d = trunk(w), neat = !c.scruffy;
      return cel(d, '#c5432f', '#8c2738', { in: `<path d="M${200 - w},680 L${200 - w + 40},500 L${200 - w + 46},680Z" fill="#7a2033" opacity=".45"/>` }) + arms(w) + neck(c, c.nk) +
        pa(neat ? 'M150,384 L200,470 L250,384 L262,402 L212,680 L188,680 L138,402Z' : 'M150,386 L196,480 L250,384 L262,402 L216,680 L186,680 L138,404Z', '#fff4df', 3) + li('M200,470 V680', 2.2) +
        pa('M171,352 C158,360 146,372 142,388 L186,440 L200,410Z', '#2a2142', 3) + pa('M229,352 C242,360 254,372 258,388 L214,440 L200,410Z', '#2a2142', 3) + li('M149,386 L186,430 M251,386 L214,430', 2, '#ffc53d') +
        li(`M${neat ? 170 : 166},452 L180,680 M230,452 L220,680`, 2.6) + [0, 1, 2, 3].map(i => btn(158 + i * 3 + (neat ? 0 : i === 1 ? -7 : 0), 478 + i * 46) + btn(242 - i * 3, (neat ? 478 : 492) + i * 46)).join('') +
        [200 - w + 24, 200 + w - 24].map((x, i) => pa(`M${x - 30},${420} C${x - 26},${398} ${x + 26},${398} ${x + 30},${420} L${x + 26},${432} C${x + 8},${424} ${x - 8},${424} ${x - 26},${432}Z`, '#ffc53d', 3) + li(Array.from({ length: 6 }, (_, k) => `M${x - 23 + k * 9},430 v13`).join(' '), 3.4, '#d98e1f')).join('') +
        (c.medals ? [0, 1, 2].map(i => `<g transform="translate(${268 + i * 17},${470 + i * 2})">${pa('M-6,-12 H6 V0 H-6Z', ['#2f8fd8', '#fff4df', '#2f8fd8'][i], 2)}<circle cy="7" r="7" fill="#ffc53d" stroke="${INK}" stroke-width="2.2"/></g>`).join('') : '');
    },
    /* shirt, tie gone, evening wearing on */
    shirt(c) { const d = trunk(c.w); return cel(d, '#fff6e6', '#d5c6d8') + arms(c.w) + neck(c, c.nk) + pa('M171,350 L150,382 L190,446 L200,412Z', '#fff6e6', 3) + pa('M229,350 L250,382 L210,446 L200,412Z', '#fff6e6', 3) + li('M200,430 V680', 2.4) + [470, 520, 570].map(y => `<circle cx="200" cy="${y}" r="4" fill="#d5c6d8" stroke="${INK}" stroke-width="2"/>`).join('') + li('M140,470 C150,490 150,510 146,530 M262,480 C254,500 252,520 256,545', 2.2); },
    /* the traditional dress of the Applied Retreat Society */
    barrel(c) {
      const w = c.w - 4, d = trunk(w), B = `M${200 - w - 22},478 C${200 - w - 40},560 ${200 - w - 40},620 ${200 - w - 26},690 L${200 + w + 26},690 C${200 + w + 40},620 ${200 + w + 40},560 ${200 + w + 22},478 C${200 + w - 20},498 ${200 - w + 20},498 ${200 - w - 22},478Z`;
      return cel(d, c.skin, c.skinS) + neck(c, c.nk) + li('M172,402 C184,412 192,416 198,426 M228,402 C216,412 208,416 202,426', 2.4) + (c.w > 150 ? li('M150,440 C176,470 196,466 200,456 C204,466 224,470 250,440', 2.4) : '') +
        `<path d="M${200 - w - 12},474 C${200 - w + 30},458 ${200 + w - 30},458 ${200 + w + 12},474 L${200 + w},500 H${200 - w}Z" fill="#3a2131"/>` + li(`M${200 - w + 20},478 L${156},398 M${200 + w - 20},478 L${244},398`, 13) + li(`M${200 - w + 20},478 L${156},398 M${200 + w - 20},478 L${244},398`, 8, '#e0b065') +
        cel(B, '#c9803f', '#8a4a2c', { dx: -14, dy: 0, in: li([-.72, -.42, -.12, .18, .48, .78].map(k => `M${200 + k * (w + 20)},486 C${200 + k * (w + 38)},560 ${200 + k * (w + 38)},620 ${200 + k * (w + 26)},690`).join(' '), 2.4) }) +
        [512, 628].map(y => { const q = `M${200 - w - (y > 600 ? 37 : 30)},${y - 4} C${200 - w + 20},${y + 18} ${200 + w - 20},${y + 18} ${200 + w + (y > 600 ? 37 : 30)},${y - 4} L${200 + w + (y > 600 ? 36 : 33)},${y + 18} C${200 + w - 20},${y + 40} ${200 - w + 20},${y + 40} ${200 - w - (y > 600 ? 36 : 33)},${y + 18}Z`; return cel(q, '#8b93ad', '#565c7d', { s: 3 }) + `<circle cx="${200 - w * .5}" cy="${y + 24}" r="4" fill="#dfe4f2" stroke="${INK}" stroke-width="2"/><circle cx="${200 + w * .5}" cy="${y + 24}" r="4" fill="#dfe4f2" stroke="${INK}" stroke-width="2"/>`; }).join('') +
        `<text x="200" y="600" text-anchor="middle" font-family="'Dela Gothic One',Impact,sans-serif" font-size="24" fill="${INK}" opacity=".7">${c.barrel || 'HERRING'}</text>`;
    },
    /* the Society's banner, worn as a toga by a man of destiny */
    flag(c) { const d = trunk(c.w - 4), T = 'M120,680 L112,560 C130,500 190,440 262,398 L292,418 C300,480 300,580 296,680Z'; return cel(d, c.skin, c.skinS) + neck(c, c.nk) + li('M172,402 C184,412 192,416 198,426 M228,402 C216,412 208,416 202,426 M150,450 C160,476 180,480 196,470', 2.4) + cel(T, '#2f7fd0', '#1f4e98') + li('M150,680 C150,600 180,520 270,430 M200,680 C204,620 226,540 284,460', 2.4) + `<text transform="translate(150,640) rotate(-36)" font-family="'Dela Gothic One',Impact,sans-serif" font-size="40" fill="#fff4df" stroke="${INK}" stroke-width="2">RETREAT</text>`; },
    /* Celestara: white, sky blue, smells of rain */
    celes(c) {
      const w = c.w, d = trunk(w);
      return cel(d, '#fbfdff', '#b9c9ea') + arms(w) + neck(c, c.nk) + pa('M170,350 L146,372 L142,420 L200,478 L258,420 L254,372 L230,350 L200,404Z', '#5fb4ea', 3) + pa('M170,346 C160,360 158,376 160,390 L200,420 L240,390 C242,376 240,360 230,346 L200,398Z', '#fbfdff', 3) +
        pa(`M${200 - w - 8},680 C${200 - w - 18},520 ${200 - w - 8},440 ${200 - w + 26},408 C${200 - w + 42},396 142,390 150,384 C130,440 118,540 126,680Z`, '#5fb4ea', 3.2) + li(`M${200 - w + 14},680 C${200 - w + 6},560 ${200 - w + 20},470 136,400`, 2.2, '#2e6fb5') +
        li('M200,478 V680', 2.4) + li('M186,498 H214 M184,540 H216 M184,582 H216 M184,624 H216', 4, '#e9b440') +
        `<g transform="translate(200,434)"><circle r="16" fill="#e9b440" stroke="${INK}" stroke-width="3"/><path d="M4,-10 A11,11 0 1 0 4,10 A8.6,8.6 0 1 1 4,-10Z" fill="#fff"/></g>` + li(`M${200 + w - 14},440 l-26,8 M${200 + w - 8},462 l-28,6`, 4, '#e9b440');
    },
    parka(c) {
      const w = c.w + 12, d = trunk(w), fur = 'M122,404 C104,376 126,344 150,340 C160,322 176,336 180,344 L200,376 L220,344 C224,336 240,322 250,340 C274,344 296,376 278,404 C284,424 262,436 250,428 C240,446 218,440 210,428 C204,440 196,440 190,428 C182,440 160,446 150,428 C138,436 116,424 122,404Z';
      return cel(d, c.parka || '#3c8f7a', c.parkaS || '#235a5c') + arms(w, 44) + li('M200,430 V680', 3) + [484, 544, 604].map(y => pa(`M182,${y} h36 v12 h-36Z`, '#f3d9a4', 2.6)).join('') + neck(c, c.nk) + cel(fur, '#fff3e0', '#cdb9cf', { dx: -6, dy: -7 }) + li(`M${200 - w + 34},560 h36 v44 M${200 + w - 34},560 h-36 v44`, 2.6);
    },
    griz(c) {
      const w = c.w, d = trunk(w);
      return cel(d, c.skin, c.skinS) + neck(c, 34) + cel(`M${200 - w + 40},690 L${200 - w + 44},470 C150,440 150,420 146,396 L164,392 C170,440 230,440 236,392 L254,396 C250,420 250,440 ${200 + w - 44},470 L${200 + w - 40},690Z`, '#57407e', '#33265a') + arms(w, 42) +
        li(`M${200 + w - 30},486 l-14,34 M${200 + w - 22},500 l-14,34`, 2.6, '#a4493f') +
        cel('M40,470 C34,408 80,366 146,392 C156,420 140,470 118,498 C92,488 60,484 40,470Z', '#9aa5c4', '#5f698f') + li('M56,440 C84,424 112,424 138,436 M66,414 C88,402 112,402 136,408', 2.8) + btn(66, 456, 5) + btn(124, 470, 5) +
        li('M138,400 L262,640', 16) + li('M138,400 L262,640', 11, '#8a4a2c') + pa('M188,500 l26,-12 l12,24 l-26,12Z', '#ffc53d', 3);
    },
    cleric(c) {
      const w = c.w, d = trunk(w);
      return cel(d, c.skin, c.skinS) + neck(c, 38) + li('M112,470 C140,506 186,504 200,484 C214,504 260,506 288,470 M200,484 V660 M170,540 C182,548 190,548 198,544 M230,540 C218,548 210,548 202,544 M172,584 C182,592 190,592 198,588 M228,584 C218,592 210,592 202,588', 2.8) + arms(w, 46) +
        cel('M150,378 L118,412 L132,690 L176,690 L176,470Z', '#fff4df', '#cdbcd6') + cel('M250,378 L282,412 L268,690 L224,690 L224,470Z', '#fff4df', '#cdbcd6') + ['154,560', '246,560'].map(t => `<g transform="translate(${t})"><path d="M-13,-10 H13 L10,14 H-10Z" fill="#ffc53d" stroke="${INK}" stroke-width="2.6"/><path d="M-6,-16 c-3,-6 5,-7 2,-13 M5,-16 c-3,-6 5,-7 2,-13" fill="none" stroke="${INK}" stroke-width="2.4"/></g>`).join('') + li('M126,640 H176 M224,640 H274', 5, '#e0523c');
    },
    gown(c) {
      const w = c.w, d = trunk(w), fur = 'M150,392 C126,372 134,336 160,330 C168,344 180,366 200,376 C220,366 232,344 240,330 C266,336 274,372 250,392 C286,404 300,432 288,462 C272,476 250,470 240,452 C228,470 214,474 200,464 C186,474 172,470 160,452 C150,470 128,476 112,462 C100,432 114,404 150,392Z';
      return cel(d, '#2b2148', '#17102c') + arms(w) + li('M160,470 L176,680 M240,470 L224,680', 2.2, '#6a5a9c') + neck(c, 24) + pa('M176,336 C190,348 210,348 224,336 L226,366 C210,378 190,378 174,366Z', '#17102c', 3) + `<ellipse cx="200" cy="357" rx="7" ry="9" fill="#2fbf8f" stroke="${INK}" stroke-width="2.4"/>` + cel(fur, '#5b4b86', '#372b5c', { dx: -7, dy: -8 }) + li('M138,404 l6,14 M126,430 l10,10 M150,430 l4,14 M262,404 l-6,14 M274,430 l-10,10 M250,430 l-4,14 M176,430 l4,14 M224,430 l-4,14 M200,420 v14', 2.4, '#8d7cc0');
    },
    robe(c) { const w = c.w, d = trunk(w); return cel(d, '#b0377c', '#6f1f5e') + arms(w) + neck(c, 28) + cel('M150,386 L186,560 L200,690 L214,560 L250,386 L226,360 L200,420 L174,360Z', '#ffb52e', '#d9761f', { dx: -5 }) + li('M160,410 l66,0 M168,450 h62 M176,490 h48 M182,530 h36', 3.4, '#b0377c') + [0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${158 + i * 14}" cy="${404 + Math.sin(i / 6 * 3.14) * 26}" r="7" fill="${['#2fbf8f', '#ffd76a', '#e0523c'][i % 3]}" stroke="${INK}" stroke-width="2.4"/>`).join(''); },
    pirate(c) { const w = c.w, d = trunk(w); return cel(d, '#1f7f8c', '#114a62') + arms(w) + neck(c, 28) + pa('M152,384 L200,520 L248,384 L230,362 L200,410 L170,362Z', '#fff4df', 3) + li('M170,420 l14,18 M230,420 l-14,18 M176,448 l12,14 M224,448 l-12,14', 2.4) + pa('M150,378 L120,420 L166,560 L196,520Z', '#ffc53d', 3) + pa('M250,378 L280,420 L234,560 L204,520Z', '#ffc53d', 3) + pa(`M${200 - w + 30},560 H${200 + w - 30} V596 H${200 - w + 30}Z`, '#5b2b2f', 3) + pa('M178,552 h44 v52 h-44Z', '#ffc53d', 3) + pa('M190,566 h20 v24 h-20Z', '#5b2b2f', 2.4) + [440, 480, 520].map(y => btn(136 + (y - 440) * .34, y, 5) + btn(264 - (y - 440) * .34, y, 5)).join(''); },
    storm(c) { const w = c.w + 6, d = trunk(w); return cel(d, '#4a5a8f', '#262e5c') + neck(c, 27) + cel('M112,430 C120,390 150,372 172,352 L200,430 L228,352 C250,372 280,390 288,430 C262,470 230,480 200,470 C170,480 138,470 112,430Z', '#7d8fc7', '#4a5a8f') + li('M150,480 C140,540 146,600 136,690 M250,480 C260,540 254,600 264,690 M200,474 V690', 2.8) + pa('M188,440 L210,440 L202,456 L216,456 L190,486 L197,464 L184,464Z', '#ffd23c', 2.6) + li('M112,520 v18 M288,560 v18 M128,600 v14 M276,500 v14', 4, '#a7dcff'); }
  };

  /* --------------------------------------------------------------- hair */
  const hr = (c, d, o = {}) => cel(d, c.hair, c.hairS, { dx: o.dx ?? -8, dy: o.dy ?? -7, s: 3.4, in: (o.hi || []).map(h => li(h, o.hw || 6, c.hairL, 'opacity=".9"')).join('') }) + (o.st || []).map(s => li(s, 2.2)).join('');

  const C = {
    odo: {
      name: 'Odo', col: '#d9772b', face: 'lean', w: 128, scruffy: 1, skin: '#ffdcbf', skinS: '#e9ab98', hair: '#8a5231', hairS: '#59301f', hairL: '#c98a52', eye: { h: 13, r: 10, c: '#5a7a2c', c2: '#b5cf57', lash: .3, tilt: -2 }, brow: { y: 188, t: -4, w: 6.5 }, my: 278, ears: [66, 222], wear: 'veyr', barrel: 'HERRING', parka: '#e08a2e', parkaS: '#9c5327',
      back: c => hr(c, 'M132,216 C110,180 108,130 142,104 C160,84 236,80 258,104 C292,130 292,180 268,216Z'),
      front: c => hr(c, 'M128,220 C114,186 112,146 134,122 C128,118 122,120 116,124 C122,104 142,94 158,98 C160,84 172,72 190,72 C184,80 184,86 188,90 C206,76 240,80 254,98 C262,94 272,96 280,104 C274,106 272,110 274,114 C292,140 288,188 272,222 C270,200 266,188 258,176 C258,188 254,196 246,202 C246,186 240,174 230,164 C230,180 222,192 208,200 C210,184 206,170 198,160 C192,178 178,192 160,200 C164,188 164,178 160,168 C146,182 136,198 128,220Z', { hi: ['M146,140 C160,124 180,118 196,120', 'M222,122 C240,126 254,136 262,150'], st: ['M196,96 C186,114 172,132 160,164', 'M206,98 C214,118 224,138 230,162', 'M236,108 C248,126 256,146 258,174'] }),
      extra: () => fl('M150,250 h3 v3 h-3Z M160,256 h3 v3 h-3Z M170,250 h3 v3 h-3Z M228,250 h3 v3 h-3Z M238,256 h3 v3 h-3Z M248,250 h3 v3 h-3Z', '#c9805f')
    },
    lutz: {
      name: 'Lutz', col: '#2f7fd0', face: 'lean', w: 130, skin: '#ffe3cb', skinS: '#eab3a3', hair: '#ffcf4a', hairS: '#d98e2b', hairL: '#fff0a8', eye: { h: 14.5, r: 11, c: '#1f6fd0', c2: '#7fd4ff', lash: 1.4, tilt: 3 }, brow: { y: 188, t: 3, w: 4.6, c: '#c98a2b' }, my: 280, ears: [65, 222], wear: 'veyr', barrel: 'PICKLES', medals: 0, parka: '#4b6fd6', parkaS: '#2a3f8f',
      back: c => hr(c, 'M200,78 C124,76 102,138 112,210 C104,244 100,286 118,330 C132,318 140,300 146,276 L254,276 C260,300 268,318 284,330 C300,286 296,244 288,210 C298,138 276,76 200,78Z'),
      front: c => hr(c, 'M122,262 C104,206 104,130 152,98 C196,66 262,78 282,120 C300,166 296,220 280,264 C274,232 270,206 258,184 C224,184 192,166 176,132 C174,158 164,182 148,200 C138,216 128,236 122,262Z', { hi: ['M134,166 C140,146 150,128 166,118', 'M200,122 C224,142 246,150 268,152'], st: ['M184,104 C180,114 176,124 176,134', 'M196,98 C212,130 238,152 264,164', 'M214,94 C236,116 258,132 276,142', 'M150,122 C138,146 130,176 128,206'] })
    },
    hedda: {
      name: 'Hedda', col: '#a02545', face: 'soft', w: 114, medals: 1, skin: '#ffe6d8', skinS: '#e8b4ae', hair: '#33305e', hairS: '#1c1838', hairL: '#7c83c9', eye: { h: 12, r: 10.5, c: '#a81f3a', c2: '#ff7d6e', lash: 1.2, tilt: 6, lid: .15 }, brow: { y: 190, t: 6, w: 4 }, my: 274, wear: 'veyr', barrel: 'TURNIPS', parka: '#b23a4a', parkaS: '#6f1f3c', def: 'flat',
      back: c => hr(c, 'M236,96 C300,60 356,108 346,190 C342,250 352,300 326,356 C322,320 312,300 300,284 C304,240 296,190 262,150Z', { hi: ['M300,120 C322,146 326,190 322,230'], st: ['M284,120 C316,160 320,230 316,300'] }) + hr(c, 'M200,82 C128,80 116,146 124,220 L276,220 C284,146 272,80 200,82Z') + pa('M246,90 L276,82 L286,112 L258,122Z', '#e0262f', 3),
      front: c => hr(c, 'M126,268 C112,200 112,130 156,100 C190,78 236,82 260,110 C286,142 286,210 274,268 C268,262 262,262 258,264 C262,236 262,212 256,192 L244,204 L234,180 L220,200 L204,172 L186,200 L172,180 L160,204 L148,190 C140,212 140,238 142,264 C138,262 132,262 126,268Z', { hi: ['M140,150 C160,134 186,130 204,134', 'M218,134 C238,136 252,144 262,156'], st: ['M204,96 C202,124 202,150 204,170', 'M176,100 C168,126 164,156 160,200', 'M234,102 C242,128 246,160 246,200'] })
    },
    griz: {
      name: 'Griz', col: '#e0523c', scale: 1.13, face: 'big', w: 172, nk: 34, skin: '#f6c39c', skinS: '#d08a74', hair: '#e8532b', hairS: '#9c2a2a', hairL: '#ffa35c', eye: { h: 13, r: 10, c: '#2e8f6a', c2: '#9be8a5', lash: .6, dx: 36 }, brow: { y: 186, t: -2, w: 8, dx: 36 }, my: 280, ears: [75, 222], wear: 'griz', def: 'grin',
      back: c => hr(c, 'M200,60 C150,46 120,66 108,86 C84,80 70,100 72,122 C46,134 48,166 60,182 C36,204 44,240 64,252 C48,282 66,316 92,316 C92,350 126,366 148,346 L252,346 C274,366 308,350 308,316 C334,316 352,282 336,252 C356,240 364,204 340,182 C352,166 354,134 328,122 C330,100 316,80 292,86 C280,66 250,46 200,60Z', { hi: ['M84,150 C84,180 80,220 88,260', 'M316,150 C316,180 320,220 312,260'], st: ['M96,190 C90,230 96,270 110,300', 'M304,190 C310,230 304,270 290,300'] }),
      front: c => hr(c, 'M120,214 C104,160 118,100 170,86 C210,72 262,82 280,130 C290,160 288,190 280,216 C276,196 270,182 260,170 L252,188 L236,154 L222,176 L202,146 L186,176 L170,154 L156,186 L144,166 C132,180 126,196 120,214Z', { hi: ['M136,150 C150,128 172,116 194,116', 'M216,114 C240,118 258,132 266,148'], st: ['M200,92 C200,112 202,130 202,144', 'M230,96 C236,116 238,134 236,152', 'M170,98 C166,116 168,134 170,152'] }),
      extra: () => li('M176,236 L226,246', 3, '#a4493f') + li('M186,232 l-3,12 M200,235 l-3,12 M214,238 l-3,12', 2.2, '#a4493f'),
      prop: c => `<g class="mug" transform="translate(318,560) rotate(-8)">${pa('M22,-46 C58,-50 58,8 22,6', 'none', 13)}${li('M22,-46 C58,-50 58,8 22,6', 7, '#c9803f')}${cel('M-38,-62 H30 L26,26 H-34Z', '#c9803f', '#8a4a2c')}${li('M-20,-60 V24 M-2,-60 V24 M14,-60 V24', 2.2)}${pa('M-40,-44 H32 V-34 H-40Z M-37,2 H29 V12 H-37Z', '#8b93ad', 2.4)}${pa('M-46,-62 C-50,-84 -26,-88 -20,-78 C-14,-94 12,-92 14,-78 C24,-88 44,-78 36,-60 C20,-52 -30,-52 -46,-62Z', '#fff8e6', 3)}</g>` + fist(c, 304, 556, 1.15)
    },
    anselm: {
      name: 'Anselm', col: '#8a5a2b', scale: 1.16, face: 'big', w: 182, nk: 38, skin: '#8f5a3c', skinS: '#5f3532', hair: '#2c1d2b', hairS: '#160d1b', hairL: '#6a4a52', blush: '#c2503c', eye: { h: 10, r: 9, c: '#4a2b1a', c2: '#c98a4a', lash: .2, dx: 36, type: 'happy' }, brow: { y: 188, t: -8, w: 8, dx: 36, c: '#160d1b' }, nose: 'big', my: 278, ears: [75, 220], wear: 'cleric', def: 'smile',
      back: () => `<ellipse cx="206" cy="66" rx="58" ry="13" fill="none" stroke="${INK}" stroke-width="13" transform="rotate(-9 206 66)"/><ellipse cx="206" cy="66" rx="58" ry="13" fill="none" stroke="#ffd23c" stroke-width="7" transform="rotate(-9 206 66)"/>`,
      front: () => fl('M150,132 C166,116 190,112 206,114 C190,120 168,128 156,146Z', '#c98a68', .8),
      beard: c => hr(c, 'M124,214 C118,270 126,330 156,356 C164,392 184,420 200,434 C216,420 236,392 244,356 C274,330 282,270 276,214 C268,244 256,256 240,256 C226,250 212,256 200,262 C188,256 174,250 160,256 C144,256 132,244 124,214Z', { hi: ['M150,290 C156,320 168,344 178,356'], st: ['M184,330 C186,370 192,400 200,424', 'M216,330 C214,370 208,400 200,424', 'M146,280 C148,310 156,334 166,350', 'M254,280 C252,310 244,334 234,350'] }) + pa('M184,388 h32 v12 h-32Z', '#ffc53d', 2.6)
    },
    crake: {
      name: 'Prof. Crake', col: '#4b3b7a', face: 'long', w: 112, nk: 22, skin: '#f7e4e2', skinS: '#d3aebd', hair: '#e4e3f0', hairS: '#a3a0c4', hairL: '#ffffff', eye: { h: 11, r: 10, c: '#3e3a5e', c2: '#a79fd0', lash: 2, tilt: 4, type: 'half', lid: .28, shadow: '#7a4b8e' }, brow: { y: 184, t: 2, w: 2.8, c: '#6e6a92' }, nose: 'sharp', my: 284, wear: 'gown', def: 'flat', lips: '#b5173a',
      back: c => hr(c, 'M200,78 C118,74 102,144 108,214 C108,256 100,286 92,308 C118,322 144,316 156,300 L244,300 C256,316 282,322 308,308 C300,286 292,256 292,214 C298,144 282,74 200,78Z'),
      front: c => hr(c, 'M104,304 C112,250 100,176 124,130 C146,88 214,74 252,96 C298,122 288,216 296,304 C280,312 262,308 254,296 C264,262 266,222 256,186 C230,176 206,154 196,128 C186,160 162,184 144,194 C136,230 138,268 148,296 C138,308 120,312 104,304Z', { hi: ['M130,176 C138,150 152,132 170,122', 'M212,126 C234,148 254,158 272,162'], st: ['M196,100 V128', 'M206,96 C222,128 248,152 268,164', 'M182,100 C166,130 148,160 136,190'] }) + fl('M214,92 C250,112 272,150 270,200 C262,170 240,130 214,92Z', '#4b3b7a', .85),
      extra: () => `<circle cx="222" cy="272" r="2.6" fill="${INK}"/>` + [0, 1].map(i => `<circle cx="${140 + i * 120}" cy="262" r="5" fill="#fff" stroke="${INK}" stroke-width="2.2"/>`).join(''),
      prop: c => `<g transform="translate(306,474)">${li('M34,-20 c22,-6 24,22 0,20', 9)}${li('M34,-20 c22,-6 24,22 0,20', 4.5, '#fff')}${cel('M-34,-34 H36 C36,2 22,18 2,18 C-20,18 -34,2 -34,-34Z', '#ffffff', '#c3bde0')}${li('M-30,-14 C-10,-8 14,-8 33,-14', 3.6, '#b5173a')}${pa('M-34,-34 C-20,-28 20,-28 36,-34 C20,-41 -20,-41 -34,-34Z', '#b5662c', 2.6)}${pa('M-52,24 C-30,34 34,34 56,24 C40,42 -36,42 -52,24Z', '#ffffff', 3)}${li('M-10,-48 c-8,-14 10,-16 2,-32 M14,-48 c-8,-14 10,-16 2,-32', 3, '#cfc8ea')}</g>` + `<g transform="translate(318,520)">${pa('M-22,-14 C-10,-24 20,-22 28,-10 C44,30 56,100 62,170 L0,170 C-2,110 -12,40 -22,-14Z', '#17102c', 3.2)}${li('M-18,-4 C-8,0 0,0 6,-6 M-14,8 C-6,11 2,11 8,6', 2, '#6a5a9c')}</g>`
    },
    /* the Princess. Half Elf, half Lunari, entirely upholstered */
    sere: {
      name: 'Princess Serelune', col: '#d9507a', face: 'soft', w: 100, nk: 23, skin: '#ffeee6', skinS: '#ecbcc0', hair: '#ffbccb', hairS: '#dd7f9f', hairL: '#fff6f0', blush: '#ff8fa6', rosy: 1, eye: { h: 16.5, r: 12.4, c: '#2a5fc4', c2: '#8fe6ff', lash: 2, glow: '#e8fbff' }, brow: { y: 186, t: -6, w: 3.2, c: '#c9708c' }, my: 276, wear: 'royal', def: 'smile', parka: '#ff9db4', parkaS: '#d9607f',
      back: c => hr(c, 'M200,64 C96,60 76,140 92,212 C58,244 60,292 86,314 C50,340 54,392 84,404 C56,436 74,492 112,490 C146,488 160,456 150,430 C166,420 170,424 174,420 L226,420 C230,424 234,420 250,430 C240,456 254,488 288,490 C326,492 344,436 316,404 C346,392 350,340 314,314 C340,292 342,244 308,212 C324,140 304,60 200,64Z', { hi: ['M88,236 C76,262 82,286 96,302', 'M80,350 C74,372 82,388 96,396', 'M312,236 C324,262 318,286 304,302', 'M320,350 C326,372 318,388 304,396'], st: ['M86,314 C104,322 118,312 122,296', 'M84,404 C104,410 120,398 124,382', 'M314,314 C296,322 282,312 278,296', 'M316,404 C296,410 280,398 276,382', 'M112,490 C126,470 128,450 120,436', 'M288,490 C274,470 272,450 280,436'] }),
      under: c => elfEar(c) + mir(elfEar(c)) + [70, 330].map(x => `<path d="M${x},176 v14" stroke="${INK}" stroke-width="2.4"/><path d="M${x},188 l6,10 l-6,12 l-6,-12Z" fill="#5fb4ea" stroke="${INK}" stroke-width="2.4"/>`).join(''),
      front: c => hr(c, 'M112,282 C96,216 98,142 142,106 C172,80 230,80 260,106 C302,142 304,216 288,282 C278,266 272,246 272,224 C266,204 252,186 234,172 C218,162 206,146 201,122 C195,146 182,162 166,172 C148,186 134,204 128,224 C128,246 122,266 112,282Z', { hi: ['M124,176 C132,150 146,130 166,118', 'M234,116 C254,128 268,148 276,176'], st: ['M201,88 V122', 'M184,94 C176,124 160,150 142,170', 'M218,94 C226,124 242,150 260,170', 'M118,204 C116,232 116,254 114,270', 'M282,204 C284,232 284,254 286,270'] }) +
        [1, -1].map(k => `<g transform="translate(200,0) scale(${k},1) translate(-200,0)">${hr(c, 'M112,250 C86,266 88,292 108,300 C86,312 88,338 110,344 C92,356 94,380 116,384 C104,398 112,412 126,412 C142,408 142,388 130,380 C146,370 144,348 128,342 C146,332 144,308 126,300 C142,288 138,258 112,250Z', { st: ['M108,300 C116,304 124,302 128,298', 'M110,344 C118,348 126,346 130,342', 'M116,384 C122,386 128,384 130,380'] })}</g>`).join('') +
        `<g transform="translate(200,60)"><ellipse cy="18" rx="66" ry="13" fill="none" stroke="#ffe9a8" stroke-width="9" opacity=".55"/>${cel('M-46,14 L-56,-26 L-28,-6 L-16,-40 L0,-12 L16,-40 L28,-6 L56,-26 L46,14 C20,24 -20,24 -46,14Z', '#ffd76a', '#d99a2f', { dx: -5, dy: -5, s: 3.4 })}<circle cx="-56" cy="-30" r="5.5" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle cx="56" cy="-30" r="5.5" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle cx="-16" cy="-45" r="5.5" fill="#5fb4ea" stroke="${INK}" stroke-width="2.4"/><circle cx="16" cy="-45" r="5.5" fill="#5fb4ea" stroke="${INK}" stroke-width="2.4"/><path d="M5,-7 A10,10 0 1 0 5,11 A8,8 0 1 1 5,-7Z" fill="#ff8fa8" stroke="${INK}" stroke-width="2.4"/></g>`,
      extra: () => [[152, 250], [248, 250]].map(([x, y]) => `<path transform="translate(${x},${y})" d="M0,-5 L1.4,-1.4 L5,0 L1.4,1.4 L0,5 L-1.4,1.4 L-5,0 L-1.4,-1.4Z" fill="#fff"/>`).join(''),
      prop: () => cel('M306,690 C300,610 306,530 312,476 L344,476 C352,530 362,610 368,690Z', '#ffffff', '#cbbfe4') + `<g transform="translate(328,476) scale(-1.02,1.02) rotate(-6)">${hand('#ffffff', '#cbbfe4', { s: 3.2 })}</g>` + pa('M308,470 C318,480 338,480 348,470 L350,484 C338,494 318,494 306,484Z', '#ffd76a', 2.8)
    },
    tongs: {
      name: 'Lord Tongs', col: '#5b4bb0', face: 'long', w: 104, nk: 20, skin: '#eddccd', skinS: '#bb9a9c', hair: '#f4f0ff', hairS: '#aaa2cc', hairL: '#ffffff', eye: { h: 9, r: 8, c: '#4a4a5e', c2: '#9aa0b8', lash: .4, type: 'half', lid: .3, shadow: '#9a86a8' }, brow: { y: 182, t: 6, w: 5, c: '#8d86b0' }, nose: 'big', my: 288, ears: [64, 222], wear: 'livery', def: 'flat',
      back: c => hr(c, 'M200,82 C126,78 114,140 120,210 L128,300 H272 L280,210 C286,140 274,78 200,82Z'),
      front: c => hr(c, 'M130,206 C122,150 128,104 168,86 C190,56 212,56 232,86 C272,104 278,150 270,206 C262,180 252,160 236,150 C212,142 188,142 164,150 C148,160 138,180 130,206Z', { st: ['M168,88 C180,104 184,124 180,146', 'M232,88 C220,104 216,124 220,146', 'M200,66 V144'] }) + [[112, 214], [110, 246], [114, 278]].map(([x, y]) => { const r = `M${x - 24},${y} C${x - 24},${y - 17} ${x + 24},${y - 17} ${x + 24},${y} C${x + 24},${y + 17} ${x - 24},${y + 17} ${x - 24},${y}Z`, g = hr(c, r, { dx: -4, dy: -4 }) + li(`M${x - 8},${y} a7,7 0 1 1 8,7`, 2.2); return g + mir(g); }).join('') + pa('M176,312 l24,10 l24,-10 l-6,26 h-36Z', '#2a2142', 2.8),
      extra: () => `<circle cx="238" cy="219" r="21" fill="#dff4ff" fill-opacity=".35" stroke="${INK}" stroke-width="6"/><circle cx="238" cy="219" r="21" fill="none" stroke="#ffc53d" stroke-width="3"/>` + li('M254,234 C262,262 262,290 254,312', 2.4, '#d99a2f'),
      prop: c => `<g transform="translate(322,470) rotate(8)">${li('M-10,120 C-26,40 -34,-30 -8,-110 M10,120 C26,40 34,-30 8,-110', 15)}${li('M-10,120 C-26,40 -34,-30 -8,-110 M10,120 C26,40 34,-30 8,-110', 8, '#ffc53d')}<circle cy="122" r="17" fill="#ffc53d" stroke="${INK}" stroke-width="3.6"/>${pa('M-22,-118 C-8,-126 0,-116 -2,-100 L-14,-98Z M22,-118 C8,-126 0,-116 2,-100 L14,-98Z', '#ffc53d', 3)}</g>` + fist({ skin: '#fff' }, 322, 540, .9)
    },
    mayor: {
      name: 'Mayor Crumb', col: '#2a7a72', face: 'big', w: 146, nk: 30, skin: '#ffd9bd', skinS: '#e2a08c', hair: '#c9a86a', hairS: '#8a6a3c', hairL: '#f3dca0', rosy: 1, blush: '#ff7f6a', eye: { h: 11, r: 9.5, c: '#4a3a2a', c2: '#a88a5a', lash: .8, dx: 36 }, brow: { y: 188, t: -6, w: 6, dx: 36 }, nose: 'big', my: 282, wear: 'parish', def: 'smile',
      back: c => hr(c, 'M200,60 C120,56 96,130 108,206 C98,240 108,276 130,290 L270,290 C292,276 302,240 292,206 C304,130 280,56 200,60Z') + hr(c, 'M160,72 C150,30 250,30 240,72 C250,96 150,96 160,72Z', { st: ['M176,54 C190,70 214,70 226,54'] }),
      front: c => hr(c, 'M124,206 C112,140 140,98 200,98 C260,98 288,140 276,206 C268,180 256,164 238,160 C226,170 210,162 200,150 C188,166 172,170 160,160 C144,166 132,182 124,206Z', { hi: ['M142,150 C152,130 170,118 190,114'], st: ['M200,100 C196,120 196,136 200,150'] }) + cel('M92,124 C120,92 280,92 308,124 C296,140 104,140 92,124Z', '#e8cf8a', '#b08a4a') + cel('M138,112 C138,62 262,62 262,112 C240,122 160,122 138,112Z', '#e8cf8a', '#b08a4a', { in: li('M138,104 C170,116 230,116 262,104', 13, '#e0523c') }) + [[236, 98, '#ffc53d'], [258, 94, '#fff'], [246, 82, '#ff8fa8']].map(([x, y, f]) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x + Math.cos(a / 57.3) * 7}" cy="${y + Math.sin(a / 57.3) * 7}" rx="6" ry="6" fill="${f}" stroke="${INK}" stroke-width="2"/>`).join('') + `<circle cx="${x}" cy="${y}" r="4" fill="#c4761f"/>`).join(''),
      prop: c => `<g transform="translate(86,560) rotate(-9)">${pa('M-52,-66 H52 V70 H-52Z', '#a05a2c', 3.4)}${pa('M-44,-56 H44 V62 H-44Z', '#fff', 2.6)}${pa('M-16,-72 h32 v16 h-32Z', '#8b93ad', 2.6)}${li('M-20,-36 H36 M-20,-14 H36 M-20,8 H36 M-20,30 H30', 3.4, '#8d86b0')}${li('M-38,-38 l5,6 l8,-12 M-38,-16 l5,6 l8,-12 M-38,6 l5,6 l8,-12', 3.4, '#3f9d6e')}</g>` + fist(c, 112, 610, .95)
    },
    maud: {
      name: 'Maud, aged six', col: '#c4611f', scale: .66, face: 'soft', w: 96, nk: 22, skin: '#ffe0c8', skinS: '#e8ab98', hair: '#e8743c', hairS: '#a8431f', hairL: '#ffc08a', rosy: 1, blush: '#ff7f6a', eye: { h: 15, r: 11, c: '#3f7a4a', c2: '#a8e08a', lash: .4, tilt: 3 }, brow: { y: 192, t: 10, w: 6 }, my: 278, ears: [64, 226], wear: 'pinny', def: 'angry',
      back: c => [1, -1].map(k => `<g transform="translate(200,0) scale(${k},1) translate(-200,0)">${hr(c, 'M124,240 C88,236 66,262 62,300 C54,320 66,338 82,332 C104,320 126,290 136,262Z', { st: ['M104,250 C92,262 86,276 82,292'] })}${pa('M106,238 l24,2 l-2,20 l-24,-6Z', '#5fb4ea', 2.6)}</g>`).join('') + hr(c, 'M200,84 C122,80 116,150 128,230 L150,280 H250 L272,230 C284,150 278,80 200,84Z'),
      front: c => hr(c, 'M128,222 C120,176 128,150 150,140 H250 C272,150 280,176 272,222 C266,202 258,188 246,182 C236,192 224,184 216,176 C204,190 190,186 184,176 C174,188 160,190 152,182 C140,190 132,204 128,222Z') + cel('M116,164 C112,74 288,74 284,164 C240,150 160,150 116,164Z', '#8b93ad', '#4a5170', { in: li('M140,120 C150,100 170,90 190,88', 6, '#dfe4f2') }) + pa('M108,160 C160,142 240,142 292,160 L290,174 C240,158 160,158 110,174Z', '#6b7390', 3) + pa('M286,150 h64 c12,0 12,20 0,20 h-64Z', '#3a2d55', 3.4) + `<circle cx="344" cy="160" r="4" fill="#fff"/>`,
      extra: () => fl('M150,252 h3 v3 h-3Z M160,258 h3 v3 h-3Z M170,252 h3 v3 h-3Z M228,252 h3 v3 h-3Z M238,258 h3 v3 h-3Z M248,252 h3 v3 h-3Z', '#c9805f') + pa('M150,232 l22,-8 l3,9 l-22,8Z', '#fff4df', 2),
      prop: c => `<g transform="translate(318,470) rotate(14)">${cel('M-13,-190 L0,-222 L13,-190 V40 H-13Z', '#d9a05f', '#9c6434', { s: 3.4 })}${pa('M-44,40 H44 V56 H-44Z', '#c9803f', 3.4)}${pa('M-10,56 h20 v50 h-20Z', '#8a4a2c', 3)}</g>` + fist(c, 300, 546, 1)
    },
    phil: {
      name: 'Phil', col: '#3f9d6e', face: 'long', w: 118, skin: '#fdeedd', skinS: '#dcb7a8', hair: '#d6efcf', hairS: '#8dbf9c', hairL: '#ffffff', eye: { h: 11, r: 9.5, c: '#3f8f4a', c2: '#c8f08a', lash: 1.6, tilt: 7, lid: .2 }, brow: { y: 186, t: 4, w: 3, c: '#7fae88' }, nose: 'sharp', my: 284, wear: 'celes', barrel: 'EELS', def: 'smug', parka: '#dfeaf5', parkaS: '#9fb4d0',
      under: c => elfEar(c) + mir(elfEar(c)),
      back: c => hr(c, 'M200,78 C124,76 108,140 114,214 C110,300 96,400 104,500 C130,512 152,500 160,470 L240,470 C248,500 270,512 296,500 C304,400 290,300 286,214 C292,140 276,76 200,78Z', { st: ['M124,300 C118,370 116,430 122,490', 'M276,300 C282,370 284,430 278,490'] }),
      front: c => hr(c, 'M124,330 C116,250 110,150 144,112 C166,86 234,86 256,112 C290,150 284,250 276,330 C266,336 256,332 250,326 C258,276 262,222 250,182 C228,172 208,150 200,118 C192,150 172,172 150,182 C138,222 142,276 150,326 C144,332 134,336 124,330Z', { hi: ['M136,170 C142,148 154,132 170,124', 'M230,124 C246,132 258,148 264,170'], st: ['M200,96 V118', 'M186,100 C174,130 156,156 142,172', 'M214,100 C226,130 244,156 258,172', 'M134,220 C132,260 134,300 138,328', 'M266,220 C268,260 266,300 262,328'] }) + pa('M136,150 C170,136 230,136 264,150 L262,159 C230,146 170,146 138,159Z', '#ffc53d', 2.6) + `<path d="M200,134 l8,12 l-8,14 l-8,-14Z" fill="#5fb4ea" stroke="${INK}" stroke-width="2.6"/>`
    },
    ione: {
      name: 'Ione', col: '#6a4bc9', face: 'soft', w: 112, skin: '#e3dcfb', skinS: '#aea0e0', hair: '#4c3fb0', hairS: '#2a2170', hairL: '#a6c0ff', blush: '#b05fd0', eye: { h: 15, r: 11.5, c: '#d99a1f', c2: '#fff0a0', lash: 1.5, glow: '#fff0a0' }, brow: { y: 188, t: -5, w: 3.4 }, my: 274, wear: 'celes', def: 'smile', parka: '#7b63d6', parkaS: '#46358f',
      back: c => hr(c, 'M200,74 C108,70 92,146 100,224 C80,280 106,320 84,376 C74,430 100,470 132,470 C158,452 156,392 160,330 L240,330 C244,392 242,452 268,470 C300,470 326,430 316,376 C294,320 320,280 300,224 C308,146 292,70 200,74Z', { hi: ['M106,250 C96,290 116,330 104,380', 'M294,250 C304,290 284,330 296,380'], st: ['M120,300 C112,340 128,380 118,440', 'M280,300 C288,340 272,380 282,440'] }) + [[96, 300], [310, 340], [120, 430], [288, 280], [104, 368]].map(([x, y]) => `<path transform="translate(${x},${y})" d="M0,-7 L2,-2 L7,0 L2,2 L0,7 L-2,2 L-7,0 L-2,-2Z" fill="#fff6c8"/>`).join(''),
      front: c => hr(c, 'M112,300 C102,226 104,142 144,108 C176,80 238,82 262,112 C294,148 298,226 288,300 C276,284 268,256 264,228 C260,204 252,186 240,172 C214,170 188,156 176,132 C172,160 156,184 142,196 C138,232 128,270 112,300Z', { hi: ['M130,170 C138,146 150,130 166,120', 'M204,128 C226,146 250,154 272,158'], st: ['M182,102 C176,112 174,122 176,132', 'M196,96 C208,132 232,156 256,170', 'M126,200 C124,230 120,256 114,280', 'M276,200 C278,230 282,256 286,280'] }),
      extra: () => `<path d="M206,152 A13,13 0 1 0 206,174 A10,10 0 1 1 206,152Z" fill="#fff0a0" stroke="${INK}" stroke-width="2.2"/>` + [[158, 252], [168, 258], [150, 246], [242, 252], [232, 258], [250, 246]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.1" fill="#fffbe0"/>`).join('')
    },
    sesh: {
      name: 'Auntie Sesh', col: '#b0377c', face: 'big', w: 150, nk: 30, skin: '#b9794f', skinS: '#85493f', hair: '#4a4458', hairS: '#2b2438', hairL: '#8d87a0', blush: '#e0523c', rosy: 1, eye: { h: 11, r: 9.5, c: '#3a2416', c2: '#d08b3a', lash: 1.8, shadow: '#2fbf8f', dx: 36 }, brow: { y: 186, t: -3, w: 6, dx: 36, c: '#2b2438' }, nose: 'big', my: 282, wear: 'robe', def: 'smug',
      back: c => cel('M200,46 C120,44 92,110 104,184 C84,230 92,300 118,346 L282,346 C308,300 316,230 296,184 C308,110 280,44 200,46Z', '#e0523c', '#9c2a3c'),
      front: c => hr(c, 'M130,200 C126,170 136,146 160,138 C190,150 230,146 252,136 C268,148 276,172 270,200 C262,180 250,168 236,164 C206,172 176,170 156,166 C142,174 134,186 130,200Z') + cel('M112,178 C104,96 144,44 206,46 C268,48 300,98 288,178 C274,146 250,130 200,134 C152,130 128,146 112,178Z', '#e0523c', '#9c2a3c', { in: li('M120,150 C150,96 240,84 286,130 M130,120 C160,70 230,60 276,96', 9, '#ffb52e') }) + `<path d="M200,104 l13,16 l-13,20 l-13,-20Z" fill="#2fbf8f" stroke="${INK}" stroke-width="3"/>`,
      extra: () => [-1, 1].map(s => `<circle cx="${200 + s * 82}" cy="262" r="15" fill="none" stroke="${INK}" stroke-width="8"/><circle cx="${200 + s * 82}" cy="262" r="15" fill="none" stroke="#ffc53d" stroke-width="4.4"/>`).join('') + li('M150,262 C146,270 146,280 150,288 M250,262 C254,270 254,280 250,288', 2)
    },
    dagny: {
      name: 'King Dagny', col: '#1f7f8c', face: 'lean', w: 134, nk: 28, skin: '#d99a6c', skinS: '#a5614f', hair: '#1f1a2e', hairS: '#0f0b1a', hairL: '#5a5480', eye: { h: 11.5, r: 9.5, c: '#1a5a60', c2: '#6fe0d0', lash: 1.6, tilt: 4 }, brow: { y: 190, t: 10, w: 6 }, my: 282, ears: [65, 222], wear: 'pirate', def: 'angry',
      back: c => hr(c, 'M130,190 C116,260 112,330 126,400 L160,390 L156,300 L244,300 L240,390 L274,400 C288,330 284,260 270,190Z', { st: ['M132,250 C126,300 128,350 134,392', 'M268,250 C274,300 272,350 266,392'] }),
      front: c => hr(c, 'M130,232 C124,190 132,158 160,146 L252,146 C274,160 278,194 270,232 C264,206 256,190 244,178 C214,184 180,180 160,172 C144,186 136,206 130,232Z') + cel('M82,150 C96,124 120,130 134,116 C140,64 262,60 270,116 C286,128 306,124 320,150 C300,172 262,150 200,152 C140,150 100,172 82,150Z', '#3b2a5c', '#21163a', { in: li('M92,152 C140,138 262,138 310,152', 8, '#ffc53d') }) + `<g transform="translate(200,108)">${pa('M-20,12 L-24,-14 L-10,0 L0,-20 L10,0 L24,-14 L20,12Z', '#ffc53d', 3)}</g>` + pa('M262,96 C290,60 330,58 346,80 C326,82 296,96 276,118Z', '#e0262f', 3),
      extra: () => li('M238,236 l14,26', 3, '#8c3f3c') + `<circle cx="133" cy="250" r="8" fill="none" stroke="${INK}" stroke-width="6"/><circle cx="133" cy="250" r="8" fill="none" stroke="#ffc53d" stroke-width="3"/>`
    },
    benedikt: {
      name: 'Benedikt', col: '#4a5a8f', face: 'long', w: 122, skin: '#e8cdc8', skinS: '#b08a9c', hair: '#3f5470', hairS: '#22304a', hairL: '#8fb0cf', eye: { h: 11, r: 9.5, c: '#3b57c0', c2: '#b7e0ff', lash: .8, tired: 1, tilt: -4 }, brow: { y: 188, t: -16, w: 5 }, my: 286, wear: 'storm', def: 'cry',
      back: c => hr(c, 'M200,84 C126,82 112,150 118,220 C112,280 108,340 122,392 L146,360 L152,300 L248,300 L254,360 L278,392 C292,340 288,280 282,220 C288,150 274,82 200,84Z'),
      front: c => hr(c, 'M128,320 C112,240 112,150 150,114 C176,90 232,92 256,118 C286,152 288,240 272,320 C266,290 264,250 256,212 C250,196 244,186 236,178 L230,206 L216,170 L204,204 L192,168 L178,206 L166,176 C152,194 146,214 142,240 C138,270 134,296 128,320Z', { hi: ['M136,170 C146,148 160,134 178,128', 'M214,128 C236,134 252,148 262,168'], st: ['M196,104 C192,130 190,150 192,168', 'M220,104 C222,130 218,150 216,170', 'M128,300 v30 M272,300 v26'] }) + li('M124,336 v10 M276,338 v10 M204,212 v8', 4, '#a7dcff'),
      extra: c => fl('M156,276 C170,300 186,316 200,318 C214,316 230,300 244,276 C240,310 220,326 200,326 C180,326 160,310 156,276Z', c.hairS, .3),
      hat: () => `<g class="cloud">${cel('M118,60 C96,58 90,30 116,24 C120,-2 160,-6 172,10 C190,-12 236,-8 242,16 C270,6 296,28 284,48 C282,64 262,66 250,62Z', '#8792b8', '#535d8a')}${li('M136,72 l-6,14 M172,72 l-6,16 M208,72 l-6,14 M244,72 l-6,16', 4, '#a7dcff')}</g>`
    }
  };

  /* moving mouths, for the animated series. The game never switches this on, and then these return what they were given */
  let rig = false;
  const TALK = { flat: ['flat', 'gasp'], small: ['small', 'gasp'], smile: ['smile', 'grin'], smirk: ['smirk', 'grin'], grin: ['smile', 'grin'], laugh: ['grin', 'laugh'], grit: ['grit', 'roar'], roar: ['grit', 'roar'], gasp: ['small', 'gasp'], scream: ['gasp', 'scream'], tri: ['tri', 'gasp'], wail: ['loopy', 'wail'], loopy: ['loopy', 'grin'], hold: ['hold', 'gasp'], fangs: ['smirk', 'fangs'] };
  const jw = (y, k, t) => rig ? `<g class="jw" data-y="${y}" data-k="${k}">${t}</g>` : t;
  const mth = (n, y) => rig ? `<g class="m0">${MOUTH[n](y)}</g><g class="m1" display="none">${MOUTH[TALK[n][0]](y)}</g><g class="m2" display="none">${MOUTH[TALK[n][1]](y)}</g>` : MOUTH[n](y);

  /* --------------------------------------------------- those who are not people */
  const S = {
    vorn: { name: 'Headmaster Vorn', col: '#6b7390', scale: 1.2, def: 'shout', draw(m) {
      const t = { angry: 16, shout: 14, cry: -16, soft: -10, smile: -8, shock: -14, laugh: -12, neutral: 4, flat: 0 }[m] ?? 6, glow = m === 'cry' || m === 'soft' ? '#ffb347' : '#ff5a2c', eyeO = m === 'flat' ? .5 : 1;
      const lamp = x => `<g transform="translate(${x},196)"><circle r="31" fill="#454c6b" stroke="${INK}" stroke-width="4"/><circle r="22" fill="${glow}" stroke="${INK}" stroke-width="3.4"/><circle r="13" fill="#ffe27a"/><circle cx="-6" cy="-7" r="4.5" fill="#fff"/><path d="M-34,-36 H34 V${-20 + (1 - eyeO) * 22} H-34Z" fill="#6b7390" stroke="${INK}" stroke-width="3.6" transform="rotate(${x < 200 ? t : -t})"/></g>`;
      return cel('M20,680 C16,520 34,430 110,408 L290,408 C366,430 384,520 380,680Z', '#7d86a6', '#474e70') + li('M110,408 L130,680 M290,408 L270,680 M20,560 H380', 3) + [40, 72, 330, 362].map(x => btn(x, 540, 6)).join('') + [0, 1, 2, 3].map(i => `<g transform="translate(${290 + (i % 2) * 34},${450 + (i > 1 ? 44 : 0)})">${pa('M-9,-14 H9 V2 H-9Z', ['#e0262f', '#2f7fd0', '#3f9d6e', '#ffc53d'][i], 2.4)}<circle cy="12" r="10" fill="#ffc53d" stroke="${INK}" stroke-width="2.6"/></g>`).join('') +
        [130, 246].map(x => cel(`M${x - 6},96 L${x - 2},22 H${x + 28} L${x + 32},96Z`, '#565e80', '#33395a') + pa(`M${x - 8},26 H${x + 34} V10 H${x - 8}Z`, '#c9803f', 3)).join('') + `<g class="steam" fill="#fff" stroke="${INK}" stroke-width="3">${[143, 259].map(x => `<path d="M${x - 16},4 C${x - 34},-6 ${x - 24},-28 ${x - 8},-24 C${x - 4},-40 ${x + 20},-36 ${x + 18},-20 C${x + 34},-18 ${x + 30},4 ${x + 14},4Z"/>`).join('')}</g>` +
        cel('M92,120 C96,84 304,84 308,120 L316,300 C312,372 252,400 200,400 C148,400 88,372 84,300Z', '#8b94b6', '#525a7e', { in: li('M84,150 H316', 5) }) + [104, 136, 168, 200, 232, 264, 296].map(x => btn(x, 116, 5)).join('') + lamp(146) + lamp(254) + pa('M190,214 h20 l8,40 h-36Z', '#c9803f', 3) +
        jw(304, 'open', (() => { const op = { shout: 60, laugh: 56, cry: 46, shock: 50 }[m] || 22; return pa(`M130,304 H270 V${304 + op} C240,${318 + op} 160,${318 + op} 130,${304 + op}Z`, '#2a1220', 4) + fl(`M136,${312 + op} C150,${296 + op * .5} 160,${318 + op * .4} 172,${300 + op * .4} C186,${316 + op * .3} 198,${292 + op * .3} 212,${312 + op * .3} C226,${294 + op * .4} 240,${314 + op * .4} 264,${308 + op}Z`, glow) + li([150, 172, 194, 216, 238, 256].map(x => `M${x},304 V${306 + op}`).join(' '), 5); })()) +
        cel('M200,262 C176,244 120,246 96,280 C86,298 72,300 60,294 C72,326 122,334 158,316 C178,308 192,300 200,292 C208,300 222,308 242,316 C278,334 328,326 340,294 C328,300 314,298 304,280 C280,246 224,244 200,262Z', '#f0e6d8', '#b7a2ae', { in: li('M110,286 C130,300 160,300 180,286 M290,286 C270,300 240,300 220,286 M120,304 C140,312 160,308 176,298 M280,304 C260,312 240,308 224,298', 2.6) }) +
        (m === 'cry' ? pa('M132,226 C122,262 126,300 140,320 L156,316 C148,290 148,256 152,228Z', '#33395a', 2.6) + pa('M268,226 C278,262 274,300 260,320 L244,316 C252,290 252,256 248,228Z', '#33395a', 2.6) : '');
    } },
    goat: { name: 'The Oracle', col: '#7a6a5a', def: 'flat', draw(m) {
      const ey = x => `<g transform="translate(${x},214)"><ellipse rx="20" ry="17" fill="#ffd76a" stroke="${INK}" stroke-width="3.4"/><rect x="-12" y="-4" width="24" height="8" rx="4" fill="${INK}"/>${m === 'shock' ? '' : `<path d="M-23,-20 H23 V-5 C10,-9 -10,-9 -23,-5Z" fill="#e8dfd2" stroke="${INK}" stroke-width="3"/>`}</g>`;
      return cel('M70,680 C70,540 100,420 150,390 L250,390 C300,420 330,540 330,680Z', '#5a3f9c', '#33246a', { in: [...Array(9)].map((_, i) => `<path transform="translate(${100 + (i * 53) % 210},${440 + (i * 71) % 220}) scale(.9)" d="M0,-10 L3,-3 L10,0 L3,3 L0,10 L-3,3 L-10,0 L-3,-3Z" fill="#ffd76a"/>`).join('') }) +
        pa('M116,140 C70,120 50,70 70,24 C84,60 110,86 146,104Z', '#9c8468', 3.6) + pa('M284,140 C330,120 350,70 330,24 C316,60 290,86 254,104Z', '#9c8468', 3.6) + li('M76,60 l16,-6 M84,84 l18,-10 M100,104 l16,-14 M324,60 l-16,-6 M316,84 l-18,-10 M300,104 l-16,-14', 2.4) +
        pa('M112,196 C70,186 40,204 34,232 C64,244 100,240 124,226Z', '#e8dfd2', 3.4) + pa('M288,196 C330,186 360,204 366,232 C336,244 300,240 276,226Z', '#e8dfd2', 3.4) +
        cel('M112,170 C112,90 288,90 288,170 C290,230 268,270 262,310 C256,372 232,398 200,398 C168,398 144,372 138,310 C132,270 110,230 112,170Z', '#f7f0e4', '#c5b3b8') + ey(152) + ey(248) + jw(330, 'chew', cel('M150,330 C156,296 244,296 250,330 C254,372 230,392 200,392 C170,392 146,372 150,330Z', '#e3c9bd', '#b38f94') + li('M180,336 c4,6 8,6 10,2 M220,336 c-4,6 -8,6 -10,2 M200,344 v14 M178,366 C190,374 212,372 226,360', 3) + pa('M186,392 C184,430 194,452 204,466 C210,446 216,424 214,392Z', '#f7f0e4', 3)) +
        cel('M110,150 C104,70 296,70 290,150 C250,126 150,126 110,150Z', '#5a3f9c', '#33246a') + `<path d="M200,78 l14,18 l-14,22 l-14,-22Z" fill="#e0262f" stroke="${INK}" stroke-width="3"/>` + li('M232,374 c20,-2 34,4 46,14', 3, '#6f9c3a') + pa('M276,384 c10,-10 24,-6 26,4 c-10,8 -22,6 -26,-4Z', '#8ec04a', 2.4);
    } },
    void: { name: 'Warranty Void', col: '#9c2a5c', scale: .95, def: 'neutral', draw(m) {
      const droop = { cry: 34, sick: 26, blank: 30, shock: -20 }[m] || 0, d = `M96,${120 + droop} C150,${96 + droop * .4} 250,${96 + droop * .4} 304,${120 + droop} C296,260 330,420 286,${620 - droop} C230,${646 - droop} 160,${640 - droop} 112,${618 - droop} C74,420 104,260 96,${120 + droop}Z`;
      const tas = (x, y, a) => `<g transform="translate(${x},${y}) rotate(${a})">${pa('M-9,0 H9 L12,34 H-12Z', '#ffc53d', 2.8)}${li('M-5,8 V32 M1,8 V32 M6,8 V32', 2)}<circle r="9" fill="#e0523c" stroke="${INK}" stroke-width="2.8"/></g>`;
      return tas(92, 116 + droop, 140 - droop) + tas(308, 116 + droop, 220 + droop) + tas(112, 622 - droop, 20) + tas(288, 624 - droop, -20) +
        cel(d, '#b0306a', '#6d1a50', { in: li(`M124,${146 + droop} C160,${130 + droop} 240,${130 + droop} 276,${146 + droop} C270,270 296,420 262,${590 - droop} C220,${608 - droop} 170,${606 - droop} 136,${590 - droop} C108,420 130,270 124,${146 + droop}Z`, 12, '#ffb52e') + `<path d="M200,210 L262,370 L200,530 L138,370Z" fill="#2a5fb0" stroke="${INK}" stroke-width="3.4"/><path d="M200,268 L236,370 L200,472 L164,370Z" fill="#ffc53d" stroke="${INK}" stroke-width="3"/><circle cx="200" cy="370" r="18" fill="#e0523c" stroke="${INK}" stroke-width="3"/>` + [[150, 200], [250, 200], [152, 540], [250, 540]].map(([x, y]) => `<path d="M${x},${y - 16} l12,16 l-12,16 l-12,-16Z" fill="#2fbf8f" stroke="${INK}" stroke-width="2.6"/>`).join('') }) +
        `<g transform="translate(262,470) rotate(8)">${pa('M-40,-24 H40 V24 H-40Z', '#fff4df', 3)}<text text-anchor="middle" y="-3" font-family="'Dela Gothic One',Impact,sans-serif" font-size="10.5" fill="${INK}">WARRANTY</text><text text-anchor="middle" y="15" font-family="'Dela Gothic One',Impact,sans-serif" font-size="16" fill="#e0262f">VOID</text></g>` + pa('M150,430 h34 v30 h-34Z', '#7fb0d0', 2.6, 'stroke-dasharray="5 4"') + (m === 'shock' || m === 'sick' ? pa('M322,160 C316,178 312,190 322,196 C332,196 334,182 322,160Z', '#bfe9ff', 2.6) : '');
    } },
    stag: { name: 'The Warden', col: '#4f8f3a', scale: 1.15, def: 'neutral', draw(m) {
      const open = m === 'shock' ? 1 : m === 'smile' || m === 'soft' ? 0 : .5, ant = 'M150,120 C120,90 116,50 84,30 M124,74 C104,72 84,78 66,92 M136,100 C116,108 96,122 88,142 M104,46 C108,28 104,10 94,-6';
      const ey = x => `<g transform="translate(${x},210)">${open ? `<ellipse rx="19" ry="17" fill="#2b1a22" stroke="${INK}" stroke-width="3"/><circle cx="-5" cy="${open < 1 ? 5 : -5}" r="5" fill="#fff"/>` + (open < 1 ? `<path d="M-23,-20 H23 V0 C10,-3 -10,-3 -23,0Z" fill="#a8744a" stroke="${INK}" stroke-width="3"/>` : '') : li('M-18,0 C-8,10 8,10 18,0', 5)}</g>`;
      return `<g>${li(ant, 20)}${li(ant, 13, '#c9a878')}${mir(li(ant, 20) + li(ant, 13, '#c9a878'))}</g>` + [[70, 96], [92, 36], [320, 60], [330, 98], [300, 140], [96, 146]].map(([x, y], i) => `<g transform="translate(${x},${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-8" rx="5.5" ry="8" fill="${['#ffd23c', '#ff8fa8', '#fff'][i % 3]}" stroke="${INK}" stroke-width="1.8" transform="rotate(${a})"/>`).join('')}<circle r="4.5" fill="#e0523c" stroke="${INK}" stroke-width="1.8"/></g>`).join('') +
        cel('M60,680 C70,540 110,440 150,370 L250,370 C290,440 330,540 340,680Z', '#a8744a', '#6d4238') + cel('M80,560 C100,470 130,410 160,390 C176,430 224,430 240,390 C270,410 300,470 320,560 C290,600 270,570 250,604 C230,570 214,612 200,590 C186,612 170,570 150,604 C130,570 110,600 80,560Z', '#6fae45', '#3f7238') +
        pa('M122,176 C84,150 56,156 46,172 C66,200 100,206 130,204Z', '#a8744a', 3.4) + pa('M278,176 C316,150 344,156 354,172 C334,200 300,206 270,204Z', '#a8744a', 3.4) + cel('M126,170 C126,100 274,100 274,170 C276,226 252,270 246,318 C240,366 224,384 200,384 C176,384 160,366 154,318 C148,270 124,226 126,170Z', '#b98352', '#7d4c3b') + ey(156) + ey(244) + jw(330, 'chew', cel('M160,332 C164,304 236,304 240,332 C242,362 222,380 200,380 C178,380 158,362 160,332Z', '#e7c79d', '#b98f78') + pa('M176,318 C184,306 216,306 224,318 C222,334 178,334 176,318Z', '#3a2131', 3) + li('M200,334 v14 M184,358 C192,364 208,364 216,356', 3)) + cel('M134,150 C130,106 168,92 200,96 C232,92 270,106 266,150 C254,134 246,146 236,132 C226,148 214,128 200,142 C186,128 174,148 164,132 C154,146 146,134 134,150Z', '#6fae45', '#3f7238');
    } },
    umber: { name: 'Dr Umberfen', col: '#5f7a4a', def: 'neutral', draw(m) {
      const gl = { angry: '#ff5a2c', shout: '#ff5a2c', cry: '#a7dcff', sparkle: '#ffe27a' }[m] || '#9be86a', jaw = { shout: 30, laugh: 26, cry: 20, shock: 26 }[m] || 6;
      const soc = x => `<g transform="translate(${x},214)"><path d="M-25,-12 C-22,-28 20,-28 24,-10 C28,14 10,24 -4,22 C-20,20 -28,6 -25,-12Z" fill="#1c1433"/><circle r="${m === 'sparkle' || m === 'shock' ? 11 : 7.5}" fill="${gl}"/><circle cx="-2" cy="-2" r="3" fill="#fff"/></g>`;
      return cel(trunk(124), '#33406b', '#1d2444') + arms(124) + cel('M176,320 h48 v66 h-48Z', '#efe6cf', '#b9a78f') + li('M176,342 h48 M176,362 h48', 2.4) + pa('M150,390 L200,470 L250,390 L236,372 L200,410 L164,372Z', '#8f2f45', 3) + jw(276, 'drop', cel(`M156,${276 + jaw} C160,${336 + jaw} 240,${336 + jaw} 244,${276 + jaw} L236,${262 + jaw} H164Z`, '#efe6cf', '#b9a78f') + fl(`M162,272 H238 V${282 + jaw} H162Z`, '#1c1433') + li(`M176,${270 + jaw} v14 M188,${270 + jaw} v14 M200,${270 + jaw} v14 M212,${270 + jaw} v14 M224,${270 + jaw} v14`, 2.6)) +
        cel('M128,180 C126,96 274,96 272,180 C274,220 256,240 246,252 L244,284 H156 L154,252 C144,240 126,220 128,180Z', '#f7efdb', '#c3b096') + soc(162) + soc(238) + pa('M200,232 l-9,18 h18Z', '#1c1433', 2) + li('M168,270 v14 M180,270 v14 M192,270 v14 M204,270 v14 M216,270 v14 M228,270 v14', 2.6) + li('M236,130 l-8,16 l10,8 l-6,14', 2.4) +
        `<g fill="#bfe9ff" fill-opacity=".25" stroke="${INK}" stroke-width="4"><circle cx="162" cy="214" r="31"/><circle cx="238" cy="214" r="31"/></g>` + li('M193,212 h14', 4) + cel('M120,172 C112,140 128,116 150,116 C160,100 186,104 190,118 C172,124 168,140 154,144 C148,160 134,160 120,172Z', '#6fae45', '#3f7238') + cel('M244,300 C260,290 276,300 270,320 C282,330 270,348 254,342 C240,346 232,330 240,318Z', '#6fae45', '#3f7238', { s: 3 }) + cel('M110,110 L200,70 L292,104 L204,146Z', '#33406b', '#1d2444') + li('M204,108 L290,116 V156', 4) + pa('M282,154 h16 l3,26 h-22Z', '#ffc53d', 2.4) + cel('M80,430 C96,404 130,410 128,430 C150,440 140,466 120,462 C104,474 76,458 80,430Z', '#6fae45', '#3f7238', { s: 3 });
    } },
    wyrm: { name: 'Toe-Tickler Wyrm', tm: 1, col: '#3aa0c9', scale: 1.25, def: 'grin', draw(m) {
      const sad = m === 'cry' || m === 'shock' || m === 'horror', ey = x => `<g transform="translate(${x},186)">${m === 'laugh' || m === 'grin' && 0 ? li('M-20,6 C-10,-12 10,-12 20,6', 6) : `<ellipse rx="24" ry="${sad ? 27 : 22}" fill="#fff7c2" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="2" rx="${sad ? 6 : 8}" ry="${sad ? 9 : 16}" fill="${INK}"/><circle cx="-4" cy="-6" r="4" fill="#fff"/>` + (sad ? '' : `<path d="M-28,-26 H28 V-10 C12,-16 -12,-14 -28,-4Z" fill="#6cc9e8" stroke="${INK}" stroke-width="3.4" transform="scale(${x < 200 ? 1 : -1},1)"/>`)}</g>`;
      const sock = (x, y, r, a, b) => `<g transform="translate(${x},${y}) rotate(${r})">${cel('M-20,-52 H20 V10 C20,30 52,26 52,46 C52,60 -20,62 -20,40Z', a, b, { dx: -5, in: li('M-24,-24 H24 M-24,-4 H24', 9, '#fff4df') })}</g>`;
      return cel('M70,690 C40,560 60,460 140,400 L262,400 C344,460 360,560 330,690Z', '#6cc9e8', '#2f7fae') + cel('M130,690 C110,580 130,480 166,430 L236,430 C272,480 290,580 270,690Z', '#e9fbff', '#a9d3e8') + li('M126,520 H276 M120,574 H282 M122,630 H280', 3) +
        pa('M128,130 C100,96 92,60 100,28 L132,34 C128,64 138,92 160,110Z', '#dff3ff', 3.6) + pa('M272,130 C300,96 308,60 300,28 L268,34 C272,64 262,92 240,110Z', '#dff3ff', 3.6) + sock(114, 40, -14, '#e0523c', '#9c2a3c') + `<g transform="translate(400,0) scale(-1,1)">${sock(114, 44, -14, '#7b4bc9', '#46308a')}</g>` +
        [0, 1, 2].map(i => { const q = `M${116 - i * 4},${170 + i * 30} C${80 - i * 8},${150 + i * 34} ${46 - i * 4},${160 + i * 36} ${24},${190 + i * 38} C${50},${206 + i * 32} ${90},${206 + i * 28} ${120},${196 + i * 30}Z`; return cel(q, ['#ff9fb8', '#ffd76a', '#9be8c8'][i], ['#c9607f', '#d99a2f', '#4fae8f'][i]) + mir(cel(q, ['#ff9fb8', '#ffd76a', '#9be8c8'][i], ['#c9607f', '#d99a2f', '#4fae8f'][i])); }).join('') +
        cel('M112,176 C106,86 294,86 288,176 C300,220 330,262 326,318 C322,382 258,408 200,408 C142,408 78,382 74,318 C70,262 100,220 112,176Z', '#6cc9e8', '#2f7fae') + ey(152) + ey(248) + cel('M88,316 C84,274 130,250 200,250 C270,250 316,274 312,316 C310,372 256,398 200,398 C144,398 90,372 88,316Z', '#e9fbff', '#a9d3e8') + pa('M164,276 c6,-8 16,-6 18,2 M236,276 c-6,-8 -16,-6 -18,2', 'none', 4) +
        jw(312, 'open', (sad ? pa('M150,356 C160,326 240,326 250,356 C240,364 160,364 150,356Z', '#6d1830', 4) : (() => { const d = 'M104,312 C150,340 250,340 296,312 C290,366 246,384 200,384 C154,384 110,366 104,312Z'; return `<path d="${d}" fill="#6d1830"/>` + clip(d, `<path d="M100,308 L118,336 L134,322 L150,346 L166,330 L184,350 L200,334 L216,350 L234,330 L250,346 L266,322 L282,336 L300,308Z" fill="#fff" stroke="${INK}" stroke-width="2.6"/><path d="M150,392 C160,356 240,356 250,392Z" fill="#ef6f78"/>`) + li(d, 4.4); })()));
    } },
    attendant: { name: 'The Attendant', col: '#1f5f7a', scale: 1.3, def: 'neutral', draw(m) {
      const e = { cry: 10, soft: 8, smile: 6 }[m] || 0, ey = x => `<g transform="translate(${x},214)"><circle r="40" fill="#f4ffd8" stroke="${INK}" stroke-width="4.4"/><circle cx="${x < 200 ? 4 : -4}" cy="2" r="${m === 'shock' ? 8 : 20}" fill="${INK}"/><circle cx="-6" cy="-8" r="7" fill="#fff"/>${m === 'shock' ? '' : `<path d="M-46,-46 H46 V${-18 + e * .4} C16,${-26 + e * .4} -16,${-26 + e * .4} -46,${-18 + e * .4}Z" fill="#2c7a96" stroke="${INK}" stroke-width="4"/>`}</g>`;
      return li('M200,110 C210,30 270,-10 320,30', 12) + li('M200,110 C210,30 270,-10 320,30', 6, '#2c7a96') + `<circle cx="324" cy="46" r="46" fill="#fff6a0" opacity=".35"/><circle cx="324" cy="46" r="20" fill="#fff6a0" stroke="${INK}" stroke-width="4"/>` +
        cel('M30,690 C-10,520 10,240 90,150 C130,104 270,104 310,150 C390,240 410,520 370,690Z', '#2c7a96', '#123f5c') + pa('M40,430 C-6,410 -40,440 -50,480 C-10,500 20,490 44,476Z', '#1f5f7a', 4) + pa('M360,430 C406,410 440,440 450,480 C410,500 380,490 356,476Z', '#1f5f7a', 4) + ey(134) + ey(266) +
        jw(320, 'open', (() => { const d = 'M56,330 C110,286 290,286 344,330 C352,430 290,476 200,476 C110,476 48,430 56,330Z'; return `<path d="${d}" fill="#0c1c33"/>` + clip(d, `<g fill="#f4ffd8" stroke="${INK}" stroke-width="2.6">${[70, 104, 138, 172, 206, 240, 274, 308].map((x, i) => `<path d="M${x},${320 - Math.sin((x - 56) / 288 * 3.14) * 34} l12,${50 + (i % 3) * 14} l14,${-50 - (i % 3) * 14}Z"/>`).join('')}${[86, 122, 158, 194, 230, 266, 300].map((x, i) => `<path d="M${x},${400 + Math.sin((x - 56) / 288 * 3.14) * 80} l11,${-46 - (i % 2) * 18} l13,${46 + (i % 2) * 18}Z"/>`).join('')}</g>`) + li(d, 5); })()) +
        cel('M140,132 L148,74 H252 L260,132 C230,120 170,120 140,132Z', '#a02545', '#5f1535') + pa('M128,134 C160,116 240,116 272,134 L268,146 C240,130 160,130 132,146Z', '#ffc53d', 3) + `<g transform="translate(262,546) rotate(-4)">${pa('M-62,-24 H62 V24 H-62Z', '#fff4df', 3.4)}<text text-anchor="middle" y="-5" font-family="'Zen Maru Gothic',sans-serif" font-weight="700" font-size="13" fill="${INK}">HELLO, I'M</text><text text-anchor="middle" y="15" font-family="'Dela Gothic One',Impact,sans-serif" font-size="12" fill="${INK}">HERE TO HELP</text></g>` + (m === 'cry' ? `<circle cx="96" cy="270" r="13" fill="#a7dcff" stroke="${INK}" stroke-width="3"/><circle cx="84" cy="300" r="8" fill="#a7dcff" stroke="${INK}" stroke-width="3"/>` : '');
    } },
    marta: { name: 'Nine-Sock Marta', col: '#7b4bc9', def: 'flat', draw(m) {
      const ey = x => m === 'shock' ? `<circle cx="${x}" cy="222" r="13" fill="#fff" stroke="${INK}" stroke-width="3.4"/><circle cx="${x}" cy="222" r="4" fill="${INK}"/>` : `<ellipse cx="${x}" cy="222" rx="12" ry="9" fill="${INK}"/><circle cx="${x - 4}" cy="219" r="3" fill="#fff"/>` + li(`M${x - 17},${214} C${x - 6},${205} ${x + 6},${205} ${x + 17},${214}`, 4) + li(`M${x - 16},238 C${x - 6},244 ${x + 6},244 ${x + 16},238`, 2);
      const roll = (y, w, h, a, b, st) => cel(`M${200 - w},${y} C${200 - w - 18},${y + h * .5} ${200 - w - 4},${y + h} ${200 - w + 16},${y + h} C${200 - 30},${y + h + 14} ${200 + 30},${y + h + 14} ${200 + w - 16},${y + h} C${200 + w + 4},${y + h} ${200 + w + 18},${y + h * .5} ${200 + w},${y} C${200 + 40},${y + 18} ${200 - 40},${y + 18} ${200 - w},${y}Z`, a, b, { in: st ? li(Array.from({ length: 9 }, (_, i) => `M${200 - w + i * w / 4},${y - 4} l10,${h + 22}`).join(' '), 7, st) : '' });
      return cel('M50,690 C40,560 60,450 120,420 L280,420 C340,450 360,560 350,690Z', '#8f5fb8', '#553285') + li('M60,560 C140,590 260,590 340,560 M56,620 C140,650 260,650 344,620', 5, '#ffd76a') + cel('M112,206 C104,90 296,90 288,206 L286,260 H114Z', '#4b6fd6', '#2a3f8f', { in: li('M110,150 C150,130 250,130 290,150 M108,174 C150,156 250,156 292,174', 8, '#fff4df') }) + `<circle cx="200" cy="82" r="28" fill="#fff4df" stroke="${INK}" stroke-width="3.6"/>` + li('M184,72 l12,10 M206,66 l4,14 M190,96 l16,-6', 2.6) + cel('M134,196 C160,184 240,184 266,196 L266,254 C240,262 160,262 134,254Z', '#e9b795', '#b57868') + ey(168) + ey(232) + li('M196,240 l8,2', 3) + roll(250, 92, 44, '#e0523c', '#9c2a3c', '#fff4df') + roll(292, 100, 46, '#3f9d6e', '#22604f') + roll(336, 106, 48, '#ffb52e', '#c4761f', '#b0377c') + roll(382, 112, 50, '#5fb4ea', '#2e6fb5') + pa('M262,410 l50,120 l-34,10 l-46,-116Z', '#e0523c', 3.4) + li('M276,540 l-4,16 M288,536 l-2,18 M300,533 l2,16', 5, '#e0523c');
    } },
    snibbet: { name: 'Snibbet', col: '#5f9c2f', scale: .72, def: 'smug', draw(m) {
      const M = MOODS[m] || {}, c = { skin: '#a9cf5a', skinS: '#6f9c3f', hairS: '#3d5a22', eye: { h: 14, r: 10, c: '#a8431f', c2: '#ffb347', lash: .4, dx: 40, y: 224 }, brow: { y: 188, t: 8, w: 7, dx: 40, c: '#3d5a22' }, my: 290, w: 116 };
      const e = 'M112,226 C70,186 24,176 -14,196 C6,232 58,268 118,262Z', face = 'M104,206 C100,130 300,130 296,206 C298,262 256,318 200,318 C144,318 102,262 104,206Z';
      return cel(trunk(116), '#4a4f6b', '#2a2e48') + arms(116) + pa('M156,384 L200,480 L244,384 L226,360 L200,400 L174,360Z', '#fff4df', 3) + pa('M190,404 h20 l8,70 l-18,18 l-18,-18Z', '#e0262f', 3) + li('M156,384 L190,520 M244,384 L210,520', 3) + cel(e, c.skin, c.skinS) + mir(cel(e, c.skin, c.skinS)) + li('M96,232 C66,206 40,200 18,204 M304,232 C334,206 360,200 382,204', 3) + pa('M34,214 l-8,18 l14,2Z', '#ffc53d', 2.4) +
        cel(face, c.skin, c.skinS) + overlays(c, M, face) + eye(c, M, 'L') + eye(c, M, 'R') + `<g fill="#e8f8ff" fill-opacity=".28" stroke="${INK}" stroke-width="4.4"><circle cx="160" cy="224" r="36"/><circle cx="240" cy="224" r="36"/></g>` + brow(c, M, 'L') + brow(c, M, 'R') + cel('M186,234 C186,222 214,222 214,234 C226,262 214,276 200,276 C186,276 174,262 186,234Z', '#bfe06a', '#7fae45') + mth(M.m || 'smirk', 294) + pa('M178,298 l5,-12 l6,12Z', '#fff', 2) +
        cel('M126,156 C126,82 274,82 274,156Z', '#33395a', '#1d2140', { in: li('M126,146 C160,134 240,134 274,146', 12, '#e0262f') }) + cel('M96,160 C130,140 270,140 304,160 C290,176 110,176 96,160Z', '#33395a', '#1d2140') + `<g transform="translate(300,548)">${cel('M-54,-34 H54 V44 H-54Z', '#a05a2c', '#6b3524')}${pa('M-18,-34 v-14 h36 v14', 'none', 5)}${pa('M-10,-6 h20 v18 h-20Z', '#ffc53d', 2.6)}<text x="0" y="36" text-anchor="middle" font-family="'Dela Gothic One',Impact,sans-serif" font-size="19" fill="#ffd76a">™</text></g>` + fist({ skin: c.skin }, 300, 496, .8);
    } },
    solari: { name: 'Solari', col: '#d9a93a', scale: 1.3, def: 'sleepy', draw(m, o, t = ['#fff3c4', '#d8b25a']) {
      const eyes = { sleepy: ['closed', 'half'], laugh: ['happy', 'happy'], smile: ['happy', 'happy'], sick: ['squeeze', 'squeeze'], flat: ['half', 'half'], wink: ['closed', 'open'] }[m] || ['half', 'half'], c = { skin: t[0], skinS: t[1], hairS: '#a8812f', eye: { h: 16, r: 12, c: '#7a4bb0', c2: '#e0b0ff', lash: 2, dx: 58, y: 250 }, brow: { y: 208, t: -8, w: 4, dx: 58, l: 26 }, my: 340 };
      const d = 'M200,60 C322,60 390,146 390,250 C390,362 318,440 200,440 C82,440 10,362 10,250 C10,146 78,60 200,60Z';
      return `<circle cx="200" cy="250" r="238" fill="${t[0]}" opacity=".18"/><circle cx="200" cy="250" r="214" fill="${t[0]}" opacity=".25"/>` + cel(d, t[0], t[1], { dx: -26, dy: -18, in: [[96, 150, 26], [316, 340, 34], [120, 370, 20], [290, 130, 16], [60, 260, 15]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${t[1]}" opacity=".5"/>`).join('') }) + `<g>${eye(c, { e: eyes[0] }, 'L')}${eye(c, { e: eyes[1] }, 'R')}</g>` + brow(c, { by: m === 'sick' ? 6 : 0 }, 'L') + brow(c, {}, 'R') + `<ellipse cx="112" cy="296" rx="26" ry="13" fill="#f0707a" opacity=".45"/><ellipse cx="288" cy="296" rx="26" ry="13" fill="#f0707a" opacity=".45"/>` + li('M200,282 c10,16 4,24 -8,22', 3) + `<g transform="translate(200,340) scale(1.35) translate(-200,-340)">${mth({ laugh: 'laugh', smile: 'smile', wink: 'grin', sick: 'loopy' }[m] || 'smirk', 338)}</g>` +
        cel('M76,110 C60,84 88,58 114,68 C120,34 176,28 188,52 C206,24 262,28 268,62 C300,50 332,78 316,108 C280,92 240,84 200,86 C150,84 110,92 76,110Z', '#fff', '#c9c4ea') + [120, 180, 240, 286].map((x, i) => pa(`M${x - 18},${62 + (i % 3) * 6} h34 v18 h-34Z`, ['#ff8fa8', '#5fb4ea', '#ff8fa8', '#5fb4ea'][i], 3)).join('');
    } }
  };

  /* ------------------------------------------------------------- compose */
  function person(id, mood, wear) {
    const c = C[id], m = MOODS[mood] || {}, face = FACE[c.face], my = c.my || 276;
    if (m.green) wear = wear;
    const base = { ...m }; if (!m.e && c.eye.type && !['shout', 'angry'].includes(mood)) base.e = c.eye.type; if (['shout', 'angry'].includes(mood)) base.e = 'open';
    const cc = c.eye.type ? { ...c, eye: { ...c.eye, type: 'open' } } : c;
    const pie = /^elf/.test(wear || ''), head = (pie ? pieEar() + (wear === 'elf1' ? '' : mir(pieEar())) : (c.under ? c.under(c) : '') + (c.ears ? ears(c, ...c.ears) : '')) + cel(face, c.skin, c.skinS, { dx: -7, dy: -5, in: '' }) +
      clip(face, `<g transform="translate(2,13)" opacity=".9">${shadowOf(c)}</g>`) + overlays(c, base, face) + (c.beard ? '' : '') +
      eye(cc, base, 'L') + eye(cc, base, 'R') + nose(c, base) + (c.beard ? c.beard(c) + pa(`M166,${my - 6} C180,${my - 16} 220,${my - 16} 234,${my - 6} C230,${my + 16} 214,${my + 20} 200,${my + 20} C186,${my + 20} 170,${my + 16} 166,${my - 6}Z`, c.skinS, 2.2) : '') +
      (c.lips && ['flat', 'neutral', 'smile', 'smirk'].includes(mood === 'neutral' || !mood ? 'flat' : mood) ? pa(`M184,${my} C190,${my - 6} 196,${my - 6} 200,${my - 3} C204,${my - 6} 210,${my - 6} 216,${my} C208,${my + 8} 192,${my + 8} 184,${my}Z`, c.lips, 2.2) + li(`M186,${my} C194,${my + 2} 206,${my + 2} 214,${my}`, 2) : MOUTH[m.m || c.mouth || 'small'](my)) + (c.extra ? c.extra(c) : '') + brow(c, m, 'L') + brow(c, m, 'R');
    const big = g => `<g transform="translate(200,336) scale(1.18) translate(-200,-322)">${g}</g>`; // heads a size up: more room for faces
    return big(c.back ? c.back(c) : '') + WEAR[wear || c.wear](c) + big(head + (c.front ? c.front(c) : '') + (c.hat ? c.hat() : '')) + (c.prop && !wear ? c.prop(c) : '');
  }
  /* the same figure in loose pieces, so that it can blink, nod and talk */
  function pieces(id, mood, wear) {
    const c = C[id], m = MOODS[mood] || {}, face = FACE[c.face], my = c.my || 276, base = { ...m }; if (!m.e && c.eye.type && !['shout', 'angry'].includes(mood)) base.e = c.eye.type; if (['shout', 'angry'].includes(mood)) base.e = 'open';
    const cc = c.eye.type ? { ...c, eye: { ...c.eye, type: 'open' } } : c, pie = /^elf/.test(wear || ''), lips = c.lips && ['flat', 'neutral', 'smile'].includes(mood), big = g => `<g transform="translate(200,336) scale(1.18) translate(-200,-322)">${g}</g>`, blink = !['happy', 'closed', 'squeeze', 'white', 'dread', 'glint'].includes(base.e);
    const mouth = lips ? `<g class="m0">${pa(`M184,${my} C190,${my - 6} 196,${my - 6} 200,${my - 3} C204,${my - 6} 210,${my - 6} 216,${my} C208,${my + 8} 192,${my + 8} 184,${my}Z`, c.lips, 2.2) + li(`M186,${my} C194,${my + 2} 206,${my + 2} 214,${my}`, 2)}</g><g class="m1" display="none">${pa(`M185,${my} C190,${my - 6} 196,${my - 6} 200,${my - 3} C204,${my - 6} 210,${my - 6} 215,${my} C208,${my + 9} 192,${my + 9} 185,${my}Z`, c.lips, 2.2)}</g><g class="m2" display="none">${pa(`M185,${my} C190,${my - 8} 196,${my - 8} 200,${my - 5} C204,${my - 8} 210,${my - 8} 215,${my} C210,${my + 13} 190,${my + 13} 185,${my}Z`, c.lips, 2.2) + pa(`M191,${my} C195,${my - 3} 205,${my - 3} 209,${my} C205,${my + 7} 195,${my + 7} 191,${my}Z`, IN, 1.6)}</g>` : mth(m.m || c.mouth || 'small', my);
    const face1 = `<g class="hE">${(pie ? pieEar() + (wear === 'elf1' ? '' : mir(pieEar())) : (c.under ? c.under(c) : '') + (c.ears ? ears(c, ...c.ears) : ''))}</g><g class="hF">${cel(face, c.skin, c.skinS, { dx: -7, dy: -5, in: '' }) + clip(face, `<g transform="translate(2,13)" opacity=".9">${shadowOf(c)}</g>`) + overlays(c, base, face)}</g><g class="hX">` +
      `<g class="ey">${eye(cc, base, 'L') + eye(cc, base, 'R')}</g>` + (blink ? `<g class="ld" display="none">${eye(cc, { ...base, e: 'closed' }, 'L') + eye(cc, { ...base, e: 'closed' }, 'R')}</g>` : '') + `<g class="hN">${nose(c, base)}</g>` + (c.beard ? `<g class="hB">${c.beard(c)}</g>` + pa(`M166,${my - 6} C180,${my - 16} 220,${my - 16} 234,${my - 6} C230,${my + 16} 214,${my + 20} 200,${my + 20} C186,${my + 20} 170,${my + 16} 166,${my - 6}Z`, c.skinS, 2.2) : '') + mouth + (c.extra ? c.extra(c) : '') + `<g class="br">${brow(c, m, 'L') + brow(c, m, 'R')}</g></g>`;
    return { back: big(c.back ? c.back(c) : ''), body: WEAR[wear || c.wear](c), head: big(face1), front: big((c.front ? c.front(c) : '') + (c.hat ? c.hat() : '')), prop: c.prop && !wear ? c.prop(c) : '' };
  }
  /* the shadow the fringe throws on the forehead */
  const shadowCache = {};
  function shadowOf(c) {
    if (c.sh === undefined) { const s = c.front ? c.front(c) : ''; const m = /<path d="([^"]+)"/.exec(s); c.sh = m ? m[1] : ''; }
    return c.sh && c.name !== 'Anselm' ? `<path d="${c.sh}" fill="${c.skinS}"/>` : '';
  }

  const info = id => C[id] || S[id] || { name: id, col: '#4b3b7a' };
  const api = {
    INK, MOODS, ids: () => [...Object.keys(C), ...Object.keys(S)], info, has: id => !!(C[id] || S[id]),
    moon: ['#fff3c4', '#d8b25a'],
    draw(id, mood, wear) {
      const c = info(id), md = mood && mood !== 'neutral' ? mood : c.def || 'neutral';
      return `<svg class="fig" viewBox="-30 -70 460 730" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${C[id] ? person(id, md, wear) : S[id].draw(md, wear, api.moon)}</svg>`;
    },
    /* for the animated series: one figure in named layers, or just its pieces */
    puppet(id, mood, wear, box) {
      const c = info(id), md = mood && mood !== 'neutral' ? mood : c.def || 'neutral'; rig = true; let g;
      try { if (C[id]) { const p = pieces(id, md, wear); g = `<g class="pk">${p.back}</g><g class="pb">${p.body}</g><g class="ph">${p.head}<g class="pf">${p.front}</g></g>${p.prop ? `<g class="pp">${p.prop}</g>` : ''}`; } else g = `<g class="pa">${S[id].draw(md, wear, api.moon)}</g>`; } finally { rig = false; }
      return `<svg class="fig" viewBox="${box || '-30 -70 460 730'}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${g}</svg>`;
    },
    pieces(id, mood, wear) { rig = true; try { return pieces(id, mood || C[id].def || 'neutral', wear); } finally { rig = false; } }, person: id => !!C[id],
    add(f) { Object.assign(C, f({ hr, cel, pa, li, fl, mir, fist, trunk, arms, WEAR, INK, neck, elfEar, btn })); },
    beast(f) { Object.assign(S, f({ hr, cel, pa, li, fl, mir, fist, trunk, arms, eye, brow, jw, mth, clip, overlays, MOODS, INK })); },
    /* cropped to the face, for the slam-in panels */
    close(id, mood, wear) {
      const box = C[id] ? '82 96 236 226' : { vorn: '40 90 320 300', snibbet: '70 130 260 210', goat: '70 100 260 300', void: '90 180 220 300', wyrm: '60 90 280 320', attendant: '40 120 320 360', solari: '0 50 400 400', umber: '90 90 220 250', stag: '90 90 220 300', marta: '90 150 220 190' }[id];
      return `<svg viewBox="${box}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${C[id] ? person(id, mood || 'horror', wear) : S[id].draw(mood || S[id].def, wear, api.moon)}</svg>`;
    },
    /* head and shoulders for lists and maps */
    head(id, mood, wear) { const b = C[id] ? '66 24 268 300' : '0 -10 400 430'; return `<svg viewBox="${b}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${C[id] ? person(id, mood || C[id].def || 'neutral', wear) : S[id].draw(mood || S[id].def, wear, api.moon)}</svg>`; },
    ui: { pa, li, fl, cel, clip, btn, hand, mir, pieEar }
  };
  return api;
})();
