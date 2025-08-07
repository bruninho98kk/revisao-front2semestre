import Image from 'next/image';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
    return (
        <div className={styles.products}>
            <div className={styles.productCard}>
                <div className={styles.productImage}>
                    <Image
                        src={product.image}
                        alt={product.alt}
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                </div>
                <div className={styles.productTitle}>{product.title}</div>
                <div className={styles.productPrice}>{product.price}</div>
                <div className={styles.productDescription}>{product.description}</div>
                <div className={styles.productStars}>{product.stars}</div>
                
            </div>
        </div>
    );
}