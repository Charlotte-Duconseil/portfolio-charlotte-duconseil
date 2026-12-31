const $ = id => document.getElementById(id);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobileMq = window.matchMedia('(max-width: 700px)');

/* =========================================================
  VÉRIFICATION DES ÉLÉMENTS HTML
========================================================= */

const required = [
  'stage', 'name', 'count', 'serie', 'himg',
  'title', 'kind', 'year', 'place', 'desc',
  'gal', 'back', 'next', 'btn', 'menu',
  'list', 'ct', 'logo', 'hint',
  'lb', 'lbimg', 'lbn', 'lbp', 'lbf', 'lbx',
  'slider', 'gtitle', 'sprev', 'snext'
];

const missing = required.filter(id => !$(id));
if (missing.length) {
  console.error('Éléments HTML manquants :', missing);
}

/* Cache des éléments DOM fréquemment utilisés */
const stageEl = $('stage');
const serieEl = $('serie');
const himgEl = $('himg');
const titleEl = $('title');
const kindEl = $('kind');
const yearEl = $('year');
const placeEl = $('place');
const descEl = $('desc');
const gtitleEl = $('gtitle');
const galEl = $('gal');
const sliderViewEl = galEl.parentElement;
const sliderEl = $('slider');
const sprevEl = $('sprev');
const snextEl = $('snext');
const nameEl = $('name');
const countEl = $('count');
const hintEl = $('hint');
const menuEl = $('menu');
const listEl = $('list');
const btnEl = $('btn');
const lbEl = $('lb');
const lbimgEl = $('lbimg');
const lbnEl = $('lbn');
const panels = [...document.querySelectorAll('.panel')];

/* =========================================================
   DONNÉES DES PROJETS
========================================================= */

const S = [
  {
    t: 'La Rvfleuze',
    k: 'Pagaille Festival',
    year: '2025',
    place: 'Place des Quinconces - Bordeaux, France',
    desc: 'Prise de photos du show de La Rvfleuze pendant le Pagaille Festival.',
    img: 'assets/images/rvfleuze/cover.webp',
    mood: [[31, 88, 255], [22, 155, 255]],
    gal: [
      'assets/images/rvfleuze/photo-01.webp',
      'assets/images/rvfleuze/photo-02.webp',
      'assets/images/rvfleuze/photo-03.webp',
      'assets/images/rvfleuze/cover.webp'
    ]
  },
  {
    t: 'Pauline',
    k: 'Photographie',
    year: '2025',
    place: 'Bordeaux, France',
    desc: 'Shooting photo inspiré des codes de l’éditorial de mode.',
    img: 'assets/images/pauline/pauline.webp',
    mood: [[190, 184, 176], [86, 102, 148]],
    gal: [
      'assets/images/pauline/photo-01.webp',
      'assets/images/pauline/photo-02.webp',
      'assets/images/pauline/photo-03.webp',
      'assets/images/pauline/photo-04.webp',
      'assets/images/pauline/photo-05.webp',
      'assets/images/pauline/photo-06.webp'
    ]
  },
  {
    t: 'Aupinard',
    k: 'Pagaille Festival',
    year: '2025',
    place: 'Place des Quinconces - Bordeaux, France',
    desc: 'Prise de photos du show de Aupinard pendant le Pagaille Festival.',
    img: 'assets/images/aupinard/cover.webp',
    mood: [[214, 152, 92], [74, 112, 156]],
    gal: [
      'assets/images/aupinard/cover.webp',
      'assets/images/aupinard/photo-03.webp',
      'assets/images/aupinard/photo-04.webp',
      'assets/images/aupinard/photo-01.webp',
      'assets/images/aupinard/photo-05.webp',
      'assets/images/aupinard/photo-06.webp',
      'assets/images/aupinard/photo-07.webp'
    ]
  },
  {
    t: 'Dinaa',
    k: 'Pagaille Festival',
    year: '2025',
    place: 'Place des Quinconces - Bordeaux, France',
    desc: 'Prise de photos du show de Dinaa pendant le Pagaille Festival',
    img: 'assets/images/dinaa/cover.webp',
    mood: [[74, 148, 206], [192, 122, 58]],
    gal: [
      'assets/images/dinaa/photo-01.webp',
      'assets/images/dinaa/photo-02.webp',
      'assets/images/dinaa/photo-03.webp',
      'assets/images/dinaa/cover.webp',
      'assets/images/dinaa/photo-04.webp',
      'assets/images/dinaa/photo-05.webp'
    ]
  },
  {
    t: 'Paysage',
    gtitle: 'Voyage',
    k: 'Photographie',
    year: '2025',
    place: 'Bordeaux, France',
    desc: 'Voyagez avec moi en visitant le monde.',
    archiveOnly: true,
    img: 'assets/images/paysage/cover.webp',
    mood: [[62, 138, 175], [168, 136, 98]],
    gal: [
      'assets/images/paysage/2.webp',
      'assets/images/paysage/3.webp',
      'assets/images/paysage/cover.webp',
      'assets/images/paysage/4.webp',
      'assets/images/paysage/5.webp',
      'assets/images/paysage/6.webp',
      'assets/images/paysage/7.webp',
      'assets/images/paysage/8.webp',
      'assets/images/paysage/9.webp',
      'assets/images/paysage/10.webp',
      'assets/images/paysage/11.webp',
      'assets/images/paysage/13.webp',
      'assets/images/paysage/14.webp',
      'assets/images/paysage/15.webp'
    ]
  },
  {
    t: 'Nashill',
    k: 'Concert',
    year: '2026',
    place: 'Le pas de lune - Bordeaux, France',
    desc: "Prise de photos du show de l'artiste bordelais Nashill.",
    img: 'assets/images/concert/photo-01.webp',
    mood: [[210, 44, 48], [134, 28, 68]],
    gal: [
      'assets/images/concert/photo-02.webp',
      'assets/images/concert/photo-03.webp',
      'assets/images/concert/photo-01.webp',
      'assets/images/concert/photo-04.webp'
    ]
  },
  {
    t: 'Blurry',
    k: '33000 Party',
    year: '2026',
    place: "Vivres de l'Art - Bordeaux, France",
    desc: 'Prise de photo pour un café-friperie situé en plein centre de Bordeaux.',
    img: 'assets/images/blurry/cover.webp',
    mood: [[26, 126, 228], [218, 156, 92]],
    gal: [
      'assets/images/blurry/photo-01.webp',
      'assets/images/blurry/cover.webp',
      'assets/images/blurry/photo-02.webp',
      'assets/images/blurry/photo-03.webp',
      'assets/images/blurry/photo-04.webp',
      'assets/images/blurry/photo-05.webp',
      'assets/images/blurry/photo-06.webp',
      'assets/images/blurry/photo-07.webp',
      'assets/images/blurry/photo-08.webp',
      'assets/images/blurry/photo-09.webp',
      'assets/images/blurry/photo-10.webp'
    ]
  },
  {
    t: 'Le Cafrip',
    gtitle: 'Derrière le comptoir',
    k: 'Photographie',
    year: '2025',
    place: 'Bordeaux, France',
    desc: 'Prise de photo pour un café-friperie situé en plein centre de Bordeaux.',
    img: 'assets/images/cafrip/cover.webp',
    mood: [[232, 80, 36], [76, 132, 184]],
    gal: [
      'assets/images/cafrip/photo-01.webp',
      'assets/images/cafrip/photo-02.webp',
      'assets/images/cafrip/photo-03.webp',
      'assets/images/cafrip/photo-04.webp',
      'assets/images/cafrip/photo-05.webp',
      'assets/images/cafrip/photo-06.webp',
      'assets/images/cafrip/photo-07.webp'
    ]
  }
];

const PANEL_MOOD = [[31, 81, 255], [122, 66, 234]];

const HOME = S.map((project, i) => (project.archiveOnly ? -1 : i)).filter(i => i >= 0);
const N = HOME.length;
const homeIndexOf = projectIndex => HOME.indexOf(projectIndex);
const num = i => String(i + 1).padStart(2, '0');
const mod = i => ((i % N) + N) % N;

/* =========================================================
  ÉTAT GLOBAL
========================================================= */

let pos = 0;
let target = 0;
let cur = -1;

let activeProject = null;
let activePanelId = '';

let en = false;
let busy = false;
let hiddenCard = null;

let lastFrame = 0;
let velocity = 0;
let snapTimer = null;

let cardWidth = 0;
let cardHeight = 0;
let cardRadius = 0;

/* =========================================================
  CRÉATION DES CARTES
========================================================= */

