export interface Category {
  id: string;
  slug: string;
  name: Record<string, string>;
  icon: string;
  description: Record<string, string>;
  serviceCount: number;
  featured: boolean;
}

export interface Service {
  id: string;
  slug: string;
  categoryId: string;
  name: Record<string, string>;
  description: Record<string, string>;
  shortDesc: Record<string, string>;
  price: number;
  currency: string;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  tags: string[];
  deliveryDays: number;
  provisional?: boolean;
}

export const categories: Category[] = [
  { id: 'web-dev', slug: 'web-development', name: { en: 'Website Development', fr: 'Développement Web', es: 'Desarrollo Web', ht: 'Devlopman Sit Wèb' }, icon: '🌐', description: { en: 'Professional websites and web applications', fr: 'Sites web et applications professionnelles', es: 'Sitios web y aplicaciones profesionales', ht: 'Sit wèb ak aplikasyon pwofesyonèl' }, serviceCount: 8, featured: true },
  { id: 'visa-assist', slug: 'visa-assistance', name: { en: 'Visa/Mastercard Assistance', fr: 'Assistance Visa/Mastercard', es: 'Asistencia Visa/Mastercard', ht: 'Asistans Visa/Mastercard' }, icon: '💳', description: { en: 'Application assistance for international cards', fr: 'Assistance pour demandes de cartes internationales', es: 'Asistencia para solicitudes de tarjetas', ht: 'Asistans pou demann kat entènasyonal' }, serviceCount: 4, featured: true },
  { id: 'cv-career', slug: 'cv-career', name: { en: 'CV & Career', fr: 'CV & Carrière', es: 'CV y Carrera', ht: 'CV & Karyè' }, icon: '📄', description: { en: 'Professional CV and career services', fr: 'Services CV et carrière professionnels', es: 'Servicios profesionales de CV y carrera', ht: 'Sèvis CV ak karyè pwofesyonèl' }, serviceCount: 5, featured: true },
  { id: 'templates', slug: 'digital-templates', name: { en: 'Digital Templates', fr: 'Modèles Numériques', es: 'Plantillas Digitales', ht: 'Modèl Dijital' }, icon: '📋', description: { en: 'Ready-to-use digital templates', fr: 'Modèles numériques prêts à utiliser', es: 'Plantillas digitales listas para usar', ht: 'Modèl dijital pare pou itilize' }, serviceCount: 12, featured: true },
  { id: 'graphic-design', slug: 'graphic-design', name: { en: 'Graphic Design', fr: 'Design Graphique', es: 'Diseño Gráfico', ht: 'Design Grafik' }, icon: '🎨', description: { en: 'Professional graphic design services', fr: 'Services de design graphique professionnels', es: 'Servicios profesionales de diseño gráfico', ht: 'Sèvis design grafik pwofesyonèl' }, serviceCount: 6, featured: true },
  { id: 'fb-ads', slug: 'facebook-instagram-ads', name: { en: 'Facebook & Instagram Ads', fr: 'Publicités Facebook & Instagram', es: 'Anuncios Facebook e Instagram', ht: 'Piblisite Facebook & Instagram' }, icon: '📱', description: { en: 'Social media advertising campaigns', fr: 'Campagnes publicitaires sur les réseaux sociaux', es: 'Campañas publicitarias en redes sociales', ht: 'Kanpay piblisite sou rezo sosyal' }, serviceCount: 4, featured: true },
  { id: 'tiktok-ads', slug: 'tiktok-advertising', name: { en: 'TikTok Advertising', fr: 'Publicité TikTok', es: 'Publicidad TikTok', ht: 'Piblisite TikTok' }, icon: '🎵', description: { en: 'TikTok advertising and promotion', fr: 'Publicité et promotion TikTok', es: 'Publicidad y promoción en TikTok', ht: 'Piblisite ak pwomosyon TikTok' }, serviceCount: 3, featured: true },
  { id: 'jeen-ads', slug: 'jeen-ads', name: { en: 'Jeen Ads', fr: 'Jeen Ads', es: 'Jeen Ads', ht: 'Jeen Ads' }, icon: '📺', description: { en: 'Jeen Ads advertising plans', fr: 'Plans publicitaires Jeen Ads', es: 'Planes publicitarios Jeen Ads', ht: 'Plan piblisite Jeen Ads' }, serviceCount: 4, featured: true },
];

