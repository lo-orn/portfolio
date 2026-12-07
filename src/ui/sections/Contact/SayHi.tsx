'use client';

import { useState } from 'react';
import Retype from './Retype';
import styles from './Contact.module.css';

const email = 'lovisaornestal@gmail.com';

export default function SayHi() {
  const [label, setLabel] = useState('hi');

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel('copied!');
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
        onMouseEnter={() => setLabel('copy email')}
        onFocus={() => setLabel('copy email')}
        onMouseLeave={() => setLabel('hi')}
        onBlur={() => setLabel('hi')}
        onClick={handleClick}
      >
        <span>Say</span>
        <span>
          <Retype text={label} />
        </span>
      </button>

      {/* Läses upp av skärmläsare när kopieringen lyckas */}
      <p className="sr-only" aria-live="polite">
        {label === 'copied!' ? 'Email copied' : ''}
      </p>
    </>
  );
}