const cards = HOME.map((projectIndex, slot) => {
  const project = S[projectIndex];
  const card = document.createElement('button');
  card.className = 'card';
  card.dataset.i = slot;
  card.setAttribute('aria-label', project.t);

  const image = document.createElement('img');
  image.decoding = 'async';
  image.alt = '';
  image.draggable = false;

  card.append(image);
  stageEl.append(card);
  return card;
});

function measureCards() {
  cardWidth = cards[0].offsetWidth;
  cardHeight = cards[0].offsetHeight;
  cardRadius = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--r')
  ) || 0;
}

measureCards();

if (typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(measureCards).observe(cards[0]);
}
addEventListener('load', measureCards);
addEventListener('pageshow', measureCards);

/* =========================================================
  WEBGL — TUBE CATHODIQUE, DÉSATURATION ET HALO FLOU
========================================================= */

const SPACING = 1.2;

const CRT = {
  card: .03,
  screen: .09,
  scanlines: .03,
  vignette: .12,
  gray: 1
};

let draw = null;
let tube = 1;
let isTextureReady = () => false;
let closeFlight = null;

const cv = document.createElement('canvas');
cv.id = 'gl';

const gl = cv.getContext('webgl', {
  antialias: true,
  alpha: true,
  premultipliedAlpha: false
});

if (gl) {
  function createShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error('Erreur shader :', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vertexShader = createShader(
    gl.VERTEX_SHADER,
    `
      attribute vec2 p;

      uniform vec2 view;
      uniform vec2 size;
      uniform vec2 c;

      uniform float x;
      uniform float k;
      uniform float s;
      uniform float tube;
      uniform float bulge;
      uniform float curve;
      uniform float bleed;

      varying vec2 uv;
      varying float nx;

      void main() {
        vec2 expanded = (p - .5) * (size + vec2(bleed * 2.0));
        uv = expanded / size + .5;

        /* Bombage de l'image */
        vec2 q = clamp(expanded / (size * .5), -1.0, 1.0);
        vec2 B = expanded * (
          1.0 + tube * bulge * vec2(1.0 - q.y * q.y, .6 * (1.0 - q.x * q.x))
        );

        vec2 P = B * k + vec2(x, c.y);
        vec2 n = P / (view * .5);
        nx = n.x;

        vec2 m = min(n * n, vec2(2.5));

        /* Courbure de l'écran */
        P.y *= 1.0 - tube * (curve + abs(s) * .08) * m.x;
        P.x *= 1.0 - tube * curve * (.35 * m.x + .3 * m.y);
        P.x -= s * sin(p.y * 3.14159) * size.x * .06;

        gl_Position = vec4(P.x / view.x * 2.0, -P.y / view.y * 2.0, 0.0, 1.0);
      }
    `
  );

  const fragmentShader = createShader(
    gl.FRAGMENT_SHADER,
    `
      precision highp float;

      uniform sampler2D t;
      uniform vec2 size;

      uniform float s;
      uniform float par;
      uniform float rad;
      uniform float aa;
      uniform float bleed;
      uniform float tube;
      uniform float gray;
      uniform float scan;
      uniform float vig;
      uniform float imgRatio;

      varying vec2 uv;
      varying float nx;

      vec2 coverUv(vec2 u, float imgR, float boxR) {
        vec2 scale = imgR > boxR
          ? vec2(boxR / imgR, 1.0)
          : vec2(1.0, imgR / boxR);
        return (u - 0.5) * scale + 0.5;
      }

      void main() {
        float e = smoothstep(.36, 1.0, abs(nx)) * tube;
        float amt = clamp(e + abs(s) * .55, 0.0, 1.0);

        /* Formes et arrondis */
        vec2 p = (uv - .5) * size;
        vec2 q = abs(p) - (size * .5 - vec2(rad));
        float dist = length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - rad;

        /* Halo flou */
        float mask = 1.0 - smoothstep(-aa, bleed, dist);

        /* Déformation chromatique */
        vec2 st = coverUv(uv, imgRatio, size.x / size.y);
        st.x += par;
        float dir = nx < 0.0 ? -1.0 : 1.0;

        vec3 col = vec3(0.0);
        vec3 sum = vec3(0.0);

        for (int i = 0; i < 12; i++) {
          float f = float(i) / 11.0;
          vec3 w = max(vec3(0.0), 1.0 - abs(vec3(f) - vec3(.15, .5, .85)) * 2.2) + .08;
          col += texture2D(t, st + vec2((f - .5) * amt * .13 * dir, 0.0), amt * 2.2).rgb * w;
          sum += w;
        }

        vec3 color = col / sum;

        /* Désaturation hors centre */
        float lum = dot(color, vec3(.299, .587, .114));
        color = mix(color, vec3(lum) * .75, gray);

        /* Lignes de balayage */
        float line = .5 + .5 * cos(uv.y * size.y * 6.28318 / 4.0);
        color *= 1.0 + tube * scan * (line - .4);

        /* Vignettage du tube */
        vec2 v = uv * 2.0 - 1.0;
        color *= 1.0 - tube * vig * min(dot(v * v, v * v), 1.5);

        gl_FragColor = vec4(color, mask);
      }
    `
  );

  if (vertexShader && fragmentShader) {
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Erreur programme WebGL :', gl.getProgramInfoLog(program));
    } else {
      gl.useProgram(program);

      /* Maillage */
      const GRID = 32;
      const vertices = [];

      for (let i = 0; i < GRID; i++) {
        for (let j = 0; j < GRID; j++) {
          const a = i / GRID;
          const b = j / GRID;
          const c = (i + 1) / GRID;
          const d = (j + 1) / GRID;
          vertices.push(a, b, c, b, a, d, a, d, c, b, c, d);
        }
      }

      const vertexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

      const positionAttribute = gl.getAttribLocation(program, 'p');
      gl.enableVertexAttribArray(positionAttribute);
      gl.vertexAttribPointer(positionAttribute, 2, gl.FLOAT, false, 0, 0);

      const U = {};
      [
        'view', 'size', 'c', 'x', 'k', 's', 'par', 'rad',
        'aa', 'bleed', 'tube', 'bulge', 'curve', 'gray', 'scan', 'vig', 'imgRatio'
      ].forEach(name => {
        U[name] = gl.getUniformLocation(program, name);
      });

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);

      /* Textures des projets */
      const textures = HOME.map((projectIndex, slot) => {
        const project = S[projectIndex];
        const texture = gl.createTexture();
        const image = new Image();
        image.decoding = 'async';
        image.fetchPriority = slot === 0
          ? 'high'
          : (slot === 1 || slot === N - 1) ? 'auto' : 'low';

        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        texture.ready = false;

        image.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = 1024;
          canvas.height = 1024;
          const context = canvas.getContext('2d');

          const iw = image.naturalWidth;
          const ih = image.naturalHeight;
          texture.ratio = iw / ih;

          context.drawImage(image, 0, 0, 1024, 1024);

          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
          gl.generateMipmap(gl.TEXTURE_2D);

          texture.ready = true;
        };

        image.onerror = () => {
          console.warn('Image WebGL introuvable :', project.img);
        };

        image.src = project.img;
        return texture;
      });

      isTextureReady = i => !!textures[i]?.ready;

      stageEl.prepend(cv);
      document.body.classList.add('gl');

      const vertexCount = vertices.length / 2;

      draw = (speed, now = performance.now()) => {
        if (cardWidth < 80 || cardHeight < 80) measureCards();
        if (!cardWidth || !cardHeight) return;

        const W = window.innerWidth;
        const H = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const canvasWidth = Math.round(W * dpr);
        const canvasHeight = Math.round(H * dpr);

        if (cv.width !== canvasWidth || cv.height !== canvasHeight) {
          cv.width = canvasWidth;
          cv.height = canvasHeight;
        }

        gl.viewport(0, 0, cv.width, cv.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        const bend = Math.max(-1, Math.min(1, speed * 11));
        const antialias = 0.5 / dpr;

        if (hiddenCard === null) {
          tube += (1 - tube) * (calm ? 1 : .08);
        }

        /* Uniforms constants pour cette frame */
        gl.uniform2f(U.view, W, H);
        gl.uniform2f(U.size, cardWidth, cardHeight);
        gl.uniform2f(U.c, 0, -H * .03);
        gl.uniform1f(U.k, 1);
        gl.uniform1f(U.s, bend);
        gl.uniform1f(U.rad, cardRadius);
        gl.uniform1f(U.aa, antialias);
        gl.uniform1f(U.tube, tube);
        gl.uniform1f(U.bulge, CRT.card);
        gl.uniform1f(U.curve, CRT.screen);
        gl.uniform1f(U.scan, CRT.scanlines);
        gl.uniform1f(U.vig, CRT.vignette);

        const orderedCards = HOME.map((_, slot) => ({
          index: slot,
          distance: mod(slot - pos + N / 2) - N / 2
        })).sort((a, b) => Math.abs(b.distance) - Math.abs(a.distance));

        orderedCards.forEach(({ index, distance }) => {
          if (Math.abs(distance) > 2) return;
          if (!textures[index].ready) return;
          if (index === hiddenCard) return;

          const side = Math.min(Math.abs(distance), 1);

          gl.bindTexture(gl.TEXTURE_2D, textures[index]);
          gl.uniform1f(U.x, distance * cardWidth * SPACING);
          gl.uniform1f(U.par, distance * .04);
          gl.uniform1f(U.bleed, 2 + 13 * side);
          gl.uniform1f(U.gray, side * CRT.gray);
          gl.uniform1f(U.imgRatio, textures[index].ratio || 1);

          gl.drawArrays(gl.TRIANGLES, 0, vertexCount);
        });

        if (closeFlight && textures[closeFlight.index].ready) {
          const raw = Math.max(0, Math.min(1, (now - closeFlight.start) / closeFlight.duration));
          const t = 1 - Math.pow(1 - raw, 4);
          const f = closeFlight.from;

          const w = f.width + (cardWidth - f.width) * t;
          const h = f.height + (cardHeight - f.height) * t;
          const cx = (f.left + f.width * .5) + (W * .5 - (f.left + f.width * .5)) * t;
          const cy = (f.top + f.height * .5) + (H * .47 - (f.top + f.height * .5)) * t;

          gl.bindTexture(gl.TEXTURE_2D, textures[closeFlight.index]);
          gl.uniform2f(U.size, w, h);
          gl.uniform2f(U.c, 0, cy - H * .5);
          gl.uniform1f(U.x, cx - W * .5);
          gl.uniform1f(U.rad, cardRadius * t);
          gl.uniform1f(U.bleed, 2 * t);
          gl.uniform1f(U.tube, t);
          gl.uniform1f(U.par, 0);
          gl.uniform1f(U.gray, 0);
          gl.uniform1f(U.s, 0);
          gl.uniform1f(U.imgRatio, textures[closeFlight.index].ratio || 1);

          gl.drawArrays(gl.TRIANGLES, 0, vertexCount);

          if (raw >= 1) {
            const done = closeFlight.done;
            closeFlight = null;
            done();
          }
        }
      };
    }
  }
} else {
  console.warn('WebGL indisponible : affichage classique des images.');
}

