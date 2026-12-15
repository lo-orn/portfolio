import styles from './Hero.module.css';
import TypeLine from './TypeLine';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`split ${styles.intro}`}>
        <p className={styles.label}>
          Art director &amp; frontend developer
          <br />
          Previously Marshall, Urbanears, Sneakersnstuff
        </p>
        <h1 className={styles.title}>
          Hi, I&rsquo;m Lo,
          <br />
          <TypeLine texts={['an art director', 'a creative frontend developer']} />
        </h1>
      </div>

      <div className={`split ${styles.statement}`}>
        <p>From Figma</p>
        <p>to production</p>
      </div>
    </section>
  );
}
