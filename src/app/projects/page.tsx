import styles from './page.module.css';

const projects = [
    {
        id: 1,
        title: "E-Commerce Dashboard",
        description: "A comprehensive dashboard for managing products, orders, and analytics.",
        link: "#"
    },
    {
        id: 2,
        title: "Social Media App",
        description: "Real-time social platform with messaging, posts, and notifications.",
        link: "#"
    },
    {
        id: 3,
        title: "Portfolio Website",
        description: "You're looking at it! Built with Next.js and pure CSS Modules.",
        link: "#"
    }
];

export default function Projects() {
    return (
        <main className={styles.projectsSection}>
            <h1 className={styles.title}>Featured Projects</h1>
            <div className={styles.grid}>
                {projects.map((project) => (
                    <div key={project.id} className={styles.card}>
                        <div className={styles.cardImage} /> {/* Placeholder for verify later */}
                        <div className={styles.cardContent}>
                            <h2 className={styles.projectTitle}>{project.title}</h2>
                            <p className={styles.projectDesc}>{project.description}</p>
                            <a href={project.link} className={styles.projectLink}>View Project &rarr;</a>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
