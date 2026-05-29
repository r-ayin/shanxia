import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function CustomCursor() {
  const hoveredRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return;

    const resetMagnetic = (target: HTMLElement | null) => {
      if (!target?.classList.contains('magnetic')) return;
      gsap.to(target, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.62,
        ease: 'elastic.out(1, 0.42)',
        overwrite: true,
      });
    };

    const getInteractiveTarget = (target: EventTarget | null) => {
      return target instanceof Element ? target.closest<HTMLElement>('.magnetic, [data-cursor]') : null;
    };

    const move = (event: PointerEvent) => {
      const target = hoveredRef.current;
      if (!target?.classList.contains('magnetic')) return;

      const rect = target.getBoundingClientRect();
      const strength = Number(target.dataset.magneticStrength || 0.18);
      const x = (event.clientX - rect.left - rect.width / 2) * strength;
      const y = (event.clientY - rect.top - rect.height / 2) * strength;
      gsap.to(target, {
        x,
        y,
        scale: 1.025,
        duration: 0.36,
        ease: 'power3.out',
        overwrite: true,
      });
    };

    const enter = (event: PointerEvent) => {
      const target = getInteractiveTarget(event.target);
      if (!target || target === hoveredRef.current) return;
      resetMagnetic(hoveredRef.current);
      hoveredRef.current = target;
    };

    const leave = (event: PointerEvent) => {
      const current = hoveredRef.current;
      const related = event.relatedTarget;
      if (current && related instanceof Node && current.contains(related)) return;
      resetMagnetic(current);
      hoveredRef.current = null;
    };

    const blur = () => {
      resetMagnetic(hoveredRef.current);
      hoveredRef.current = null;
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', enter);
    document.addEventListener('pointerout', leave);
    window.addEventListener('blur', blur);

    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', enter);
      document.removeEventListener('pointerout', leave);
      window.removeEventListener('blur', blur);
      resetMagnetic(hoveredRef.current);
    };
  }, []);

  return null;
}