if (!draw) {
  cards.forEach((card, slot) => {
    const img = card.firstChild;
    img.fetchPriority = slot === 0 ? 'high' : 'auto';
    img.src = S[HOME[slot]].img;
  });
}

/* =========================================================
  APERÇU ARCHIVES — ÉTAT
========================================================= */

const preview = document.createElement('div');
preview.className = 'archive-preview';

const previewImg = document.createElement('img');
preview.append(previewImg);
document.body.append(preview);

let mouseX = 0;
let mouseY = 0;
let previewX = 0;
let previewY = 0;

/* =========================================================
   BOUCLE D'ANIMATION PRINCIPALE
========================================================= */

function frame(now = 0) {
  const dt = Math.min(now - lastFrame || 16.7, 50) / 16.7;
  lastFrame = now;

  if (!document.hidden) {
    const showStage = activePanelId === '' || hiddenCard !== null;

    if (showStage) {
      const ease = calm ? 1 : 1 - Math.pow(.925, dt);
      const step = (target - pos) * ease;
      pos += step;
      velocity += (step / dt - velocity) * (1 - Math.pow(.85, dt));

      const speed = calm || busy ? 0 : velocity;

      if (cardWidth < 80 || cardHeight < 80) measureCards();

      cards.forEach((card, i) => {
        const distance = mod(i - pos + N / 2) - N / 2;
        const absDistance = Math.abs(distance);

        card.style.transform = `translateX(${distance * cardWidth * SPACING}px)`;
        card.style.opacity = absDistance > 2 ? 0 : 1;
        card.style.zIndex = 10 - Math.round(absDistance);

        if (!draw) {
          const blur = Math.round(Math.min(Math.max(absDistance - .15, 0), 1.5) * 8) / 2;
          const gray = Math.round(Math.min(absDistance, 1) * CRT.gray * 20) / 20;
          const filter = `blur(${blur}px) grayscale(${gray})`;
          if (card.style.filter !== filter) card.style.filter = filter;

          card.firstChild.style.transform =
            `translateX(${distance * -9}%) scale(${1 + Math.min(Math.abs(speed), .2)})`;
        }
      });

      if (draw) draw(speed, now);

      const current = mod(Math.round(pos));
      if (current !== cur) {
        cur = current;
        updateLabel();
      }
    }

    if (activePanelId === 'serie') {
      smoothScroll(dt);
    }

    if (preview.classList.contains('visible')) {
      previewX += (mouseX - previewX) * .16;
      previewY += (mouseY - previewY) * .16;
      preview.style.left = `${previewX}px`;
      preview.style.top = `${previewY}px`;
    }

    if (gridActive && !calm) {
      const gLerp = 1 - Math.pow(.84, dt);
      const dx = targetGridX - gridX;
      const dy = targetGridY - gridY;
      if (Math.abs(dx) > .25 || Math.abs(dy) > .25) {
        gridX += dx * gLerp;
        gridY += dy * gLerp;
        document.documentElement.style.setProperty('--gx', `${gridX.toFixed(1)}px`);
        document.documentElement.style.setProperty('--gy', `${gridY.toFixed(1)}px`);
      }
    }

    if (activePanelId === 'contact' && drawContactMosaic) {
      drawContactMosaic(now);
    }

    if (activePanelId !== 'serie' && activePanelId !== 'apropos') {
      drawAmbient(now, dt);
    }
  }

  requestAnimationFrame(frame);
}

const preloadedUrls = new Set();
let preloadTimer = null;

function preloadImage(url, priority = 'low') {
  if (!url || preloadedUrls.has(url)) return;
  preloadedUrls.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.fetchPriority = priority;
  img.src = url;
}

function updateLabel() {
  const project = S[HOME[cur]];
  nameEl.innerHTML = `<span>${project.t} — ${project.k}</span>`;
  countEl.textContent = `${num(cur)} / ${num(N - 1)}`;

  clearTimeout(preloadTimer);
  preloadTimer = setTimeout(() => {
    if (activePanelId !== '') return;
    project.gal.slice(0, 2).forEach(url => preloadImage(url, 'low'));
  }, 350);
}

function settle(direction = 0) {
  clearTimeout(snapTimer);
  snapTimer = setTimeout(() => {
    target = Math.round(target + direction * .3);
  }, 140);
}

/* =========================================================
   DÉFILEMENT DANS UNE SÉRIE
========================================================= */

let scrollGoal = 0;
let scrollPosition = 0;
let wheelScrolling = false;

serieEl.addEventListener('touchstart', () => {
  wheelScrolling = false;
}, { passive: true });

serieEl.addEventListener('wheel', e => {
  if (calm || e.ctrlKey) return;
  e.preventDefault();

  wheelScrolling = true;
  const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  scrollGoal = Math.max(
    0,
    Math.min(
      serieEl.scrollHeight - serieEl.clientHeight,
      scrollGoal + delta * (e.deltaMode ? 30 : 1)
    )
  );
}, { passive: false });

function smoothScroll(dt) {
  if (wheelScrolling) {
    if (Math.abs(serieEl.scrollTop - scrollPosition) > 2) {
      scrollGoal = serieEl.scrollTop;
      scrollPosition = serieEl.scrollTop;
    }

    if (Math.abs(scrollGoal - scrollPosition) > .5) {
      scrollPosition += (scrollGoal - scrollPosition) * (1 - Math.pow(.9, dt));
      serieEl.scrollTop = scrollPosition;
    } else {
      wheelScrolling = false;
    }
  }

  updateSlider();

  if (!busy && !calm) {
    himgEl.style.transform =
      `translateY(${Math.min(serieEl.scrollTop, window.innerHeight) * .35}px)`;
  }
}

/* =========================================================
   GALERIE HORIZONTALE ÉPINGLÉE
========================================================= */

function sliderDistance() {
  return Math.max(0, galEl.offsetWidth - sliderViewEl.clientWidth);
}

