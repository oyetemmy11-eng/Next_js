import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <p className={styles.text}>© {new Date().getFullYear()} My Portfolio. Built with Next.js</p>
            </div>
        </footer>
    );
};

export default Footer;
