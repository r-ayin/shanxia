import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { siteText } from '../content';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef<HTMLElement | null>(null);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const [label, setLabel] = useState(siteText.seePoems);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot || matchMedia('(pointer: coarse)').matches) return;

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
      lastPointerRef.current = { x: event.clientX, y: event.clientY };
      setVisible(true);
      gsap.to(cursor, { x: event.clientX, y: event.clientY, duration: 0.5, ease: 'power3.out' });
      gsap.to(dot, { x: event.clientX, y: event.clientY, duration: 0.14, ease: 'power2.out' });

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
      const targetText = target.dataset.cursor || target.getAttribute('aria-label') || target.textContent?.trim() || '查看';
      setLabel(targetText.replace(/\s+/g, ' ').slice(0, 42));
      setActive(true);
    };

    const leave = (event: PointerEvent) => {
      const current = hoveredRef.current;
      const related = event.relatedTarget;
      if (current && related instanceof Node && current.contains(related)) return;
      resetMagnetic(current);
      hoveredRef.current = null;
      setActive(false);
    };

    const blur = () => {
      resetMagnetic(hoveredRef.current);
      hoveredRef.current = null;
      setActive(false);
      setVisible(false);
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

  return (
    <>
      <div ref={cursorRef} className={`custom-cursor${active ? ' active' : ''}${visible ? ' visible' : ''}`} aria-hidden="true">
        <span>{label}</span>
      </div>
      <div ref={dotRef} className={visible ? 'custom-cursor-dot visible' : 'custom-cursor-dot'} aria-hidden="true" />
    </>
  );
}
