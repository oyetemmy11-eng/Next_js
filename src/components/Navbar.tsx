import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
    return (
        <nav className={`${styles.navbar} glass`}>
            <Link href="/" className={styles.logo}>
                Portfolio
            </Link>
            <div className={styles.links}>
                <Link href="/" className={styles.link}>Home</Link>
                <Link href="/about" className={styles.link}>About</Link>
                <Link href="/projects" className={styles.link}>Projects</Link>
                <Link href="/contact" className={styles.link}>Contact</Link>
            </div>
        </nav>
    );
};

export default Navbar;