function updateSlider() {
  if (activePanelId !== 'serie') return;

  const distance = sliderDistance();

  if (mobileMq.matches) {
    sliderEl.style.height = '';
    galEl.style.transform = '';
    const x = sliderViewEl.scrollLeft;
    sprevEl.disabled = x < 2;
    snextEl.disabled = x > distance - 2;
    return;
  }

  const height = `${serieEl.clientHeight + distance}px`;

  if (sliderEl.style.height !== height) {
    sliderEl.style.height = height;
  }

  const x = Math.max(0, Math.min(distance, serieEl.scrollTop - sliderEl.offsetTop));
  galEl.style.transform = `translate3d(${-x}px, 0, 0)`;

  sprevEl.disabled = x < 2;
  snextEl.disabled = x > distance - 2;
}

sliderViewEl.addEventListener('scroll', updateSlider, { passive: true });

function slideStarts() {
  const images = [...galEl.children];
  if (!images.length) return [];
  const firstLeft = images[0].offsetLeft;
  return images.map(image => image.offsetLeft - firstLeft);
}

function scrollToX(x) {
  const clamped = Math.max(0, Math.min(sliderDistance(), x));
  if (mobileMq.matches) {
    sliderViewEl.scrollTo({ left: clamped, behavior: calm ? 'auto' : 'smooth' });
    return;
  }

  const top = sliderEl.offsetTop + clamped;
  scrollPosition = serieEl.scrollTop;
  scrollGoal = top;
  wheelScrolling = true;
  if (calm) {
    wheelScrolling = false;
    serieEl.scrollTop = top;
  }
}

function goToSlide(index) {
  scrollToX(slideStarts()[index] ?? 0);
}

function moveSlide(direction) {
  const x = mobileMq.matches
    ? sliderViewEl.scrollLeft
    : serieEl.scrollTop - sliderEl.offsetTop;
  const starts = slideStarts();
  if (!starts.length) return;

  scrollToX(
    direction > 0
      ? starts.find(start => start > x + 5) ?? sliderDistance()
      : starts.filter(start => start < x - 5).pop() ?? 0
  );
}

sprevEl.onclick = () => moveSlide(-1);
snextEl.onclick = () => moveSlide(1);

/* =========================================================
   INTERACTIONS DU CARROUSEL ET POINTEUR GLOBAL
========================================================= */

stageEl.addEventListener('wheel', e => {
  e.preventDefault();
  if (busy) return;

  const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY)
    * (e.deltaMode ? 30 : 1);

  target += Math.max(-120, Math.min(120, delta)) / 280;
  settle(Math.sign(delta));
}, { passive: false });

let startX = null;
let startTarget = 0;
let moved = 0;
let dragLastX = 0;
let dragLastTime = 0;
let dragVelocity = 0;
let dragScale = .78;

let pointerX = 0;
let pointerY = 0;
let gridX = innerWidth * .5;
let gridY = innerHeight * .42;
let targetGridX = gridX;
let targetGridY = gridY;
let gridActive = false;

stageEl.addEventListener('pointerdown', e => {
  if (e.button !== 0 || busy) return;
  clearTimeout(snapTimer);
  startX = dragLastX = e.clientX;
  dragLastTime = performance.now();
  dragVelocity = 0;
  dragScale = e.pointerType === 'touch' ? .58 : .78;
  startTarget = target;
  moved = 0;
});

addEventListener('pointermove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  pointerX = e.clientX / innerWidth - .5;
  pointerY = e.clientY / innerHeight - .5;

  if (e.pointerType !== 'touch') {
    targetGridX = e.clientX;
    targetGridY = e.clientY;
    gridActive = true;
    if (calm) {
      gridX = e.clientX;
      gridY = e.clientY;
      document.documentElement.style.setProperty('--gx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--gy', `${e.clientY}px`);
    }
  }

  if (startX === null) return;
  const now = performance.now();
  const dt = Math.max(1, now - dragLastTime);
  dragVelocity = (dragLastX - e.clientX) / dt;
  dragLastX = e.clientX;
  dragLastTime = now;

  moved = Math.max(moved, Math.abs(e.clientX - startX));
  target = startTarget - (e.clientX - startX) / (cardWidth * dragScale);
});

addEventListener('pointerup', () => {
  if (startX === null) return;
  const totalDrag = startX - dragLastX;
  const dir = Math.sign(dragVelocity || totalDrag);
  startX = null;
  clearTimeout(snapTimer);

  if (dir !== 0 && Math.abs(target - startTarget) < .5 && (Math.abs(dragVelocity) > .25 || Math.abs(totalDrag) > 30)) {
    target = Math.round(startTarget) + dir;
  } else {
    target = Math.round(target + dir * .25);
  }
});

addEventListener('pointercancel', () => {
  startX = null;
});

stageEl.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (!card || busy) return;
  if (moved > 6 && e.detail) return;

  const slot = Number(card.dataset.i);
  const distance = mod(slot - pos + N / 2) - N / 2;

  if (Math.abs(distance) > .4) {
    target = Math.round(pos + distance);
    return;
  }

  show(HOME[slot], card);
});

/* =========================================================
   CONTENU DES SÉRIES
========================================================= */

function fitTitle() {
  titleEl.style.fontSize = '';
  if (titleEl.scrollWidth > titleEl.clientWidth) {
    const size = parseFloat(getComputedStyle(titleEl).fontSize);
    titleEl.style.fontSize = `${size * titleEl.clientWidth / titleEl.scrollWidth * .98}px`;
  }
}

addEventListener('resize', () => {
  measureCards();
  fitTitle();
  updateSlider();
});

document.fonts.ready.then(fitTitle);

function fill(index) {
  const project = S[index];
  activeProject = index;

  himgEl.decoding = 'async';
  himgEl.fetchPriority = 'high';
  himgEl.src = project.img;
  himgEl.alt = project.t;

  titleEl.textContent = project.t;
  fitTitle();
  kindEl.textContent = project.k;
  yearEl.textContent = project.year;
  placeEl.textContent = project.place;
  descEl.textContent = project.desc;
  gtitleEl.textContent = project.gtitle ?? project.t;

  galEl.innerHTML = '';
  galEl.style.transform = '';

  const fragment = document.createDocumentFragment();

  project.gal.forEach((photo, i) => {
    const image = new Image();
    image.alt = `${project.t} - Photo ${i + 1}`;
    image.loading = i < 4 ? 'eager' : 'lazy';
    image.decoding = 'async';
    if (i < 2) image.fetchPriority = 'high';

    const onLoaded = () => {
      image.classList.toggle('wide', image.naturalWidth > image.naturalHeight);
      image.classList.add('loaded');
      updateSlider();
    };
    image.onload = onLoaded;
    image.onerror = () => image.classList.add('loaded');
    image.src = photo;
    if (image.complete && image.naturalWidth) onLoaded();

    image.tabIndex = 0;
    image.draggable = false;

    image.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        image.click();
      }
    });

    image.addEventListener('focus', () => {
      if (document.body.classList.contains('kb')) goToSlide(i);
    });

    fragment.append(image);
  });

  galEl.append(fragment);

  scrollGoal = 0;
  scrollPosition = 0;
  serieEl.scrollTop = 0;
  sliderViewEl.scrollLeft = 0;
  updateSlider();
}

/* =========================================================
   TRANSITIONS ENTRE CARTES ET SÉRIES
========================================================= */

function fly(src, from, to, done, reverse = false) {
  const img = new Image();
  img.src = src;

  const heroClip = himgEl.parentElement;
  const cardClip = cards[homeIndexOf(activeProject)] ?? cards[0];
  const fromRadius = getComputedStyle(reverse ? heroClip : cardClip).borderRadius;
  const toRadius = getComputedStyle(reverse ? cardClip : heroClip).borderRadius;

  Object.assign(img.style, {
    position: 'fixed',
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    objectFit: 'cover',
    objectPosition: 'center',
    borderRadius: fromRadius,
    zIndex: '999999',
    pointerEvents: 'none',
    willChange: 'left, top, width, height, border-radius'
  });

  document.body.appendChild(img);

  const animation = img.animate(
    [
      {
        left: `${from.left}px`,
        top: `${from.top}px`,
        width: `${from.width}px`,
        height: `${from.height}px`,
        borderRadius: fromRadius
      },
      {
        left: `${to.left}px`,
        top: `${to.top}px`,
        width: `${to.width}px`,
        height: `${to.height}px`,
        borderRadius: toRadius
      }
    ],
    {
      duration: calm ? 0 : reverse ? 850 : 900,
      easing: 'cubic-bezier(.22, 1, .36, 1)',
      fill: 'forwards'
    }
  );

  let finished = false;
  const complete = () => {
    if (finished) return;
    finished = true;

    if (reverse) {
      done?.(() => img.remove(), img);
    } else {
      img.remove();
      done?.();
    }
  };

  animation.onfinish = complete;
  animation.oncancel = complete;
}

