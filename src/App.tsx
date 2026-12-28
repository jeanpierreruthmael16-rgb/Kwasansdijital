import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import CheckoutFredaPayPage from './pages/CheckoutFredaPayPage';

function HomePage() {
  return (
    <div className="min-h-screen bg-luxury-black">
      <header className="fixed top-0 left-0 right-0 z-50 bg-luxury-black/95 backdrop-blur-xl border-b border-white/5">
        <div className="container-premium flex items-center justify-between h-20 px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 via-teal-400 to-blue-600 flex items-center justify-center font-bold text-white text-lg">
              K
            </div>
            <div>
              <span className="text-lg font-bold text-white">KWASANS</span>
              <span className="text-lg font-bold text-gradient-gold ml-1">DIJITAL</span>
            </div>
          </Link>
          <nav className="flex items-center gap-6">
            <Link to="/shop" className="text-sm text-white/70 hover:text-gold-400 transition-colors">Shop</Link>
            <Link to="/checkout-freda-pay" className="btn-primary text-sm">Checkout</Link>
          </nav>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-luxury-black via-luxury-dark to-luxury-black" />
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-pulse" />
          </div>
          <div className="container-premium relative z-10 text-center px-4">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6">
              Premium Digital Solutions
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10">
              Elevate your business with world-class digital products and services.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/checkout-freda-pay" className="btn-primary text-lg px-10 py-4">
                Test Freda Pay Checkout
              </Link>
            </div>
            <p className="mt-12 text-gold-400/80 italic text-lg">
              "Pi bon estrateji, plis rezilta."
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-luxury-dark border-t border-white/5 py-8">
        <div className="container-premium text-center">
          <p className="text-white/40 text-sm">© 2024 KWASANS DIJITAL. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/checkout-freda-pay" element={<CheckoutFredaPayPage />} />
      </Routes>
    </BrowserRouter>
  );
}
