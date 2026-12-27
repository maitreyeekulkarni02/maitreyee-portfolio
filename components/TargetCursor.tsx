'use client';
import { useEffect, useRef } from 'react';

/** Lightweight React Bits-inspired target reticle: snaps to links, buttons and .cursor-target nodes. */
export default function TargetCursor() {
  const root = useRef<HTMLDivElement>(null);
  const corners = useRef<(HTMLSpanElement | null)[]>([]);
  const dot = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!fine.matches) return;
    const node = root.current;
    if (!node) return;
    const style = document.createElement('style');
    style.textContent = 'html.target-cursor-active, html.target-cursor-active * { cursor: none !important; }';
    document.head.appendChild(style);
    const p = { x: 0, y: 0, inside: false, down: false };
    let target: HTMLElement | null = null;
    let raf = 0;
    let x = 0, y = 0, w = 18, h = 18, angle = 0, last = 0;
    const find = (e: Event) => {
      const el = e.target as HTMLElement | null;
      return el?.closest('a,button,[role="button"],.cursor-target,[data-cursor-target]') as HTMLElement | null;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      p.x = e.clientX; p.y = e.clientY; p.inside = true; target = find(e);
      document.documentElement.classList.add('target-cursor-active');
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const down = () => { p.down = true; if (!raf) raf = requestAnimationFrame(frame); };
    const up = () => { p.down = false; if (!raf) raf = requestAnimationFrame(frame); };
    const leave = () => { p.inside = false; p.down = false; target = null; document.documentElement.classList.remove('target-cursor-active'); if (!raf) raf = requestAnimationFrame(frame); };
    function frame(now: number) {
      raf = 0;
      const dt = last ? Math.min(.05, (now-last)/1000) : 1/60; last = now;
      const rect = target?.isConnected ? target.getBoundingClientRect() : null;
      const tx = rect ? rect.left + rect.width/2 : p.x;
      const ty = rect ? rect.top + rect.height/2 : p.y;
      const tw = rect ? rect.width/2 + 7 : 18;
      const th = rect ? rect.height/2 + 7 : 18;
      const ease = 1 - Math.exp(-dt * (rect ? 22 : 28));
      x += (tx-x)*ease; y += (ty-y)*ease; w += (tw-w)*ease; h += (th-h)*ease;
      if (!rect) angle += dt * Math.PI;
      else angle += (0-angle)*ease;
      const squeeze = p.down ? .88 : 1;
      corners.current.forEach((c,i) => { if (!c) return; const signs = [[-1,-1],[1,-1],[1,1],[-1,1]][i]; c.style.transform = `translate3d(${x+signs[0]*w}px,${y+signs[1]*h}px,0) rotate(${i*90+angle*180/Math.PI}deg) scale(${squeeze})`; });
      if (dot.current) dot.current.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-50%) scale(${p.down ? .7 : 1})`;
      if (label.current) { const text = target?.getAttribute('data-cursor-label') || (rect ? 'EXPLORE' : ''); label.current.textContent = text; label.current.style.transform = `translate3d(${x-w}px,${y-h-12}px,0) translateY(-100%)`; label.current.style.opacity = text ? '1' : '0'; }
      if (node) node.style.opacity = p.inside ? '1' : '0';      const moving = Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(tw-w)+Math.abs(th-h) > .15;
      if (p.inside && (moving || !rect)) raf = requestAnimationFrame(frame); else last = 0;
    }
    window.addEventListener('pointermove',move,{passive:true}); window.addEventListener('pointerdown',down,{passive:true}); window.addEventListener('pointerup',up,{passive:true});
    document.documentElement.addEventListener('pointerleave',leave); window.addEventListener('blur',leave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove',move); window.removeEventListener('pointerdown',down); window.removeEventListener('pointerup',up); document.documentElement.removeEventListener('pointerleave',leave); window.removeEventListener('blur',leave); document.documentElement.classList.remove('target-cursor-active'); style.remove(); };
  }, []);
  // Render the fixed overlay in the React tree so server and first client markup match.
  // The effect attaches pointer listeners only after hydration.
  return <div ref={root} className="target-cursor" aria-hidden="true">{[0,1,2,3].map(i=><span className="target-cursor__corner" key={i} ref={el=>{corners.current[i]=el;}}/>)}<span ref={dot} className="target-cursor__dot"/><span ref={label} className="target-cursor__label"/></div>;
}
