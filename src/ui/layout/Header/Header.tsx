import Link from 'next/link';
import Clock from './Clock';
import styles from './Header.module.css';

const links = ['work', 'lab', 'about', 'contact'];

export default function Header() {
  return (
    <header className={`split ${styles.header}`}>
      <Link href="/">Lo Eklöf Örnestål</Link>

      <div className={styles.right}>
        <p className={styles.status}>
          Stockholm <Clock />
          <br />
          Intern at Most Studios
        </p>
        <nav aria-label="Main">
          <ul className={styles.list}>
            {links.map((link) => (
              <li key={link}>
                <a className={styles.link} href={`/#${link}`}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
