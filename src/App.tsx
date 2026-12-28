import { useState, createContext, useContext, useCallback, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, Globe, Star, Clock, Trash2, Plus, Minus, ArrowRight, Shield, Lock, Loader2, CheckCircle, AlertCircle, Mail, Phone, MapPin, Send, Facebook, Instagram, Twitter, Calendar, Tag, Percent, Package, Download, FolderOpen, Settings, LogOut, ShoppingBag, Eye, EyeOff, CreditCard, Smartphone, Sparkles, Zap, Award, Target, Users, MessageSquare, ChevronDown } from 'lucide-react';

// ============ TRANSLATIONS ============
type Lang = 'en' | 'fr' | 'es' | 'ht';
const translations: Record<Lang, Record<string, string>> = {
  en: { 'nav.home':'Home','nav.shop':'Shop','nav.collections':'Collections','nav.offers':'Offers','nav.blog':'Blog','nav.about':'About Us','nav.contact':'Contact','hero.title':'Premium Digital Solutions','hero.subtitle':'Elevate your business with world-class digital products and services.','hero.cta':'Explore Services','hero.secondary':'View Catalogue','slogan':'Better strategy, more results.','section.featured':'Featured Services','section.bestsellers':'Best Sellers','section.newarrivals':'New Arrivals','section.categories':'Our Categories','section.promo':'Special Offers','footer.rights':'All rights reserved.','footer.tagline':'Premium digital products and services marketplace.','product.addcart':'Add to Cart','cart.title':'Shopping Cart','cart.empty':'Your cart is empty','cart.total':'Total','cart.checkout':'Proceed to Checkout','checkout.title':'Checkout','checkout.payment':'Payment Method','checkout.place':'Place Order','auth.login':'Sign In','auth.register':'Create Account','auth.email':'Email Address','auth.password':'Password','auth.name':'Full Name','common.loading':'Loading...','common.success':'Success','common.search':'Search...','about.title':'About KWASANS DIJITAL','contact.title':'Contact Us','contact.send':'Send Message','blog.title':'Blog','dashboard.title':'Dashboard' },
  fr: { 'nav.home':'Accueil','nav.shop':'Boutique','nav.collections':'Collections','nav.offers':'Offres','nav.blog':'Blog','nav.about':'À Propos','nav.contact':'Contact','hero.title':'Solutions Numériques Premium','hero.subtitle':'Élevez votre entreprise avec des produits et services numériques de classe mondiale.','hero.cta':'Explorer les Services','hero.secondary':'Voir le Catalogue','slogan':'Meilleure stratégie, plus de résultats.','section.featured':'Services en Vedette','section.bestsellers':'Meilleures Ventes','section.newarrivals':'Nouveautés','section.categories':'Nos Catégories','section.promo':'Offres Spéciales','footer.rights':'Tous droits réservés.','footer.tagline':'Marketplace premium de produits et services numériques.','product.addcart':'Ajouter au Panier','cart.title':'Panier','cart.empty':'Votre panier est vide','cart.total':'Total','cart.checkout':'Passer la Commande','checkout.title':'Paiement','checkout.payment':'Mode de Paiement','checkout.place':'Passer la Commande','auth.login':'Connexion','auth.register':'Créer un Compte','auth.email':'Adresse Email','auth.password':'Mot de Passe','auth.name':'Nom Complet','common.loading':'Chargement...','common.success':'Succès','common.search':'Rechercher...','about.title':'À Propos de KWASANS DIJITAL','contact.title':'Contactez-Nous','contact.send':'Envoyer','blog.title':'Blog','dashboard.title':'Tableau de Bord' },
  es: { 'nav.home':'Inicio','nav.shop':'Tienda','nav.collections':'Colecciones','nav.offers':'Ofertas','nav.blog':'Blog','nav.about':'Sobre Nosotros','nav.contact':'Contacto','hero.title':'Soluciones Digitales Premium','hero.subtitle':'Eleve su negocio con productos y servicios digitales de clase mundial.','hero.cta':'Explorar Servicios','hero.secondary':'Ver Catálogo','slogan':'Mejor estrategia, más resultados.','section.featured':'Servicios Destacados','section.bestsellers':'Más Vendidos','section.newarrivals':'Novedades','section.categories':'Nuestras Categorías','section.promo':'Ofertas Especiales','footer.rights':'Todos los derechos reservados.','footer.tagline':'Marketplace premium de productos y servicios digitales.','product.addcart':'Agregar al Carrito','cart.title':'Carrito','cart.empty':'Su carrito está vacío','cart.total':'Total','cart.checkout':'Proceder al Pago','checkout.title':'Pago','checkout.payment':'Método de Pago','checkout.place':'Realizar Pedido','auth.login':'Iniciar Sesión','auth.register':'Crear Cuenta','auth.email':'Correo Electrónico','auth.password':'Contraseña','auth.name':'Nombre Completo','common.loading':'Cargando...','common.success':'Éxito','common.search':'Buscar...','about.title':'Sobre KWASANS DIJITAL','contact.title':'Contáctenos','contact.send':'Enviar Mensaje','blog.title':'Blog','dashboard.title':'Panel de Control' },
  ht: { 'nav.home':'Akèy','nav.shop':'Boutik','nav.collections':'Koleksyon','nav.offers':'Òf','nav.blog':'Blog','nav.about':'Kiyès Nou Ye','nav.contact':'Kontakte Nou','hero.title':'Solisyon Dijital Premium','hero.subtitle':'Ogmante biznis ou ak pwodui ak sèvis dijital klas mondyal.','hero.cta':'Eksplore Sèvis','hero.secondary':'Wè Katalog','slogan':'Pi bon estrateji, plis rezilta.','section.featured':'Sèvis an Vedèt','section.bestsellers':'Pi Bon Vant','section.newarrivals':'Nouvèl Arivaj','section.categories':'Kategori Nou Yo','section.promo':'Òf Espesyal','footer.rights':'Tout dwa rezève.','footer.tagline':'Marketplace premium pou pwodui ak sèvis dijital.','product.addcart':'Ajoute nan Panye','cart.title':'Panye Acha','cart.empty':'Panye ou vid','cart.total':'Total','cart.checkout':'Peye Kounye a','checkout.title':'Peman','checkout.payment':'Fason Peye','checkout.place':'Fè Kòmand','auth.login':'Konekte','auth.register':'Kreye Kont','auth.email':'Adrès Email','auth.password':'Mo de Pas','auth.name':'Non Konplè','common.loading':'Ap chaje...','common.success':'Siksè','common.search':'Chèche...','about.title':'Kiyès KWASANS DIJITAL Ye','contact.title':'Kontakte Nou','contact.send':'Voye Mesaj','blog.title':'Blog','dashboard.title':'Tablo Kontwòl' },
};
const langNames: Record<Lang, string> = { en: 'English', fr: 'Français', es: 'Español', ht: 'Kreyòl' };

const I18nCtx = createContext<any>(null);
function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem('kwasans_lang') as Lang) || 'ht');
  const setLang = useCallback((l: Lang) => { setLangState(l); localStorage.setItem('kwasans_lang', l); }, []);
  const t = useCallback((k: string) => translations[lang]?.[k] || translations.en[k] || k, [lang]);
  return <I18nCtx.Provider value={{ lang, setLang, t }}>{children}</I18nCtx.Provider>;
}
const useI18n = () => useContext(I18nCtx);

