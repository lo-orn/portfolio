'use client';

import { useEffect, useState } from 'react';
import styles from './TypeLine.module.css';

export interface TypeLineProps {
  texts: string[];
}

export default function TypeLine({ texts }: TypeLineProps) {
  const [letterNumber, setLetterNumber] = useState(0);
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const text = texts[index];
  const done = letterNumber >= text.length;
  const isLast = index === texts.length - 1;

  useEffect(() => {
    // 1. Sista texten klar → stopp
    if (done && isLast) return;

    // 2. Reduced motion → hoppa direkt till sista texten
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const id = setTimeout(() => {
        setIndex(texts.length - 1);
        setLetterNumber(texts[texts.length - 1].length);
      }, 0);
      return () => clearTimeout(id);
    }

    // 3. Texten klar, fler finns → vänta, börja radera
    if (done && !deleting) {
      const id = setTimeout(() => setDeleting(true), 1000);
      return () => clearTimeout(id);
    }

    // 4. Radera → när tomt, byt till nästa text
    if (deleting) {
      const id = setTimeout(() => {
        if (letterNumber > 0) {
          setLetterNumber(letterNumber - 1);
        } else {
          setIndex(index + 1);
          setDeleting(false);
        }
      }, 30);
      return () => clearTimeout(id);
    }

    // 5. Skriv nästa bokstav
    const id = setTimeout(() => setLetterNumber(letterNumber + 1), 60);
    return () => clearTimeout(id);
  }, [letterNumber, index, deleting, done, isLast, texts]);

  return (
    <>
      {/* Osynlig hel text håller platsen, så orden inte hoppar medan de skrivs */}
      <span className={styles.stack} aria-hidden="true">
        <span className={styles.ghost}>{text}_</span>
        <span>
          {text.slice(0, letterNumber)}
          <span className={done && isLast ? styles.blink : undefined}>_</span>
        </span>
      </span>
      <span className="sr-only">{texts[texts.length - 1]}</span>
    </>
  );
}
