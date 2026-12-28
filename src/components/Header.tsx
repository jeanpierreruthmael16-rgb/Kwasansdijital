import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, Globe } from 'lucide-react';
import { useI18n, type Lang } from '../i18n/I18nContext';
import { useCart } from '../store/CartContext';
import { useAuth } from '../store/AuthContext';
import { langNames } from '../i18n/translations';

export default function Header() {
  const { t, lang, setLang } = useI18n();
  const { itemCount } = useCart();
  const { isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/shop', label: t('nav.shop') },
    { to: '/collections', label: t('nav.collections') },
    { to: '/offers', label: t('nav.offers') },
    { to: '/blog', label: t('nav.blog') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-luxury-black/95 backdrop-blur-xl border-b border-white/5">
      <div className="container-premium">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 via-teal-400 to-blue-600 flex items-center justify-center font-bold text-white text-lg">
              K
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-white">KWASANS</span>
              <span className="text-lg font-bold text-gradient-gold ml-1">DIJITAL</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className="text-sm text-white/70 hover:text-gold-400 transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1 p-2 text-white/70 hover:text-gold-400 transition-colors">
                <Globe size={18} />
                <span className="hidden sm:inline text-xs uppercase">{lang}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 bg-luxury-gray border border-white/10 rounded-xl overflow-hidden shadow-2xl min-w-[140px]">
                  {(Object.entries(langNames) as [Lang, string][]).map(([code, name]) => (
                    <button key={code} onClick={() => { setLang(code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gold-500/10 transition-colors ${lang === code ? 'text-gold-400' : 'text-white/70'}`}>
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to="/cart" className="relative p-2 text-white/70 hover:text-gold-400 transition-colors">
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold-500 text-luxury-black text-xs font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link to={isAuthenticated ? '/dashboard' : '/login'} className="hidden sm:flex p-2 text-white/70 hover:text-gold-400 transition-colors">
              <User size={20} />
            </Link>

            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-white/70 hover:text-gold-400 transition-colors">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav className="lg:hidden bg-luxury-dark border-t border-white/5">
          <div className="px-4 py-6 space-y-1">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-white/70 hover:text-gold-400 hover:bg-white/5 rounded-lg transition-all">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
