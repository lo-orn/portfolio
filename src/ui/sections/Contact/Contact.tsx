import styles from './Contact.module.css';
import SayHi from './SayHi';

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <SayHi />

      <ul className={`split ${styles.links}`}>
        <li>
          <a href="mailto:lovisaornestal@gmail.com">lovisaornestal@gmail.com</a>
        </li>
        <li className={styles.social}>
          <a href="https://github.com/lo-orn" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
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
