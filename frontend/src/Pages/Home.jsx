import { useState, useEffect } from 'react'
import { Button, Card, LoadingSpinner } from '../Components/UI'
import { productService } from '../Services/productService'

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      const data = await productService.getAll()
      setProducts(data) // Ya no limitamos a solo 3 productos
    } catch (err) {
      setError('Error al cargar productos')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-urban-cream flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-urban-cream flex items-center justify-center">
        <Card className="p-6 text-center">
          <h2 className="text-2xl text-urban-pink mb-4">Error</h2>
          <p className="text-urban-black">{error}</p>
          <Button variant="primary" onClick={loadProducts} className="mt-4">
            Reintentar
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-urban-cream">
      {/* Hero Section */}
      <section className="relative bg-urban-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Popayán Shop 🏙️
          </h1>
          <p className="text-xl text-urban-gray mb-8">
            Moda urbana para dama y caballero
          </p>
          <Button variant="primary" size="large">
            Descubrir Colección
          </Button>
        </div>
      </section>

      {/* Sección Categorías */}
      <section className="py-16 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-urban-black mb-12">
          Nuestras Categorías
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Categoría Dama */}
          <Card variant="dama" className="p-8 text-center">
            <h3 className="text-2xl font-semibold text-urban-pink mb-4">
              Colección Dama
            </h3>
            <p className="text-urban-black mb-6">
              Elegancia y estilo para ella
            </p>
            <Button variant="primary">
              Ver Colección
            </Button>
          </Card>

          {/* Categoría Caballero */}
          <Card variant="caballero" className="p-8 text-center">
            <h3 className="text-2xl font-semibold text-urban-coral mb-4">
              Colección Caballero
            </h3>
            <p className="text-urban-black mb-6">
              Estilo urbano para él
            </p>
            <Button variant="secondary">
              Ver Colección
            </Button>
          </Card>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-urban-black mb-12">
            Productos Destacados
          </h2>
          
          {products.length === 0 ? (
            <p className="text-center text-urban-gray">No hay productos disponibles</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map(product => (
                <Card key={product.id} className="p-4 text-center hover:shadow-lg transition-shadow">
                  <div className="w-full h-48 bg-urban-gray/20 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    {product.imagen ? (
                      <img 
                        src={product.imagen} 
                        alt={product.nombre}
                        className="w-full h-full object-cover rounded-lg hover:scale-105 transition-transform"
                      />
                    ) : (
                      <span className="text-urban-gray text-4xl">🛍️</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-urban-black text-lg mb-2">{product.nombre}</h3>
                  <p className="text-urban-pink font-bold text-xl mb-4">${parseFloat(product.precio).toLocaleString('es-CO')}</p>
                  <Button variant="outline" size="small" className="mt-3">
                    Ver Detalles
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home