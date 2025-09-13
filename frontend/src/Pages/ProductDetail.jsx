import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button, Card, LoadingSpinner } from '../Components/UI'
import { productService } from '../Services/productService'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadProduct()
  }, [id])

  const loadProduct = async () => {
    try {
      setLoading(true)
      const data = await productService.getById(id)
      setProduct(data)
    } catch (err) {
      setError('Error al cargar el producto')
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
          <Button variant="primary" onClick={loadProduct} className="mt-4">
            Reintentar
          </Button>
        </Card>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-urban-cream flex items-center justify-center">
        <Card className="p-6 text-center">
          <h2 className="text-2xl text-urban-pink mb-4">Producto no encontrado</h2>
          <Link to="/">
            <Button variant="primary" className="mt-4">
              Volver al Inicio
            </Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-urban-cream py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <Link to="/" className="text-urban-pink hover:text-urban-coral">
            Inicio
          </Link>
          <span className="mx-2 text-urban-gray">/</span>
          <span className="text-urban-black">{product.nombre}</span>
        </nav>

        {/* Producto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Imágenes */}
          <Card className="p-4">
            <div className="w-full h-96 bg-urban-gray/20 rounded-lg flex items-center justify-center overflow-hidden">
              {product.imagen ? (
                <img 
                  src={product.imagen} 
                  alt={product.nombre}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <span className="text-urban-gray text-6xl">🛍️</span>
              )}
            </div>
          </Card>

          {/* Información */}
          <div>
            <h1 className="text-3xl font-bold text-urban-black mb-4">
              {product.nombre}
            </h1>
            
            <p className="text-2xl text-urban-pink font-bold mb-6">
              ${parseFloat(product.precio).toLocaleString('es-CO')}
            </p>

            <p className="text-urban-black mb-6">
              {product.descripcion}
            </p>

            <div className="mb-6">
              <span className="text-urban-black font-semibold">Disponibilidad: </span>
              <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
                {product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'}
              </span>
            </div>

            {product.stock > 0 && (
              <div className="flex gap-4">
                <Button variant="primary" size="large">
                  Añadir al Carrito
                </Button>
                <Button variant="outline" size="large">
                  Comprar Ahora
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Información adicional */}
        <Card className="mt-8 p-6">
          <h2 className="text-xl font-semibold text-urban-black mb-4">
            Detalles del Producto
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-urban-gray">Categoría</p>
              <p className="text-urban-black">Ropa</p>
            </div>
            <div>
              <p className="text-urban-gray">SKU</p>
              <p className="text-urban-black">#{product.id}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ProductDetail