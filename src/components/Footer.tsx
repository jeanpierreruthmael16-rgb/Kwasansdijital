import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { categories } from '../data/catalogue';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-luxury-dark border-t border-white/5">
      <div className="container-premium section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 via-teal-400 to-blue-600 flex items-center justify-center font-bold text-white text-lg">
                K
              </div>
              <div>
                <span className="text-lg font-bold text-white">KWASANS</span>
                <span className="text-lg font-bold text-gradient-gold ml-1">DIJITAL</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">{t('footer.tagline')}</p>
            <p className="text-gold-400 text-sm italic">"{t('slogan')}"</p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-500/50 transition-all">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-500/50 transition-all">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-500/50 transition-all">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{t('footer.quicklinks')}</h4>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="text-white/50 hover:text-gold-400 text-sm transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/blog" className="text-white/50 hover:text-gold-400 text-sm transition-colors">{t('nav.blog')}</Link></li>
              <li><Link to="/contact" className="text-white/50 hover:text-gold-400 text-sm transition-colors">{t('nav.contact')}</Link></li>
              <li><Link to="/shop" className="text-white/50 hover:text-gold-400 text-sm transition-colors">{t('nav.shop')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{t('footer.services')}</h4>
            <ul className="space-y-2.5">
              {categories.slice(0, 5).map(cat => (
                <li key={cat.id}><Link to={`/shop?category=${cat.slug}`} className="text-white/50 hover:text-gold-400 text-sm transition-colors">{cat.name.en}</Link></li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{t('footer.support')}</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-white/50 text-sm"><Mail size={14} className="text-gold-400" /> support@kwasans.com</li>
                <li className="flex items-center gap-2 text-white/50 text-sm"><Phone size={14} className="text-gold-400" /> +509 XXXX XXXX</li>
                <li className="flex items-center gap-2 text-white/50 text-sm"><MapPin size={14} className="text-gold-400" /> Haiti</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">{t('footer.newsletter')}</h4>
              <form className="flex gap-2" onSubmit={e => e.preventDefault()}>
                <input type="email" placeholder={t('footer.email.placeholder')} className="input-premium text-sm flex-1" />
                <button type="submit" className="btn-primary text-sm px-4 py-3">{t('footer.subscribe')}</button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">© {new Date().getFullYear()} KWASANS DIJITAL. {t('footer.rights')}</p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-gold-400 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-gold-400 text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