function show(index, card) {
  if (busy) return;
  busy = true;

  const from = card.getBoundingClientRect();
  serieEl.classList.remove('opened');
  fill(index);
  panel('serie');

  himgEl.style.opacity = '0';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      himgEl.style.transform = 'none';
      fitTitle();
      const to = himgEl.getBoundingClientRect();

      fly(S[index].img, from, to, () => {
        himgEl.style.opacity = '1';
        serieEl.classList.add('opened');
        busy = false;
      });
    });
  });
}

function close(fallbackPanel = '') {
  if (busy || activeProject === null) return;
  busy = true;

  const index = activeProject;
  const slot = homeIndexOf(index);

  if (slot === -1) {
    serieEl.classList.remove('opened');
    himgEl.style.opacity = '';
    himgEl.style.transform = '';
    activeProject = null;
    busy = false;
    panel(fallbackPanel);
    return;
  }

  const card = cards[slot];
  const heroRect = himgEl.parentElement.getBoundingClientRect();
  const heroVisible = heroRect.bottom > 0 && heroRect.top < window.innerHeight;
  const from = heroVisible
    ? heroRect
    : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

  hiddenCard = slot;
  card.style.visibility = 'hidden';
  tube = 1;
  pos = target = slot;
  velocity = 0;

  if (draw && isTextureReady(slot) && !calm) {
    serieEl.classList.remove('opened');
    serieEl.classList.add('instant');
    panel('');
    requestAnimationFrame(() => serieEl.classList.remove('instant'));

    closeFlight = {
      index: slot,
      from,
      start: performance.now(),
      duration: 850,
      done: () => {
        card.style.visibility = '';
        hiddenCard = null;
        himgEl.style.opacity = '';
        himgEl.style.transform = '';
        activeProject = null;
        busy = false;
      }
    };
    return;
  }

  serieEl.classList.remove('opened');
  panel('');

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const to = card.getBoundingClientRect();

      fly(
        S[index].img,
        from,
        to,
        (removeOverlay, overlay) => {
          card.style.visibility = '';
          hiddenCard = null;

          const finishClose = () => {
            removeOverlay();
            himgEl.style.opacity = '';
            himgEl.style.transform = '';
            activeProject = null;
            busy = false;
          };

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              if (calm || !overlay) {
                finishClose();
                return;
              }

              const fade = overlay.animate(
                [{ opacity: 1 }, { opacity: 0 }],
                { duration: 180, easing: 'ease-out', fill: 'forwards' }
              );

              let done = false;
              const cleanup = () => {
                if (done) return;
                done = true;
                finishClose();
              };

              fade.onfinish = cleanup;
              fade.oncancel = cleanup;
            });
          });
        },
        true
      );
    });
  });
}

$('back').onclick = () => close(homeIndexOf(activeProject) === -1 ? 'archives' : '');

/* =========================================================
   GESTION DES PANNEAUX
========================================================= */

function panel(id) {
  activePanelId = id || '';

  panels.forEach(element => {
    element.classList.toggle('on', element.id === activePanelId);
  });

  if (activePanelId !== 'serie' && !busy) {
    serieEl.classList.remove('opened');
    activeProject = null;
  }

  if (activePanelId) {
    $(activePanelId).scrollTop = 0;
    if (activePanelId === 'serie') {
      scrollGoal = 0;
      scrollPosition = 0;
      updateSlider();
    } else if (activePanelId === 'contact') {
      initContactMosaic();
    } else if (activePanelId === 'apropos') {
      updateAboutChapters();
    }
  }

  btnEl.textContent = activePanelId === 'menu'
    ? (en ? 'Close' : 'Fermer')
    : 'Menu';

  if (dust) {
    dust.classList.toggle('front', !!activePanelId && activePanelId !== 'serie');
    dust.classList.toggle('off', activePanelId === 'serie');
  }

  document.body.classList.toggle('panel-open', !!activePanelId && activePanelId !== 'serie');
}

/* =========================================================
   PROJET SUIVANT
========================================================= */

$('next').onclick = async () => {
  if (busy || activeProject === null) return;
  busy = true;

  const slot = homeIndexOf(activeProject);
  const nextIndex = slot >= 0
    ? HOME[mod(slot + 1)]
    : (activeProject + 1) % S.length;
  const nextSlot = homeIndexOf(nextIndex);
  const sections = [...serieEl.children].filter(el => !el.classList.contains('serie-grid'));
  let fadeAnims = [];
  let heroAnim = null;

  try {
    if (!calm) {
      fadeAnims = sections.map(el => el.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        {
          duration: 220,
          easing: 'cubic-bezier(.4, 0, .8, .2)',
          fill: 'forwards'
        }
      ));
      await Promise.all(fadeAnims.map(anim => anim.finished));
    }

    serieEl.classList.remove('opened');
    himgEl.style.transform = '';
    himgEl.style.opacity = '0';
    fill(nextIndex);
    if (nextSlot >= 0) pos = target = nextSlot;
    panel('serie');

    await Promise.race([
      himgEl.decode().catch(() => {}),
      new Promise(resolve => setTimeout(resolve, 250))
    ]);

    fadeAnims.forEach(anim => anim.cancel());
    fadeAnims = [];
    void serieEl.offsetWidth;
    fitTitle();

    await new Promise(resolve => requestAnimationFrame(resolve));

    if (activePanelId === 'serie') {
      serieEl.classList.add('opened');
    }

    if (!calm) {
      heroAnim = himgEl.animate(
        [
          { opacity: 0, filter: 'blur(12px)', transform: 'scale(1.025)' },
          { opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' }
        ],
        {
          duration: 680,
          easing: 'cubic-bezier(.16, 1, .3, 1)'
        }
      );
      himgEl.style.opacity = '1';
      await heroAnim.finished;
      heroAnim.cancel();
    }
  } catch (error) {
    console.warn('Transition interrompue :', error);
  } finally {
    fadeAnims.forEach(anim => anim.cancel());
    if (heroAnim) heroAnim.cancel();
    himgEl.style.opacity = '';
    himgEl.style.filter = '';
    himgEl.style.transform = '';
    if (activePanelId === 'serie') {
      serieEl.classList.add('opened');
    }
    busy = false;
  }
};

/* =========================================================
   MENU ET NAVIGATION
========================================================= */

function list() {
  listEl.innerHTML = S.map((project, index) => `
    <button class="row" data-s="${index}">
      <span>${num(index)} ${project.t}</span>
      <span>${project.k}</span>
    </button>
  `).join('');
}

listEl.addEventListener('click', e => {
  const button = e.target.closest('[data-s]');
  if (!button || busy) return;

  const index = Number(button.dataset.s);
  const slot = homeIndexOf(index);
  if (slot >= 0) pos = target = slot;

  serieEl.classList.remove('opened');
  fill(index);
  panel('serie');
  void serieEl.offsetWidth;

  requestAnimationFrame(() => {
    serieEl.classList.add('opened');
  });
});

btnEl.onclick = () => {
  panel(menuEl.classList.contains('on') ? '' : 'menu');
};

$('ct').onclick = () => panel('contact');

$('logo').onclick = e => {
  e.preventDefault();
  if (activeProject !== null && activePanelId === 'serie') {
    close('');
  } else {
    panel('');
  }
};

document.querySelectorAll('[data-go]').forEach(button => {
  button.onclick = () => panel(button.dataset.go);
});

function hint() {
  hintEl.textContent = en
    ? 'Scroll or drag, then click'
    : 'Molette ou glisser, puis cliquer';
}

/* =========================================================
   RACCOURCIS CLAVIER
========================================================= */

addEventListener('keydown', e => {
  if (lbEl.open) {
    if (e.key === 'ArrowRight') view(at + 1, 1);
    if (e.key === 'ArrowLeft') view(at - 1, -1);
    return;
  }

  if (e.key === 'Escape' && activeProject !== null && activePanelId === 'serie' && !busy) {
    close(homeIndexOf(activeProject) === -1 ? 'archives' : '');
    return;
  }

  if (!activePanelId && !busy) {
    if (e.key === 'ArrowRight') target = Math.round(target) + 1;
    if (e.key === 'ArrowLeft') target = Math.round(target) - 1;
  }
});

/* =========================================================
   VISIONNEUSE DE LA GALERIE
========================================================= */

let at = 0;
let touchStartX = null;

const photos = () => [...galEl.children];

