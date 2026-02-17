import styles from './Footer.module.css';

const footerLinks = {
    'Shop and Learn': ['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'Vision', 'AirPods', 'TV & Home', 'AirTag', 'Accessories', 'Gift Cards'],
    'Apple Wallet': ['Wallet', 'Apple Card', 'Apple Pay', 'Apple Cash'],
    'Account': ['Manage Your Apple ID', 'Apple Store Account', 'iCloud.com'],
    'Entertainment': ['Apple One', 'Apple TV+', 'Apple Music', 'Apple Arcade', 'Apple Fitness+', 'Apple News+', 'Apple Podcasts', 'Apple Books', 'App Store'],
    'Apple Store': ['Find a Store', 'Genius Bar', 'Today at Apple', 'Apple Camp', 'Apple Store App', 'Certified Refurbished', 'Apple Trade In', 'Financing', 'Carrier Deals at Apple', 'Order Status', 'Shopping Help']
};

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.columns}>
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category} className={styles.column}>
                            <h4>{category}</h4>
                            <ul>
                                {links.map((link) => (
                                    <li key={link}>{link}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className={styles.bottom}>
                    <p>Copyright © 2024 Apple Inc. All rights reserved.</p>
                    <div className={styles.legal}>
                        <span>Privacy Policy</span> | <span>Terms of Use</span> | <span>Sales and Refunds</span> | <span>Legal</span> | <span>Site Map</span>
                    </div>
                    <p>United States</p>
                </div>
            </div>
        </footer>
    );
}
