import ProductCard from "./components/ProductCard/ProductCard";
import styles from "./page.module.css";
import { products } from "@/data/product";

export default function Home() {
  return (
    <main className={styles.mainContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Nossos Produtos</h1>
        <span className={styles.productCount}>
          {products.length} {products.length === 1 ? 'Produto' : 'Produtos'}
        </span>
      </div>
      
      <div className={styles.grid}>
        {products.map((product, index) => (
          <ProductCard 
            key={`product-${index}`}
            product={product}
          />
        ))}
      </div>
    </main>
  );
}