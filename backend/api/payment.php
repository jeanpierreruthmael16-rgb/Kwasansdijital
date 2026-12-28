<?php
/**
 * Payment Controller - API Endpoints
 * KWASANS DIJITAL - Freda Pay Integration
 * 
 * Routes:
 * POST /api/payments/create - Créer un paiement
 * GET /api/payments/status/:id - Vérifier le statut
 * POST /api/payouts/create - Créer un retrait
 * GET /api/balance - Consulter les soldes
 */

require_once __DIR__ . '/FredaPayService.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // À restreindre en production
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Gérer les requêtes OPTIONS (CORS preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Router les requêtes
$requestUri = $_SERVER['REQUEST_URI'];
$method = $_SERVER['REQUEST_METHOD'];

try {
    $fredaPay = new FredaPayService();
    
    // POST /api/payments/create
    if ($method === 'POST' && strpos($requestUri, '/api/payments/create') !== false) {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input) {
            throw new Exception('Données JSON invalides', 400);
        }
        
        // Créer le paiement
        $result = $fredaPay->createPayment($input);
        
        // Sauvegarder dans votre base de données (exemple)
        // saveOrderToDatabase($input['reference'], $result['data']);
        
        echo json_encode([
            'success' => true,
            'payment' => $result['data']
        ]);
        exit;
    }
    
    // GET /api/payments/status/:id
    if ($method === 'GET' && preg_match('/\/api\/payments\/status\/([^\/]+)/', $requestUri, $matches)) {
        $paymentId = $matches[1];
        $result = $fredaPay->getPayment($paymentId);
        
        echo json_encode([
            'success' => true,
            'payment' => $result['data']
        ]);
        exit;
    }
    
    // POST /api/payouts/create
    if ($method === 'POST' && strpos($requestUri, '/api/payouts/create') !== false) {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input) {
            throw new Exception('Données JSON invalides', 400);
        }
        
        // Vérifier le solde avant de créer le retrait
        $balance = $fredaPay->getBalance();
        $availableBalance = $balance['data']['gateway']['available'];
        
        if ($input['amount'] > $availableBalance) {
            throw new Exception('Solde insuffisant. Disponible: ' . $availableBalance . ' HTG', 400);
        }
        
        $result = $fredaPay->createPayout($input);
        
        echo json_encode([
            'success' => true,
            'payout' => $result['data']
        ]);
        exit;
    }
    
    // GET /api/balance
    if ($method === 'GET' && strpos($requestUri, '/api/balance') !== false) {
        $result = $fredaPay->getBalance();
        
        echo json_encode([
            'success' => true,
            'balance' => $result['data']
        ]);
        exit;
    }
    
    // Route non trouvée
    http_response_code(404);
    echo json_encode(['error' => 'Route non trouvée']);
    exit;
    
} catch (Exception $e) {
    http_response_code($e->getCode() ?: 500);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
    exit;
}
