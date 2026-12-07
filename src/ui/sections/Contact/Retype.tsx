'use client';

import { useEffect, useState } from 'react';

// Skriver om texten bokstav för bokstav när `text` ändras:
// raderar det som inte stämmer, skriver sen fram det nya.
export default function Retype({ text }: { text: string }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (shown === text) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const typing = text.startsWith(shown);

    const id = setTimeout(
      () => {
        if (reduced) setShown(text);
        else if (typing) setShown(text.slice(0, shown.length + 1));
        else setShown(shown.slice(0, -1));
      },
      typing ? 50 : 25,
    );

    return () => clearTimeout(id);
  }, [shown, text]);

  // Ett osynligt mellanslag när texten är tom, så raden aldrig krymper till noll
  return <>{shown || '\u00a0'}</>;
}
