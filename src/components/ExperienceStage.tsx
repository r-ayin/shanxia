import { type CSSProperties, type RefObject, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { assetSlots, experienceCopy, openingHeroTitle, openingPoems, openingVisualTuning, siteText } from '../content';
import { createAmbientEngine } from '../lib/sound';

type ExperienceStageProps = {
  soundEnabled: boolean;
  onSoundChange: (value: boolean) => void;
};

export function ExperienceStage({ soundEnabled, onSoundChange }: ExperienceStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState<'scroll' | 'poem' | 'painting'>('scroll');
  const soundEngine = useMemo(() => createAmbientEngine(), []);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const next = Math.min(1, Math.max(0, -rect.top / scrollable));
      setProgress(next);
      soundEngine.setScene(next);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [soundEngine]);

  useEffect(() => {
    if (soundEnabled) {
      soundEngine.start();
    } else {
      soundEngine.stop();
    }
  }, [soundEnabled, soundEngine]);

  useEffect(() => {
    const sticky = stickyRef.current;
    if (!sticky || matchMedia('(pointer: coarse)').matches) return;

    const move = (event: PointerEvent) => {
      const rect = sticky.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      sticky.style.setProperty('--pointer-x', x.toFixed(4));
      sticky.style.setProperty('--pointer-y', y.toFixed(4));
    };

    const leave = () => {
      sticky.style.setProperty('--pointer-x', '0');
      sticky.style.setProperty('--pointer-y', '0');
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
    };
  }, []);

  const loaderClass = loaded ? 'experience-loader hidden' : 'experience-loader';
  const shellClass = `experience-shell ${loaded ? 'loaded' : ''} is-${view}`;
  const titleScatter = smoothRange(progress, 0.42, 0.88);
  const stageStyle = {
    '--stage-progress': progress.toFixed(4),
    '--title-scatter': titleScatter.toFixed(4),
    '--opening-shade-opacity': openingVisualTuning.shadeOpacity,
    '--opening-side-shade-opacity': openingVisualTuning.sideShadeOpacity,
    '--opening-vignette-edge-opacity': openingVisualTuning.vignetteEdgeOpacity,
    '--water-stain-opacity': openingVisualTuning.waterStainOpacity,
  } as CSSProperties;

  return (
    <section ref={sectionRef} className={shellClass} data-asset-code="VIS-001 VIS-002 VIS-003 VIS-004">
      <div className={loaderClass} data-asset-code="BRAND-001">
        <div className="loader-lockup">
          <div className="loader-mark">{siteText.brand}</div>
          <div className="loader-line">
            <span />
          </div>
          <p>{siteText.loading}</p>
        </div>
        <p className="loader-description">{siteText.loaderDescription}</p>
      </div>

      <div ref={stickyRef} className="experience-sticky" style={stageStyle}>
        <ExperienceCanvas progress={progress} view={view} />
        <div className="opening-cover-stack" aria-hidden="true">
          <figure className="opening-cover opening-cover-one" data-asset-code="COVER-001">
            <img src={assetSlots.openingCoverOne} alt="" />
          </figure>
          <figure className="opening-cover opening-cover-two" data-asset-code="COVER-002">
            <img src={assetSlots.openingCoverTwo} alt="" />
          </figure>
        </div>
        <div className="opening-paper-wash" aria-hidden="true" />
        <WaterStainLayer hostRef={stickyRef} />
        <div className="experience-vignette" />

        <OpeningPoem poem={openingPoems[0]} className="opening-poem-primary" />
        <OpeningTitle text={openingHeroTitle} />
        <OpeningPoem poem={openingPoems[1]} className="opening-poem-secondary" />

        <div className={view === 'poem' ? 'immersive-panel active' : 'immersive-panel'} aria-hidden={view !== 'poem'} data-asset-code="EXP-002">
          <button className="xp-back magnetic" type="button" onClick={() => setView('scroll')}>
            {siteText.back}
          </button>
          <div className="full-poem">
            {experienceCopy.flatMap((block) => block.lines).map((line, index) => (
              <span key={`${line}-${index}`}>{line || '\u00a0'}</span>
            ))}
          </div>
        </div>

        <div className={view === 'painting' ? 'painting-panel active' : 'painting-panel'} aria-hidden={view !== 'painting'} data-asset-code="EXP-003">
          <button className="xp-back magnetic" type="button" onClick={() => setView('scroll')}>
            {siteText.back}
          </button>
          <p>这是一层会被鼠标染开的水彩画面；你可以把它换成自己的图片、纹理或作品图集。</p>
        </div>

        <button className={progress > 0.45 ? 'scroll-cue magnetic is-hidden' : 'scroll-cue magnetic'} type="button" onClick={() => setView('painting')} data-cursor={siteText.openPainting}>
          <span>{siteText.scrollToExplore}</span>
        </button>
      </div>
    </section>
  );
}

