'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';

type FolderFloatProps = {
  items: string[];
  label: string;
  sublabel?: string;
  trigger?: 'hover' | 'click';
  closeOnSelect?: boolean;
  physics?: boolean;
  drift?: number;
  onSelect?: (value: string, index: number) => void;
  folderColor?: string;
  frontColor?: string;
  paperColor?: string;
  itemColor?: string;
  itemTextColor?: string;
  labelColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  spread?: number;
  lift?: number;
  tilt?: number;
  flapAngle?: number;
  restAngle?: number;
  openDuration?: number;
  stagger?: number;
  bounce?: number;
};

export default function FolderFloat({
  items, label, sublabel, trigger = 'hover', closeOnSelect = true, physics = true,
  drift = .5, onSelect, folderColor = '#303034', frontColor = '#414145',
  paperColor = '#f5f5f5', itemColor = '#f5f5f5', itemTextColor = '#18181b',
  labelColor = '#f5f5f5', width = 200, height = 148, radius = 14,
  spread = 180, lift = 26, tilt = 8, flapAngle = 34, restAngle = 16,
  openDuration = 520, stagger = 45, bounce = .3,
}: FolderFloatProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const activate = () => setOpen((value) => !value);
  const choose = (value: string, index: number) => {
    setSelected(index);
    onSelect?.(value, index);
    if (closeOnSelect) setOpen(false);
  };
  const paperItems = items.slice(0, 5);
  const folderStyle = {
    '--folder-color': folderColor, '--folder-front': frontColor, '--paper-color': paperColor,
    '--item-color': itemColor, '--item-text': itemTextColor, '--label-color': labelColor,
    '--folder-width': `${width}px`, '--folder-height': `${height}px`, '--folder-radius': `${radius}px`,
    '--folder-spread': `${spread}px`, '--folder-lift': `${lift}px`, '--folder-tilt': `${tilt}deg`,
    '--folder-flap': `${flapAngle}deg`, '--folder-rest': `${restAngle}deg`,
    '--folder-duration': `${openDuration}ms`, '--folder-stagger': `${stagger}ms`,
    '--folder-bounce': bounce, '--folder-drift': drift,
  } as CSSProperties;

  return <div className={`folder-float ${open ? 'is-open' : ''} ${physics ? 'has-physics' : ''}`} style={folderStyle}
    onMouseEnter={trigger === 'hover' ? () => setOpen(true) : undefined}
    onMouseLeave={trigger === 'hover' ? () => setOpen(false) : undefined}>
    <button className="folder-float__button" type="button" aria-expanded={open} aria-label={`${label}: ${open ? "close" : "open"} technology folder`} onClick={() => setOpen((value) => !value)}>
      <span className="folder-float__back"/><span className="folder-float__tab"/>
      <span className="folder-float__papers">{paperItems.map((item, index) => <span className="folder-float__paper" key={`${item}-${index}`} style={{ '--item-index': index, '--paper-x': `${(index - (paperItems.length - 1) / 2) * (spread / Math.max(paperItems.length, 1))}px`, '--paper-y': `${-(lift + index * 4)}px`, '--paper-z': `${index * 8}px`, '--paper-rotation': `${(index - (paperItems.length - 1) / 2) * tilt}deg`, '--item-delay': `${index * stagger}ms` } as CSSProperties}>{item}</span>)}</span>
      <span className="folder-float__front"/>
    </button>
    <div className="folder-float__caption"><strong>{label}</strong><span>{sublabel ?? `${items.length} technologies`}</span></div>
    <div className="folder-float__choices" aria-label={`${label} technologies`}>{items.map((item, index) => <button key={`${item}-${index}`} type="button" className={selected === index ? 'selected' : ''} onClick={() => choose(item, index)}>{item}<span>↗</span></button>)}</div>
  </div>;
}