function view(index, direction = 0) {
  const all = photos();
  if (!all.length) return;

  at = (index + all.length) % all.length;

  lbimgEl.src = all[at].src;
  lbimgEl.alt = all[at].alt;
  lbnEl.textContent = `${num(at)} / ${num(all.length - 1)}`;

  if (all.length > 1) {
    preloadImage(all[(at + 1) % all.length].src, 'auto');
    preloadImage(all[(at - 1 + all.length) % all.length].src, 'auto');
  }

  if (!calm) {
    lbimgEl.animate(
      [
        {
          opacity: 0,
          transform: `translateX(${direction * 60}px) scale(${direction ? 1 : .94})`
        },
        {
          opacity: 1,
          transform: 'none'
        }
      ],
      {
        duration: 450,
        easing: 'cubic-bezier(.16, 1, .3, 1)'
      }
    );
  }
}

galEl.onclick = e => {
  const index = photos().indexOf(e.target);
  if (index < 0) return;
  lbEl.showModal();
  view(index);
};

$('lbp').onclick = () => view(at - 1, -1);
$('lbf').onclick = () => view(at + 1, 1);
$('lbx').onclick = () => lbEl.close();

lbEl.onpointerdown = e => {
  touchStartX = e.target.closest('button') ? null : e.clientX;
};

lbEl.onpointerup = e => {
  if (touchStartX === null) return;
  const delta = e.clientX - touchStartX;
  touchStartX = null;

  if (Math.abs(delta) > 50) {
    const direction = delta < 0 ? 1 : -1;
    view(at + direction, direction);
  } else if (e.target === lbEl) {
    lbEl.close();
  }
};

lbimgEl.draggable = false;
lbEl.addEventListener('wheel', e => e.preventDefault(), { passive: false });

/* =========================================================
  ACCESSIBILITÉ
========================================================= */

addEventListener('keydown', e => {
  if (e.key === 'Tab') document.body.classList.add('kb');
});

addEventListener('pointerdown', () => {
  document.body.classList.remove('kb');
});

/* =========================================================
  ARCHIVES — SURVOL
========================================================= */

const syncPreviewOrientation = () => {
  if (previewImg.naturalWidth) {
    preview.classList.toggle('wide', previewImg.naturalWidth > previewImg.naturalHeight);
  }
};

previewImg.onload = syncPreviewOrientation;

listEl.addEventListener('pointerover', e => {
  if (e.pointerType === 'touch' || mobileMq.matches) return;
  const row = e.target.closest('[data-s]');
  if (!row) return;
  previewImg.src = S[Number(row.dataset.s)].img;
  syncPreviewOrientation();
  preview.classList.add('visible');
});

listEl.addEventListener('pointerleave', () => {
  preview.classList.remove('visible');
});

/* =========================================================
   FOND — LUMIÈRE AMBIANTE RÉACTIVE (canvas 160×160 lissé)
========================================================= */

const ambient = document.createElement('canvas');
ambient.id = 'ambient';
ambient.width = 160;
ambient.height = 160;
ambient.setAttribute('aria-hidden', 'true');
document.body.prepend(ambient);

const ambientCtx = ambient.getContext('2d', { alpha: false });
const initialMood = S[HOME[0]].mood ?? PANEL_MOOD;
const moodC1 = [...initialMood[0]];
const moodC2 = [...initialMood[1]];
let spotX = .5;
let spotY = .45;

function drawOrb(x, y, radius, r, g, b, alpha) {
  const grad = ambientCtx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, `rgba(${r},${g},${b},${alpha})`);
  grad.addColorStop(.55, `rgba(${r},${g},${b},${alpha * .32})`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ambientCtx.fillStyle = grad;
  ambientCtx.fillRect(0, 0, 160, 160);
}

function drawAmbient(now, dt) {
  const targetMood = activePanelId
    ? PANEL_MOOD
    : (S[HOME[mod(Math.round(pos))]]?.mood ?? PANEL_MOOD);

  const lerp = calm ? 1 : 1 - Math.pow(.94, dt);
  for (let i = 0; i < 3; i++) {
    moodC1[i] += (targetMood[0][i] - moodC1[i]) * lerp;
    moodC2[i] += (targetMood[1][i] - moodC2[i]) * lerp;
  }

  const r1 = moodC1[0] | 0, g1 = moodC1[1] | 0, b1 = moodC1[2] | 0;
  const r2 = moodC2[0] | 0, g2 = moodC2[1] | 0, b2 = moodC2[2] | 0;

  spotX += ((.5 + pointerX * .45) - spotX) * (calm ? 1 : .06);
  spotY += ((.45 + pointerY * .45) - spotY) * (calm ? 1 : .06);

  const t = calm ? 0 : now * .00028;

  ambientCtx.globalCompositeOperation = 'source-over';
  ambientCtx.fillStyle = '#07070a';
  ambientCtx.fillRect(0, 0, 160, 160);

  ambientCtx.globalCompositeOperation = 'screen';

  /* 1. Grande nappe colorée principale (dérive lente) */
  drawOrb(
    80 + Math.sin(t) * 34,
    74 + Math.cos(t * .8) * 26,
    125, r1, g1, b1, .34
  );

  /* 2. Contre-lumière secondaire opposée */
  drawOrb(
    80 - Math.cos(t * .7) * 42,
    92 + Math.sin(t * 1.1) * 30,
    115, r2, g2, b2, .26
  );

  /* 3. Halo subtil derrière le sujet / curseur */
  drawOrb(
    spotX * 160,
    spotY * 160,
    95, r1, g1, b1, .16
  );

  /* 4. Reflet bas profond pour donner du relief */
  drawOrb(
    36 + Math.sin(t * .55 + 2) * 30,
    144 + Math.cos(t * .65) * 14,
    98, r2, g2, b2, .18
  );
}

/* =========================================================
   GRAIN ARGENTIQUE (pool de 4 trames pré-générées)
========================================================= */

const DUST = {
  density: .026,
  darkDensity: .014,
  intensity: .30,
  refresh: 140,
  scale: .75,
  frames: 4
};

const dust = document.createElement('canvas');
dust.id = 'dust';
dust.setAttribute('aria-hidden', 'true');
document.body.append(dust);

const dustContext = dust.getContext('2d', { alpha: true });

let grainPool = [];
let grainIndex = 0;
let grainTime = 0;
let tiltX = 0;
let tiltY = 0;

function createGrainFrame(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(width, height);
  const data = image.data;
  const total = width * height;

  for (let i = 0; i < total; i++) {
    const p = i * 4;
    const random = Math.random();

    if (random < DUST.density) {
      const brightness = Math.random() > .82 ? 255 : 190 + Math.random() * 65;
      data[p] = brightness;
      data[p + 1] = brightness;
      data[p + 2] = brightness;
      data[p + 3] = Math.random() * 150 * DUST.intensity + 20;
    } else if (random < DUST.density + DUST.darkDensity) {
      data[p] = 0;
      data[p + 1] = 0;
      data[p + 2] = 0;
      data[p + 3] = Math.random() * 45;
    }
  }

  ctx.putImageData(image, 0, 0);

  const largeGrains = Math.floor(total / 45000);
  for (let i = 0; i < largeGrains; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    ctx.fillStyle = `rgba(255,255,255,${.05 + Math.random() * .16})`;
    ctx.fillRect(x, y, 1, 1);
  }

  return canvas;
}

function buildGrainPool(width, height) {
  const gw = Math.max(1, Math.ceil(width * DUST.scale));
  const gh = Math.max(1, Math.ceil(height * DUST.scale));
  grainPool = Array.from({ length: DUST.frames }, () => createGrainFrame(gw, gh));
  grainIndex = 0;
}

function drawDust(now = 0) {
  if (!document.hidden && activePanelId !== 'serie') {
    const width = innerWidth;
    const height = innerHeight;

    if (dust.width !== width || dust.height !== height || !grainPool.length) {
      dust.width = width;
      dust.height = height;
      buildGrainPool(width, height);
    }

    if (now - grainTime > DUST.refresh) {
      grainIndex = (grainIndex + 1) % grainPool.length;
      grainTime = now;
    }

    tiltX += (pointerX - tiltX) * .025;
    tiltY += (pointerY - tiltY) * .025;

    dustContext.clearRect(0, 0, width, height);
    dustContext.globalAlpha = DUST.intensity;
    dustContext.drawImage(
      grainPool[grainIndex],
      -tiltX * 8,
      -tiltY * 8,
      width + 16,
      height + 16
    );
    dustContext.globalAlpha = 1;
  }

  requestAnimationFrame(drawDust);
}

/* =========================================================
   MOSAÏQUE WEBGL CRT ANIMÉE — PAGE CONTACT
========================================================= */