// ============ CATALOGUE ============
interface Service { id: string; slug: string; categoryId: string; name: Record<string,string>; shortDesc: Record<string,string>; description: Record<string,string>; price: number; currency: string; originalPrice?: number; image: string; badge?: string; rating: number; reviews: number; featured: boolean; bestSeller: boolean; newArrival: boolean; deliveryDays: number; provisional?: boolean; tags?: string[]; }
const categories = [
  { id:'web-dev', slug:'web-development', name:{en:'Website Development',fr:'Développement Web',es:'Desarrollo Web',ht:'Devlopman Sit Wèb'}, icon:'🌐' },
  { id:'visa-assist', slug:'visa-assistance', name:{en:'Visa/Mastercard Assistance',fr:'Assistance Visa/Mastercard',es:'Asistencia Visa/Mastercard',ht:'Asistans Visa/Mastercard'}, icon:'💳' },
  { id:'cv-career', slug:'cv-career', name:{en:'CV & Career',fr:'CV & Carrière',es:'CV y Carrera',ht:'CV & Karyè'}, icon:'📄' },
  { id:'templates', slug:'digital-templates', name:{en:'Digital Templates',fr:'Modèles Numériques',es:'Plantillas Digitales',ht:'Modèl Dijital'}, icon:'📋' },
  { id:'graphic-design', slug:'graphic-design', name:{en:'Graphic Design',fr:'Design Graphique',es:'Diseño Gráfico',ht:'Design Grafik'}, icon:'🎨' },
  { id:'fb-ads', slug:'facebook-instagram-ads', name:{en:'Facebook & Instagram Ads',fr:'Publicités Facebook & Instagram',es:'Anuncios Facebook e Instagram',ht:'Piblisite Facebook & Instagram'}, icon:'📱' },
  { id:'tiktok-ads', slug:'tiktok-advertising', name:{en:'TikTok Advertising',fr:'Publicité TikTok',es:'Publicidad TikTok',ht:'Piblisite TikTok'}, icon:'🎵' },
  { id:'jeen-ads', slug:'jeen-ads', name:{en:'Jeen Ads',fr:'Jeen Ads',es:'Jeen Ads',ht:'Jeen Ads'}, icon:'📺' },
];
const services: Service[] = [
  { id:'web-1', slug:'business-website', categoryId:'web-dev', name:{en:'Business Website',fr:'Site Vitrine',es:'Sitio Empresarial',ht:'Sit Biznis'}, shortDesc:{en:'Modern responsive business website',fr:'Site vitrine moderne et responsive',es:'Sitio moderno y responsivo',ht:'Sit biznis modèn ak responsif'}, description:{en:'Professional business website with modern design, responsive layout, SEO optimization and contact forms.',fr:'Site web professionnel avec design moderne, responsive, SEO et formulaires de contact.',es:'Sitio web profesional con diseño moderno y SEO.',ht:'Sit wèb pwofesyonèl ak design modèn ak SEO.'}, price:350, currency:'USD', originalPrice:500, image:'web', badge:'Popular', rating:4.8, reviews:24, featured:true, bestSeller:true, newArrival:false, deliveryDays:14, provisional:true },
  { id:'web-2', slug:'ecommerce-website', categoryId:'web-dev', name:{en:'E-Commerce Website',fr:'Site E-Commerce',es:'Tienda Online',ht:'Sit E-Commerce'}, shortDesc:{en:'Complete online store solution',fr:'Solution complète de boutique en ligne',es:'Solución completa de tienda online',ht:'Solisyon boutik an liy konplè'}, description:{en:'Full-featured e-commerce website with product catalog, cart, checkout and payment integration.',fr:'Site e-commerce complet avec catalogue, panier et paiement.',es:'Tienda online completa con catálogo y pagos.',ht:'Sit e-commerce konplè ak peman.'}, price:750, currency:'USD', originalPrice:1000, image:'ecommerce', badge:'Premium', rating:4.9, reviews:18, featured:true, bestSeller:true, newArrival:false, deliveryDays:21, provisional:true },
  { id:'web-3', slug:'landing-page', categoryId:'web-dev', name:{en:'Landing Page',fr:'Page d\'Atterrissage',es:'Landing Page',ht:'Landing Page'}, shortDesc:{en:'High-converting landing page',fr:'Page d\'atterrissage performante',es:'Página de alta conversión',ht:'Landing page ki konvèti'}, description:{en:'High-converting landing page designed to capture leads and drive sales.',fr:'Page d\'atterrissage à fort taux de conversion.',es:'Página de alta conversión para leads.',ht:'Landing page ki konvèti pou leads.'}, price:150, currency:'USD', image:'landing', rating:4.7, reviews:31, featured:false, bestSeller:false, newArrival:true, deliveryDays:5, provisional:true },
  { id:'visa-1', slug:'visa-application-guide', categoryId:'visa-assist', name:{en:'Visa Card Application Guide',fr:'Guide Demande Carte Visa',es:'Guía Solicitud Visa',ht:'Gid Demann Kat Visa'}, shortDesc:{en:'Step-by-step Visa application help',fr:'Aide demande Visa étape par étape',es:'Ayuda solicitud Visa',ht:'Ede demann Visa etap pa etap'}, description:{en:'Complete step-by-step guidance for your Visa card application process.',fr:'Guide complet pour votre demande de carte Visa.',es:'Guía completa para solicitud Visa.',ht:'Gid konplè pou demann kat Visa ou.'}, price:50, currency:'USD', image:'visa', rating:4.5, reviews:42, featured:true, bestSeller:true, newArrival:false, deliveryDays:3 },
  { id:'cv-1', slug:'professional-cv', categoryId:'cv-career', name:{en:'Professional CV Design',fr:'Design CV Professionnel',es:'Diseño CV Profesional',ht:'Design CV Pwofesyonèl'}, shortDesc:{en:'ATS-friendly professional CV',fr:'CV professionnel compatible ATS',es:'CV profesional compatible ATS',ht:'CV pwofesyonèl konpatib ATS'}, description:{en:'ATS-friendly professional CV designed to get you noticed by recruiters.',fr:'CV professionnel compatible ATS pour attirer les recruteurs.',es:'CV profesional para destacar ante reclutadores.',ht:'CV pwofesyonèl pou atire rekritè yo.'}, price:75, currency:'USD', originalPrice:100, image:'cv', badge:'Hot', rating:4.9, reviews:56, featured:true, bestSeller:true, newArrival:false, deliveryDays:3, provisional:true },
  { id:'tmpl-1', slug:'social-media-kit', categoryId:'templates', name:{en:'Social Media Template Kit',fr:'Kit Templates Réseaux Sociaux',es:'Kit Plantillas Redes Sociales',ht:'Kit Modèl Rezo Sosyal'}, shortDesc:{en:'50+ social media templates',fr:'50+ templates réseaux sociaux',es:'50+ plantillas redes sociales',ht:'50+ modèl rezo sosyal'}, description:{en:'50+ professional social media templates for Instagram, Facebook and more.',fr:'50+ templates professionnels pour réseaux sociaux.',es:'50+ plantillas para redes sociales.',ht:'50+ modèl pou rezo sosyal.'}, price:35, currency:'USD', image:'social-kit', badge:'Best Value', rating:4.8, reviews:67, featured:true, bestSeller:true, newArrival:false, deliveryDays:1, provisional:true },
  { id:'gd-1', slug:'logo-design', categoryId:'graphic-design', name:{en:'Logo Design',fr:'Design de Logo',es:'Diseño de Logo',ht:'Design Logo'}, shortDesc:{en:'Custom professional logo',fr:'Logo professionnel personnalisé',es:'Logo profesional personalizado',ht:'Logo pwofesyonèl pèsonalize'}, description:{en:'Custom professional logo design with multiple concepts and revisions.',fr:'Design de logo personnalisé avec plusieurs concepts.',es:'Logo personalizado con múltiples conceptos.',ht:'Design logo pèsonalize ak plizyè konsèp.'}, price:120, currency:'USD', originalPrice:180, image:'logo', badge:'Popular', rating:4.9, reviews:48, featured:true, bestSeller:true, newArrival:false, deliveryDays:5, provisional:true },
  { id:'fb-1', slug:'fb-ads-starter', categoryId:'fb-ads', name:{en:'Facebook Ads Starter',fr:'Pack Pub Facebook Starter',es:'Pack Anuncios Facebook',ht:'Pak Pib Facebook'}, shortDesc:{en:'Complete FB ads setup - 1 month',fr:'Configuration pub Facebook - 1 mois',es:'Configuración anuncios FB - 1 mes',ht:'Konfigirasyon pib Facebook - 1 mwa'}, description:{en:'Complete Facebook advertising setup for 1 month.',fr:'Configuration complète publicité Facebook 1 mois.',es:'Configuración completa de publicidad Facebook.',ht:'Konfigirasyon konplè piblisite Facebook 1 mwa.'}, price:200, currency:'USD', image:'fb-ads', badge:'Starter', rating:4.7, reviews:33, featured:true, bestSeller:true, newArrival:false, deliveryDays:3 },
  { id:'tt-1', slug:'tiktok-ads-basic', categoryId:'tiktok-ads', name:{en:'TikTok Ads Basic',fr:'Pub TikTok Basique',es:'Anuncios TikTok Básico',ht:'Pib TikTok Bazik'}, shortDesc:{en:'Basic TikTok ad campaign',fr:'Campagne pub TikTok basique',es:'Campaña TikTok básica',ht:'Kanpay pib TikTok bazik'}, description:{en:'Basic TikTok advertising campaign with video ad creation.',fr:'Campagne publicitaire TikTok avec création vidéo.',es:'Campaña TikTok con creación de video.',ht:'Kanpay piblisite TikTok ak videyo.'}, price:180, currency:'USD', image:'tiktok', rating:4.6, reviews:19, featured:true, bestSeller:false, newArrival:true, deliveryDays:5 },
  // Jeen Ads - Packs avec estimations (prix en HTG)
  { id:'jeen-week', slug:'jeen-ads-week', categoryId:'jeen-ads', name:{en:'Jeen Ads - 1 Week Pack',fr:'Jeen Ads - Pack 1 Semaine',es:'Jeen Ads - Pack 1 Semana',ht:'Jeen Ads - Pak 1 Semèn'}, shortDesc:{en:'1 week advertising campaign',fr:'Campagne pub 1 semaine',es:'Campaña publicitaria 1 semana',ht:'Kanpay piblisite 1 semèn'}, description:{en:'1 week Jeen Ads campaign. Estimated reach: 5,000-10,000 views. Includes ad creation and basic targeting.',fr:'Campagne Jeen Ads 1 semaine. Portée estimée : 5 000-10 000 vues. Inclut création pub et ciblage basique.',es:'Campaña Jeen Ads 1 semana. Alcance estimado: 5,000-10,000 vistas.',ht:'Kanpay Jeen Ads 1 semèn. Estimasyon: 5,000-10,000 vwayaj. Gen kreyasyon piblisite ak ciblage bazik.'}, price:1500, currency:'HTG', image:'jeen-week', badge:'1 Week', rating:4.5, reviews:8, featured:true, bestSeller:false, newArrival:true, deliveryDays:7, tags:['jeen','week','advertising'] },
  { id:'jeen-month', slug:'jeen-ads-month', categoryId:'jeen-ads', name:{en:'Jeen Ads - 1 Month Pack',fr:'Jeen Ads - Pack 1 Mois',es:'Jeen Ads - Pack 1 Mes',ht:'Jeen Ads - Pak 1 Mwa'}, shortDesc:{en:'1 month advertising campaign',fr:'Campagne pub 1 mois',es:'Campaña publicitaria 1 mes',ht:'Kanpay piblisite 1 mwa'}, description:{en:'1 month Jeen Ads campaign. Estimated reach: 25,000-50,000 views. Includes ad creation, advanced targeting and weekly reports.',fr:'Campagne Jeen Ads 1 mois. Portée estimée : 25 000-50 000 vues. Inclut création pub, ciblage avancé et rapports hebdomadaires.',es:'Campaña Jeen Ads 1 mes. Alcance estimado: 25,000-50,000 vistas.',ht:'Kanpay Jeen Ads 1 mwa. Estimasyon: 25,000-50,000 vwayaj. Gen kreyasyon piblisite, ciblage avanse ak rapò chak semèn.'}, price:5000, currency:'HTG', image:'jeen-month', badge:'1 Month', rating:4.7, reviews:12, featured:true, bestSeller:true, newArrival:false, deliveryDays:30, tags:['jeen','month','advertising'] },
];

