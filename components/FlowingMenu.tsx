'use client';

import { ArrowUpRight, X } from 'lucide-react';
import type { CSSProperties } from 'react';

const links = [
  ['00', 'Home', '#top'], ['01', 'About', '#about'], ['02', 'Projects', '#journey'],
  ['03', 'Research & experience', '#research'], ['04', 'Awards & recognition', '#awards'],
  ['05', 'Leadership', '#leadership'], ['06', 'Education', '#education'],
  ['07', 'Interests & skills', '#skills'], ['08', 'Certifications', '#certifications'], ['09', 'Contact', '#contact'],
];

export default function FlowingMenu({ onClose }: { onClose: () => void }) {
  return <div className="flowing-menu" role="dialog" aria-modal="true" aria-label="Portfolio navigation">
    <div className="flowing-menu__top"><span>MK / NAVIGATION SYSTEM</span><button type="button" onClick={onClose} aria-label="Close navigation"><X size={20}/></button></div>
    <nav>{links.map(([number, label, href], index) => <a href={href} key={href} onClick={onClose} style={{ '--menu-index': index } as CSSProperties}><small>{number}</small><span>{label}</span><ArrowUpRight size={19}/></a>)}</nav>
    <div className="flowing-menu__foot"><span>AI / RESEARCH / ENGINEERING</span><span>MAITREYEE KULKARNI · 2026</span></div>
  </div>;
}
