import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../UI';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-urban-black text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold flex items-center">
            <span className="mr-2">🏙️</span>
            Popayán Shop
          </Link>

          {/* Navegación desktop */}
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-urban-pink transition-colors">
              Inicio
            </Link>
            <Link to="/products" className="hover:text-urban-pink transition-colors">
              Productos
            </Link>
            <Link to="/categories" className="hover:text-urban-pink transition-colors">
              Categorías
            </Link>
            <Link to="/about" className="hover:text-urban-pink transition-colors">
              Nosotros
            </Link>
          </nav>

          {/* Iconos de acción */}
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:text-urban-pink transition-colors">
              <span className="text-xl">🔍</span>
            </button>
            <button className="p-2 hover:text-urban-pink transition-colors">
              <span className="text-xl">❤️</span>
            </button>
            <button className="p-2 hover:text-urban-pink transition-colors">
              <span className="text-xl">🛒</span>
              <span className="absolute -mt-3 ml-3 text-xs bg-urban-pink text-white rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
            <button className="p-2 hover:text-urban-pink transition-colors">
              <span className="text-xl">👤</span>
            </button>

            {/* Menú móvil */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="text-xl">☰</span>
            </button>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-urban-gray/20">
            <nav className="flex flex-col space-y-3 pt-4">
              <Link to="/" className="hover:text-urban-pink transition-colors">
                Inicio
              </Link>
              <Link to="/products" className="hover:text-urban-pink transition-colors">
                Productos
              </Link>
              <Link to="/categories" className="hover:text-urban-pink transition-colors">
                Categorías
              </Link>
              <Link to="/about" className="hover:text-urban-pink transition-colors">
                Nosotros
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;