// ============ CONTEXTS ============
const CartCtx = createContext<any>(null);
function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<any[]>(() => { const s = localStorage.getItem('kwasans_cart'); return s ? JSON.parse(s) : []; });
  const addToCart = (svc: Service) => setItems(prev => { const n = prev.find(i=>i.service.id===svc.id) ? prev.map(i=>i.service.id===svc.id?{...i,quantity:i.quantity+1}:i) : [...prev,{service:svc,quantity:1}]; localStorage.setItem('kwasans_cart',JSON.stringify(n)); return n; });
  const removeFromCart = (id: string) => setItems(prev => { const n = prev.filter(i=>i.service.id!==id); localStorage.setItem('kwasans_cart',JSON.stringify(n)); return n; });
  const updateQuantity = (id: string, q: number) => { if(q<=0){removeFromCart(id);return;} setItems(prev => { const n = prev.map(i=>i.service.id===id?{...i,quantity:q}:i); localStorage.setItem('kwasans_cart',JSON.stringify(n)); return n; }); };
  const clearCart = () => { setItems([]); localStorage.setItem('kwasans_cart','[]'); };
  const total = items.reduce((s,i) => s + i.service.price * i.quantity, 0);
  const itemCount = items.reduce((s,i) => s + i.quantity, 0);
  return <CartCtx.Provider value={{items,addToCart,removeFromCart,updateQuantity,clearCart,total,itemCount}}>{children}</CartCtx.Provider>;
}
const useCart = () => useContext(CartCtx);

const AuthCtx = createContext<any>(null);
function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(() => { const s = localStorage.getItem('kwasans_user'); return s ? JSON.parse(s) : null; });
  const login = async (email: string) => { const u = { id:'1', name:email.split('@')[0], email, role: email==='admin@kwasans.com'?'admin':'customer' }; setUser(u); localStorage.setItem('kwasans_user',JSON.stringify(u)); };
  const logout = () => { setUser(null); localStorage.removeItem('kwasans_user'); };
  return <AuthCtx.Provider value={{user,login,logout,isAuthenticated:!!user,isAdmin:user?.role==='admin'}}>{children}</AuthCtx.Provider>;
}
const useAuth = () => useContext(AuthCtx);

