# 🏦 Intégration Freda Pay — KWASANS DIJITAL

## 📋 Table des matières
1. [Procédure complète d'intégration](#procédure-complète-dintégration)
2. [Configuration de l'API](#configuration-de-lapi)
3. [Architecture de paiement](#architecture-de-paiement)
4. [Sécurité](#sécurité)
5. [Tests](#tests)
6. [Déploiement en production](#déploiement-en-production)

---

## 🚀 Procédure complète d'intégration

### Étape 1 : Créer un compte marchand Freda Pay

1. Allez sur [https://fredapay.com](https://fredapay.com) ou [https://usingfredapay.com](https://usingfredapay.com)
2. Cliquez sur **"Devenir marchand"** ou **"Sign Up"**
3. Remplissez le formulaire avec :
   - Nom de l'entreprise : **KWASANS DIJITAL**
   - Email professionnel
   - Numéro de téléphone
   - Adresse commerciale
   - Type d'activité : **Services numériques / E-commerce**
4. Soumettez votre demande

### Étape 2 : Obtenir vos clés API

Après validation de votre compte :

1. Connectez-vous à votre **Dashboard Freda Pay**
2. Allez dans **Settings → API Keys**
3. Vous trouverez :
   - **API Key** (clé publique)
   - **Secret Key** (clé secrète — NE JAMAIS exposer côté client)
   - **Merchant ID** (identifiant marchand)
   - **Webhook URL** (à configurer)

4. Vous aurez **deux jeux de clés** :
   - **Sandbox** (environnement de test)
   - **Live** (environnement de production)

### Étape 3 : Configurer les variables d'environnement

Créez un fichier `.env` à la racine du projet :

```env
# Freda Pay - Sandbox (Test)
VITE_FREDA_PAY_API_KEY=your_sandbox_api_key_here
VITE_FREDA_PAY_MERCHANT_ID=your_merchant_id_here
VITE_FREDA_PAY_SANDBOX=true

# Freda Pay - Production (Live)
# VITE_FREDA_PAY_API_KEY=your_live_api_key_here
# VITE_FREDA_PAY_MERCHANT_ID=your_live_merchant_id_here
# VITE_FREDA_PAY_SANDBOX=false

# Webhook URL (pour recevoir les notifications de paiement)
VITE_FREDA_PAY_WEBHOOK_URL=https://kwasans.com/api/webhooks/freda-pay
```

⚠️ **IMPORTANT** : Ne jamais committer le fichier `.env` dans Git. Ajoutez-le à `.gitignore`.

### Étape 4 : Configurer les méthodes de paiement

Dans votre Dashboard Freda Pay :

1. Allez dans **Settings → Payment Methods**
2. Activez les méthodes souhaitées :
   - ✅ **MonCash** (paiement mobile)
   - ✅ **NatCash** (paiement mobile)
   - ✅ **Carte bancaire** (Visa/Mastercard)
3. Configurez les paramètres pour chaque méthode :
   - Numéros de compte marchand
   - Limites de transaction
   - Devises acceptées (USD, HTG)

### Étape 5 : Configurer le Webhook

Le webhook permet à Freda Pay de notifier votre système quand un paiement est complété.

1. Dans le Dashboard Freda Pay, allez dans **Settings → Webhooks**
2. Ajoutez votre URL de webhook :
   ```
   https://kwasans.com/api/webhooks/freda-pay
   ```
3. Sélectionnez les événements à recevoir :
   - ✅ `payment.completed`
   - ✅ `payment.failed`
   - ✅ `payment.refunded`
4. Notez le **Webhook Secret** (pour vérifier l'authenticité des webhooks)

### Étape 6 : Créer le backend de paiement

Vous devez créer une API backend pour gérer les paiements de manière sécurisée.

#### Structure des fichiers backend :

```
/app/Controllers/PaymentController.php
/app/Services/FredaPayService.php
/app/Models/Order.php
/app/Models/Payment.php
/routes/api.php
```

#### Exemple de PaymentController.php :

```php
<?php

namespace App\Controllers;

use App\Services\FredaPayService;
use App\Models\Order;
use App\Models\Payment;

class PaymentController
{
    private $fredaPay;

    public function __construct()
    {
        $this->fredaPay = new FredaPayService();
    }

    /**
     * Créer un paiement Freda Pay
     */
    public function createFredaPayPayment()
    {
        // 1. Valider les données
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!$this->validatePaymentData($data)) {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid payment data']);
            return;
        }

        // 2. Créer la commande en base de données
        $order = Order::create([
            'customer_id' => $data['customer_id'],
            'customer_email' => $data['customer_email'],
            'total_amount' => $data['total_amount'],
            'currency' => $data['currency'],
            'status' => 'pending',
            'items' => json_encode($data['items']),
            'payment_method' => $data['payment_method'],
        ]);

        // 3. Créer le paiement via Freda Pay API
        $paymentData = [
            'amount' => $data['total_amount'],
            'currency' => $data['currency'],
            'reference' => 'KD-' . $order->id . '-' . time(),
            'description' => 'Commande KWASANS DIJITAL #' . $order->id,
            'customer' => [
                'email' => $data['customer_email'],
                'name' => $data['customer_name'] ?? '',
            ],
            'metadata' => [
                'order_id' => $order->id,
                'source' => 'kwasans_dijital',
            ],
            'redirect_url' => 'https://kwasans.com/payment/success?order=' . $order->id,
            'cancel_url' => 'https://kwasans.com/payment/cancel?order=' . $order->id,
            'webhook_url' => 'https://kwasans.com/api/webhooks/freda-pay',
        ];

        try {
            $response = $this->fredaPay->createPayment($paymentData);

            // 4. Sauvegarder l'ID de paiement Freda Pay
            Payment::create([
                'order_id' => $order->id,
                'freda_pay_id' => $response['payment_id'],
                'amount' => $data['total_amount'],
                'currency' => $data['currency'],
                'status' => 'pending',
                'payment_method' => $data['payment_method'],
            ]);

            // 5. Retourner l'URL de checkout
            echo json_encode([
                'success' => true,
                'order_id' => $order->id,
                'checkout_url' => $response['checkout_url'],
                'payment_id' => $response['payment_id'],
            ]);

        } catch (\Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Payment creation failed: ' . $e->getMessage()]);
        }
    }

    /**
     * Webhook pour recevoir les notifications Freda Pay
     */
    public function handleWebhook()
    {
        $payload = file_get_contents('php://input');
        $signature = $_SERVER['HTTP_X_FREDA_PAY_SIGNATURE'] ?? '';

        // 1. Vérifier la signature du webhook
        if (!$this->fredaPay->verifyWebhookSignature($payload, $signature)) {
            http_response_code(401);
            echo json_encode(['error' => 'Invalid signature']);
            return;
        }

        $data = json_decode($payload, true);
        $event = $data['event'] ?? '';
        $paymentId = $data['payment_id'] ?? '';

        // 2. Traiter l'événement
        switch ($event) {
            case 'payment.completed':
                $this->handlePaymentCompleted($data);
                break;
            case 'payment.failed':
                $this->handlePaymentFailed($data);
                break;
            case 'payment.refunded':
                $this->handlePaymentRefunded($data);
                break;
        }

        // 3. Répondre 200 OK
        http_response_code(200);
        echo json_encode(['status' => 'received']);
    }

    private function handlePaymentCompleted($data)
    {
        $payment = Payment::where('freda_pay_id', $data['payment_id'])->first();
        
        if (!$payment) {
            return;
        }

        // Vérifier que le montant correspond
        if ($payment->amount != $data['amount']) {
            // Alerte de sécurité : montant ne correspond pas
            return;
        }

        // Mettre à jour le paiement
        $payment->update([
            'status' => 'completed',
            'completed_at' => date('Y-m-d H:i:s'),
        ]);

        // Mettre à jour la commande
        $order = Order::find($payment->order_id);
        $order->update(['status' => 'paid']);

        // Envoyer email de confirmation
        // Livrer les produits numériques
        // etc.
    }

    private function handlePaymentFailed($data)
    {
        $payment = Payment::where('freda_pay_id', $data['payment_id'])->first();
        
        if ($payment) {
            $payment->update([
                'status' => 'failed',
                'failure_reason' => $data['reason'] ?? 'Unknown',
            ]);

            $order = Order::find($payment->order_id);
            $order->update(['status' => 'failed']);
        }
    }

    private function handlePaymentRefunded($data)
    {
        $payment = Payment::where('freda_pay_id', $data['payment_id'])->first();
        
        if ($payment) {
            $payment->update([
                'status' => 'refunded',
                'refunded_at' => date('Y-m-d H:i:s'),
            ]);

            $order = Order::find($payment->order_id);
            $order->update(['status' => 'refunded']);
        }
    }

    private function validatePaymentData($data)
    {
        return isset($data['customer_id']) &&
               isset($data['customer_email']) &&
               isset($data['total_amount']) &&
               isset($data['currency']) &&
               isset($data['items']) &&
               isset($data['payment_method']);
    }
}
```

#### Exemple de FredaPayService.php :

```php
<?php

namespace App\Services;

class FredaPayService
{
    private $apiKey;
    private $merchantId;
    private $baseUrl;
    private $webhookSecret;

    public function __construct()
    {
        $this->apiKey = getenv('FREDA_PAY_SECRET_KEY');
        $this->merchantId = getenv('FREDA_PAY_MERCHANT_ID');
        $this->webhookSecret = getenv('FREDA_PAY_WEBHOOK_SECRET');
        
        $sandbox = getenv('FREDA_PAY_SANDBOX') === 'true';
        $this->baseUrl = $sandbox 
            ? 'https://sandbox.usingfredapay.com/api/v1'
            : 'https://api.usingfredapay.com/api/v1';
    }

    /**
     * Créer un paiement
     */
    public function createPayment(array $data)
    {
        $response = $this->request('POST', '/payments', $data);
        
        if (!$response['success']) {
            throw new \Exception($response['message'] ?? 'Payment creation failed');
        }

        return $response['data'];
    }

    /**
     * Vérifier le statut d'un paiement
     */
    public function getPaymentStatus(string $paymentId)
    {
        $response = $this->request('GET', "/payments/{$paymentId}");
        
        if (!$response['success']) {
            throw new \Exception('Failed to get payment status');
        }

        return $response['data'];
    }

    /**
     * Rembourser un paiement
     */
    public function refundPayment(string $paymentId, float $amount = null)
    {
        $data = $amount ? ['amount' => $amount] : [];
        $response = $this->request('POST', "/payments/{$paymentId}/refund", $data);
        
        if (!$response['success']) {
            throw new \Exception('Refund failed');
        }

        return $response['data'];
    }

    /**
     * Vérifier la signature du webhook
     */
    public function verifyWebhookSignature(string $payload, string $signature)
    {
        $expectedSignature = hash_hmac('sha256', $payload, $this->webhookSecret);
        return hash_equals($expectedSignature, $signature);
    }

    /**
     * Faire une requête HTTP à l'API Freda Pay
     */
    private function request(string $method, string $endpoint, array $data = [])
    {
        $url = $this->baseUrl . $endpoint;
        
        $ch = curl_init();
        
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Authorization: Bearer ' . $this->apiKey,
            'Content-Type: application/json',
            'X-Merchant-ID: ' . $this->merchantId,
        ]);

        if ($method === 'POST') {
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
        }

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode >= 400) {
            return [
                'success' => false,
                'message' => 'API request failed',
                'data' => json_decode($response, true),
            ];
        }

        return json_decode($response, true);
    }
}
```

### Étape 7 : Configurer les routes API

Dans `routes/api.php` :

```php
<?php

use App\Controllers\PaymentController;

// Routes de paiement
$router->post('/api/payments/create-freda-pay', [PaymentController::class, 'createFredaPayPayment']);
$router->post('/api/webhooks/freda-pay', [PaymentController::class, 'handleWebhook']);
```

### Étape 8 : Tester en environnement Sandbox

1. Utilisez les clés API **Sandbox**
2. Effectuez des paiements de test avec les cartes de test Freda Pay
3. Vérifiez que les webhooks sont bien reçus
4. Testez tous les scénarios :
   - Paiement réussi
   - Paiement échoué
   - Paiement annulé
   - Remboursement

### Étape 9 : Passer en production

1. Remplacez les clés Sandbox par les clés **Live**
2. Mettez à jour `VITE_FREDA_PAY_SANDBOX=false`
3. Testez avec un vrai paiement de petit montant
4. Vérifiez que tout fonctionne correctement
5. Surveillez les premiers paiements

---

## 🔐 Sécurité

### Règles impératives :

1. **NE JAMAIS** exposer la Secret Key côté client
2. **NE JAMAIS** stocker les numéros de carte (PAN) ou CVV
3. **TOUJOURS** vérifier la signature des webhooks
4. **TOUJOURS** valider les montants côté serveur
5. **TOUJOURS** utiliser HTTPS
6. **TOUJOURS** vérifier le statut du paiement via l'API (ne pas se fier uniquement au webhook)

### Checklist de sécurité :

- [ ] Secret Key stockée uniquement côté serveur
- [ ] Webhook signature vérifiée
- [ ] Montants validés côté serveur
- [ ] HTTPS activé sur tout le site
- [ ] Variables d'environnement utilisées (pas de clés en dur)
- [ ] Logs de paiement sécurisés
- [ ] Protection CSRF activée
- [ ] Rate limiting sur les endpoints de paiement

---

## 🧪 Tests

### Tests à effectuer avant la mise en production :

1. **Test de paiement MonCash**
   - Créer un paiement
   - Redirection vers MonCash
   - Paiement réussi
   - Webhook reçu
   - Commande mise à jour

2. **Test de paiement NatCash**
   - Même processus que MonCash

3. **Test de paiement par carte**
   - Saisie des informations de carte
   - Authentification 3D Secure (si activé)
   - Paiement réussi
   - Webhook reçu

4. **Test de paiement échoué**
   - Carte refusée
   - Webhook d'échec reçu
   - Commande marquée comme échouée

5. **Test de remboursement**
   - Rembourser un paiement
   - Webhook de remboursement reçu
   - Commande mise à jour

6. **Test de webhook**
   - Envoyer des webhooks de test
   - Vérifier la validation de signature
   - Vérifier le traitement des événements

---

## 🚀 Déploiement en production

### Checklist finale :

- [ ] Compte marchand Freda Pay validé
- [ ] Clés API Live configurées
- [ ] Webhook URL configurée et testée
- [ ] Méthodes de paiement activées
- [ ] Tests complets effectués en sandbox
- [ ] Tests complets effectués en production (petits montants)
- [ ] HTTPS activé sur le domaine
- [ ] Variables d'environnement configurées sur le serveur
- [ ] Logs de paiement configurés
- [ ] Emails de notification configurés
- [ ] Support client informé
- [ ] Documentation interne mise à jour

### Support Freda Pay

Si vous rencontrez des problèmes :
- Documentation : [https://docs.usingfredapay.com](https://docs.usingfredapay.com)
- Support : support@usingfredapay.com
- Dashboard : [https://dashboard.usingfredapay.com](https://dashboard.usingfredapay.com)

---

## 📞 Contact

Pour toute question sur l'intégration de Freda Pay sur KWASANS DIJITAL :
- Email : support@kwasans.com
- Documentation interne : Voir le dossier `/docs/freda-pay/`

---

**Dernière mise à jour** : 2024
**Version** : 1.0
