import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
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

function ExperienceCanvas({ progress, view }: { progress: number; view: 'scroll' | 'poem' | 'painting' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  const viewRef = useRef(view);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });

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

    const planeUniforms = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMode: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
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
            float grain = noise(uv * 240.0 + uTime);
            float wash = noise(uv * vec2(3.0, 5.5) + vec2(uTime * .025, -uTime * .012));
            float bloom = smoothstep(.18, .92, wash + uProgress * .34);
            vec3 ink = vec3(.018, .015, .013);
            vec3 umber = vec3(.36, .28, .20);
            vec3 moss = vec3(.14, .23, .19);
            vec3 paper = vec3(.77, .70, .60);
            vec3 dusk = vec3(.055, .08, .095);
            vec3 color = mix(ink, dusk, smoothstep(.08,.54,uProgress));
            color = mix(color, moss, bloom * .22);
            color = mix(color, umber, smoothstep(.36,.82,uProgress) * wash * .38);
            color = mix(color, paper, smoothstep(.58,.92,uProgress) * smoothstep(.48,.78, uv.y) * .68);
            color += (grain - .5) * .075;
            float vignette = smoothstep(.78, .18, distance(uv, vec2(.5)));
            color *= .58 + vignette * .62;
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
    };

    const pointerLeave = () => {
      pointerTargetRef.current.x = 0;
      pointerTargetRef.current.y = 0;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', pointerMove, { passive: true });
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
      window.removeEventListener('pointerleave', pointerLeave);
      renderer.dispose();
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

function smoothRange(value: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}