// ============ SERVICE CARD ============
// Taux de change BRH officiel (Banque de la République d'Haïti)
const BRH_RATE = 130.87; // 1 USD = 130.87 HTG

const gradients: Record<string,string> = { web:'linear-gradient(135deg,#1a1a2e,#0f3460)', ecommerce:'linear-gradient(135deg,#0f3460,#e94560)', landing:'linear-gradient(135deg,#2d3436,#636e72)', visa:'linear-gradient(135deg,#00b894,#00cec9)', cv:'linear-gradient(135deg,#2d3436,#dfe6e9)', 'social-kit':'linear-gradient(135deg,#e84393,#fd79a8)', logo:'linear-gradient(135deg,#d4a017,#f5e08a)', 'fb-ads':'linear-gradient(135deg,#1877f2,#42a5f5)', tiktok:'linear-gradient(135deg,#010101,#ee1d52)', 'jeen-week':'linear-gradient(135deg,#ff6b35,#ffa500)', 'jeen-month':'linear-gradient(135deg,#ff4500,#ff8c00)' };
const catIcons: Record<string,string> = { 'web-dev':'🌐','visa-assist':'💳','cv-career':'📄',templates:'📋','graphic-design':'🎨','fb-ads':'📱','tiktok-ads':'🎵','jeen-ads':'📺' };

function ServiceCard({ service, index=0 }: { service: Service; index?: number }) {
  const { addToCart } = useCart();
  const { lang } = useI18n();
  const name = service.name[lang] || service.name.en;
  const shortDesc = service.shortDesc[lang] || service.shortDesc.en;
  const icon = catIcons[service.categoryId]||'📦';
  return (
    <div className="card-premium group" style={{animationDelay:`${index*0.1}s`}}>
      <Link to={`/service/${service.slug}`} className="block relative overflow-hidden">
        <div className="aspect-[16/10] relative" style={{background:gradients[service.image]||'linear-gradient(135deg,#1a1a1a,#2a2a2a)'}}>
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <span className="text-6xl mb-2 group-hover:scale-110 transition-transform">{icon}</span>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <h4 className="text-white font-bold text-sm line-clamp-1 mb-1">{name}</h4>
              <div className="flex items-center justify-between">
                <span className="text-gold-400 font-bold">${service.price} <span className="text-xs text-white/60">{service.currency}</span></span>
                {service.originalPrice && <span className="text-xs text-white/40 line-through">${service.originalPrice}</span>}
              </div>
            </div>
          </div>
          {service.badge && <span className="absolute top-3 left-3 px-3 py-1 bg-gold-500 text-luxury-black text-xs font-bold rounded-full">{service.badge}</span>}
        </div>
      </Link>
      <div className="p-5 space-y-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5"><Star size={12} className="fill-gold-400 text-gold-400" /><span className="text-xs text-white/70">{service.rating}</span></div>
          <span className="text-xs text-white/40">({service.reviews})</span>
          <div className="ml-auto flex items-center gap-1 text-xs text-white/40"><Clock size={11} /><span>{service.deliveryDays}d</span></div>
        </div>
        <Link to={`/service/${service.slug}`}><h3 className="font-semibold text-white group-hover:text-gold-400 transition-colors line-clamp-1">{name}</h3></Link>
        <p className="text-sm text-white/50 line-clamp-2">{shortDesc}</p>
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-lg font-bold text-gold-400">${service.price}</span>
            <span className="text-xs text-white/40 ml-1">{service.currency}</span>
            {service.originalPrice && <span className="text-xs text-white/30 line-through ml-2">${service.originalPrice}</span>}
          </div>
          <button onClick={() => addToCart(service)} className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-luxury-black transition-all"><ShoppingCart size={16} /></button>
        </div>
      </div>
    </div>
  );
}

