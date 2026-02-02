import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>
        Building Digital <br /> Experiences
      </h1>
      <p className={styles.subtitle}>
        I'm a Next.js Developer specialized in building accessible,
        pixel-perfect, and performant web applications.
      </p>
      <div className={styles.ctaButtons}>
        <Link href="/projects" className={styles.primaryButton}>
          View Projects
        </Link>
        <Link href="/contact" className={styles.secondaryButton}>
          Contact Me
        </Link>
      </div>
    </main>
  );
}
