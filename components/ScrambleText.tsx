import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motionAllowed } from '../utils/motion';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

const CHARS = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
const STEP_MS = 35;

// Harfler önce karışır, sonra soldan sağa doğru yerine oturur.
// İlk açılışta ve fare üstüne gelince çalışır. Ekran okuyucu gerçek metni okur.
const ScrambleText: React.FC<ScrambleTextProps> = ({ text, className = '' }) => {
  const [shown, setShown] = useState(text);
  const timer = useRef<number | undefined>(undefined);

  const run = useCallback(() => {
    if (!motionAllowed() || timer.current !== undefined) return;
    let settled = 0;
    timer.current = window.setInterval(() => {
      settled += 0.5;
      if (settled >= text.length) {
        window.clearInterval(timer.current);
        timer.current = undefined;
        setShown(text);
        return;
      }
      setShown(
        text
          .split('')
          .map((c, i) => {
            if (c === ' ' || i < settled) return c;
            const r = CHARS[Math.floor(Math.random() * CHARS.length)];
            return c === c.toLocaleUpperCase('tr') ? r : r.toLocaleLowerCase('tr');
          })
          .join(''),
      );
    }, STEP_MS);
  }, [text]);

  useEffect(() => {
    run();
    return () => {
      window.clearInterval(timer.current);
      timer.current = undefined;
    };
  }, [run]);

  return (
    <span className={className} onMouseEnter={run}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
};

export default ScrambleText;
