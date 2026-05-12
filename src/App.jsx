import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Search, Star, ChevronRight, Heart, Trash2, Plus, Minus } from 'lucide-react';

// Datos de prueba para el catálogo con imágenes actualizadas para que coincidan con el texto
const mockProducts = [
  { id: 1, name: 'Kit de Globos Pastel Macaron', price: 350.00, category: 'Globos', image: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&q=80&w=800', rating: 5 },
  { id: 2, name: 'Cajas Dulceras Personalizadas (10 pz)', price: 450.00, category: 'Personalizados', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800', rating: 4 },
  { id: 3, name: 'Banderín "Feliz Cumpleaños" Premium', price: 150.00, category: 'Decoración', image: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&q=80&w=800', rating: 5 },
  { id: 4, name: 'Kit Fiesta Neón Completo', price: 650.00, category: 'Kits', image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800', rating: 4 },
  { id: 5, name: 'Cake Topper Acrílico Espejo', price: 220.00, category: 'Pastelería', image: 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?auto=format&fit=crop&q=80&w=800', rating: 5 },
  { id: 6, name: 'Vasos Reutilizables Decorados (15 pz)', price: 320.00, category: 'Mesa', image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800', rating: 4 },
];

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeView, setActiveView] = useState('home'); // 'home' o 'catalog'
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems(prev => {
      // Revisa si el producto ya está en el carrito
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        // Si ya existe, le suma 1 a la cantidad
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Si no existe, lo agrega con cantidad 1
      return [...prev, { ...product, quantity: 1 }];
    });
    // Abre el carrito automáticamente para darle feedback al usuario
    setIsCartOpen(true); 
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        // Evita que la cantidad sea menor a 1
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // Calculamos el subtotal y el contador total de artículos
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const navigateTo = (view) => {
    setActiveView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navegación */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => navigateTo('home')}>
              <span className="font-serif text-2xl font-bold text-pink-500 tracking-tight">Zentrixia</span>
            </div>

            {/* Menú Desktop */}
            <div className="hidden md:flex space-x-8 items-center">
              <button onClick={() => navigateTo('home')} className={`text-sm font-medium transition-colors hover:text-pink-500 ${activeView === 'home' ? 'text-pink-500' : 'text-slate-600'}`}>Inicio</button>
              <button onClick={() => navigateTo('catalog')} className={`text-sm font-medium transition-colors hover:text-pink-500 ${activeView === 'catalog' ? 'text-pink-500' : 'text-slate-600'}`}>Catálogo</button>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-pink-500 transition-colors">Nosotros</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-pink-500 transition-colors">Contacto</a>
            </div>

            {/* Iconos de Acción */}
            <div className="flex items-center space-x-5">
              <button className="text-slate-400 hover:text-pink-500 transition-colors hidden sm:block">
                <Search className="h-5 w-5" />
              </button>
              <button 
                className="text-slate-400 hover:text-pink-500 transition-colors relative group"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {cartItemCount}
                  </span>
                )}
              </button>
              {/* Botón Menú Móvil */}
              <button 
                className="md:hidden text-slate-500 hover:text-pink-500"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Menú Móvil Desplegable */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-pink-50 absolute w-full shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <button onClick={() => navigateTo('home')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-pink-600 hover:bg-pink-50">Inicio</button>
              <button onClick={() => navigateTo('catalog')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-pink-600 hover:bg-pink-50">Catálogo / Tienda</button>
              <a href="#" className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-pink-600 hover:bg-pink-50">Nosotros</a>
              <a href="#" className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-pink-600 hover:bg-pink-50">Contacto</a>
            </div>
          </div>
        )}
      </nav>

      {/* Contenido Dinámico */}
      <main>
        {activeView === 'home' ? (
          <>
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 overflow-hidden">
              <div className="max-w-7xl mx-auto">
                <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-16 px-4 sm:px-6 lg:px-8">
                  <main className="mt-10 mx-auto max-w-7xl sm:mt-12 md:mt-16 lg:mt-20 xl:mt-28">
                    <div className="sm:text-center lg:text-left">
                      <span className="inline-block py-1 px-3 rounded-full bg-pink-100 text-pink-600 text-sm font-semibold mb-4 tracking-wide">
                        Nueva Colección 2026
                      </span>
                      <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
                        <span className="block xl:inline">Celebra momentos</span>{' '}
                        <span className="block text-pink-500 xl:inline">inolvidables</span>
                      </h1>
                      <p className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                        Encuentra los mejores artículos decorativos, kits personalizados y detalles únicos para que tu fiesta sea exactamente como la imaginaste.
                      </p>
                      <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                        <div className="rounded-full shadow">
                          <button onClick={() => navigateTo('catalog')} className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-pink-500 hover:bg-pink-600 hover:shadow-lg transition-all md:text-lg">
                            Ver Catálogo
                            <ChevronRight className="ml-2 w-5 h-5" />
                          </button>
                        </div>
                        <div className="mt-3 sm:mt-0 sm:ml-3">
                          <button className="w-full flex items-center justify-center px-8 py-4 border-2 border-pink-200 text-base font-medium rounded-full text-pink-600 bg-white hover:bg-pink-50 transition-all md:text-lg">
                            Diseños a Medida
                          </button>
                        </div>
                      </div>
                    </div>
                  </main>
                </div>
              </div>
              <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                <img
                  className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full opacity-90"
                  src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=1600"
                  alt="Decoración de fiesta con globos pasteles"
                />
              </div>
            </div>

            {/* Categorías Destacadas */}
            <div className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-extrabold text-slate-900">Nuestras Categorías</h2>
                  <p className="mt-4 text-lg text-slate-500">Todo lo que necesitas para tu celebración</p>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-8">
                  {['Globos', 'Personalizados', 'Mesa de Dulces', 'Kits Completos'].map((category, index) => (
                    <div key={index} className="group cursor-pointer" onClick={() => navigateTo('catalog')}>
                      <div className="relative rounded-2xl overflow-hidden aspect-square bg-pink-50 mb-4 group-hover:shadow-md transition-shadow">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
                        <img 
                          src={`https://images.unsplash.com/photo-${[
                            '1530103862676-de8892466989', // Globos
                            '1513151233558-d860c5398176', // Cajas/Regalos
                            '1464349095431-e9a21285b5f3', // Dulces
                            '1504196606672-aef5c9cefc92'  // Kits/Banderines
                          ][index]}?auto=format&fit=crop&q=80&w=400`}
                          alt={category}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <h3 className="absolute bottom-4 left-4 right-4 text-white font-bold text-lg z-20">{category}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          /* Vista de Catálogo / E-commerce */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900">Catálogo de Productos</h1>
                <p className="mt-2 text-slate-500">Explora nuestra selección de artículos para fiesta.</p>
              </div>
              
              {/* Filtros Básicos (UI) */}
              <div className="mt-4 md:mt-0 flex space-x-2 overflow-x-auto pb-2">
                {['Todos', 'Globos', 'Personalizados', 'Kits'].map((filter, i) => (
                  <button key={i} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${i === 0 ? 'bg-pink-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-pink-300'}`}>
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Cuadrícula de Productos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 overflow-hidden flex flex-col">
                  <div className="relative group aspect-[4/3] overflow-hidden bg-slate-50">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 text-slate-400 hover:text-pink-500 hover:bg-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100">
                      <Heart className="w-5 h-5" />
                    </button>
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-slate-700">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex text-yellow-400 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < product.rating ? 'fill-current' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">{product.name}</h3>
                    <div className="mt-auto pt-4 flex items-center justify-between">
                      <span className="text-xl font-extrabold text-pink-600">${product.price.toFixed(2)} MXN</span>
                      <button 
                        onClick={() => addToCart(product)}
                        className="flex items-center justify-center p-3 rounded-full bg-slate-900 text-white hover:bg-pink-500 transition-colors"
                        title="Añadir al carrito"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            <div className="col-span-1 md:col-span-1">
              <span className="font-serif text-2xl font-bold text-pink-500">Zentrixia</span>
              <p className="mt-4 text-sm text-slate-500 leading-relaxed">
                Haciendo de cada celebración un momento mágico y personalizado con los mejores detalles.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-3">
                <li><button onClick={() => navigateTo('home')} className="text-sm text-slate-500 hover:text-pink-500 transition-colors">Inicio</button></li>
                <li><button onClick={() => navigateTo('catalog')} className="text-sm text-slate-500 hover:text-pink-500 transition-colors">Catálogo</button></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-pink-500 transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-pink-500 transition-colors">Preguntas Frecuentes</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-slate-500 hover:text-pink-500 transition-colors">Términos de Servicio</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-pink-500 transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-pink-500 transition-colors">Política de Envíos</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Boletín</h4>
              <p className="text-sm text-slate-500 mb-4">Suscríbete para recibir ofertas exclusivas e ideas para fiestas.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Tu correo electrónico" 
                  className="px-4 py-2 w-full text-sm border border-slate-200 rounded-l-md focus:outline-none focus:ring-1 focus:ring-pink-500 focus:border-pink-500"
                />
                <button className="bg-pink-500 text-white px-4 py-2 rounded-r-md text-sm font-medium hover:bg-pink-600 transition-colors">
                  Suscribir
                </button>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-400">
              &copy; {new Date().getFullYear()} Zentrixia. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Carrito Lateral (Sidebar Modal) */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Fondo oscuro con desenfoque */}
          <div 
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          ></div>
          
          {/* Panel Lateral */}
          <div className="relative w-full max-w-md bg-white shadow-2xl h-full flex flex-col">
            {/* Cabecera del Carrito */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800">Tu Carrito ({cartItemCount})</h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-slate-400 hover:text-pink-500 transition-colors rounded-full hover:bg-pink-50"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Productos en el carrito */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <ShoppingCart className="w-16 h-16 text-slate-200" />
                  <p className="text-slate-500">Tu carrito está vacío.</p>
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      navigateTo('catalog');
                    }}
                    className="text-pink-500 font-medium hover:text-pink-600"
                  >
                    Ir al catálogo
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b border-slate-50 pb-6">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-800 leading-tight">{item.name}</h3>
                        <p className="text-sm text-pink-600 font-semibold mt-1">${item.price.toFixed(2)}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        {/* Selector de cantidad interactivo */}
                        <div className="flex items-center border border-slate-200 rounded-lg">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 text-slate-500 hover:text-pink-500"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 text-slate-500 hover:text-pink-500"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Resumen Total y Checkout */}
            {cartItems.length > 0 && (
              <div className="border-t border-slate-100 p-6 bg-slate-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-slate-600 font-medium">Subtotal</span>
                  <span className="text-xl font-bold text-slate-900">${cartTotal.toFixed(2)} MXN</span>
                </div>
                <button className="w-full bg-pink-500 text-white font-bold py-4 rounded-full hover:bg-pink-600 transition-colors shadow-lg shadow-pink-500/30">
                  Proceder al Pago
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
} 