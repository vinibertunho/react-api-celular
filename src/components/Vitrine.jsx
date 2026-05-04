import { useEffect, useState } from 'react'
import styles from './Vitrine.module.css'

const CATEGORY = 'smartphones'
const API_URL = `https://dummyjson.com/products/category/${CATEGORY}`

export default function Vitrine() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProdutos() {
      try {
        setCarregando(true)

        const response = await fetch(API_URL, { signal: controller.signal })

        if (!response.ok) {
          throw new Error('Não foi possível carregar os produtos.')
        }

        const data = await response.json()
        setProdutos(Array.isArray(data.products) ? data.products : [])
      } catch (error) {
        if (error.name !== 'AbortError') {
          setProdutos([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false)
        }
      }
    }

    fetchProdutos()

    return () => controller.abort()
  }, [])

  if (carregando) {
    return (
      <main className={styles.main}>
        <p className={styles.loadingText}>Carregando catálogo... 📦</p>
      </main>
    )
  }

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <span className={styles.subtitle}>Tendências 2026</span>
        <h1 className={styles.tituloMain}>Coleção Premium</h1>
        <div className={styles.linha} />
      </header>

      <section className={styles.grid}>
        {produtos.map((item) => (
          <article key={item.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={item.thumbnail} alt={item.title} className={styles.foto} />
              <span className={styles.category}>{item.category}</span>
            </div>

            <div className={styles.info}>
              <h3 className={styles.produtoNome}>{item.title}</h3>
              <p className={styles.descricao}>{item.description}</p>

              <div className={styles.footerCard}>
                <div className={styles.precoContainer}>
                  <span className={styles.cifra}>R$</span>
                  <span className={styles.valor}>{item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
                <button type="button" className={styles.botao}>
                  Adicionar
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}