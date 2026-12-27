'use client';

import { useEffect, useMemo, useState } from 'react';

type TextTypeProps = { text: string[] | string; typingSpeed?: number; deletingSpeed?: number; pauseDuration?: number; className?: string; cursorColor?: string };

export default function TextType({ text, typingSpeed = 54, deletingSpeed = 28, pauseDuration = 1500, className = '', cursorColor = '#8ce9ff' }: TextTypeProps) {
  const phraseKey = Array.isArray(text) ? text.join('\u0000') : text;
  const phrases = useMemo(() => phraseKey.split('\u0000'), [phraseKey]);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update(); media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (reduced) return;
    const phrase = phrases[phraseIndex % phrases.length] ?? '';
    let delay = deleting ? deletingSpeed : typingSpeed;
    if (!deleting && count === phrase.length) delay = pauseDuration;
    if (deleting && count === 0) delay = 220;
    const timer = window.setTimeout(() => {
      if (!deleting && count < phrase.length) setCount((n) => n + 1);
      else if (!deleting) setDeleting(true);
      else if (count > 0) setCount((n) => n - 1);
      else { setDeleting(false); setPhraseIndex((n) => (n + 1) % phrases.length); }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [count, deleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration, reduced]);
  const current = phrases[phraseIndex % phrases.length] ?? '';
  return <span className={`text-type ${className}`} aria-label={current}><span aria-hidden="true">{reduced ? phrases[0] : current.slice(0, count)}</span><i className="text-type__caret" style={{ color: cursorColor }} aria-hidden="true">|</i></span>;
}
