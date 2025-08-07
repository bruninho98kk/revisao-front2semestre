import Link from 'next/link'
import styles from './not-found.module.css'
import './not-found.module.css'

export default function NotFound() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    <span className={styles.emoji}>�</span>
                    <span className={styles.code}>404</span>
                </h1>
                <h2 className={styles.subtitle}>Página não encontrada</h2>
                <p className={styles.description}>
                    Ops! Parece que você se perdeu. A página que você está procurando não existe ou foi movida.
                </p>
                <Link href="/" className={styles.button}>
                    Voltar para a Home
                </Link>
            </div>
        </div>
    )
}