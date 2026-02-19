import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const meuWhatsapp = "556198476943" 

  useEffect(() => {
    async function getProducts() {
      const { data, error } = await supabase.from('products').select('*')
      if (error) console.error('Erro:', error)
      else setProducts(data || [])
      setLoading(false)
    }
    getProducts()
  }, [])

  const handleComprar = (produto) => {
    const mensagem = `Oi! Quero garantir meu *${produto.name}* agora!`
    const url = `https://wa.me/${meuWhatsapp}?text=${encodeURIComponent(mensagem)}`
    window.open(url, '_blank')
  }

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#000' }}>
      <div style={{ color: '#ff0033', fontWeight: 'bold', fontSize: '1.5rem', letterSpacing: '5px', animation: 'pulse 1.5s infinite' }}>BELL ACHARME</div>
    </div>
  )

  return (
    <div style={{ 
      backgroundColor: '#ffffff', 
      color: '#1a1a1a',
      minHeight: '100vh', 
      fontFamily: '"Syncopate", "Inter", sans-serif', 
      overflowX: 'hidden'
    }}>
      
      {/* MENU SUPERIOR - AGRESSIVO */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '20px 5%', 
        backgroundColor: '#000', 
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 4px 20px rgba(255, 0, 51, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img src="/logo.png" alt="Logo" style={{ width: '50px', filter: 'drop-shadow(0 0 5px #ff0033)' }} />
          <span style={{ fontWeight: '900', fontSize: '1.4rem', color: '#fff', letterSpacing: '3px' }}>
            BELL<span style={{ color: '#ff0033' }}>.</span>ACHARME
          </span>
        </div>
        <div style={{ color: '#ff0077', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px' }}>
          LOJA DO FUTURO // 2026
        </div>
      </nav>

      {/* SEÇÃO PRINCIPAL (HERO) */}
      <header style={{ 
        padding: '100px 5%', 
        background: 'linear-gradient(90deg, #000 0%, #1a1a1a 100%)', 
        color: '#fff',
        clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)', 
        marginBottom: '50px'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 8vw, 5rem)', 
          fontWeight: '900', 
          lineHeight: '0.9', 
          margin: 0,
          textTransform: 'uppercase',
          fontStyle: 'italic'
        }}>
          NÃO É APENAS <br/> 
          <span style={{ color: 'transparent', WebkitTextStroke: '2px #ff0033' }}>ESTILO.</span> <br/>
          É PODER.
        </h1>
        <p style={{ marginTop: '20px', color: '#ff0077', letterSpacing: '5px', fontWeight: 'bold' }}>
          COLEÇÃO ROSÉ X VERMELHO IMPACTO
        </p>
      </header>

      {/* GRADE DE PRODUTOS */}
      <main style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
        gap: '20px', 
        padding: '20px 5% 100px', 
        maxWidth: '1600px', 
        margin: '0 auto'
      }}>
        {products.map((product) => (
          <div 
            key={product.id}
            style={{
              backgroundColor: '#fff',
              border: '1px solid #eee',
              position: 'relative',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#ff0033';
              e.currentTarget.style.transform = 'skewX(-2deg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#eee';
              e.currentTarget.style.transform = 'skewX(0)';
            }}
          >
            {/* ETIQUETA DE EXCLUSIVIDADE */}
            <div style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              backgroundColor: '#ff0033',
              color: '#fff',
              padding: '5px 15px',
              fontSize: '0.6rem',
              fontWeight: 'bold',
              zIndex: 2,
              transform: 'skewX(-15deg)'
            }}>
              EDIÇÃO LIMITADA
            </div>

            <div style={{ width: '100%', height: '400px', overflow: 'hidden', backgroundColor: '#f9f9f9' }}>
              <img 
                src={product.image_url} 
                alt={product.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: '0.5s' }} 
                onMouseEnter={(e) => e.currentTarget.style.filter = 'grayscale(1) contrast(1.2)'}
                onMouseLeave={(e) => e.currentTarget.style.filter = 'grayscale(0)'}
              />
            </div>

            <div style={{ padding: '20px', borderTop: '5px solid #ff0033' }}>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '1.2rem', fontWeight: '900', textTransform: 'uppercase' }}>
                {product.name}
              </h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: '900', color: '#1a1a1a' }}>
                   {product.price ? Number(product.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : 'R$ 0,00'}
                </span>
                <button 
                  onClick={() => handleComprar(product)}
                  style={{ 
                    backgroundColor: '#1a1a1a', 
                    color: '#fff', 
                    border: 'none', 
                    padding: '12px 20px', 
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: '0.2s',
                    textTransform: 'uppercase'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#ff0033';
                    e.currentTarget.style.boxShadow = '0 0 15px #ff0033';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#1a1a1a';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  GARANTIR PEÇA
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* RODAPÉ */}
      <footer style={{ backgroundColor: '#000', color: '#fff', padding: '100px 5% 50px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', letterSpacing: '-2px', marginBottom: '40px' }}>BELL.ACHARME_</h2>
        <p style={{ opacity: 0.5, fontSize: '0.7rem', letterSpacing: '3px' }}>
          © 2026 CS DEV SOLUTIONS // ARQUITETURA DIGITAL DE IMPACTO
        </p>
      </footer>
    </div>
  )
}

export default App