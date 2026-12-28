# 🚀 Déploiement Freda Pay sur Spaceship - KWASANS DIJITAL

## 📋 Vue d'ensemble

Spaceship (hébergement web de Namecheap) supporte PHP et MySQL. Voici comment déployer l'intégration Freda Pay.

---

## 🔧 Étape 1 : Préparer les fichiers

### Structure des fichiers à uploader

```
/public_html/
├── backend/
│   ├── api/
│   │   ├── FredaPayService.php
│   │   ├── payment.php
│   │   └── webhook.php
│   └── .env
├── index.html (votre site React buildé)
└── assets/ (fichiers CSS/JS du build React)
```

---

## 🔑 Étape 2 : Configurer les variables d'environnement

### Option A : Fichier .env (Recommandé)

1. Créez un fichier `.env` dans le dossier `backend/` :

```env
FREDA_SECRET_KEY=sk_test_votre_cle_secrete_ici
FREDA_WEBHOOK_SECRET=whsec_votre_secret_webhook_ici
APP_URL=https://votre-domaine.com
```

2. **Sécurité** : Protégez le fichier `.env` avec `.htaccess`

Créez un fichier `backend/.htaccess` :

```apache
# Bloquer l'accès direct aux fichiers sensibles
<Files ".env">
    Order allow,deny
    Deny from all
</Files>

<Files "FredaPayService.php">
    Order allow,deny
    Deny from all
</Files>
```

### Option B : Variables d'environnement cPanel (si disponible)

Si Spaceship vous donne accès à cPanel :
1. Connectez-vous à cPanel
2. Cherchez "Variables d'environnement" ou "Environment Variables"
3. Ajoutez :
   - `FREDA_SECRET_KEY` = `sk_test_...`
   - `FREDA_WEBHOOK_SECRET` = `whsec_...`

---

## 📤 Étape 3 : Uploader les fichiers sur Spaceship

### Méthode 1 : File Manager (plus simple)

1. Connectez-vous à votre compte Spaceship
2. Allez dans **Web Hosting → File Manager**
3. Naviguez vers `/public_html/`
4. Créez le dossier `backend/api/`
5. Uploadez les fichiers :
   - `backend/api/FredaPayService.php`
   - `backend/api/payment.php`
   - `backend/api/webhook.php`
   - `backend/.env`
   - `backend/.htaccess`

### Méthode 2 : FTP/SFTP (plus rapide pour plusieurs fichiers)

1. Récupérez vos identifiants FTP dans Spaceship :
   - **Host** : ftp.votre-domaine.com (ou IP)
   - **Username** : votre username FTP
   - **Password** : votre mot de passe FTP
   - **Port** : 21 (FTP) ou 22 (SFTP)

2. Utilisez FileZilla ou WinSCP :
   - Connectez-vous avec vos identifiants
   - Naviguez vers `/public_html/`
   - Glissez-déposez le dossier `backend/`

---

## 🌐 Étape 4 : Configurer le domaine et HTTPS

### Vérifier que votre domaine est configuré

