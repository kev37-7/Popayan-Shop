const Footer = () => {
  return (
    <footer className="bg-urban-black text-white py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Columna 1: Logo y descripción */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <span className="mr-2">🏙️</span>
              Popayán Shop
            </h3>
            <p className="text-urban-gray max-w-md">
              Tu tienda de moda urbana en Popayán. Encuentra las últimas tendencias 
              en ropa para hombre y mujer con la mejor calidad y precios.
            </p>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-urban-gray">
              <li><a href="/" className="hover:text-urban-pink">Inicio</a></li>
              <li><a href="/products" className="hover:text-urban-pink">Productos</a></li>
              <li><a href="/categories" className="hover:text-urban-pink">Categorías</a></li>
              <li><a href="/about" className="hover:text-urban-pink">Nosotros</a></li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <address className="not-italic text-urban-gray">
              <p>📍 Calle 123, Popayán, Colombia</p>
              <p>📞 +57 123 456 7890</p>
              <p>✉️ info@popayanshop.com</p>
            </address>
            
            {/* Redes sociales */}
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-urban-gray hover:text-urban-pink">📘</a>
              <a href="#" className="text-urban-gray hover:text-urban-pink">📸</a>
              <a href="#" className="text-urban-gray hover:text-urban-pink">🐦</a>
              <a href="#" className="text-urban-gray hover:text-urban-pink">📺</a>
            </div>
          </div>
        </div>

        {/* Derechos de autor */}
        <div className="border-t border-urban-gray/20 mt-8 pt-8 text-center text-urban-gray">
          <p>© {new Date().getFullYear()} Popayán Shop. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;