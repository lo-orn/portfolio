'use client';

import Link from 'next/link';
import styles from './WorkList.module.css';
import { useState } from 'react';
import Image from 'next/image';
import { works } from '@/shared/content/works';

export default function WorkList() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="work" className={styles.work}>
      <h2 className={styles.heading}>Selected work</h2>
      <div>
        <ul className={styles.list}>
          {works.map((work, index) => (
            <li key={work.slug}>
              <Link
                className={`split ${styles.row}`}
                href={`/work/${work.slug}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
                onBlur={() => setActive(null)}
              >
                <span className={styles.client}>{work.client}</span>
                <span className={styles.role}>{work.role}</span>
                <span className={styles.thumb}>
                  <Image
                    src={work.img}
                    alt={work.alt}
                    fill
                    sizes="100vw"
                    style={{ objectPosition: work.focus }}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <figure className={`${styles.preview} ${active !== null ? styles.previewOn : ''}`}>
          {works.map((work, index) => (
            <Image
              key={work.slug}
              className={`${styles.image} ${index === active ? styles.active : ''}`}
              src={work.img}
              alt={index === active ? work.alt : ''}
              fill
              sizes="320px"
              style={{ objectPosition: work.focus }}
            />
          ))}
        </figure>
      </div>
    </section>
  );
}
