# KWASANS DIJITAL

**Pi bon estrateji, plis rezilta.** (Meilleure stratégie, plus de résultats)

Plateforme e-commerce premium pour produits et services numériques.

## 🎨 Design

- Interface premium noir/or/blanc
- Logo KD original vert/bleu préservé
- Typographie élégante (Playfair Display + Inter)
- Animations fluides et responsive
- Compatible mobile Android

## 🌍 Multi-langue

- Français (FR)
- English (EN)
- Español (ES)
- Kreyòl Ayisyen (HT)

## 📦 Services proposés

### Développement Web
- Site vitrine professionnel
- Site e-commerce complet
- Landing page

### Assistance Visa/Mastercard
- Guide de demande de carte Visa
- Guide de demande de Mastercard

### CV & Carrière
- Design CV professionnel
- Lettre de motivation
- Optimisation LinkedIn

### Templates Numériques
- Kit réseaux sociaux (50+ templates)
- Modèles business plan
- Templates factures

### Design Graphique
- Design de logo
- Flyers et affiches

### Publicité Digitale
- Facebook & Instagram Ads
- TikTok Advertising
- Jeen Ads (1 semaine / 1 mois)

## 💳 Paiement

### Méthodes acceptées
- **MonCash** (facturé en HTG)
- **NatCash** (facturé en HTG)
- **Carte bancaire** (Visa/Mastercard, facturé en USD)

### Conversion automatique
- Taux de change BRH officiel : **1 USD = 130.87 HTG**
- Conversion automatique selon le mode de paiement choisi
- Si client paie par MonCash/NatCash → tout facturé en HTG
- Si client paie par carte → tout facturé en USD

## 📞 Contact

- **WhatsApp** : +509 4059 3573
- **Lien WhatsApp** : https://wa.me/50940593573
- **Email** : kwasansdijital@gmail.com
- **Localisation** : Haïti

## 🚀 Installation

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation

```bash
# Cloner le repository
git clone https://github.com/votre-username/kwasans-dijital.git
cd kwasans-dijital

# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour production
npm run build
```

## 📁 Structure du projet

```
kwasans-dijital/
├── public/              # Fichiers statiques
├── src/
│   ├── App.tsx         # Application principale (routes, pages, composants)
│   ├── main.tsx        # Point d'entrée
│   ├── index.css       # Styles globaux (Tailwind)
│   ├── i18n/
│   │   └── translations.ts  # Traductions 4 langues
│   └── store/
│       ├── CartContext.tsx    # Gestion du panier
│       └── AuthContext.tsx    # Authentification
├── backend/
│   ├── api/
│   │   ├── FredaPayService.php    # Service API Freda Pay
│   │   ├── payment.php            # Endpoints paiement
│   │   └── webhook.php            # Webhooks Freda Pay
│   └── .env.example               # Template configuration
├── dist/                # Build production
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🔧 Configuration Freda Pay

### 1. Créer le fichier `.env` dans `backend/`

```env
FREDA_SECRET_KEY=sk_test_votre_cle_secrete
FREDA_WEBHOOK_SECRET=whsec_votre_secret_webhook
APP_URL=https://votre-domaine.com
```

### 2. Uploader sur votre hébergement

```bash
# Uploader dist/ vers /public_html/
# Uploader backend/ vers /public_html/backend/
```

### 3. Configurer le webhook

Dans le Dashboard Freda Pay :
- URL : `https://votre-domaine.com/backend/api/webhook.php`
- Événements : `payment.succeeded`, `payment.failed`

## 🛒 Fonctionnalités e-commerce

### Panier
- Ajout/suppression de services
- Modification des quantités
- Persistance localStorage
- Calcul automatique du total

### Checkout
- Formulaire client complet
- Sélection du mode de paiement
- Conversion automatique USD ↔ HTG
- Intégration Freda Pay
- Confirmation par webhook

### Support WhatsApp
- Bouton flottant en bas à droite
- Pour questions uniquement
- Ne remplace pas le checkout

## 📱 Responsive

- Menu hamburger mobile
- Grilles adaptatives
- Boutons tactiles optimisés
- Images responsives
- Performance mobile optimisée

## 🔐 Sécurité

- Clé API Freda Pay côté serveur uniquement
- Webhooks vérifiés par signature HMAC
- HTTPS obligatoire
- Variables d'environnement pour les secrets
- Pas de stockage de données sensibles côté client

## 📊 Taux de change

- Source : Banque de la République d'Haïti (BRH)
- Taux de référence : 130.87 HTG pour 1 USD
- Mise à jour manuelle dans `src/App.tsx` (variable `BRH_RATE`)

## 🎯 Jeen Ads - Packs publicitaires

### Pack 1 Semaine
- Prix : 1,500 HTG
- Portée estimée : 5,000-10,000 vues
- Durée : 7 jours
- Inclut : Création pub + ciblage basique

### Pack 1 Mois
- Prix : 5,000 HTG
- Portée estimée : 25,000-50,000 vues
- Durée : 30 jours
- Inclut : Création pub + ciblage avancé + rapports hebdomadaires

## 🛠️ Technologies

- **Frontend** : React 18 + TypeScript + Vite
- **Styling** : Tailwind CSS 4
- **Routing** : React Router DOM 6
- **Icons** : Lucide React
- **Backend** : PHP (API Freda Pay)
- **Hébergement** : Spaceship

## 📝 Scripts

```bash
npm run dev      # Serveur développement (http://localhost:5173)
npm run build    # Build production
npm run preview  # Prévisualiser le build
```

## 📄 Licence

© 2024 KWASANS DIJITAL. Tous droits réservés.

## 🤝 Support

- WhatsApp : +509 4059 3573
- Email : kwasansdijital@gmail.com

---

**Développé avec ❤️ pour les entrepreneurs haïtiens**
