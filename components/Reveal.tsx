import React from 'react';
import { useInView } from '../hooks/useInView';
import { motionAllowed } from '../utils/motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

// İçerik ekrana girince aşağıdan yukarı belirir. Azaltılmış harekette hemen görünür.
const Reveal: React.FC<RevealProps> = ({ children, className = '', delayMs = 0 }) => {
  const [ref, inView] = useInView<HTMLDivElement>(0.15, motionAllowed());
  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${className}`}
      style={{ transitionDelay: inView ? `${delayMs}ms` : '0ms' }}
    >
      {children}
    </div>
  );
};

export default Reveal;
