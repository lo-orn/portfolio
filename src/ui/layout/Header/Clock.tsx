'use client';

import { useEffect, useState } from 'react';

const format = () =>
  new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Stockholm',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());

export default function Clock() {
  // Tom från början: sidan byggs i förväg på servern, och då skulle
  // byggtiden synas. Riktiga tiden räknas ut först i webbläsaren.
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    const tick = () => setTime(format());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return <time>{time}</time>;
}
