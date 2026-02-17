import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <p className={styles.model}>iPhone 16 Pro</p>
            <h2 className={styles.title}>Titanium.</h2>
            <h3 className={styles.subtitle}>So strong. So light. So Pro.</h3>

            <div className={styles.links}>
                <a href="#" className={styles.link}>Learn more &gt;</a>
                <a href="#" className={styles.link}>Buy &gt;</a>
            </div>

            {/* Visual Placeholder - replicating the device look with CSS or simple structure if no image */}
            <div style={{
                width: '300px',
                height: '600px',
                borderRadius: '40px',
                border: '4px solid #444',
                background: 'linear-gradient(135deg, #333 0%, #111 100%)',
                boxShadow: '0 0 50px rgba(255,255,255,0.1)',
                marginTop: '40px',
                position: 'relative'
            }}>
                {/* Screen Content Placeholder */}
                <div style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    right: '10px',
                    bottom: '10px',
                    borderRadius: '32px',
                    background: 'url(\'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1000&auto=format&fit=crop\') center/cover no-repeat',
                    // Fallback gradient if online image fails or just for style
                    backgroundImage: 'linear-gradient(to bottom, #222, #000)'
                }}></div>
            </div>
        </section>
    );
}
