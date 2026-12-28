import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Shield, Lock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function CheckoutFredaPayPage() {
  const [paymentMethod, setPaymentMethod] = useState<'moncash' | 'natcash' | 'carte'>('moncash');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    amount: 350,
  });

  // Configuration API (à remplacer par votre URL backend)
  const API_URL = import.meta.env.VITE_API_URL || '/api/payment.php';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setProcessing(true);

    try {
      // Préparer les données pour l'API
      const paymentData = {
        amount: formData.amount,
        method: paymentMethod,
        reference: `KD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        currency: paymentMethod === 'carte' ? 'USD' : 'HTG',
        customer_name: `${formData.firstName} ${formData.lastName}`,
        customer_email: formData.email,
      };

      // Ajouter le téléphone pour moncash_ussd
      if (paymentMethod === 'moncash' || paymentMethod === 'natcash') {
        paymentData.phone = formData.phone.replace(/\s/g, '');
        paymentData.method = paymentMethod;
      }

      // Appeler notre API backend
      const response = await fetch(`${API_URL}?action=create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentData),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Erreur lors de la création du paiement');
      }

      // Rediriger vers la page de paiement Freda Pay
      if (result.payment.checkout_url) {
        window.location.href = result.payment.checkout_url;
      } else if (paymentMethod === 'moncash' || paymentMethod === 'natcash') {
        // Pour MonCash/NatCash, afficher un message d'attente
        alert(`Paiement initié! Vérifiez votre téléphone ${formData.phone} pour confirmer le paiement.`);
        // Ici, vous devriez poller le statut du paiement
        pollPaymentStatus(result.payment.id);
      }

    } catch (err) {
      console.error('Payment error:', err);
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      setProcessing(false);
    }
  };

  // Fonction pour vérifier le statut du paiement (polling)
  const pollPaymentStatus = async (paymentId: string) => {
    const maxAttempts = 120; // 10 minutes (toutes les 5 secondes)
    let attempts = 0;

    const interval = setInterval(async () => {
      attempts++;

      try {
        const response = await fetch(`${API_URL}?action=status&id=${paymentId}`);
        const result = await response.json();

        if (result.success && result.payment) {
          const status = result.payment.status;

          if (status === 'succeeded') {
            clearInterval(interval);
            // Rediriger vers la page de succès
            window.location.href = '/payment-success?order=' + result.payment.reference;
          } else if (status === 'failed') {
            clearInterval(interval);
            setError('Le paiement a échoué. Veuillez réessayer.');
            setProcessing(false);
          }
        }

        if (attempts >= maxAttempts) {
          clearInterval(interval);
          setError('Délai d\'attente dépassé. Veuillez vérifier votre commande.');
          setProcessing(false);
        }
      } catch (err) {
        console.error('Polling error:', err);
      }
    }, 5000);
  };

  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold text-white mb-8">
          Paiement sécurisé — Freda Pay
        </motion.h1>

        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3">
            <AlertCircle size={20} className="text-red-400 shrink-0 mt-0.5" />
            <p className="text-red-400 text-sm">{error}</p>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulaire */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations client */}
            <div className="p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-lg font-semibold text-white">Informations client</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  required 
                  placeholder="Prénom" 
                  className="input-premium"
                  value={formData.firstName}
                  onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                />
                <input 
                  type="text" 
                  required 
                  placeholder="Nom" 
                  className="input-premium"
                  value={formData.lastName}
                  onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
              <input 
                type="email" 
                required 
                placeholder="Adresse email" 
                className="input-premium"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
              {(paymentMethod === 'moncash' || paymentMethod === 'natcash') && (
                <input 
                  type="tel" 
                  required 
                  placeholder="Numéro de téléphone (509XXXXXXXX)" 
                  className="input-premium"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  pattern="509[0-9]{8}"
                  title="Format: 509XXXXXXXX"
                />
              )}
            </div>

            {/* Méthode de paiement */}
            <div className="p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <CreditCard size={20} className="text-gold-400" /> Méthode de paiement
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button 
                  type="button" 
                  onClick={() => setPaymentMethod('moncash')}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    paymentMethod === 'moncash' 
                      ? 'bg-gold-500/10 border-gold-500/50 text-gold-400' 
                      : 'bg-luxury-dark border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  <Smartphone size={24} className="mx-auto mb-2" />
                  <span className="text-sm font-medium">MonCash</span>
                </button>
                
                <button 
                  type="button" 
                  onClick={() => setPaymentMethod('natcash')}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    paymentMethod === 'natcash' 
                      ? 'bg-gold-500/10 border-gold-500/50 text-gold-400' 
                      : 'bg-luxury-dark border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  <Smartphone size={24} className="mx-auto mb-2" />
                  <span className="text-sm font-medium">NatCash</span>
                </button>
                
                <button 
                  type="button" 
                  onClick={() => setPaymentMethod('carte')}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    paymentMethod === 'carte' 
                      ? 'bg-gold-500/10 border-gold-500/50 text-gold-400' 
                      : 'bg-luxury-dark border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  <CreditCard size={24} className="mx-auto mb-2" />
                  <span className="text-sm font-medium">Carte bancaire</span>
                </button>
              </div>

              {/* Informations sur la méthode */}
              {paymentMethod === 'carte' && (
                <div className="pt-4 text-sm text-white/50">
                  <p>Vous serez redirigé vers une page de paiement sécurisée Freda Pay pour entrer vos informations de carte.</p>
                  <p className="mt-2 text-xs text-white/40">
                    💡 Test Sandbox : Utilisez la carte 4242 4242 4242 4242, date 05/27, CVV 088
                  </p>
                </div>
              )}

              {(paymentMethod === 'moncash' || paymentMethod === 'natcash') && (
                <div className="pt-4 text-sm text-white/50">
                  <p>Vous recevrez une notification sur votre téléphone pour confirmer le paiement.</p>
                  <p className="mt-2 text-xs text-white/40">
                    💡 Assurez-vous d'avoir suffisamment de fonds sur votre compte {paymentMethod === 'moncash' ? 'MonCash' : 'NatCash'}.
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-white/40 pt-2">
                <Lock size={12} /> Paiement sécurisé par Freda Pay — Vos informations sont chiffrées
              </div>
            </div>

            {/* Note de sécurité */}
            <div className="p-4 bg-luxury-dark/50 rounded-xl border border-white/5">
              <div className="flex items-start gap-3">
                <Shield size={20} className="text-gold-400 shrink-0 mt-0.5" />
                <div className="text-sm text-white/60">
                  <p className="font-medium text-white mb-1">Paiement 100% sécurisé</p>
                  <p>Votre paiement est traité par Freda Pay. Nous ne stockons jamais vos informations de paiement.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Résumé de commande */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-lg font-semibold text-white">Résumé de commande</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Service numérique</span>
                  <span className="text-white">{formData.amount} {paymentMethod === 'carte' ? 'USD' : 'HTG'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Frais de traitement</span>
                  <span className="text-white">0.00</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between font-bold text-lg">
                  <span className="text-white">Total</span>
                  <span className="text-gold-400">{formData.amount} {paymentMethod === 'carte' ? 'USD' : 'HTG'}</span>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={processing}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {processing ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Traitement...
                  </>
                ) : (
                  <>
                    <Shield size={18} />
                    Payer maintenant
                  </>
                )}
              </button>

              <p className="text-xs text-white/40 text-center">
                En complétant cet achat, vous acceptez nos conditions d'utilisation
              </p>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
