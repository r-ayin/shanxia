import { useEffect } from 'react';

type CursorFluidApi = {
  init: (opts?: Record<string, unknown>) => CursorFluidApi;
  onReady: (callback: () => void) => CursorFluidApi;
  setCursorColor?: (color: string) => CursorFluidApi;
  setFluidRange?: (scale: number) => CursorFluidApi;
  setFluidSize?: (scale: number) => CursorFluidApi;
};

declare global {
  interface Window {
    CursorFluid?: CursorFluidApi;
  }
}

const SCRIPT_SRC = '/cursor-fluid/cursor-fluid.js';

export function CursorFluidSource() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let cancelled = false;
    let cleanupLoad: (() => void) | undefined;

    const applyTuning = () => {
      if (cancelled) return;

      const root = document.getElementById('cf-root');
      const canvas = root?.querySelector<HTMLCanvasElement>('.xp-canvas');
      const hoverText = root?.querySelector<HTMLElement>('.hover-text span');

      root?.setAttribute('aria-hidden', 'true');
      root?.setAttribute('data-asset-code', 'VIS-004');
      canvas?.setAttribute('data-asset-code', 'VIS-004');
      if (hoverText) hoverText.textContent = '\u67e5\u770b\u6587\u5b57';
      window.CursorFluid?.setCursorColor?.('rgba(72, 68, 60, 0.94)');
      window.CursorFluid?.setFluidSize?.(1.05);
      window.CursorFluid?.setFluidRange?.(1.28);
      document.documentElement.classList.add('cursor-fluid-source-active');
    };

    const start = () => {
      if (cancelled || !window.CursorFluid) return;

      if (!document.getElementById('cf-root')) {
        window.CursorFluid.init({
          watercolor: true,
          cursor: true,
          fluid: true,
          leaves: true,
          hoverSelector: '.magnetic, [data-cursor], [data-hover]',
        });
      }

      window.CursorFluid.onReady(applyTuning);
      applyTuning();
    };

    if (window.CursorFluid) {
      start();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>('script[data-cursor-fluid-source]');
      if (existingScript) {
        existingScript.addEventListener('load', start, { once: true });
        cleanupLoad = () => existingScript.removeEventListener('load', start);
      } else {
        const script = document.createElement('script');
        script.src = SCRIPT_SRC;
        script.async = true;
        script.dataset.cursorFluidSource = 'true';
        script.addEventListener('load', start, { once: true });
        script.addEventListener('error', () => {
          console.error('[CursorFluid] Failed to load source script:', SCRIPT_SRC);
          document.body.style.cursor = '';
          document.querySelectorAll<HTMLElement>('.magnetic, .text-button, .icon-button, .faq-trigger, .outline-button, .scroll-cue').forEach((el) => {
            el.style.cursor = '';
          });
        });
        document.body.appendChild(script);
        cleanupLoad = () => script.removeEventListener('load', start);
      }
    }

    return () => {
      cancelled = true;
      cleanupLoad?.();
    };
  }, []);

  return null;
}
