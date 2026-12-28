<?php
/**
 * Webhook Handler - Freda Pay
 * KWASANS DIJITAL
 * 
 * Ce fichier reçoit les notifications de Freda Pay
 * URL à configurer dans le Dashboard Freda Pay:
 * https://votre-domaine.com/api/webhook.php
 */

require_once __DIR__ . '/FredaPayService.php';

// Lire le corps brut (IMPORTANT pour la vérification de signature)
$rawPayload = file_get_contents('php://input');

// Récupérer les en-têtes
$signature = $_SERVER['HTTP_X_FREDA_SIGNATURE'] ?? '';
$eventId = $_SERVER['HTTP_X_FREDA_EVENT_ID'] ?? '';

// Logger pour debug (à retirer en production)
file_put_contents(__DIR__ . '/webhook_log.txt', date('Y-m-d H:i:s') . " - Event: $eventId\nPayload: $rawPayload\nSig: $signature\n\n", FILE_APPEND);

// Récupérer le secret webhook depuis les variables d'environnement
$webhookSecret = getenv('FREDA_WEBHOOK_SECRET');

if (!$webhookSecret) {
    http_response_code(500);
    echo json_encode(['error' => 'Webhook secret not configured']);
    exit;
}

// Vérifier la signature
$fredaPay = new FredaPayService();

if (!$fredaPay->verifyWebhookSignature($rawPayload, $signature, $webhookSecret)) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid signature']);
    exit;
}

// Parser le payload
$payload = json_decode($rawPayload, true);

if (!$payload) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON']);
    exit;
}

$event = $payload['event'] ?? '';
$data = $payload['data'] ?? [];
$paymentId = $data['id'] ?? '';

// Traiter chaque type d'événement
switch ($event) {
    case 'payment.succeeded':
        handlePaymentSucceeded($data);
        break;
        
    case 'payment.failed':
        handlePaymentFailed($data);
        break;
        
    case 'payout.succeeded':
        handlePayoutSucceeded($data);
        break;
        
    case 'payout.failed':
        handlePayoutFailed($data);
        break;
        
    default:
        // Événement non géré, on accuse réception
        break;
}

// Toujours répondre 200 OK
http_response_code(200);
echo json_encode(['status' => 'received']);
exit;

// ============================================
// Fonctions de traitement des événements
// ============================================

function handlePaymentSucceeded($data) {
    $paymentId = $data['id'];
    $reference = $data['reference'];
    $amount = $data['amount'];
    $fee = $data['fee'] ?? 0;
    $netAmount = $data['net_amount'] ?? ($amount - $fee);
    
    // TODO: Mettre à jour votre base de données
    // Exemple:
    // $db = new PDO(...);
    // $stmt = $db->prepare("UPDATE orders SET status = 'paid', payment_id = ?, fee = ?, net_amount = ?, paid_at = NOW() WHERE reference = ?");
    // $stmt->execute([$paymentId, $fee, $netAmount, $reference]);
    
    // TODO: Livrer le produit/service
    // - Envoyer un email de confirmation
    // - Débloquer le téléchargement
    // - Activer le service
    
    // Logger
    file_put_contents(__DIR__ . '/payment_log.txt', 
        date('Y-m-d H:i:s') . " - PAYMENT SUCCEEDED: $reference | Amount: $amount | Fee: $fee | Net: $netAmount\n", 
        FILE_APPEND
    );
}

function handlePaymentFailed($data) {
    $paymentId = $data['id'];
    $reference = $data['reference'];
    $failureReason = $data['failure_reason'] ?? 'Unknown';
    
    // TODO: Mettre à jour votre base de données
    // $db = new PDO(...);
    // $stmt = $db->prepare("UPDATE orders SET status = 'failed', failure_reason = ? WHERE reference = ?");
    // $stmt->execute([$failureReason, $reference]);
    
    // TODO: Notifier le client
    // - Envoyer un email d'échec
    
    file_put_contents(__DIR__ . '/payment_log.txt', 
        date('Y-m-d H:i:s') . " - PAYMENT FAILED: $reference | Reason: $failureReason\n", 
        FILE_APPEND
    );
}

function handlePayoutSucceeded($data) {
    $payoutId = $data['id'];
    $reference = $data['reference'];
    $amount = $data['amount'];
    
    // TODO: Mettre à jour votre base de données
    // $db = new PDO(...);
    // $stmt = $db->prepare("UPDATE payouts SET status = 'success', completed_at = NOW() WHERE reference = ?");
    // $stmt->execute([$reference]);
    
    file_put_contents(__DIR__ . '/payout_log.txt', 
        date('Y-m-d H:i:s') . " - PAYOUT SUCCEEDED: $reference | Amount: $amount\n", 
        FILE_APPEND
    );
}

function handlePayoutFailed($data) {
    $payoutId = $data['id'];
    $reference = $data['reference'];
    $failureReason = $data['failure_reason'] ?? 'Unknown';
    
    // TODO: Mettre à jour votre base de données
    // $db = new PDO(...);
    // $stmt = $db->prepare("UPDATE payouts SET status = 'failed', failure_reason = ? WHERE reference = ?");
    // $stmt->execute([$failureReason, $reference]);
    
    // TODO: Rembourser le solde si nécessaire
    
    file_put_contents(__DIR__ . '/payout_log.txt', 
        date('Y-m-d H:i:s') . " - PAYOUT FAILED: $reference | Reason: $failureReason\n", 
        FILE_APPEND
    );
}