function OpeningTitle({ text }: { text: string }) {
  const glyphs = Array.from(text);
  const dust = Array.from({ length: 42 }, (_, index) => index);

  return (
    <div className="opening-title" data-asset-code="EXP-001" aria-label={text}>
      <h1>
        {glyphs.map((glyph, index) => {
          const spread = index - (glyphs.length - 1) / 2;
          const dx = Math.round(spread * 46 + Math.sin(index * 1.9) * 58);
          const dy = Math.round((index % 2 === 0 ? -1 : 1) * (42 + index * 7));
          const rot = Math.round((spread * 6 + Math.sin(index) * 12) * 10) / 10;
          return (
            <span
              key={`${glyph}-${index}`}
              className="opening-title-glyph"
              style={{ '--dx': dx, '--dy': dy, '--rot': rot } as CSSProperties}
              aria-hidden="true"
            >
              {glyph}
            </span>
          );
        })}
      </h1>
      <div className="opening-title-dust" aria-hidden="true">
        {dust.map((index) => {
          const angle = index * 137.5 * (Math.PI / 180);
          const radius = 42 + (index % 9) * 18;
          const dx = Math.round(Math.cos(angle) * radius);
          const dy = Math.round(Math.sin(angle) * radius);
          const size = 2 + (index % 4);
          return <i key={index} style={{ '--dx': dx, '--dy': dy, '--size': size, '--delay': index % 7 } as CSSProperties} />;
        })}
      </div>
    </div>
  );
}

