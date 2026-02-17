import styles from './BentoGrid.module.css';

const products = [
    {
        id: 1,
        title: 'MacBook Air',
        subtitle: 'Lean. Mean. M3 machine.',
        dark: false,
        imageColor: '#f0f0f0'
    },
    {
        id: 2,
        title: 'iPad Pro',
        subtitle: 'Unbelievably thin. Incredibly powerful.',
        dark: true, // Dark card
        imageColor: '#1d1d1f'
    },
    {
        id: 3,
        title: 'Apple Watch Series 10',
        subtitle: 'Thinner. Smarter.',
        dark: false,
        imageColor: '#f2f2f2'
    },
    {
        id: 4,
        title: 'Vision Pro',
        subtitle: 'Welcome to the era of spatial computing.',
        dark: true,
        imageColor: '#000'
    }
];

export default function BentoGrid() {
    return (
        <section className={styles.gridSection}>
            <div className={styles.grid}>
                {products.map((product) => (
                    <div key={product.id} className={`${styles.card} ${product.dark ? styles.dark : ''}`}>
                        <h3 className={styles.cardTitle}>{product.title}</h3>
                        <p className={styles.cardSubtitle}>{product.subtitle}</p>
                        <div className={styles.cardLinks}>
                            <a href="#">Learn more &gt;</a>
                            <a href="#">Buy &gt;</a>
                        </div>
                        {/* Image Placeholder */}
                        <div
                            className={styles.cardImagePlaceholder}
                            style={{ backgroundColor: product.imageColor }}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
