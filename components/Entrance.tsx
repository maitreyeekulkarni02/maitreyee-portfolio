'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';

export function Entrance() {
  const [entered, setEntered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.from('.intro-kicker', { y: 18, opacity: 0, duration: .8, delay: .2, ease: 'power3.out' });
      gsap.from('.intro-title span', { yPercent: 110, rotate: 3, opacity: 0, stagger: .12, duration: 1.05, delay: .3, ease: 'power4.out' });
      gsap.from('.intro-foot', { opacity: 0, y: 12, duration: .7, delay: 1 });
      gsap.to('.intro-ring', { rotate: 360, duration: 34, repeat: -1, ease: 'none' });
    }, ref);
    return () => ctx.revert();
  }, []);
  const enter = () => {
    if (entered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setEntered(true); return; }
    gsap.timeline({ onComplete: () => setEntered(true) }).to('.intro-copy', { y: -28, opacity: 0, duration: .42, ease: 'power2.in' }).to('.intro-wipe', { scaleY: 1, transformOrigin: 'bottom', duration: .72, ease: 'power4.inOut' }, '-=.08').set('.intro-screen', { display: 'none' });
  };
  if (entered) return null;
  return <div ref={ref} className="intro-screen"><div className="intro-grain"/><div className="intro-ring"><span className="intro-orbit-dot"/></div><div className="intro-copy"><div className="intro-kicker"><span className="live-dot"/> PERSONAL SYSTEM / PORTFOLIO <span className="intro-index">INDIA · 2026</span></div><div className="intro-title"><span>Building</span><span>intelligence<span className="title-period">.</span></span></div><p className="intro-description">AI, research and ideas in motion.<br/>Explore the work behind the curiosity.</p><button className="enter-button" onClick={enter} data-cursor-label="ENTER EXPERIENCE">ENTER THE EXPERIENCE <ArrowUpRight size={17}/></button><p className="intro-sound-note">SOUND IS OFF BY DEFAULT · ENABLE INSIDE</p></div><div className="intro-foot"><span>MAITREYEE ANIL KULKARNI</span><span>AI / RESEARCH / BUILDING</span><span>© MMXXVI</span></div><div className="intro-wipe"/></div>;
}
