import styles from './DesignSystem.module.css';

export default function DesignSystem() {
  return (
    <div className={styles.stage}>
      <p className={styles.label}>Project</p>
      <h3 className={styles.title}>Design system</h3>
      <p className={styles.text}>
        My own design system, from tokens in Figma to tested React components in Storybook.
      </p>
      <p className={styles.tech}>Figma · React · TypeScript · Storybook · Vitest</p>
      <div className={styles.links}>
        <a className={styles.link} href="https://design-system-gilt-ten.vercel.app">
          View Storybook →
        </a>
        <a className={styles.link} href="https://github.com/lo-orn/design-system">
          GitHub →
        </a>
      </div>
    </div>
  );
}
