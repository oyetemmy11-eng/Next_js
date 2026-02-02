import styles from './page.module.css';

export default function About() {
    const skills = [
        "JavaScript (ES6+)", "TypeScript", "React", "Next.js",
        "Node.js", "CSS Modules", "Tailwind CSS", "Git"
    ];

    return (
        <main className={styles.aboutSection}>
            <h1 className={styles.title}>About Me</h1>
            <div className={styles.content}>
                <div className={styles.bio}>
                    <p className={styles.text}>
                        Hello! I'm a passionate developer with a knack for building beautiful,
                        responsive, and user-friendly web interfaces. I have a strong foundation
                        in modern web technologies and I'm always eager to learn new things.
                        <br /><br />
                        My journey started with simple HTML & CSS, and I've grown to love
                        the React ecosystem, particularly Next.js for its performance and
                        developer experience.
                    </p>
                </div>
                <div className={styles.skills}>
                    <h2 className={styles.skillsTitle}>Tech Stack</h2>
                    <div className={styles.skillsGrid}>
                        {skills.map((skill) => (
                            <span key={skill} className={styles.skillTag}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