let contactMosaicReady = false;
let drawContactMosaic = null;

function initContactMosaic() {
  if (contactMosaicReady) return;
  const host = $('contact-bg');
  if (!host) return;
  contactMosaicReady = true;

  const picked = Array.from({ length: 18 }, (_, i) => `assets/images/mosaic/${num(i)}.webp`);
  const canvas = document.createElement('canvas');
  canvas.id = 'contact-gl';
  const cgl = canvas.getContext('webgl', {
    antialias: true,
    alpha: true,
    premultipliedAlpha: false
  });

  if (cgl) {
    const compile = (type, src) => {
      const sh = cgl.createShader(type);
      cgl.shaderSource(sh, src);
      cgl.compileShader(sh);
      if (!cgl.getShaderParameter(sh, cgl.COMPILE_STATUS)) {
        console.error('Erreur shader contact :', cgl.getShaderInfoLog(sh));
        cgl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(
      cgl.VERTEX_SHADER,
      `
        attribute vec2 p;
        uniform vec2 view;
        uniform vec2 size;
        uniform vec2 c;
        uniform float x;
        uniform float s;
        uniform float tube;
        uniform float bulge;
        uniform float curve;
        uniform float bleed;
        varying vec2 uv;
        varying float nx;

        void main() {
          vec2 expanded = (p - .5) * (size + vec2(bleed * 2.0));
          uv = expanded / size + .5;

          vec2 q = clamp(expanded / (size * .5), -1.0, 1.0);
          vec2 B = expanded * (
            1.0 + tube * bulge * vec2(1.0 - q.y * q.y, .6 * (1.0 - q.x * q.x))
          );

          vec2 P = B + vec2(x, c.y);
          vec2 n = P / (view * .5);
          nx = n.x;
          vec2 m = min(n * n, vec2(2.5));

          P.y *= 1.0 - tube * (curve + abs(s) * .08) * m.x;
          P.x *= 1.0 - tube * curve * (.35 * m.x + .3 * m.y);
          P.x -= s * sin(p.y * 3.14159) * size.x * .06;

          gl_Position = vec4(P.x / view.x * 2.0, -P.y / view.y * 2.0, 0.0, 1.0);
        }
      `
    );

    const fs = compile(
      cgl.FRAGMENT_SHADER,
      `
        precision highp float;
        uniform sampler2D t;
        uniform vec2 size;
        uniform float s;
        uniform float par;
        uniform float rad;
        uniform float aa;
        uniform float bleed;
        uniform float tube;
        uniform float gray;
        uniform float scan;
        uniform float vig;
        uniform float imgRatio;
        varying vec2 uv;
        varying float nx;

        vec2 coverUv(vec2 u, float imgR, float boxR) {
          vec2 scale = imgR > boxR
            ? vec2(boxR / imgR, 1.0)
            : vec2(1.0, imgR / boxR);
          return (u - 0.5) * scale + 0.5;
        }

        void main() {
          float e = smoothstep(.28, .98, abs(nx)) * tube;
          float amt = clamp(e + abs(s) * .55 + .14, 0.0, 1.0);

          vec2 p = (uv - .5) * size;
          vec2 q = abs(p) - (size * .5 - vec2(rad));
          float dist = length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - rad;
          float mask = 1.0 - smoothstep(-aa, bleed, dist);

          vec2 st = coverUv(uv, imgRatio, size.x / size.y);
          st.x += par;
          float dir = nx < 0.0 ? -1.0 : 1.0;

          vec3 col = vec3(0.0);
          vec3 sum = vec3(0.0);

          for (int i = 0; i < 12; i++) {
            float f = float(i) / 11.0;
            vec3 w = max(vec3(0.0), 1.0 - abs(vec3(f) - vec3(.15, .5, .85)) * 2.2) + .08;
            col += texture2D(t, st + vec2((f - .5) * amt * .13 * dir, 0.0), amt * 2.2).rgb * w;
            sum += w;
          }

          vec3 color = col / sum;
          float lum = dot(color, vec3(.299, .587, .114));
          color = mix(color, vec3(lum) * .78, gray);

          float line = .5 + .5 * cos(uv.y * size.y * 6.28318 / 4.0);
          color *= 1.0 + tube * scan * (line - .4);

          vec2 v = uv * 2.0 - 1.0;
          color *= 1.0 - tube * vig * min(dot(v * v, v * v), 1.5);
          color *= .68;

          gl_FragColor = vec4(color, mask);
        }
      `
    );

    if (vs && fs) {
      const prog = cgl.createProgram();
      cgl.attachShader(prog, vs);
      cgl.attachShader(prog, fs);
      cgl.linkProgram(prog);

      if (cgl.getProgramParameter(prog, cgl.LINK_STATUS)) {
        cgl.useProgram(prog);

        const GRID = 12;
        const verts = [];
        for (let i = 0; i < GRID; i++) {
          for (let j = 0; j < GRID; j++) {
            const a = i / GRID, b = j / GRID, c = (i + 1) / GRID, d = (j + 1) / GRID;
            verts.push(a, b, c, b, a, d, a, d, c, b, c, d);
          }
        }
        const vCount = verts.length / 2;
        const buf = cgl.createBuffer();
        cgl.bindBuffer(cgl.ARRAY_BUFFER, buf);
        cgl.bufferData(cgl.ARRAY_BUFFER, new Float32Array(verts), cgl.STATIC_DRAW);

        const attr = cgl.getAttribLocation(prog, 'p');
        cgl.enableVertexAttribArray(attr);
        cgl.vertexAttribPointer(attr, 2, cgl.FLOAT, false, 0, 0);

        const CU = {};
        [
          'view', 'size', 'c', 'x', 's', 'par', 'rad',
          'aa', 'bleed', 'tube', 'bulge', 'curve', 'gray', 'scan', 'vig', 'imgRatio'
        ].forEach(name => {
          CU[name] = cgl.getUniformLocation(prog, name);
        });

        cgl.enable(cgl.BLEND);
        cgl.blendFunc(cgl.SRC_ALPHA, cgl.ONE_MINUS_SRC_ALPHA);
        cgl.pixelStorei(cgl.UNPACK_FLIP_Y_WEBGL, false);

        let loaded = 0;
        let revealed = false;
        const reveal = () => {
          if (revealed) return;
          revealed = true;
          canvas.classList.add('ready');
        };

        const cTextures = picked.map(src => {
          const tex = cgl.createTexture();
          tex.ready = false;
          tex.ratio = 1;

          cgl.bindTexture(cgl.TEXTURE_2D, tex);
          cgl.texParameteri(cgl.TEXTURE_2D, cgl.TEXTURE_WRAP_S, cgl.CLAMP_TO_EDGE);
          cgl.texParameteri(cgl.TEXTURE_2D, cgl.TEXTURE_WRAP_T, cgl.CLAMP_TO_EDGE);
          cgl.texParameteri(cgl.TEXTURE_2D, cgl.TEXTURE_MIN_FILTER, cgl.LINEAR_MIPMAP_LINEAR);
          cgl.texParameteri(cgl.TEXTURE_2D, cgl.TEXTURE_MAG_FILTER, cgl.LINEAR);

          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            const off = document.createElement('canvas');
            off.width = 512;
            off.height = 512;
            off.getContext('2d').drawImage(img, 0, 0, 512, 512);
            tex.ratio = img.naturalWidth / Math.max(img.naturalHeight, 1);

            cgl.bindTexture(cgl.TEXTURE_2D, tex);
            cgl.texImage2D(cgl.TEXTURE_2D, 0, cgl.RGBA, cgl.RGBA, cgl.UNSIGNED_BYTE, off);
            cgl.generateMipmap(cgl.TEXTURE_2D);
            tex.ready = true;
            loaded++;
            if (loaded >= 6) reveal();
          };
          img.onerror = () => {
            loaded++;
            if (loaded >= 6) reveal();
          };
          img.src = src;
          return tex;
        });

        host.prepend(canvas);
        setTimeout(reveal, 600);

        const rowSpeeds = [-18, 14, -16];

        drawContactMosaic = now => {
          const W = window.innerWidth;
          const H = window.innerHeight;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const cw = Math.round(W * dpr);
          const ch = Math.round(H * dpr);

          if (canvas.width !== cw || canvas.height !== ch) {
            canvas.width = cw;
            canvas.height = ch;
          }

          cgl.viewport(0, 0, canvas.width, canvas.height);
          cgl.clearColor(0, 0, 0, 0);
          cgl.clear(cgl.COLOR_BUFFER_BIT);

          const gapY = Math.max(10, Math.round(H * .022));
          const gapX = Math.max(10, Math.round(W * .014));
          const tileH = (H - gapY * 2) / 3 * .96;
          const tileW = Math.max(tileH * .92, W / 5 - gapX);
          const stepX = tileW + gapX;
          const rowSpan = 6 * stepX;
          const rad = mobileMq.matches ? 12 : 18;
          const aa = 0.5 / dpr;
          const tSec = calm ? 0 : now * .001;

          cgl.uniform2f(CU.view, W, H);
          cgl.uniform2f(CU.size, tileW, tileH);
          cgl.uniform1f(CU.rad, rad);
          cgl.uniform1f(CU.aa, aa);
          cgl.uniform1f(CU.tube, 1);
          cgl.uniform1f(CU.bulge, .045);
          cgl.uniform1f(CU.curve, .14);
          cgl.uniform1f(CU.scan, .12);
          cgl.uniform1f(CU.vig, .24);

          const mx = calm ? 0 : pointerX * 18;
          const my = calm ? 0 : pointerY * 12;

          for (let r = 0; r < 3; r++) {
            const rowY = (r - 1) * (tileH + gapY) + my;
            const speed = rowSpeeds[r];
            const dir = Math.sign(speed);
            const offset = tSec * speed;
            const rowShift = r === 1 ? -mx : mx;

            for (let k = 0; k < 6; k++) {
              const tex = cTextures[r * 6 + k];
              if (!tex.ready) continue;

              const rawX = k * stepX + offset + rowShift;
              const x = ((rawX % rowSpan) + rowSpan) % rowSpan - rowSpan * .5;
              if (Math.abs(x) > W * .5 + tileW * .85) continue;

              const side = Math.min(Math.abs(x) / (W * .5), 1);

              cgl.bindTexture(cgl.TEXTURE_2D, tex);
              cgl.uniform2f(CU.c, 0, rowY);
              cgl.uniform1f(CU.x, x);
              cgl.uniform1f(CU.s, dir * .12);
              cgl.uniform1f(CU.par, (x / W) * .06);
              cgl.uniform1f(CU.bleed, 4 + 12 * side);
              cgl.uniform1f(CU.gray, .25 + .75 * side);
              cgl.uniform1f(CU.imgRatio, tex.ratio);

              cgl.drawArrays(cgl.TRIANGLES, 0, vCount);
            }
          }
        };
        return;
      }
    }
  }

  /* Fallback CSS si WebGL indisponible */
  const mosaic = document.createElement('div');
  mosaic.className = 'contact-mosaic';

  let loaded = 0;
  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    mosaic.classList.add('ready');
  };

  for (let r = 0; r < 3; r++) {
    const row = document.createElement('div');
    row.className = 'contact-row';

    const track = document.createElement('div');
    track.className = 'contact-track';

    const slice = picked.slice(r * 6, (r + 1) * 6);
    [...slice, ...slice].forEach((src, idx) => {
      const img = document.createElement('img');
      img.decoding = 'async';
      img.draggable = false;
      img.alt = '';
      if (idx < slice.length) {
        const done = () => {
          loaded++;
          if (loaded >= 6) reveal();
        };
        img.onload = done;
        img.onerror = done;
      }
      img.src = src;
      track.append(img);
    });

    row.append(track);
    mosaic.append(row);
  }

  host.prepend(mosaic);
  setTimeout(reveal, 600);
}