function OpeningPoem({ poem, className }: { poem: (typeof openingPoems)[number]; className: string }) {
  return (
    <article className={`opening-poem ${className}`} data-asset-code={poem.code}>
      {poem.eyebrow ? <span>{poem.eyebrow}</span> : null}
      <h2>{poem.title}</h2>
      {poem.lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </article>
  );
}

type WaterStain = {
  x: number;
  y: number;
  radius: number;
  createdAt: number;
  seed: number;
  force: number;
  speed: number;
};

function WaterStainLayer({ hostRef }: { hostRef: RefObject<HTMLDivElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host || matchMedia('(pointer: coarse)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const stains: WaterStain[] = [];
    const pointer = { x: 0, y: 0, active: false };
    let lastPoint: { x: number; y: number; time: number } | null = null;
    let dpr = 1;
    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.8);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const addStain = (x: number, y: number, speed: number, force = 1) => {
      const radius = clamp(54 + speed * 0.26 + Math.random() * 20, 58, 165) * force;
      stains.push({
        x,
        y,
        radius,
        createdAt: performance.now(),
        seed: Math.random() * 1000,
        force,
        speed,
      });
      if (stains.length > 96) stains.splice(0, stains.length - 96);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = host.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
      const now = performance.now();
      if (!lastPoint) {
        lastPoint = { x, y, time: now };
        addStain(x, y, 0, 0.84);
        return;
      }

      const dx = x - lastPoint.x;
      const dy = y - lastPoint.y;
      const distance = Math.hypot(dx, dy);
      const elapsed = Math.max(16, now - lastPoint.time);
      const speed = distance / elapsed;

      if (distance > 9 || elapsed > 70) {
        const steps = Math.max(1, Math.min(5, Math.floor(distance / 42)));
        for (let index = 1; index <= steps; index += 1) {
          const t = index / steps;
          addStain(lastPoint.x + dx * t, lastPoint.y + dy * t, speed * 80, 0.86 + Math.min(speed * 10, 0.42));
        }
        lastPoint = { x, y, time: now };
      }
    };

    const down = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = host.getBoundingClientRect();
      addStain(event.clientX - rect.left, event.clientY - rect.top, 70, 1.28);
    };

    const leave = () => {
      pointer.active = false;
      lastPoint = null;
    };

    const drawIrregularBlob = (stain: WaterStain, radius: number, alpha: number, now: number) => {
      const sides = 34;
      ctx.beginPath();
      for (let index = 0; index <= sides; index += 1) {
        const angle = (index / sides) * Math.PI * 2;
        const wobble =
          1 +
          Math.sin(angle * 2.1 + stain.seed) * 0.12 +
          Math.sin(angle * 5.7 + stain.seed * 0.43) * 0.08 +
          Math.sin(angle * 9.0 + now * 0.001 + stain.seed) * 0.025;
        const x = stain.x + Math.cos(angle) * radius * wobble * (1 + stain.speed * 0.006);
        const y = stain.y + Math.sin(angle) * radius * wobble * (0.78 + stain.force * 0.12);
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      const gradient = ctx.createRadialGradient(stain.x, stain.y, radius * 0.05, stain.x, stain.y, radius);
      gradient.addColorStop(0, `rgba(160, 200, 170, ${alpha * 0.2})`);
      gradient.addColorStop(0.42, `rgba(116, 164, 128, ${alpha * 0.18})`);
      gradient.addColorStop(0.72, `rgba(118, 154, 128, ${alpha * 0.14})`);
      gradient.addColorStop(1, `rgba(226, 236, 214, 0)`);
      ctx.fillStyle = gradient;
      ctx.fill();
    };

    const drawStain = (stain: WaterStain, now: number) => {
      const age = now - stain.createdAt;
      const life = 7200;
      const p = clamp(age / life, 0, 1);
      const wet = 1 - smoothRange(p, 0.1, 0.72);
      const dry = 1 - smoothRange(p, 0.68, 1);
      const alpha = (0.56 * wet + 0.18 * dry) * stain.force;
      const radius = stain.radius * (0.78 + p * 0.68);
      if (alpha <= 0.006) return;

      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.filter = `blur(${1.2 + p * 2.2}px)`;
      drawIrregularBlob(stain, radius, alpha, now);
      ctx.filter = 'none';

      ctx.globalAlpha = alpha * (0.28 + wet * 0.36);
      ctx.strokeStyle = 'rgba(184, 212, 184, 0.54)';
      ctx.lineWidth = 0.8 + wet * 2.2;
      drawIrregularBlobPath(ctx, stain, radius * (0.92 + p * 0.1), now);
      ctx.stroke();

      ctx.globalAlpha = alpha * 0.35;
      ctx.globalCompositeOperation = 'screen';
      const lift = ctx.createRadialGradient(stain.x, stain.y, radius * 0.12, stain.x, stain.y, radius * 0.7);
      lift.addColorStop(0, 'rgba(218, 230, 196, 0.22)');
      lift.addColorStop(1, 'rgba(218, 230, 196, 0)');
      ctx.fillStyle = lift;
      ctx.beginPath();
      ctx.ellipse(stain.x, stain.y, radius * 0.42, radius * 0.32, stain.seed, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = alpha * 0.42;
      for (let index = 0; index < 7; index += 1) {
        const angle = stain.seed + index * 1.87;
        const d = radius * (0.18 + ((index * 37) % 61) / 100);
        const dotRadius = radius * (0.018 + (index % 4) * 0.011) * (1 - p * 0.42);
        ctx.beginPath();
        ctx.fillStyle = index % 2 ? 'rgba(122, 166, 126, 0.34)' : 'rgba(190, 214, 172, 0.26)';
        ctx.ellipse(
          stain.x + Math.cos(angle) * d,
          stain.y + Math.sin(angle * 0.83) * d * 0.72,
          dotRadius * 1.2,
          dotRadius,
          angle,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      ctx.restore();
    };

    const drawPointerRing = () => {
      if (!pointer.active) return;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.strokeStyle = 'rgba(248, 248, 238, 0.7)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(248, 248, 238, 0.76)';
      ctx.beginPath();
      ctx.arc(pointer.x + 36, pointer.y - 12, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, width, height);
      for (let index = stains.length - 1; index >= 0; index -= 1) {
        if (now - stains[index].createdAt > 7200) stains.splice(index, 1);
      }
      for (const stain of stains) drawStain(stain, now);
      drawPointerRing();
      rafId = requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener('resize', resize);
    host.addEventListener('pointermove', move, { passive: true });
    host.addEventListener('pointerdown', down);
    host.addEventListener('pointerleave', leave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerdown', down);
      host.removeEventListener('pointerleave', leave);
    };
  }, [hostRef]);

  return <canvas ref={canvasRef} className="water-stain-canvas" data-asset-code="VIS-004" aria-hidden="true" />;
}

function drawIrregularBlobPath(ctx: CanvasRenderingContext2D, stain: WaterStain, radius: number, now: number) {
  const sides = 40;
  ctx.beginPath();
  for (let index = 0; index <= sides; index += 1) {
    const angle = (index / sides) * Math.PI * 2;
    const wobble =
      1 +
      Math.sin(angle * 2.0 + stain.seed) * 0.14 +
      Math.sin(angle * 6.0 + stain.seed * 0.31) * 0.08 +
      Math.sin(angle * 10.0 + now * 0.0012 + stain.seed) * 0.03;
    const x = stain.x + Math.cos(angle) * radius * wobble;
    const y = stain.y + Math.sin(angle) * radius * wobble * (0.78 + stain.force * 0.1);
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function ExperienceCanvas({ progress, view }: { progress: number; view: 'scroll' | 'poem' | 'painting' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  const viewRef = useRef(view);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });
  const brushTargetRef = useRef(new THREE.Vector2(0.5, 0.5));
  const brushCurrentRef = useRef(new THREE.Vector2(0.5, 0.5));
  const brushLastRef = useRef(new THREE.Vector2(0.5, 0.5));
  const brushHasPointerRef = useRef(false);
  const brushDownRef = useRef(false);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setClearColor(0x040302, 1);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050403, 0.045);
    const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 0.25, 7);
    const brushSystem = createBrushSystem();

    const planeUniforms = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMode: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uBrush: { value: brushSystem.texture },
    };

    const watercolor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 12, 160, 100),
      new THREE.ShaderMaterial({
        uniforms: planeUniforms,
        vertexShader: `
          uniform float uTime;
          uniform float uProgress;
          varying vec2 vUv;
          varying float vWave;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
          float noise(vec2 p){
            vec2 i=floor(p); vec2 f=fract(p);
            float a=hash(i), b=hash(i+vec2(1.,0.)), c=hash(i+vec2(0.,1.)), d=hash(i+vec2(1.,1.));
            vec2 u=f*f*(3.-2.*f);
            return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
          }
          void main(){
            vUv = uv;
            vec3 pos = position;
            float n = noise(uv * 8.0 + uTime * 0.045);
            float swell = sin((uv.x + uTime * 0.03) * 10.0) * 0.045;
            pos.z += (n - .5) * .18 + swell * (0.14 + uProgress * 0.22);
            vWave = n;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uProgress;
          uniform float uMode;
          uniform vec2 uResolution;
          uniform sampler2D uBrush;
          varying vec2 vUv;
          varying float vWave;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
          float noise(vec2 p){
            vec2 i=floor(p); vec2 f=fract(p);
            float a=hash(i), b=hash(i+vec2(1.,0.)), c=hash(i+vec2(0.,1.)), d=hash(i+vec2(1.,1.));
            vec2 u=f*f*(3.-2.*f);
            return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
          }
          void main(){
            vec2 uv = vUv;
            vec4 brush = texture2D(uBrush, uv);
            float brushMask = smoothstep(0.02, 0.95, brush.r);
            vec2 brushVelocity = (brush.gb - 0.5) * 2.0;
            uv += brushVelocity * 0.02 * brushMask;
            float grain = noise(uv * 240.0 + uTime);
            float wash = noise(uv * vec2(3.0, 5.5) + vec2(uTime * .025, -uTime * .012));
            float brushWash = noise((uv + brushVelocity * 0.08) * vec2(7.0, 9.0) + uTime * 0.08);
            float bloom = smoothstep(.18, .92, wash + uProgress * .34);
            float wetEdge = smoothstep(.05, .55, brushMask) * (1.0 - smoothstep(.62, .98, brushMask));
            float drying = smoothstep(.22, .9, 1.0 - brushMask + brushWash * .24);
            vec3 ink = vec3(.018, .015, .013);
            vec3 umber = vec3(.36, .28, .20);
            vec3 moss = vec3(.14, .23, .19);
            vec3 paper = vec3(.77, .70, .60);
            vec3 dusk = vec3(.055, .08, .095);
            vec3 wetBlue = vec3(.045, .18, .22);
            vec3 wetGreen = vec3(.10, .28, .25);
            vec3 dryPaper = vec3(.83, .78, .68);
            vec3 color = mix(ink, dusk, smoothstep(.08,.54,uProgress));
            color = mix(color, moss, bloom * .22);
            color = mix(color, umber, smoothstep(.36,.82,uProgress) * wash * .38);
            color = mix(color, paper, smoothstep(.58,.92,uProgress) * smoothstep(.48,.78, uv.y) * .68);
            color = mix(color, wetBlue, brushMask * (0.34 + brushWash * .18));
            color = mix(color, wetGreen, brushMask * .16 * (1.0 - uProgress));
            color = mix(color, dryPaper, wetEdge * .2 * drying);
            color += wetEdge * vec3(.075, .12, .105);
            color -= brushMask * vec3(.018, .03, .026);
            color += (grain - .5) * .075;
            float vignette = smoothstep(.78, .18, distance(uv, vec2(.5)));
            color *= .58 + vignette * .62 + brushMask * .08;
            color = mix(color, vec3(.74,.84,.78), uMode * .18 * bloom);
            gl_FragColor = vec4(color, 1.0);
          }
        `,
      }),
    );
    watercolor.position.z = -1.1;
    scene.add(watercolor);

    const poemCanvas = document.createElement('canvas');
    poemCanvas.width = 1024;
    poemCanvas.height = 1024;
    const context = poemCanvas.getContext('2d')!;
    context.fillStyle = 'rgba(0,0,0,0)';
    context.fillRect(0, 0, poemCanvas.width, poemCanvas.height);
    context.strokeStyle = 'rgba(250,243,226,.36)';
    context.lineWidth = 9;
    context.lineCap = 'round';
    for (let row = 0; row < 12; row += 1) {
      const y = 150 + row * 58;
      const width = 470 + Math.sin(row * 1.7) * 150;
      context.beginPath();
      context.moveTo(130, y);
      context.bezierCurveTo(240, y - 18, 360, y + 20, 130 + width, y + Math.sin(row) * 12);
      context.stroke();
    }

    const poemTexture = new THREE.CanvasTexture(poemCanvas);
    const poemPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 3.8),
      new THREE.MeshBasicMaterial({ map: poemTexture, transparent: true, opacity: 0 }),
    );
    poemPlane.position.set(0.9, -0.05, 1.2);
    poemPlane.rotation.set(-0.12, -0.18, 0.04);
    scene.add(poemPlane);

    const particles = createParticles();
    scene.add(particles.points);

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      planeUniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };

    const pointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointerTargetRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTargetRef.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
      brushTargetRef.current.set(event.clientX / window.innerWidth, 1 - event.clientY / window.innerHeight);
      brushHasPointerRef.current = true;
    };

    const pointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      brushDownRef.current = true;
      brushHasPointerRef.current = true;
    };

    const pointerUp = () => {
      brushDownRef.current = false;
    };

    const pointerLeave = () => {
      pointerTargetRef.current.x = 0;
      pointerTargetRef.current.y = 0;
      brushDownRef.current = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', pointerMove, { passive: true });
    window.addEventListener('pointerdown', pointerDown);
    window.addEventListener('pointerup', pointerUp);
    window.addEventListener('pointerleave', pointerLeave);

    let frame = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const p = progressRef.current;
      const mode = viewRef.current === 'painting' ? 1 : 0;
      const pointer = pointerCurrentRef.current;
      pointer.x += (pointerTargetRef.current.x - pointer.x) * 0.07;
      pointer.y += (pointerTargetRef.current.y - pointer.y) * 0.07;
      brushCurrentRef.current.lerp(brushTargetRef.current, 0.34);
      const brushVelocity = new THREE.Vector2().subVectors(brushCurrentRef.current, brushLastRef.current);
      brushSystem.update(renderer, {
        active: brushHasPointerRef.current,
        down: brushDownRef.current,
        time: elapsed,
        mouse: brushCurrentRef.current,
        lastMouse: brushLastRef.current,
        velocity: brushVelocity,
      });
      brushLastRef.current.copy(brushCurrentRef.current);
      planeUniforms.uBrush.value = brushSystem.texture;
      frame += 1;

      planeUniforms.uTime.value = elapsed;
      planeUniforms.uProgress.value = p;
      planeUniforms.uMode.value = mode;

      camera.position.x = Math.sin(p * Math.PI * 1.35) * 0.85 + pointer.x * 0.38;
      camera.position.y = 0.25 + Math.sin(p * Math.PI * 2.0) * 0.22 - pointer.y * 0.24;
      camera.position.z = 7 - p * 2.65 + (viewRef.current === 'poem' ? -0.55 : 0);
      camera.lookAt(pointer.x * 0.2, -pointer.y * 0.14, 0);

      watercolor.rotation.x = -pointer.y * 0.025;
      watercolor.rotation.y = pointer.x * 0.032;
      watercolor.rotation.z = Math.sin(elapsed * 0.08) * 0.012 + pointer.x * 0.01;
      watercolor.scale.setScalar(1 + p * 0.16 + mode * 0.08);
      poemPlane.material.opacity = smoothRange(p, 0.42, 0.74) * (1 - smoothRange(p, 0.78, 0.94)) * (viewRef.current === 'painting' ? 0.18 : 0.12);
      poemPlane.position.x = 0.9 + pointer.x * 0.12;
      poemPlane.position.y = -0.12 + Math.sin(elapsed * 0.32) * 0.025 - pointer.y * 0.08;
      poemPlane.rotation.y = -0.18 + pointer.x * 0.05;
      poemPlane.rotation.x = -0.12 - pointer.y * 0.04;

      particles.material.opacity = 0.08 + smoothRange(p, 0.28, 0.9) * 0.48 + mode * 0.18;
      particles.points.rotation.y += 0.00055 + pointer.x * 0.00016;
      particles.points.rotation.x = Math.sin(elapsed * 0.12) * 0.06 - pointer.y * 0.05;

      if (frame % 2 === 0) renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', pointerMove);
      window.removeEventListener('pointerdown', pointerDown);
      window.removeEventListener('pointerup', pointerUp);
      window.removeEventListener('pointerleave', pointerLeave);
      renderer.dispose();
      brushSystem.dispose();
      watercolor.geometry.dispose();
      (watercolor.material as THREE.Material).dispose();
      poemPlane.geometry.dispose();
      poemTexture.dispose();
      (poemPlane.material as THREE.Material).dispose();
      particles.geometry.dispose();
      particles.material.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="experience-canvas" data-asset-code="VIS-001 VIS-002 VIS-003 VIS-004" />;
}

