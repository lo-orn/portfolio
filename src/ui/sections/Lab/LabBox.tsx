'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import styles from './Lab.module.css';

type LabEffect = {
  name: string;
  description: string;
  touchDescription?: string;
  mouseOnly?: boolean;
  Effect: React.ComponentType;
};

const allEffects: LabEffect[] = [
  {
    name: 'Image trail',
    description: 'Selected work, following your cursor.',
    touchDescription: 'Selected work, following your finger.',
    Effect: dynamic(() => import('./effects/ImageTrail')),
  },
  {
    name: 'Kinetic type',
    description: 'Letters that move out of your way.',
    Effect: dynamic(() => import('./effects/KineticType')),
  },
  {
    name: 'Liquid glass',
    description: 'A lens that bends what is behind it.',
    Effect: dynamic(() => import('./effects/LiquidGlass')),
  },
  {
    name: 'Text scramble',
    description: 'Hover to decode a new line.',
    touchDescription: 'Tap to decode a new line.',
    Effect: dynamic(() => import('./effects/TextScramble')),
  },
  {
    name: 'Magnetic buttons',
    description: 'Buttons that lean towards you.',
    mouseOnly: true,
    Effect: dynamic(() => import('./effects/Magnetic')),
  },
  {
    name: 'Variable weight',
    description: 'One font, every weight in between.',
    Effect: dynamic(() => import('./effects/VariableWeight')),
  },
  {
    name: 'Time of day',
    description: 'Colours that follow the Stockholm sky.',
    Effect: dynamic(() => import('./effects/TimeOfDay')),
  },
  {
    name: 'Shader gradient',
    description: 'A WebGL surface that flows with you.',
    Effect: dynamic(() => import('./effects/ShaderGradient')),
  },
  {
    name: 'Spotlight',
    description: 'A torch over a hidden image.',
    touchDescription: 'Drag to light up a hidden image.',
    Effect: dynamic(() => import('./effects/Spotlight')),
  },
  {
    name: 'Elastic line',
    description: 'A string you can pluck.',
    Effect: dynamic(() => import('./effects/ElasticLine')),
  },
];

// Touch screens have no hover, so skip mouse-only effects there.
// LabBox only renders in the browser (ssr: false), so matchMedia is safe here.
function getEffects() {
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  return allEffects
    .filter((effect) => !(isTouch && effect.mouseOnly))
    .map((effect) => ({
      ...effect,
      description: (isTouch && effect.touchDescription) || effect.description,
    }));
}

export default function LabBox() {
  const [effects] = useState(getEffects);
  const [index, setIndex] = useState(() => Math.floor(Math.random() * effects.length));
  const { name, description, Effect } = effects[index];

  function shuffle() {
    // Always a different effect than the one showing.
    const step = 1 + Math.floor(Math.random() * (effects.length - 1));
    setIndex((index + step) % effects.length);
  }

  return (
    <>
      <div className={styles.box}>
        <Effect />
      </div>
      <div className={styles.bar}>
        <p className={styles.info} aria-live="polite">
          <span className={styles.name}>{name}</span>
          <span className={styles.description}>{description}</span>
        </p>
        <button type="button" className={styles.shuffle} onClick={shuffle}>
          Shuffle ↻
        </button>
      </div>
    </>
  );
}