// ============ HEADER ============
function Header() {
  const { t, lang, setLang } = useI18n();
  const { itemCount } = useCart();
  const { isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navLinks = [{to:'/',label:t('nav.home')},{to:'/shop',label:t('nav.shop')},{to:'/collections',label:t('nav.collections')},{to:'/offers',label:t('nav.offers')},{to:'/blog',label:t('nav.blog')},{to:'/about',label:t('nav.about')},{to:'/contact',label:t('nav.contact')}];
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-luxury-black/95 backdrop-blur-xl border-b border-white/5">
      <div className="container-premium flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 via-teal-400 to-blue-600 flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-green-500/20">K</div>
          <div className="hidden sm:block"><span className="text-lg font-bold text-white">KWASANS</span><span className="text-lg font-bold text-gradient-gold ml-1">DIJITAL</span></div>
        </Link>
        <nav className="hidden lg:flex items-center gap-6">{navLinks.map(l=><Link key={l.to} to={l.to} className="text-sm text-white/70 hover:text-gold-400 transition-colors">{l.label}</Link>)}</nav>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button onClick={()=>setLangOpen(!langOpen)} className="flex items-center gap-1 p-2 text-white/70 hover:text-gold-400 transition-colors"><Globe size={18} /><span className="hidden sm:inline text-xs uppercase">{lang}</span></button>
            {langOpen && <div className="absolute right-0 top-full mt-2 bg-luxury-gray border border-white/10 rounded-xl overflow-hidden shadow-2xl min-w-[140px] z-50">{(Object.entries(langNames) as [Lang,string][]).map(([c,n])=><button key={c} onClick={()=>{setLang(c);setLangOpen(false);}} className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gold-500/10 transition-colors ${lang===c?'text-gold-400':'text-white/70'}`}>{n}</button>)}</div>}
          </div>
          <Link to="/cart" className="relative p-2 text-white/70 hover:text-gold-400 transition-colors"><ShoppingCart size={20} />{itemCount>0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold-500 text-luxury-black text-xs font-bold rounded-full flex items-center justify-center">{itemCount}</span>}</Link>
          <Link to={isAuthenticated?'/dashboard':'/login'} className="hidden sm:flex p-2 text-white/70 hover:text-gold-400 transition-colors"><User size={20} /></Link>
          <button onClick={()=>setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-white/70 hover:text-gold-400">{mobileOpen?<X size={24}/>:<Menu size={24}/>}</button>
        </div>
      </div>
      {mobileOpen && <nav className="lg:hidden bg-luxury-dark border-t border-white/5"><div className="px-4 py-6 space-y-1">{navLinks.map(l=><Link key={l.to} to={l.to} onClick={()=>setMobileOpen(false)} className="block px-4 py-3 text-white/70 hover:text-gold-400 hover:bg-white/5 rounded-lg">{l.label}</Link>)}</div></nav>}
    </header>
  );
}

// ============ FOOTER ============
function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/50940593573"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 transition-all hover:scale-110 group"
      aria-label="Support WhatsApp"
    >
      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      <span className="absolute right-full mr-3 px-3 py-2 bg-luxury-gray text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
        Support WhatsApp
      </span>
    </a>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-luxury-dark border-t border-white/5">
      <div className="container-premium section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2"><div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 via-teal-400 to-blue-600 flex items-center justify-center font-bold text-white text-lg">K</div><div><span className="text-lg font-bold text-white">KWASANS</span><span className="text-lg font-bold text-gradient-gold ml-1">DIJITAL</span></div></Link>
            <p className="text-white/50 text-sm">{t('footer.tagline')}</p>
            <p className="text-gold-400 text-sm italic">"{t('slogan')}"</p>
            <div className="flex gap-3">
              <a href="https://wa.me/50940593573" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-green-400 hover:border-green-500/50 transition-all"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-500/50 transition-all"><Facebook size={16}/></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-500/50 transition-all"><Instagram size={16}/></a>
            </div>
          </div>
          <div><h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4><ul className="space-y-2.5">{categories.slice(0,5).map(c=><li key={c.id}><Link to={`/shop?category=${c.slug}`} className="text-white/50 hover:text-gold-400 text-sm transition-colors">{c.name.en}</Link></li>)}</ul></div>
          <div><h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Links</h4><ul className="space-y-2.5"><li><Link to="/about" className="text-white/50 hover:text-gold-400 text-sm">{t('nav.about')}</Link></li><li><Link to="/blog" className="text-white/50 hover:text-gold-400 text-sm">{t('nav.blog')}</Link></li><li><Link to="/contact" className="text-white/50 hover:text-gold-400 text-sm">{t('nav.contact')}</Link></li><li><Link to="/collections" className="text-white/50 hover:text-gold-400 text-sm">{t('nav.collections')}</Link></li><li><Link to="/offers" className="text-white/50 hover:text-gold-400 text-sm">{t('nav.offers')}</Link></li></ul></div>
          <div className="space-y-4">
            <div><h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4><ul className="space-y-3"><li><a href="mailto:kwasansdijital@gmail.com" className="flex items-center gap-2 text-white/50 hover:text-gold-400 text-sm transition-colors"><Mail size={14} className="text-gold-400"/>kwasansdijital@gmail.com</a></li><li><a href="https://wa.me/50940593573" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/50 hover:text-green-400 text-sm transition-colors"><Phone size={14} className="text-green-400"/>+509 4059 3573</a></li><li className="flex items-center gap-2 text-white/50 text-sm"><MapPin size={14} className="text-gold-400"/>Haiti</li></ul></div>
            <div><h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Newsletter</h4><form className="flex gap-2" onSubmit={e=>e.preventDefault()}><input type="email" placeholder="Email" className="input-premium text-sm flex-1"/><button type="submit" className="btn-primary text-sm px-4">OK</button></form></div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"><p className="text-white/40 text-sm">© {new Date().getFullYear()} KWASANS DIJITAL. {t('footer.rights')}</p><div className="flex gap-6"><a href="#" className="text-white/40 hover:text-gold-400 text-sm">Privacy</a><a href="#" className="text-white/40 hover:text-gold-400 text-sm">Terms</a></div></div>
      </div>
    </footer>
  );
}

// ============ PAGES ============
function HomePage() {
  const { t } = useI18n();
  const featured = services.filter(s=>s.featured).slice(0,8);
  const bestSellers = services.filter(s=>s.bestSeller).slice(0,4);
  const newArrivals = services.filter(s=>s.newArrival).slice(0,4);
  return (
    <main>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-black via-luxury-dark to-luxury-black"/>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse"/>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay:'1s'}}/>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay:'2s'}}/>
        </div>
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:'radial-gradient(circle at 2px 2px, rgba(0,255,150,0.3) 1px, transparent 0)',backgroundSize:'50px 50px'}}/>
        <div className="container-premium relative z-10 text-center py-32">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/10 border border-gold-500/20 rounded-full mb-8"><Sparkles size={14} className="text-gold-400"/><span className="text-sm text-gold-400 font-medium">Premium Digital Solutions</span></div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">{t('hero.title')}</h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10">{t('hero.subtitle')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/shop" className="btn-primary text-lg px-10 py-4">{t('hero.cta')} <ArrowRight size={20}/></Link>
            <Link to="/collections" className="btn-secondary text-lg px-10 py-4">{t('hero.secondary')}</Link>
          </div>
          <p className="mt-12 text-gold-400/80 italic text-lg">"{t('slogan')}"</p>
        </div>
      </section>
      <section className="section-padding bg-luxury-dark border-y border-white/5">
        <div className="container-premium grid grid-cols-1 md:grid-cols-3 gap-8">
          {[{icon:Shield,title:'Secure Payments',desc:'Protected with Freda Pay'},{icon:Zap,title:'Fast Delivery',desc:'Digital products instantly'},{icon:Award,title:'Premium Quality',desc:'World-class services'}].map((f,i)=>(
            <div key={i} className="flex items-center gap-4 p-6 rounded-2xl bg-luxury-gray/50 border border-white/5"><div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-400"><f.icon size={24}/></div><div><h3 className="font-semibold text-white mb-1">{f.title}</h3><p className="text-sm text-white/50">{f.desc}</p></div></div>
          ))}
        </div>
      </section>
      <section className="section-padding">
        <div className="container-premium">
          <div className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('section.categories')}</h2><p className="text-white/50">Explore our premium digital services</p></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map(c=>(<Link key={c.id} to={`/shop?category=${c.slug}`} className="block p-6 rounded-2xl bg-luxury-gray border border-white/5 hover:border-gold-500/50 transition-all group text-center"><span className="text-4xl mb-3 block group-hover:scale-110 transition-transform">{c.icon}</span><h3 className="font-semibold text-white text-sm group-hover:text-gold-400 transition-colors line-clamp-1">{c.name.en}</h3></Link>))}
          </div>
        </div>
      </section>
      <section className="section-padding bg-luxury-dark/50">
        <div className="container-premium">
          <div className="flex items-center justify-between mb-10"><div><h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{t('section.featured')}</h2><p className="text-white/50">Handpicked premium services</p></div><Link to="/shop" className="hidden sm:flex items-center gap-2 text-gold-400 font-medium">View All <ArrowRight size={16}/></Link></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{featured.map((s,i)=><ServiceCard key={s.id} service={s} index={i}/>)}</div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-premium">
          <div className="flex items-center justify-between mb-10"><div><h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{t('section.bestsellers')}</h2><p className="text-white/50">Most popular services</p></div></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{bestSellers.map((s,i)=><ServiceCard key={s.id} service={s} index={i}/>)}</div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-premium">
          <div className="relative rounded-3xl overflow-hidden p-12 md:p-16 text-center" style={{background:'linear-gradient(135deg,#0a0a0a,#1a1a1a,#0a0a0a)'}}>
            <div className="absolute inset-0 opacity-20"><div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-gold-500/20 via-transparent to-gold-500/20"/></div>
            <div className="relative z-10"><h2 className="text-3xl md:text-5xl font-bold text-white mb-4"><span className="text-gradient-gold">Special Offers</span></h2><p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">Get premium services at exclusive prices.</p><Link to="/offers" className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2">{t('section.promo')} <ArrowRight size={20}/></Link></div>
          </div>
        </div>
      </section>
      <section className="section-padding bg-luxury-dark/50">
        <div className="container-premium">
          <div className="flex items-center justify-between mb-10"><div><h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{t('section.newarrivals')}</h2><p className="text-white/50">Fresh services just added</p></div></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{newArrivals.map((s,i)=><ServiceCard key={s.id} service={s} index={i}/>)}</div>
        </div>
      </section>
    </main>
  );
}

function ShopPage() {
  const { t, lang } = useI18n();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get('search')||'');
  const [cat, setCat] = useState(params.get('category')||'');
  const filtered = services.filter(s => {
    if (cat && s.categoryId !== cat && !categories.find(c=>c.slug===cat)?.id.split('-').some(p=>s.categoryId.includes(p))) return false;
    if (search) { const q=search.toLowerCase(); if(!Object.values(s.name).some((n: string)=>n.toLowerCase().includes(q))&&!s.tags?.some((tag: string)=>tag.includes(q))) return false; }
    return true;
  });
  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{t('nav.shop')}</h1>
        <p className="text-white/50 mb-8">{filtered.length} services</p>
        <div className="mb-8"><input type="text" value={search} onChange={e=>setSearch(e.target.value)} placeholder={t('common.search')} className="input-premium pl-12 relative"/><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18}/></div>
        <div className="flex flex-wrap gap-2 mb-8">
          <button onClick={()=>setCat('')} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${!cat?'bg-gold-500 text-luxury-black':'bg-white/5 text-white/70 hover:bg-white/10'}`}>All</button>
          {categories.map(c=><button key={c.id} onClick={()=>setCat(c.id)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${cat===c.id?'bg-gold-500 text-luxury-black':'bg-white/5 text-white/70 hover:bg-white/10'}`}>{c.icon} {c.name[lang as keyof typeof c.name]||c.name.en}</button>)}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{filtered.map((s,i)=><ServiceCard key={s.id} service={s} index={i}/>)}</div>
        {filtered.length===0 && <div className="text-center py-20"><p className="text-white/40 text-lg">No services found.</p></div>}
      </div>
    </main>
  );
}

function ServiceDetailPage() {
  const { slug } = useParams();
  const { lang, t } = useI18n();
  const { addToCart } = useCart();
  const service = services.find(s=>s.slug===slug);
  if (!service) return <main className="pt-24 min-h-screen flex items-center justify-center"><div className="text-center"><h1 className="text-2xl font-bold text-white mb-4">Service not found</h1><Link to="/shop" className="btn-primary">Back to Shop</Link></div></main>;
  const name = service.name[lang]||service.name.en;
  const desc = service.description[lang]||service.description.en;
  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <Link to="/shop" className="inline-flex items-center gap-2 text-white/50 hover:text-gold-400 mb-8"><ArrowRight size={16} className="rotate-180"/> Back</Link>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden flex items-center justify-center border border-white/10" style={{background:gradients[service.image]||'linear-gradient(135deg,#1a1a1a,#2a2a2a)'}}>
            <span className="text-8xl opacity-40">{catIcons[service.categoryId]||'📦'}</span>
          </div>
          <div className="space-y-6">
            {service.badge && <span className="inline-block px-3 py-1 bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold rounded-full">{service.badge}</span>}
            <h1 className="text-3xl md:text-4xl font-bold text-white">{name}</h1>
            <div className="flex items-center gap-4 text-sm"><div className="flex items-center gap-1"><Star size={16} className="fill-gold-400 text-gold-400"/><span className="text-white">{service.rating}</span><span className="text-white/40">({service.reviews})</span></div><div className="flex items-center gap-1 text-white/40"><Clock size={14}/>{service.deliveryDays} days</div></div>
            <p className="text-white/60 leading-relaxed text-lg">{desc}</p>
            <div className="space-y-3">{['Professional quality','Revision included','Source files provided','Satisfaction guaranteed'].map((f,i)=><div key={i} className="flex items-center gap-3"><div className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center"><CheckCircle size={12} className="text-gold-400"/></div><span className="text-white/70 text-sm">{f}</span></div>)}</div>
            <div className="p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-baseline gap-3"><span className="text-4xl font-bold text-gold-400">${service.price}</span><span className="text-white/40">{service.currency}</span>{service.originalPrice && <span className="text-lg text-white/30 line-through">${service.originalPrice}</span>}</div>
              {service.provisional && <p className="text-xs text-white/40 italic">* Provisional price</p>}
              <button onClick={()=>addToCart(service)} className="btn-primary w-full text-lg py-4"><ShoppingCart size={20}/> {t('product.addcart')}</button>
              <div className="flex items-center gap-2 text-xs text-white/40"><Shield size={14}/> Secure payment with Freda Pay</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function CartPage() {
  const { t, lang } = useI18n();
  const { items, removeFromCart, updateQuantity, total, itemCount } = useCart();
  if (items.length===0) return <main className="pt-24 min-h-screen flex items-center justify-center"><div className="text-center"><ShoppingBag size={64} className="mx-auto text-white/20 mb-6"/><h1 className="text-2xl font-bold text-white mb-3">{t('cart.empty')}</h1><Link to="/shop" className="btn-primary">Browse Services</Link></div></main>;
  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <h1 className="text-3xl font-bold text-white mb-8">{t('cart.title')} ({itemCount})</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item: any)=>{const name=item.service.name[lang as keyof typeof item.service.name]||item.service.name.en;return(
              <div key={item.service.id} className="flex items-center gap-4 p-4 bg-luxury-gray rounded-xl border border-white/5">
                <div className="w-20 h-20 rounded-lg bg-luxury-dark flex items-center justify-center text-2xl shrink-0">{catIcons[item.service.categoryId]||'📦'}</div>
                <div className="flex-1 min-w-0"><Link to={`/service/${item.service.slug}`} className="font-semibold text-white hover:text-gold-400 line-clamp-1">{name}</Link><p className="text-gold-400 font-bold mt-1">${item.service.price} {item.service.currency}</p></div>
                <div className="flex items-center gap-2"><button onClick={()=>updateQuantity(item.service.id,item.quantity-1)} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/60"><Minus size={14}/></button><span className="w-8 text-center text-white">{item.quantity}</span><button onClick={()=>updateQuantity(item.service.id,item.quantity+1)} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/60"><Plus size={14}/></button></div>
                <button onClick={()=>removeFromCart(item.service.id)} className="p-2 text-white/30 hover:text-red-400"><Trash2 size={18}/></button>
              </div>
            );})}
          </div>
          <div className="p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
            <h3 className="text-lg font-semibold text-white">Order Summary</h3>
            <div className="border-t border-white/10 pt-3 flex justify-between"><span className="text-white font-semibold">{t('cart.total')}</span><span className="text-xl font-bold text-gold-400">${total.toFixed(2)}</span></div>
            <Link to="/checkout" className="btn-primary w-full flex items-center justify-center gap-2">{t('cart.checkout')} <ArrowRight size={18}/></Link>
            <Link to="/shop" className="block text-center text-sm text-white/50 hover:text-gold-400">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </main>
  );
}

function CheckoutPage() {
  const { t, lang } = useI18n();
  const { items, total, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [method, setMethod] = useState<'moncash'|'natcash'|'carte'>('moncash');
  const [processing, setProcessing] = useState(false);
  const [complete, setComplete] = useState(false);

  // Calcul du total avec conversion automatique selon le mode de paiement
  const calculateTotal = () => {
    let totalUSD = 0;
    let totalHTG = 0;
    
    items.forEach((item: any) => {
      const price = item.service.price;
      const currency = item.service.currency;
      const qty = item.quantity;
      
      if (currency === 'USD') {
        totalUSD += price * qty;
      } else {
        totalHTG += price * qty;
      }
    });
    
    // Si paiement par carte, tout en USD
    if (method === 'carte') {
      const htgToUSD = totalHTG / BRH_RATE;
      return {
        amount: totalUSD + htgToUSD,
        currency: 'USD',
        display: `$${(totalUSD + htgToUSD).toFixed(2)} USD`
      };
    }
    
    // Si paiement par MonCash/NatCash, tout en HTG
    const usdToHTG = totalUSD * BRH_RATE;
    const finalHTG = totalHTG + usdToHTG;
    return {
      amount: finalHTG,
      currency: 'HTG',
      display: `${Math.round(finalHTG).toLocaleString()} HTG`
    };
  };

  const paymentTotal = calculateTotal();

  if (!isAuthenticated) { navigate('/login'); return null; }
  if (items.length===0 && !complete) { navigate('/cart'); return null; }
  if (complete) return <main className="pt-24 min-h-screen flex items-center justify-center"><div className="text-center"><div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6"><CheckCircle size={40} className="text-green-400"/></div><h1 className="text-3xl font-bold text-white mb-3">{t('common.success')}</h1><p className="text-white/50 mb-8">Order placed successfully!</p><div className="space-y-3"><button onClick={()=>navigate('/dashboard')} className="btn-primary w-full">View Orders</button><button onClick={()=>navigate('/shop')} className="btn-ghost w-full">Continue Shopping</button></div></div></main>;
  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <h1 className="text-3xl font-bold text-white mb-8">{t('checkout.title')}</h1>
        <form onSubmit={e=>{e.preventDefault();setProcessing(true);setTimeout(()=>{setProcessing(false);setComplete(true);clearCart();},2000);}} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-lg font-semibold text-white">Contact</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><input type="text" required placeholder="First Name" className="input-premium"/><input type="text" required placeholder="Last Name" className="input-premium"/></div>
              <input type="email" required placeholder={t('auth.email')} className="input-premium"/>
              <input type="tel" placeholder="Phone" className="input-premium"/>
            </div>
            <div className="p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2"><CreditCard size={20} className="text-gold-400"/>{t('checkout.payment')}</h3>
              <div className="grid grid-cols-3 gap-3">
                {[{id:'moncash',label:'MonCash',icon:'📱'},{id:'natcash',label:'NatCash',icon:'💰'},{id:'carte',label:'Card',icon:'💳'}].map(m=>(
                  <button key={m.id} type="button" onClick={()=>setMethod(m.id as any)} className={`p-4 rounded-xl border text-center transition-all ${method===m.id?'bg-gold-500/10 border-gold-500/50 text-gold-400':'bg-luxury-dark border-white/10 text-white/60'}`}><span className="text-2xl block mb-1">{m.icon}</span><span className="text-sm font-medium">{m.label}</span></button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs text-white/40"><Lock size={12}/> Secured by Freda Pay</div>
            </div>
          </div>
          <div className="p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
            <h3 className="text-lg font-semibold text-white">Summary</h3>
            <div className="space-y-2">{items.map((i: any)=><div key={i.service.id} className="flex justify-between text-sm"><span className="text-white/60 truncate mr-2">{i.service.name[lang as keyof typeof i.service.name]||i.service.name.en} ×{i.quantity}</span><span className="text-white">${(i.service.price*i.quantity).toFixed(2)}</span></div>)}</div>
            <div className="border-t border-white/10 pt-3 space-y-1">
              <div className="flex justify-between text-xs text-white/40"><span>Taux BRH</span><span>1 USD = {BRH_RATE} HTG</span></div>
              <div className="flex justify-between text-xs text-white/40"><span>Mode</span><span>{method==='carte'?'Carte → USD':'MonCash/NatCash → HTG'}</span></div>
            </div>
            <div className="border-t border-white/10 pt-3 flex justify-between font-bold text-lg"><span className="text-white">{t('cart.total')}</span><span className="text-gold-400">{paymentTotal.display}</span></div>
            <button type="submit" disabled={processing} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">{processing?<><Loader2 size={18} className="animate-spin"/>Processing...</>:<><Shield size={18}/>{t('checkout.place')}</>}</button>
          </div>
        </form>
      </div>
    </main>
  );
}

function LoginPage() {
  const { t } = useI18n();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); setLoading(true); await login(email, password); setLoading(false); navigate('/dashboard'); };
  return (
    <main className="pt-24 min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 bg-luxury-gray rounded-2xl border border-white/10">
        <div className="text-center mb-8"><h1 className="text-2xl font-bold text-white mb-2">{t('auth.login')}</h1><p className="text-white/50 text-sm">Welcome to KWASANS DIJITAL</p></div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder={t('auth.email')} className="input-premium" required/>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder={t('auth.password')} className="input-premium" required/>
          <button type="submit" disabled={loading} className="btn-primary w-full py-4 disabled:opacity-50">{loading?t('common.loading'):t('auth.login')}</button>
        </form>
        <p className="mt-6 text-center text-sm text-white/50">No account? <Link to="/register" className="text-gold-400 font-medium">{t('auth.register')}</Link></p>
      </div>
    </main>
  );
}

function RegisterPage() {
  const { t } = useI18n();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); await login(email, password); navigate('/dashboard'); };
  return (
    <main className="pt-24 min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 bg-luxury-gray rounded-2xl border border-white/10">
        <div className="text-center mb-8"><h1 className="text-2xl font-bold text-white mb-2">{t('auth.register')}</h1><p className="text-white/50 text-sm">Join KWASANS DIJITAL</p></div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder={t('auth.name')} className="input-premium" required/>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder={t('auth.email')} className="input-premium" required/>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder={t('auth.password')} className="input-premium" required/>
          <button type="submit" className="btn-primary w-full py-4">{t('auth.register')}</button>
        </form>
        <p className="mt-6 text-center text-sm text-white/50">Have an account? <Link to="/login" className="text-gold-400 font-medium">{t('auth.login')}</Link></p>
      </div>
    </main>
  );
}

function DashboardPage() {
  const { t } = useI18n();
  const { user, logout } = useAuth();
  if (!user) return null;
  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <h1 className="text-3xl font-bold text-white mb-2">{t('dashboard.title')}</h1>
        <p className="text-white/50 mb-10">Welcome back, {user.name}!</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[{icon:ShoppingBag,label:'Orders',value:'3',color:'text-gold-400'},{icon:Download,label:'Downloads',value:'2',color:'text-green-400'},{icon:Clock,label:'Pending',value:'1',color:'text-blue-400'},{icon:CheckCircle,label:'Completed',value:'2',color:'text-emerald-400'}].map((s,i)=>(
            <div key={i} className="p-6 bg-luxury-gray rounded-xl border border-white/5"><s.icon size={24} className={`${s.color} mb-3`}/><p className="text-2xl font-bold text-white">{s.value}</p><p className="text-sm text-white/50">{s.label}</p></div>
          ))}
        </div>
        <div className="mt-8"><button onClick={logout} className="flex items-center gap-2 px-4 py-2 text-white/50 hover:text-red-400 transition-colors"><LogOut size={18}/> Sign Out</button></div>
      </div>
    </main>
  );
}

function AboutPage() {
  const { t } = useI18n();
  return (
    <main className="pt-24 min-h-screen">
      <section className="section-padding">
        <div className="container-premium text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t('about.title')}</h1>
          <p className="text-lg text-white/60 max-w-3xl mx-auto mb-12">We are a premium digital marketplace offering world-class products and services.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{icon:Target,title:'Mission',desc:'Empowering businesses with premium digital solutions.'},{icon:Users,title:'Clients',desc:'Serving entrepreneurs across the Caribbean.'},{icon:Award,title:'Quality',desc:'Every product meets our strict standards.'},{icon:Globe,title:'Global',desc:'Multi-language: EN, FR, ES, HT.'}].map((item,i)=>(
              <div key={i} className="p-6 bg-luxury-gray rounded-2xl border border-white/5 text-center"><div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mx-auto mb-4 text-gold-400"><item.icon size={28}/></div><h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3><p className="text-sm text-white/50">{item.desc}</p></div>
            ))}
          </div>
          <p className="mt-16 text-gold-400 italic text-xl">"{t('slogan')}"</p>
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);
  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <div className="text-center mb-12"><h1 className="text-4xl font-bold text-white mb-4">{t('contact.title')}</h1><p className="text-white/50 max-w-xl mx-auto">We'd love to hear from you.</p></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="space-y-6">
            {[{icon:Mail,label:'Email',value:'support@kwasans.com'},{icon:Phone,label:'Phone',value:'+509 XXXX XXXX'},{icon:MapPin,label:'Location',value:'Haiti'}].map((item,i)=>(
              <div key={i} className="flex items-center gap-4 p-4 bg-luxury-gray rounded-xl border border-white/5"><div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center text-gold-400"><item.icon size={20}/></div><div><p className="text-sm text-white/40">{item.label}</p><p className="text-white font-medium">{item.value}</p></div></div>
            ))}
          </div>
          <div className="lg:col-span-2">
            {sent ? <div className="p-12 bg-luxury-gray rounded-2xl border border-green-500/30 text-center"><CheckCircle size={48} className="mx-auto text-green-400 mb-4"/><h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3><button onClick={()=>setSent(false)} className="mt-6 btn-ghost">Send Another</button></div> :
            <form onSubmit={e=>{e.preventDefault();setSent(true);}} className="p-8 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><input type="text" required placeholder={t('auth.name')} className="input-premium"/><input type="email" required placeholder={t('auth.email')} className="input-premium"/></div>
              <textarea required rows={5} placeholder="Message" className="input-premium resize-none"/>
              <button type="submit" className="btn-primary w-full py-4 flex items-center justify-center gap-2"><Send size={18}/>{t('contact.send')}</button>
            </form>}
          </div>
        </div>
      </div>
    </main>
  );
}

function BlogPage() {
  const { t } = useI18n();
  const posts = [{title:'Build Your Online Presence',excerpt:'Essential strategies for your brand.',date:'2024-01-15',cat:'Marketing'},{title:'Social Media Advertising',excerpt:'Transform your business with ads.',date:'2024-01-10',cat:'Advertising'},{title:'CV Tips That Get You Hired',excerpt:'Craft a standout CV.',date:'2024-01-05',cat:'Career'},{title:'Why You Need a Website',excerpt:'Essential for credibility.',date:'2024-01-01',cat:'Web Dev'},{title:'Digital Templates Save Time',excerpt:'Ready-made professional templates.',date:'2023-12-28',cat:'Productivity'},{title:'International Payments Guide',excerpt:'Navigate digital payments.',date:'2023-12-20',cat:'Finance'}];
  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <div className="text-center mb-12"><h1 className="text-4xl font-bold text-white mb-4">{t('blog.title')}</h1><p className="text-white/50">Insights and guides for your growth.</p></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p,i)=>(
            <article key={i} className="card-premium group cursor-pointer"><div className="aspect-[16/9] bg-gradient-to-br from-luxury-gray to-luxury-dark flex items-center justify-center"><span className="text-4xl opacity-20">📝</span></div><div className="p-5 space-y-3"><div className="flex items-center gap-3 text-xs text-white/40"><span className="px-2 py-1 bg-gold-500/10 text-gold-400 rounded-full">{p.cat}</span><span className="flex items-center gap-1"><Calendar size={11}/>{p.date}</span></div><h3 className="font-semibold text-white group-hover:text-gold-400 transition-colors line-clamp-2">{p.title}</h3><p className="text-sm text-white/50 line-clamp-3">{p.excerpt}</p><span className="inline-flex items-center gap-1 text-sm text-gold-400 font-medium">{t('blog.readmore')} <ArrowRight size={14}/></span></div></article>
          ))}
        </div>
      </div>
    </main>
  );
}

function CollectionsPage() {
  const { lang } = useI18n();
  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <div className="text-center mb-12"><h1 className="text-4xl font-bold text-white mb-4">Collections</h1><p className="text-white/50">Curated collections of premium services</p></div>
        <div className="space-y-16">
          {categories.map(cat=>{const catSvcs = services.filter(s=>s.categoryId===cat.id);if(catSvcs.length===0)return null;return(
            <section key={cat.id}><div className="flex items-center gap-3 mb-6"><span className="text-3xl">{cat.icon}</span><div><h2 className="text-2xl font-bold text-white">{cat.name[lang as keyof typeof cat.name]||cat.name.en}</h2></div></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{catSvcs.map((s,i)=><ServiceCard key={s.id} service={s} index={i}/>)}</div></section>
          );})}
        </div>
      </div>
    </main>
  );
}

function OffersPage() {
  const { t } = useI18n();
  const onSale = services.filter(s=>s.originalPrice);
  return (
    <main className="pt-24 min-h-screen">
      <section className="section-padding">
        <div className="container-premium text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/10 border border-gold-500/20 rounded-full mb-6"><Percent size={14} className="text-gold-400"/><span className="text-sm text-gold-400">Limited Time</span></div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('section.promo')}</h1>
          <p className="text-white/50 max-w-xl mx-auto mb-12">Exclusive discounted prices</p>
          {onSale.length > 0 ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{onSale.map((s,i)=><ServiceCard key={s.id} service={s} index={i}/>)}</div> : <div className="py-20"><Tag size={48} className="mx-auto text-white/20 mb-4"/><p className="text-white/40">No offers at the moment.</p></div>}
        </div>
      </section>
    </main>
  );
}

// ============ APP ============
export default function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <div className="flex flex-col min-h-screen bg-luxury-black">
              <Header/>
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage/>}/>
                  <Route path="/shop" element={<ShopPage/>}/>
                  <Route path="/service/:slug" element={<ServiceDetailPage/>}/>
                  <Route path="/cart" element={<CartPage/>}/>
                  <Route path="/checkout" element={<CheckoutPage/>}/>
                  <Route path="/login" element={<LoginPage/>}/>
                  <Route path="/register" element={<RegisterPage/>}/>
                  <Route path="/dashboard" element={<DashboardPage/>}/>
                  <Route path="/about" element={<AboutPage/>}/>
                  <Route path="/contact" element={<ContactPage/>}/>
                  <Route path="/blog" element={<BlogPage/>}/>
                  <Route path="/collections" element={<CollectionsPage/>}/>
                  <Route path="/offers" element={<OffersPage/>}/>
                </Routes>
              </div>
              <Footer/>
              <WhatsAppButton/>
            </div>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </I18nProvider>
  );
}
