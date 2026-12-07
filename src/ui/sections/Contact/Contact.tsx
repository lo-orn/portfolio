import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <a className={`split ${styles.say}`} href="mailto:lovisaornestal@gmail.com">
        <span>Say</span>
        <span>hi</span>
      </a>

      <ul className={`split ${styles.links}`}>
        <li>
          <a href="https://github.com/lo-orn" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/lo-ornestal/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  );
}