export const services: Service[] = [
  { id: 'web-1', slug: 'business-website', categoryId: 'web-dev', name: { en: 'Business Website', fr: 'Site Vitrine', es: 'Sitio Empresarial', ht: 'Sit Biznis' }, description: { en: 'Professional business website with modern design, responsive layout, SEO optimization and contact forms.', fr: 'Site web professionnel avec design moderne, mise en page responsive, optimisation SEO et formulaires de contact.', es: 'Sitio web profesional con diseño moderno, diseño responsivo, optimización SEO y formularios de contacto.', ht: 'Sit wèb pwofesyonèl ak design modèn, layout responsif, optimizasyon SEO ak fòm kontak.' }, shortDesc: { en: 'Modern responsive business website', fr: 'Site vitrine moderne et responsive', es: 'Sitio empresarial moderno y responsivo', ht: 'Sit biznis modèn ak responsif' }, price: 350, currency: 'USD', originalPrice: 500, image: 'web', badge: 'Popular', rating: 4.8, reviews: 24, featured: true, bestSeller: true, newArrival: false, tags: ['website', 'business', 'responsive'], deliveryDays: 14, provisional: true },
  { id: 'web-2', slug: 'ecommerce-website', categoryId: 'web-dev', name: { en: 'E-Commerce Website', fr: 'Site E-Commerce', es: 'Tienda Online', ht: 'Sit E-Commerce' }, description: { en: 'Full-featured e-commerce website with product catalog, cart, checkout and payment integration.', fr: 'Site e-commerce complet avec catalogue de produits, panier, paiement et intégration de paiement.', es: 'Sitio de comercio electrónico completo con catálogo, carrito, pago e integración de pagos.', ht: 'Sit e-commerce konplè ak katalog pwodui, panye, peman ak entegrasyon peman.' }, shortDesc: { en: 'Complete online store solution', fr: 'Solution complète de boutique en ligne', es: 'Solución completa de tienda online', ht: 'Solisyon boutik an liy konplè' }, price: 750, currency: 'USD', originalPrice: 1000, image: 'ecommerce', badge: 'Premium', rating: 4.9, reviews: 18, featured: true, bestSeller: true, newArrival: false, tags: ['ecommerce', 'store', 'payments'], deliveryDays: 21, provisional: true },
  { id: 'web-3', slug: 'landing-page', categoryId: 'web-dev', name: { en: 'Landing Page', fr: 'Page d\'Atterrissage', es: 'Página de Aterrizaje', ht: 'Landing Page' }, description: { en: 'High-converting landing page designed to capture leads and drive sales.', fr: 'Page d\'atterrissage à fort taux de conversion pour capturer des leads.', es: 'Página de aterrizaje de alta conversión para capturar leads.', ht: 'Landing page ki konvèti pou kaptire leads.' }, shortDesc: { en: 'High-converting landing page', fr: 'Page d\'atterrissage performante', es: 'Página de alta conversión', ht: 'Landing page ki konvèti' }, price: 150, currency: 'USD', image: 'landing', rating: 4.7, reviews: 31, featured: false, bestSeller: false, newArrival: true, tags: ['landing', 'conversion', 'leads'], deliveryDays: 5, provisional: true },
  { id: 'visa-1', slug: 'visa-application-guide', categoryId: 'visa-assist', name: { en: 'Visa Card Application Guide', fr: 'Guide Demande Carte Visa', es: 'Guía Solicitud Visa', ht: 'Gid Demann Kat Visa' }, description: { en: 'Complete step-by-step guidance for your Visa card application process.', fr: 'Guide complet étape par étape pour votre demande de carte Visa.', es: 'Guía completa paso a paso para tu solicitud de tarjeta Visa.', ht: 'Gid konplè etap pa etap pou demann kat Visa ou.' }, shortDesc: { en: 'Step-by-step Visa application help', fr: 'Aide demande Visa étape par étape', es: 'Ayuda solicitud Visa paso a paso', ht: 'Ede demann Visa etap pa etap' }, price: 50, currency: 'USD', image: 'visa', rating: 4.5, reviews: 42, featured: true, bestSeller: true, newArrival: false, tags: ['visa', 'card', 'application'], deliveryDays: 3 },
  { id: 'cv-1', slug: 'professional-cv', categoryId: 'cv-career', name: { en: 'Professional CV Design', fr: 'Design CV Professionnel', es: 'Diseño CV Profesional', ht: 'Design CV Pwofesyonèl' }, description: { en: 'ATS-friendly professional CV designed to get you noticed by recruiters.', fr: 'CV professionnel compatible ATS conçu pour attirer l\'attention des recruteurs.', es: 'CV profesional compatible con ATS diseñado para destacar.', ht: 'CV pwofesyonèl konpatib ATS pou atire rekritè yo.' }, shortDesc: { en: 'ATS-friendly professional CV', fr: 'CV professionnel compatible ATS', es: 'CV profesional compatible ATS', ht: 'CV pwofesyonèl konpatib ATS' }, price: 75, currency: 'USD', originalPrice: 100, image: 'cv', badge: 'Hot', rating: 4.9, reviews: 56, featured: true, bestSeller: true, newArrival: false, tags: ['cv', 'resume', 'career'], deliveryDays: 3, provisional: true },
  { id: 'tmpl-1', slug: 'social-media-kit', categoryId: 'templates', name: { en: 'Social Media Template Kit', fr: 'Kit Templates Réseaux Sociaux', es: 'Kit Plantillas Redes Sociales', ht: 'Kit Modèl Rezo Sosyal' }, description: { en: '50+ professional social media templates for Instagram, Facebook and more.', fr: '50+ templates professionnels pour les réseaux sociaux.', es: '50+ plantillas profesionales para redes sociales.', ht: '50+ modèl pwofesyonèl pou rezo sosyal.' }, shortDesc: { en: '50+ social media templates', fr: '50+ templates réseaux sociaux', es: '50+ plantillas redes sociales', ht: '50+ modèl rezo sosyal' }, price: 35, currency: 'USD', image: 'social-kit', badge: 'Best Value', rating: 4.8, reviews: 67, featured: true, bestSeller: true, newArrival: false, tags: ['social-media', 'templates', 'instagram'], deliveryDays: 1, provisional: true },
  { id: 'gd-1', slug: 'logo-design', categoryId: 'graphic-design', name: { en: 'Logo Design', fr: 'Design de Logo', es: 'Diseño de Logo', ht: 'Design Logo' }, description: { en: 'Custom professional logo design with multiple concepts and revisions.', fr: 'Design de logo professionnel personnalisé avec plusieurs concepts.', es: 'Diseño de logo profesional personalizado con múltiples conceptos.', ht: 'Design logo pwofesyonèl pèsonalize ak plizyè konsèp.' }, shortDesc: { en: 'Custom professional logo', fr: 'Logo professionnel personnalisé', es: 'Logo profesional personalizado', ht: 'Logo pwofesyonèl pèsonalize' }, price: 120, currency: 'USD', originalPrice: 180, image: 'logo', badge: 'Popular', rating: 4.9, reviews: 48, featured: true, bestSeller: true, newArrival: false, tags: ['logo', 'branding', 'design'], deliveryDays: 5, provisional: true },
  { id: 'fb-1', slug: 'fb-ads-starter', categoryId: 'fb-ads', name: { en: 'Facebook Ads Starter', fr: 'Pack Pub Facebook Starter', es: 'Pack Anuncios Facebook Starter', ht: 'Pak Pib Facebook Starter' }, description: { en: 'Complete Facebook advertising setup including audience research, ad creation and campaign management for 1 month.', fr: 'Configuration complète de publicité Facebook incluant recherche d\'audience, création d\'annonces et gestion de campagne pendant 1 mois.', es: 'Configuración completa de publicidad en Facebook incluyendo investigación de audiencia, creación de anuncios y gestión de campaña por 1 mes.', ht: 'Konfigirasyon konplè piblisite Facebook ki gen rechèch odyans, kreyasyon anons ak jesyon kanpay pou 1 mwa.' }, shortDesc: { en: 'Complete FB ads setup - 1 month', fr: 'Configuration pub Facebook - 1 mois', es: 'Configuración anuncios FB - 1 mes', ht: 'Konfigirasyon pib Facebook - 1 mwa' }, price: 200, currency: 'USD', image: 'fb-ads', badge: 'Starter', rating: 4.7, reviews: 33, featured: true, bestSeller: true, newArrival: false, tags: ['facebook', 'ads', 'marketing'], deliveryDays: 3 },
  { id: 'tt-1', slug: 'tiktok-ads-basic', categoryId: 'tiktok-ads', name: { en: 'TikTok Ads Basic', fr: 'Pub TikTok Basique', es: 'Anuncios TikTok Básico', ht: 'Pib TikTok Bazik' }, description: { en: 'Basic TikTok advertising campaign setup with video ad creation.', fr: 'Configuration de base de campagne publicitaire TikTok avec création de vidéo.', es: 'Configuración básica de campaña publicitaria de TikTok con creación de video.', ht: 'Konfigirasyon baz kanpay piblisite TikTok ak kreyasyon videyo.' }, shortDesc: { en: 'Basic TikTok ad campaign', fr: 'Campagne pub TikTok basique', es: 'Campaña TikTok básica', ht: 'Kanpay pib TikTok bazik' }, price: 180, currency: 'USD', image: 'tiktok', rating: 4.6, reviews: 19, featured: true, bestSeller: false, newArrival: true, tags: ['tiktok', 'video', 'ads'], deliveryDays: 5 },
  { id: 'jeen-1', slug: 'jeen-ads-starter', categoryId: 'jeen-ads', name: { en: 'Jeen Ads Starter Plan', fr: 'Plan Jeen Ads Starter', es: 'Plan Jeen Ads Starter', ht: 'Plan Jeen Ads Starter' }, description: { en: 'Jeen Ads starter advertising plan with basic reach and impressions.', fr: 'Plan publicitaire Jeen Ads starter avec portée et impressions de base.', es: 'Plan publicitario Jeen Ads starter con alcance e impresiones básicas.', ht: 'Plan piblisite Jeen Ads starter ak rive ak enpresyon baz.' }, shortDesc: { en: 'Basic Jeen Ads plan', fr: 'Plan Jeen Ads basique', es: 'Plan Jeen Ads básico', ht: 'Plan Jeen Ads bazik' }, price: 500, currency: 'HTG', image: 'jeen', rating: 4.4, reviews: 12, featured: true, bestSeller: false, newArrival: false, tags: ['jeen', 'ads', 'advertising'], deliveryDays: 2 },
];

export function getServicesByCategory(categoryId: string): Service[] {
  return services.filter(s => s.categoryId === categoryId);
}

export function getFeaturedServices(): Service[] {
  return services.filter(s => s.featured);
}

export function getBestSellers(): Service[] {
  return services.filter(s => s.bestSeller);
}

export function getNewArrivals(): Service[] {
  return services.filter(s => s.newArrival);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}

export function searchServices(query: string): Service[] {
  const q = query.toLowerCase();
  return services.filter(s =>
    Object.values(s.name).some(n => n.toLowerCase().includes(q)) ||
    Object.values(s.description).some(d => d.toLowerCase().includes(q)) ||
    s.tags.some(t => t.toLowerCase().includes(q))
  );
}