1. Dans Spaceship, allez dans **Domains**
2. Vérifiez que votre domaine pointe vers l'hébergement
3. Activez **SSL/HTTPS** (souvent gratuit avec Let's Encrypt)

### Tester l'accès

Visitez : `https://votre-domaine.com/backend/api/payment.php`

Vous devriez voir : `{"error":"Route non trouvée"}` (c'est normal, c'est une réponse JSON)

---

## 🔔 Étape 5 : Configurer le Webhook Freda Pay

### Dans le Dashboard Freda Pay

1. Connectez-vous sur https://dashboard.usingfredapay.com
2. Allez dans **Settings → Webhooks**
3. Cliquez sur **"Add Webhook"**
4. Entrez l'URL :
   ```
   https://votre-domaine.com/backend/api/webhook.php
   ```
5. Sélectionnez les événements :
   - ✅ `payment.succeeded`
   - ✅ `payment.failed`
   - ✅ `payout.succeeded`
   - ✅ `payout.failed`
6. Cliquez sur **"Create"**
7. **IMPORTANT** : Copiez le secret affiché (`whsec_...`) et ajoutez-le dans votre fichier `.env`

### Tester le webhook

Freda Pay propose souvent un bouton **"Test Webhook"** ou **"Send Test Event"**. Utilisez-le pour vérifier que votre serveur reçoit bien les notifications.

---

## 🧪 Étape 6 : Tester l'intégration

### Test 1 : Vérifier l'API backend

Ouvrez votre navigateur et allez sur :
```
https://votre-domaine.com/backend/api/payment.php?action=balance
```

Vous devriez voir vos soldes Freda Pay (si la clé API est correcte).

### Test 2 : Créer un paiement de test

Utilisez **Postman** ou **curl** pour tester :

```bash
curl -X POST https://votre-domaine.com/backend/api/payment.php?action=create \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100,
    "method": "moncash",
    "reference": "TEST-001",
    "phone": "50912345678"
  }'
```

Vous devriez recevoir une réponse avec `checkout_url` ou un message de confirmation.

### Test 3 : Tester le paiement par carte (Sandbox)

1. Créez un paiement avec `method: "carte"` et `currency: "USD"`
2. Utilisez la carte de test :
   - Numéro : `4242 4242 4242 4242`
   - Date : `05/27`
   - CVV : `088`
3. Vérifiez que le webhook reçoit `payment.succeeded`

---

## 🔍 Étape 7 : Dépannage

### Problème : "FREDA_SECRET_KEY non configurée"

**Solution** : Vérifiez que le fichier `.env` existe dans `backend/` et contient la clé.

### Problème : "Invalid signature" sur le webhook

**Solution** : Vérifiez que `FREDA_WEBHOOK_SECRET` dans `.env` correspond exactement au secret affiché lors de la création du webhook.

### Problème : Le webhook ne reçoit rien

**Solutions** :
1. Vérifiez que l'URL du webhook est accessible publiquement (testez-la dans votre navigateur)
2. Vérifiez que HTTPS est activé (Freda Pay exige HTTPS)
3. Consultez les logs : `backend/webhook_log.txt`
4. Vérifiez dans le Dashboard Freda Pay que le webhook est bien actif

### Problème : Erreur 500 sur payment.php

**Solutions** :
1. Vérifiez les logs d'erreur PHP dans cPanel ou via FTP (`/logs/` ou `/error_logs/`)
2. Vérifiez que PHP 7.4+ est activé
3. Vérifiez que l'extension `curl` est activée dans PHP

### Problème : CORS (Cross-Origin Resource Sharing)

Si vous voyez des erreurs CORS dans la console du navigateur, modifiez `backend/api/payment.php` :

```php
// Remplacez cette ligne :
header('Access-Control-Allow-Origin: *');

// Par celle-ci (avec votre domaine) :
header('Access-Control-Allow-Origin: https://votre-domaine.com');
```

---

## 🔄 Étape 8 : Passer en Production

### Checklist avant de passer en Live

- [ ] Tests Sandbox réussis (paiement MonCash, NatCash, Carte)
- [ ] Webhook fonctionne et reçoit les événements
- [ ] Soldes affichés correctement
- [ ] Retraits testés (si nécessaire)
- [ ] HTTPS activé sur tout le site
- [ ] Fichier `.env` protégé (`.htaccess`)
- [ ] Logs de paiement configurés

### Activer le mode Live

1. Dans le Dashboard Freda Pay, récupérez votre clé **Live** (`sk_live_...`)
2. Remplacez dans `backend/.env` :
   ```env
   FREDA_SECRET_KEY=sk_live_votre_cle_live_ici
   ```
3. Testez avec un vrai paiement de petit montant (ex: 100 HTG)
4. Vérifiez que l'argent arrive dans votre solde Freda Pay

---

## 📊 Étape 9 : Surveiller les paiements

### Consulter les logs

```bash
# Via SSH (si disponible)
tail -f /public_html/backend/webhook_log.txt
tail -f /public_html/backend/payment_log.txt
```

### Via FTP

Téléchargez les fichiers :
- `backend/webhook_log.txt`
- `backend/payment_log.txt`
- `backend/payout_log.txt`

### Vérifier les soldes

```bash
curl https://votre-domaine.com/backend/api/payment.php?action=balance
```

---

## 🆘 Support

### Documentation Freda Pay
- API Reference : https://api.fredapay.com/openapi.yaml
- Support : support@usingfredapay.com

### Support Spaceship
- Documentation : https://www.spaceship.com/help/
- Support : Via votre tableau de bord Spaceship

### Logs d'erreur PHP
Dans cPanel : **Metrics → Errors**
Ou via FTP : `/logs/error_log`

---

## ✅ Résumé

Votre intégration Freda Pay est maintenant déployée sur Spaceship !

**Prochaines étapes** :
1. Uploadez les fichiers backend sur Spaceship
2. Configurez le fichier `.env` avec vos clés
3. Configurez le webhook dans le Dashboard Freda Pay
4. Testez en mode Sandbox
5. Passez en mode Live

**URLs importantes** :
- API Backend : `https://votre-domaine.com/backend/api/payment.php`
- Webhook : `https://votre-domaine.com/backend/api/webhook.php`
- Dashboard Freda Pay : https://dashboard.usingfredapay.com

---

**Dernière mise à jour** : 2024
**Version** : 1.0 (Spaceship)
