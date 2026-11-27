/**
 * Algorithmic Dot-and-Line Halftone Matrix Renderer
 *
 * Inspired by Studio Cronica's generative pattern system for The Equator Company:
 * maps organic scalar density fields onto crisp geometric primitives
 * (filled circles, horizontal bars, and 45-degree diagonal slashes)
 * across three signature canvases:
 *   1. Hero (#hero-halftone-canvas): soaring white bird / ridge constellation (screen on Coral)
 *   2. Chapters Stage (#chapters-halftone-canvas): pale architectural silhouette (left half of Coral)
 *   3. CTA (#cta-halftone-canvas): billowing Coral halftone cloud (multiply on Oat)
 */

(function initHalftoneMatrices() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hash2(x, y) {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }

  function smoothNoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function fbm(x, y) {
    return (
      0.56 * smoothNoise(x, y) +
      0.28 * smoothNoise(x * 2.03 + 4.1, y * 2.03 - 1.7) +
      0.16 * smoothNoise(x * 4.11 - 2.3, y * 4.11 + 5.2)
    );
  }

  function gaussEllipse(px, py, cx, cy, rx, ry, angle) {
    const dx = px - cx;
    const dy = py - cy;
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    const lx = (dx * ca + dy * sa) / rx;
    const ly = (-dx * sa + dy * ca) / ry;
    return Math.exp(-0.5 * (lx * lx + ly * ly));
  }

  /**
   * Field 1: Soaring avian / neural crest motif for the Coral Hero
   * Normalized coords u, v in [0, 1]
   */
  function heroBirdField(u, v, t) {
    const sway = Math.sin(t * 0.65) * 0.01;
    const wingBeat = Math.sin(t * 0.85) * 0.02;

    // Sweeping upper-left wing
    const wingBack = gaussEllipse(u, v, 0.34, 0.40 + wingBeat * 0.5, 0.145, 0.075, 0.58);
    // Ascending front wing / crest
    const wingFront = gaussEllipse(u, v, 0.57, 0.27 - wingBeat * 0.45, 0.19, 0.068, -0.72);
    // Slender beak / leading trajectory toward upper-right
    const beak = gaussEllipse(u, v, 0.74, 0.16 + sway, 0.13, 0.024, -0.52);
    // Core torso
    const body = gaussEllipse(u, v, 0.50, 0.50, 0.11, 0.135, -0.25);
    // Sweeping tail feathers curving down-left
    const tail1 = gaussEllipse(u, v, 0.36, 0.70 - sway, 0.165, 0.052, -0.78);
    const tail2 = gaussEllipse(u, v, 0.27, 0.81, 0.11, 0.036, -0.45);
    // Subtle acoustic resonance accent on right
    const echo = gaussEllipse(u, v, 0.68, 0.46, 0.068, 0.055, 0.2) * 0.68;

    const raw =
      wingBack * 1.02 +
      wingFront * 1.08 +
      beak * 0.92 +
      body * 1.1 +
      tail1 * 0.94 +
      tail2 * 0.78 +
      echo;

    const grain = fbm(u * 5.6 + t * 0.07, v * 5.6 - t * 0.04);
    return raw * (0.68 + 0.56 * grain) - 0.25;
  }

  /**
   * Field 2: Monumental bottom-left silhouette for Coral Chapters Stage
   */
  function chaptersSilhouetteField(u, v, t) {
    const breath = Math.sin(t * 0.45) * 0.008;
    const head = gaussEllipse(u, v, 0.38, 0.36 + breath, 0.21, 0.23, -0.12);
    const crown = gaussEllipse(u, v, 0.42, 0.20 + breath, 0.17, 0.10, 0.25);
    const shoulderL = gaussEllipse(u, v, 0.15, 0.80, 0.32, 0.25, 0.35);
    const torso = gaussEllipse(u, v, 0.41, 0.86, 0.33, 0.27, -0.08);
    const aura = gaussEllipse(u, v, 0.58, 0.56, 0.14, 0.20, 0.18) * 0.5;

    const raw = head * 1.02 + crown * 0.82 + shoulderL * 1.02 + torso * 1.12 + aura;
    const texture = fbm(u * 6.5, v * 6.5 + t * 0.03);
    const rightFade = Math.max(0, Math.min(1, (0.94 - u) * 3.4));
    const topFade = Math.max(0, Math.min(1, (v - 0.04) * 5.0));
    return (raw * (0.66 + 0.56 * texture) - 0.26) * rightFade * topFade;
  }

  /**
   * Field 3: Billowing Coral halftone cloud / Alpine ridge for the Oat CTA Band
   */
  function ctaCloudField(u, v, t) {
    const drift = Math.sin(t * 0.35) * 0.015;
    const c1 = gaussEllipse(u, v, 0.50 + drift, 0.49, 0.27, 0.20, -0.05);
    const c2 = gaussEllipse(u, v, 0.28 - drift * 0.5, 0.59, 0.20, 0.14, 0.12);
    const c3 = gaussEllipse(u, v, 0.72 + drift * 0.6, 0.57, 0.19, 0.14, -0.14);
    const peak = gaussEllipse(u, v, 0.57, 0.33, 0.15, 0.10, -0.22);
    const base = gaussEllipse(u, v, 0.54, 0.78, 0.15, 0.095, 0.08) * 0.74;

    const raw = c1 * 1.04 + c2 * 0.88 + c3 * 0.88 + peak * 0.82 + base;
    const cloudNoise = fbm(u * 6.0 + t * 0.05, v * 5.4 - t * 0.025);
    const edgeMask =
      Math.min(1, u * 7) *
      Math.min(1, (1 - u) * 7) *
      Math.min(1, v * 6) *
      Math.min(1, (1 - v) * 6);
    const textCalm = 1 - 0.34 * gaussEllipse(u, v, 0.50, 0.56, 0.25, 0.16, 0);
    return (raw * (0.58 + 0.66 * cloudNoise) - 0.30) * edgeMask * textCalm;
  }

  function createHalftoneCanvas(canvas, { fieldFn, color, cellDesktop, cellMobile, alphaScale = 1 }) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = null;
    let lastFrameMs = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    }

    function draw(timeSec) {
      if (width < 10 || height < 10) return;
      ctx.clearRect(0, 0, width, height);

      const cell = width < 640 ? cellMobile : cellDesktop;
      const cols = Math.floor(width / cell);
      const rows = Math.floor(height / cell);
      const offsetX = (width - cols * cell) * 0.5;
      const offsetY = (height - rows * cell) * 0.5;

      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      ctx.globalAlpha = alphaScale;

      for (let r = 0; r < rows; r++) {
        const cy = offsetY + (r + 0.5) * cell;
        const v = (r + 0.5) / rows;
        for (let c = 0; c < cols; c++) {
          const cx = offsetX + (c + 0.5) * cell;
          const u = (c + 0.5) / cols;

          const d = fieldFn(u, v, timeSec);
          if (d <= 0.08) continue;

          const cellSeed = hash2(c * 0.73, r * 1.19);

          if (d > 0.58) {
            const radius = Math.min(cell * 0.43, cell * (0.29 + (d - 0.58) * 0.28));
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();
          } else if (d > 0.36) {
            if (cellSeed < 0.48) {
              const radius = cell * (0.19 + (d - 0.36) * 0.42);
              ctx.beginPath();
              ctx.arc(cx, cy, radius, 0, Math.PI * 2);
              ctx.fill();
            } else {
              const len = cell * (0.58 + (d - 0.36) * 0.88);
              const thickness = Math.max(1.5, cell * 0.16);
              ctx.fillRect(cx - len * 0.5, cy - thickness * 0.5, len, thickness);
            }
          } else if (d > 0.20) {
            const half = cell * 0.34;
            ctx.lineWidth = Math.max(1.3, cell * 0.14);
            ctx.beginPath();
            if (cellSeed < 0.5) {
              ctx.moveTo(cx - half, cy - half);
              ctx.lineTo(cx + half, cy + half);
            } else {
              ctx.moveTo(cx - half, cy + half);
              ctx.lineTo(cx + half, cy - half);
            }
            ctx.stroke();
          } else if (cellSeed > 0.26) {
            if (cellSeed > 0.64) {
              ctx.beginPath();
              ctx.arc(cx, cy, Math.max(1.15, cell * 0.14), 0, Math.PI * 2);
              ctx.fill();
            } else {
              const len = cell * 0.44;
              ctx.fillRect(cx - len * 0.5, cy - 0.8, len, 1.6);
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop(nowMs) {
      if (!isVisible) {
        rafId = null;
        return;
      }
      if (nowMs - lastFrameMs >= 80) {
        lastFrameMs = nowMs;
        draw(nowMs * 0.001);
      }
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (reducedMotion || rafId !== null || !isVisible) return;
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) start();
          else stop();
        },
        { rootMargin: '120px' }
      );
      io.observe(canvas);
    }

    resize();
    if (!reducedMotion) start();

    return { resize, stop };
  }

  createHalftoneCanvas(document.getElementById('hero-halftone-canvas'), {
    fieldFn: heroBirdField,
    color: '#FFFFFF',
    cellDesktop: 11,
    cellMobile: 9,
    alphaScale: 0.94,
  });

  createHalftoneCanvas(document.getElementById('chapters-halftone-canvas'), {
    fieldFn: chaptersSilhouetteField,
    color: '#FCF8F0',
    cellDesktop: 10,
    cellMobile: 8,
    alphaScale: 0.96,
  });

  createHalftoneCanvas(document.getElementById('cta-halftone-canvas'), {
    fieldFn: ctaCloudField,
    color: '#FF9D69',
    cellDesktop: 10,
    cellMobile: 8,
    alphaScale: 0.48,
  });
})();
