import type { Metadata } from 'next';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';

export const metadata: Metadata = {
  title: 'Maitreyee Kulkarni — Building Intelligence. Exploring Possibilities.',
  description: 'Maitreyee Anil Kulkarni — Artificial Intelligence & Data Science undergraduate exploring machine learning, LLM systems, research and meaningful technology.' ,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SmoothScroll />{children}</body></html>;
}
