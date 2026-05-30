import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { experienceCopy, openingHeroTitle, openingPoems, siteText } from '../content';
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
  const soundEngineRef = useRef<ReturnType<typeof createAmbientEngine> | null>(null);

  useEffect(() => {
    const engine = createAmbientEngine();
    soundEngineRef.current = engine;
    return () => {
      engine.destroy();
      soundEngineRef.current = null;
    };
  }, []);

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
      soundEngineRef.current?.setScene(next);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (soundEnabled) {
      soundEngineRef.current?.start();
    } else {
      soundEngineRef.current?.stop();
    }
  }, [soundEnabled]);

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

        <button className={progress > 0.45 ? 'scroll-cue magnetic is-hidden' : 'scroll-cue magnetic'} type="button" onClick={() => setView('painting')} aria-label={siteText.openPainting}>
          <span>{siteText.openPainting}</span>
        </button>

        <button
          className="sound-toggle magnetic"
          type="button"
          onClick={() => onSoundChange(!soundEnabled)}
          aria-label={soundEnabled ? siteText.soundOn : siteText.soundOff}
          data-asset-code="MEDIA-001 MEDIA-002 MEDIA-003"
        >
          {soundEnabled ? <SoundOnIcon /> : <SoundOffIcon />}
        </button>
      </div>
    </section>
  );
}

function SoundOnIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" />
    </svg>
  );
}

function SoundOffIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function OpeningTitle({ text }: { text: string }) {
  const glyphs = Array.from(text);

  return (
    <div className="opening-title" data-asset-code="EXP-001" aria-label={text}>
      <h1 aria-hidden="true">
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

function smoothRange(value: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}
