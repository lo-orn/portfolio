import styles from './About.module.css';

const facts = [
  { label: 'Frontend', value: 'Next.js, TypeScript, React, CSS, Tailwind' },
  { label: 'Backend', value: 'Supabase, REST APIs, databases' },
  { label: 'Testing', value: 'Vitest, ESLint' },
  { label: 'Tools', value: 'Figma, Adobe CC, Storybook' },
  { label: 'Education', value: 'Frontend developer, Medieinstitutet 2027' },
  { label: 'Now', value: 'Intern at Most Studios' },
  { label: 'Latest', value: 'Art director, Marshall' },
];

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <h2 className={`split ${styles.heading}`}>
        <span>About</span>
        <span aria-hidden="true" />
      </h2>

      <dl className={styles.list}>
        {facts.map((fact) => (
          <div key={fact.label} className={`split ${styles.row}`}>
            <dt className={styles.label}>{fact.label}</dt>
            <dd className={styles.value}>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