/* =========================================================
   DECK PHOTO INTERACTIF — PAGE À PROPOS
========================================================= */

const ABOUT_DECK = [
  { bg: 'assets/images/charlotte.webp' },
  { bg: 'assets/images/mosaic/01.webp' },
  { bg: 'assets/images/mosaic/02.webp' },
  { bg: 'assets/images/mosaic/06.webp' },
  { bg: 'assets/images/mosaic/08.webp' }
];

const deckCards = [...document.querySelectorAll('#about-deck .deck-card')];
const aboutKeys = [...document.querySelectorAll('.about-key')];
const aboutEl = $('apropos');
const aboutBgA = $('about-bg-a');
const aboutBgB = $('about-bg-b');

let aboutFrame = 0;
let aboutBgSlot = 0;
let deckLeaveSide = 1;
let currentAboutBg = ABOUT_DECK[0].bg;
let deckTimer = null;

function setAboutBackdrop(src) {
  if (!aboutBgA || !aboutBgB || !src || src === currentAboutBg) return;
  currentAboutBg = src;
  const incoming = aboutBgSlot === 0 ? aboutBgB : aboutBgA;
  const outgoing = aboutBgSlot === 0 ? aboutBgA : aboutBgB;
  aboutBgSlot = 1 - aboutBgSlot;
  incoming.src = src;
  incoming.classList.add('is-visible');
  outgoing.classList.remove('is-visible');
}

function setAboutFrame(nextIndex) {
  const len = deckCards.length;
  if (!len) return;
  const idx = ((nextIndex % len) + len) % len;
  if (idx === aboutFrame) return;

  const prevIdx = aboutFrame;
  aboutFrame = idx;

  aboutKeys.forEach(btn => {
    btn.classList.toggle('is-active', Number(btn.dataset.frame) === idx);
  });

  setAboutBackdrop(ABOUT_DECK[idx].bg);

  clearTimeout(deckTimer);
  deckCards.forEach((card, i) => {
    card.classList.remove('is-leaving', 'is-leaving-left');
    card.dataset.pos = String((i - idx + len) % len);
  });

  if (calm) return;

  const leaving = deckCards[prevIdx];
  const leaveClass = deckLeaveSide > 0 ? 'is-leaving' : 'is-leaving-left';
  deckLeaveSide = -deckLeaveSide;
  leaving.classList.add(leaveClass);
  deckTimer = setTimeout(() => {
    leaving.classList.remove(leaveClass);
  }, 210);
}

aboutKeys.forEach(btn => {
  const frameIdx = Number(btn.dataset.frame);
  btn.addEventListener('click', () => setAboutFrame(frameIdx));
  btn.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'touch') setAboutFrame(frameIdx);
  });
});

/* =========================================================
   PARCOURS TYPOGRAPHIQUE — FOCUS AU SCROLL
========================================================= */

const aboutJourney = $('about-journey');
const aboutScrollCue = $('about-scroll-cue');
const aboutChapters = [...document.querySelectorAll('.chapter')];

function updateAboutChapters() {
  if (!aboutEl || !aboutJourney || !aboutChapters.length) return;
  if (calm) {
    aboutChapters.forEach(c => c.classList.add('is-lit'));
    return;
  }

  const maxScroll = Math.max(1, aboutEl.scrollHeight - aboutEl.clientHeight);
  const atBottom = aboutEl.scrollTop >= maxScroll - 40;
  const inJourney = aboutJourney.getBoundingClientRect().top < aboutEl.clientHeight * .72;

  let closest = 0;
  if (atBottom) {
    closest = aboutChapters.length - 1;
  } else {
    const scrollRatio = Math.max(0, Math.min(1, aboutEl.scrollTop / maxScroll));
    const center = aboutEl.clientHeight * (.38 + scrollRatio * .34);
    let minDist = Infinity;

    aboutChapters.forEach((chapter, i) => {
      const rect = chapter.getBoundingClientRect();
      const dist = Math.abs(rect.top + rect.height * .5 - center);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
  }

  aboutChapters.forEach((chapter, i) => {
    chapter.classList.toggle('is-lit', i === closest);
  });

  setAboutBackdrop(inJourney ? aboutChapters[closest].dataset.bg : ABOUT_DECK[aboutFrame].bg);
}

if (aboutEl && aboutJourney) {
  aboutEl.addEventListener('scroll', updateAboutChapters, { passive: true });
  aboutScrollCue?.addEventListener('click', () => {
    aboutEl.scrollTo({
      top: Math.max(0, aboutJourney.offsetTop - 96),
      behavior: calm ? 'auto' : 'smooth'
    });
  });

  aboutChapters.forEach((chapter, idx) => {
    chapter.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch' && chapter.dataset.bg) {
        setAboutBackdrop(chapter.dataset.bg);
      }
    });

    chapter.addEventListener('click', () => {
      aboutChapters.forEach((c, i) => c.classList.toggle('is-lit', i === idx));
      if (chapter.dataset.bg) setAboutBackdrop(chapter.dataset.bg);
    });
  });
}

/* =========================================================
   INITIALISATION
========================================================= */

list();
hint();
frame();
drawDust();

if ('requestIdleCallback' in window) {
  requestIdleCallback(initContactMosaic, { timeout: 2000 });
} else {
  setTimeout(initContactMosaic, 1200);
}
