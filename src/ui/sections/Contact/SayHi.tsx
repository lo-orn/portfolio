'use client';

import { useState } from 'react';
import Retype from './Retype';
import styles from './Contact.module.css';

const email = 'lovisaornestal@gmail.com';

// Varje läge = [vänster om linjen, höger om linjen]
const labels = {
  idle: ['Say', 'hi'],
  hover: ['Copy', 'email'],
  copied: ['Email', 'copied!'],
};

type Mode = keyof typeof labels;

export default function SayHi() {
  const [mode, setMode] = useState<Mode>('idle');
  const [left, right] = labels[mode];

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(email);
      setMode('copied');
    } catch {
      // Om kopieringen nekas: öppna mailprogrammet istället
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        className={`split ${styles.say}`}
        type="button"
        aria-label={`Copy email address ${email}`}
        onMouseEnter={() => setMode('hover')}
        onFocus={() => setMode('hover')}
        onMouseLeave={() => setMode('idle')}
        onBlur={() => setMode('idle')}
        onClick={handleClick}
      >
        <span>
          <Retype text={left} />
        </span>
        <span>
          <Retype text={right} />
        </span>
      </button>

      {/* Läses upp av skärmläsare när kopieringen lyckas */}
      <p className="sr-only" aria-live="polite">
        {mode === 'copied' ? 'Email copied' : ''}
      </p>
    </>
  );
}
