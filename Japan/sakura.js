/* Lightweight falling sakura petals canvas engine */
(function (global) {
  'use strict';

  const DENSITY_COUNTS = {
    off: 0,
    light: 14,
    normal: 28,
    heavy: 48
  };

  class SakuraOverlay {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.petals = [];
      this.rafId = null;
      this.density = 'normal';
      this.theme = 'light';
      this.running = true;
      this.width = 0;
      this.height = 0;
      this.dpr = 1;
      this.time = 0;
      this.reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.handleResize = this.resize.bind(this);
      this.tick = this.tick.bind(this);

      this.resize();
      window.addEventListener('resize', this.handleResize);
      if (this.reducedMotion) {
        this.density = 'off';
      }
      this.setDensity(this.density);
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.max(1, Math.floor(this.width * this.dpr));
      this.canvas.height = Math.max(1, Math.floor(this.height * this.dpr));
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    createPetal(randomY = true) {
      const size = 6 + Math.random() * 8;
      const palette = [
        'rgba(255, 194, 214, 0.85)',
        'rgba(255, 214, 228, 0.82)',
        'rgba(249, 168, 196, 0.78)',
        'rgba(255, 232, 240, 0.88)'
      ];
      return {
        x: Math.random() * (this.width + 120) - 60,
        y: randomY ? Math.random() * this.height : -20 - Math.random() * 140,
        size,
        speedY: 0.45 + Math.random() * 0.9,
        speedX: -0.25 + Math.random() * 0.7,
        swayAmp: 0.4 + Math.random() * 1.1,
        swayFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (-0.018 + Math.random() * 0.036),
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 0.012 + Math.random() * 0.025,
        color: palette[Math.floor(Math.random() * palette.length)]
      };
    }

    setDensity(mode) {
      this.density = Object.prototype.hasOwnProperty.call(DENSITY_COUNTS, mode) ? mode : 'normal';
      const target = DENSITY_COUNTS[this.density];
      while (this.petals.length < target) {
        this.petals.push(this.createPetal(true));
      }
      if (this.petals.length > target) {
        this.petals.length = target;
      }

      if (target === 0) {
        this.stop();
        this.ctx.clearRect(0, 0, this.width, this.height);
      } else {
        this.start();
      }
    }

    start() {
      if (this.rafId !== null) return;
      this.running = true;
      this.rafId = requestAnimationFrame(this.tick);
    }

    stop() {
      this.running = false;
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    setTheme(theme) {
      this.theme = theme === 'dark' ? 'dark' : 'light';
    }

    drawPetal(p) {
      const ctx = this.ctx;
      const s = p.size;
      const scaleY = 0.45 + 0.55 * Math.abs(Math.cos(p.flip));

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, scaleY);


      ctx.beginPath();
      ctx.moveTo(0, s * 0.65);
      ctx.bezierCurveTo(-s * 0.9, s * 0.35, -s * 0.95, -s * 0.55, -s * 0.25, -s * 0.72);
      ctx.quadraticCurveTo(0, -s * 0.4, s * 0.25, -s * 0.72);
      ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.9, s * 0.35, 0, s * 0.65);
      ctx.closePath();

      const grad = ctx.createRadialGradient(-s * 0.15, -s * 0.2, 0.5, 0, 0, s);
      if (this.theme === 'dark') {
        grad.addColorStop(0, 'rgba(255, 224, 236, 0.88)');
        grad.addColorStop(0.6, 'rgba(247, 164, 193, 0.62)');
        grad.addColorStop(1, 'rgba(220, 118, 158, 0.45)');
      } else {
        grad.addColorStop(0, 'rgba(255, 245, 248, 0.95)');
        grad.addColorStop(0.65, p.color);
        grad.addColorStop(1, 'rgba(244, 143, 177, 0.72)');
      }
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.restore();
    }

    tick() {
      if (!this.running) return;
      this.time += 1;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      for (let i = 0; i < this.petals.length; i++) {
        const p = this.petals[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(this.time * p.swayFreq + p.phase) * p.swayAmp;
        p.rot += p.rotSpeed;
        p.flip += p.flipSpeed;

        if (p.y > this.height + 24 || p.x < -80 || p.x > this.width + 80) {
          this.petals[i] = this.createPetal(false);
          this.petals[i].x = Math.random() * (this.width + 80) - 40;
          continue;
        }
        this.drawPetal(p);
      }

      this.rafId = requestAnimationFrame(this.tick);
    }

    destroy() {
      this.stop();
      window.removeEventListener('resize', this.handleResize);
    }
  }

  global.SakuraOverlay = SakuraOverlay;
})(window);