function createParticles() {
  const count = 850;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const i = index * 3;
    const radius = 2.2 + Math.random() * 6.4;
    const angle = Math.random() * Math.PI * 2;
    positions[i] = Math.cos(angle) * radius;
    positions[i + 1] = (Math.random() - 0.5) * 5.8;
    positions[i + 2] = Math.sin(angle) * radius - 1.5;
    colors[i] = 0.55 + Math.random() * 0.35;
    colors[i + 1] = 0.38 + Math.random() * 0.22;
    colors[i + 2] = 0.18 + Math.random() * 0.14;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.024,
    vertexColors: true,
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return { points: new THREE.Points(geometry, material), geometry, material };
}

type BrushUpdate = {
  active: boolean;
  down: boolean;
  time: number;
  mouse: THREE.Vector2;
  lastMouse: THREE.Vector2;
  velocity: THREE.Vector2;
};

function createBrushSystem() {
  const size = 512;
  const options: THREE.RenderTargetOptions = {
    depthBuffer: false,
    stencilBuffer: false,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
  };
  const targets = [
    new THREE.WebGLRenderTarget(size, size, options),
    new THREE.WebGLRenderTarget(size, size, options),
  ];
  targets.forEach((target) => {
    target.texture.name = '鼠标水彩画笔场';
    target.texture.generateMipmaps = false;
  });

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uPrev: { value: targets[0].texture },
      uMouse: { value: new THREE.Vector2(-10, -10) },
      uLastMouse: { value: new THREE.Vector2(-10, -10) },
      uVelocity: { value: new THREE.Vector2(0, 0) },
      uTexel: { value: new THREE.Vector2(1 / size, 1 / size) },
      uRadius: { value: 0.12 },
      uIntensity: { value: 0 },
      uDown: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uPrev;
      uniform vec2 uMouse;
      uniform vec2 uLastMouse;
      uniform vec2 uVelocity;
      uniform vec2 uTexel;
      uniform float uRadius;
      uniform float uIntensity;
      uniform float uDown;
      uniform float uTime;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float lineDistance(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a;
        vec2 ba = b - a;
        float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
        return length(pa - ba * h);
      }

      void main() {
        vec4 prev = texture2D(uPrev, vUv);
        vec4 blur = prev * 0.34;
        blur += texture2D(uPrev, vUv + vec2(uTexel.x, 0.0)) * 0.13;
        blur += texture2D(uPrev, vUv - vec2(uTexel.x, 0.0)) * 0.13;
        blur += texture2D(uPrev, vUv + vec2(0.0, uTexel.y)) * 0.13;
        blur += texture2D(uPrev, vUv - vec2(0.0, uTexel.y)) * 0.13;
        blur += texture2D(uPrev, vUv + uTexel) * 0.07;
        blur += texture2D(uPrev, vUv - uTexel) * 0.07;

        float speed = length(uVelocity);
        float radius = uRadius * mix(0.9, 1.7, smoothstep(0.0, 0.035, speed)) * mix(1.0, 1.34, uDown);
        float d = lineDistance(vUv, uLastMouse, uMouse);
        float stroke = smoothstep(radius, 0.0, d) * uIntensity;
        float paperNoise = hash(floor((vUv + uTime * 0.002) * 180.0));
        stroke *= mix(0.72, 1.2, paperNoise);

        vec2 storedVelocity = uVelocity * 20.0;
        vec3 next = blur.rgb;
        next.r = max(max(next.r * 0.935 - 0.0025, 0.0), stroke);
        next.g = mix(next.g * 0.965, clamp(storedVelocity.x * 0.5 + 0.5, 0.0, 1.0), stroke * 0.55);
        next.b = mix(next.b * 0.965, clamp(storedVelocity.y * 0.5 + 0.5, 0.0, 1.0), stroke * 0.55);
        gl_FragColor = vec4(next, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  scene.add(mesh);

  let readIndex = 0;
  let writeIndex = 1;

  return {
    get texture() {
      return targets[readIndex].texture;
    },
    update(renderer: THREE.WebGLRenderer, state: BrushUpdate) {
      material.uniforms.uPrev.value = targets[readIndex].texture;
      material.uniforms.uMouse.value.copy(state.active ? state.mouse : new THREE.Vector2(-10, -10));
      material.uniforms.uLastMouse.value.copy(state.active ? state.lastMouse : new THREE.Vector2(-10, -10));
      material.uniforms.uVelocity.value.copy(state.velocity);
      material.uniforms.uRadius.value = state.down ? 0.13 : 0.088;
      material.uniforms.uIntensity.value = state.active ? (state.down ? 0.86 : 0.58) : 0;
      material.uniforms.uDown.value = state.down ? 1 : 0;
      material.uniforms.uTime.value = state.time;

      renderer.setRenderTarget(targets[writeIndex]);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);

      const nextRead = writeIndex;
      writeIndex = readIndex;
      readIndex = nextRead;
    },
    dispose() {
      targets.forEach((target) => target.dispose());
      mesh.geometry.dispose();
      material.dispose();
    },
  };
}

function smoothRange(value: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}
