import React from 'react';
import { useInView } from '../hooks/useInView';
import { motionAllowed } from '../utils/motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Sabit gecikme (ms) */
  delayMs?: number;
  /** Kardeş sırası: gecikme = delayMs + index * stepMs (en çok 8 adım) */
  index?: number;
  stepMs?: number;
  /** Kap etiketi (varsayılan div) */
  as?: 'div' | 'li' | 'section' | 'article' | 'header';
}

// İçerik ekrana girince bir kez 14px aşağıdan belirir. Azaltılmış harekette hemen görünür.
const Reveal: React.FC<RevealProps> = ({ children, className = '', delayMs = 0, index = 0, stepMs = 45, as = 'div' }) => {
  const [ref, inView] = useInView<HTMLElement>(0.12, motionAllowed());
  const Tag = as as React.ElementType;
  const delay = delayMs + Math.min(index, 8) * stepMs;
  return (
    <Tag
      ref={ref}
      className={`transition-[opacity,transform] duration-600 ease-out ${inView ? 'translate-y-0 opacity-100' : 'translate-y-3.5 opacity-0'} ${className}`}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
