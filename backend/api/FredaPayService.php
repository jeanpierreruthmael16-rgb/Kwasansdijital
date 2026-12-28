<?php
/**
 * Freda Pay Payment Gateway Service
 * KWASANS DIJITAL - Payment Integration
 * 
 * CE FICHIER DOIT ÊTRE SUR VOTRE SERVEUR PHP
 * NE JAMAIS EXPOSER LA CLÉ SECRÈTE CÔTÉ CLIENT
 */

class FredaPayService {
    private $apiKey;
    private $baseUrl = 'https://api.fredapay.com';
    
    public function __construct() {
        // Charger la clé secrète depuis les variables d'environnement
        $this->apiKey = getenv('FREDA_SECRET_KEY');
        
        if (!$this->apiKey) {
            throw new Exception('FREDA_SECRET_KEY non configurée');
        }
    }
    
    /**
     * Créer un paiement
     * POST /v1/payments
     */
    public function createPayment($data) {
        $endpoint = '/v1/payments';
        
        // Validation des données
        if (!isset($data['amount']) || $data['amount'] < 20) {
            throw new Exception('Le montant minimum est de 20 HTG');
        }
        
        if (!isset($data['method']) || !in_array($data['method'], ['moncash', 'natcash', 'moncash_ussd', 'all', 'carte'])) {
            throw new Exception('Méthode de paiement invalide');
        }
        
        if (!isset($data['reference']) || empty($data['reference'])) {
            throw new Exception('La référence est obligatoire');
        }
        
        // Pour moncash_ussd, le téléphone est obligatoire
        if ($data['method'] === 'moncash_ussd' && !isset($data['phone'])) {
            throw new Exception('Le numéro de téléphone est obligatoire pour moncash_ussd');
        }
        
        // Pour carte, currency doit être USD
        if ($data['method'] === 'carte') {
            $data['currency'] = 'USD';
            if ($data['amount'] < 1) {
                throw new Exception('Le montant minimum pour carte est de 1 USD');
            }
        } else {
            $data['currency'] = $data['currency'] ?? 'HTG';
        }
        
        return $this->request('POST', $endpoint, $data);
    }
    
    /**
     * Vérifier le statut d'un paiement
     * GET /v1/payments/:id
     */
    public function getPayment($paymentId) {
        $endpoint = '/v1/payments/' . urlencode($paymentId);
        return $this->request('GET', $endpoint);
    }
    
    /**
     * Lister les paiements
     * GET /v1/payments
     */
    public function listPayments($page = 1, $pageSize = 20) {
        $endpoint = '/v1/payments?page=' . $page . '&page_size=' . min($pageSize, 100);
        return $this->request('GET', $endpoint);
    }
    
    /**
     * Créer un retrait (payout)
     * POST /v1/payouts
     */
    public function createPayout($data) {
        $endpoint = '/v1/payouts';
        
        // Validation
        if (!isset($data['amount']) || $data['amount'] <= 0) {
            throw new Exception('Montant invalide');
        }
        
        if (!isset($data['method']) || !in_array($data['method'], ['moncash', 'natcash'])) {
            throw new Exception('Méthode de retrait invalide (moncash ou natcash uniquement)');
        }
        
        if (!isset($data['recipient']) || !preg_match('/^509\d{8}$/', $data['recipient'])) {
            throw new Exception('Numéro de destinataire invalide (format: 509XXXXXXXX)');
        }
        
        if (!isset($data['reference']) || empty($data['reference'])) {
            throw new Exception('La référence est obligatoire');
        }
        
        return $this->request('POST', $endpoint, $data);
    }
    
    /**
     * Vérifier le statut d'un retrait
     * GET /v1/payouts/:id
     */
    public function getPayout($payoutId) {
        $endpoint = '/v1/payouts/' . urlencode($payoutId);
        return $this->request('GET', $endpoint);
    }
    
    /**
     * Consulter les soldes
     * GET /v1/balance
     */
    public function getBalance() {
        $endpoint = '/v1/balance';
        return $this->request('GET', $endpoint);
    }
    
    /**
     * Vérifier la signature d'un webhook
     */
    public function verifyWebhookSignature($payload, $signature, $webhookSecret) {
        $expectedSignature = 'sha256=' . hash_hmac('sha256', $payload, $webhookSecret);
        return hash_equals($expectedSignature, $signature);
    }
    
    /**
     * Faire une requête HTTP à l'API Freda Pay
     */
    private function request($method, $endpoint, $data = null) {
        $url = $this->baseUrl . $endpoint;
        
        $ch = curl_init();
        
        $headers = [
            'Authorization: Bearer ' . $this->apiKey,
            'Content-Type: application/json',
            'Accept: application/json'
        ];
        
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
        curl_setopt($ch, CURLOPT_TIMEOUT, 30);
        
        if ($method === 'POST') {
            curl_setopt($ch, CURLOPT_POST, true);
            if ($data) {
                curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
            }
        }
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $error = curl_error($ch);
        curl_close($ch);
        
        if ($error) {
            throw new Exception('Erreur de connexion: ' . $error);
        }
        
        $result = json_decode($response, true);
        
        // Gérer les erreurs API
        if ($httpCode >= 400) {
            $errorMessage = $result['error']['message'] ?? 'Erreur inconnue';
            $errorCode = $result['error']['code'] ?? 'UNKNOWN_ERROR';
            throw new Exception($errorMessage . ' (Code: ' . $errorCode . ')');
        }
        
        return [
            'status_code' => $httpCode,
            'data' => $result
        ];
    }
}
