import { useState } from 'react';
import { 
  Lock, 
  Save, 
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Database,
  Server
} from 'lucide-react';

const Settings = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Mot de passe actuel (en production, cela viendrait du backend)
  const ADMIN_PASSWORD = 'yaourt2024';

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    // Validation
    if (currentPassword !== ADMIN_PASSWORD) {
      setMessage({ type: 'error', text: 'Mot de passe actuel incorrect' });
      return;
    }

    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Le nouveau mot de passe doit contenir au moins 6 caractères' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'Les mots de passe ne correspondent pas' });
      return;
    }

    setIsSaving(true);

    // Simulation de sauvegarde
    setTimeout(() => {
      setMessage({ type: 'success', text: 'Mot de passe modifié avec succès' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setIsSaving(false);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Change password */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary-500" />
          Changer le mot de passe
        </h2>

        {message && (
          <div className={`mb-6 p-4 rounded-lg flex items-center gap-2 ${
            message.type === 'success' 
              ? 'bg-success-50 text-success-700' 
              : 'bg-danger-50 text-danger-700'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            {message.text}
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe actuel
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="input"
              placeholder="••••••••"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nouveau mot de passe
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="input"
              placeholder="••••••••"
              required
              minLength={6}
            />
            <p className="text-xs text-gray-500 mt-1">
              Minimum 6 caractères
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirmer le nouveau mot de passe
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="input"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="btn-primary flex items-center gap-2"
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Sauvegarde...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Sauvegarder
              </>
            )}
          </button>
        </form>
      </div>

      {/* API Information */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-primary-500" />
          Informations API
        </h2>
        
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500">URL du backend</p>
            <a 
              href="https://sahel-production.up.railway.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 flex items-center gap-2"
            >
              https://sahel-production.up.railway.app
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          
          <div>
            <p className="text-sm text-gray-500">Endpoints disponibles</p>
            <ul className="mt-2 space-y-1 text-sm text-gray-700">
              <li><code className="bg-gray-100 px-2 py-1 rounded">GET /api/health</code> - Vérification</li>
              <li><code className="bg-gray-100 px-2 py-1 rounded">GET /api/orders</code> - Liste des commandes</li>
              <li><code className="bg-gray-100 px-2 py-1 rounded">POST /api/orders</code> - Créer une commande</li>
              <li><code className="bg-gray-100 px-2 py-1 rounded">GET /api/reviews</code> - Liste des avis</li>
              <li><code className="bg-gray-100 px-2 py-1 rounded">GET /api/stats</code> - Statistiques</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Database Info */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-primary-500" />
          Base de données
        </h2>
        
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500">Fournisseur</p>
            <p className="font-medium text-gray-900">Supabase (PostgreSQL)</p>
          </div>
          
          <div>
            <p className="text-sm text-gray-500">Tables</p>
            <ul className="mt-2 space-y-1 text-sm text-gray-700">
              <li><code className="bg-gray-100 px-2 py-1 rounded">orders</code> - Commandes</li>
              <li><code className="bg-gray-100 px-2 py-1 rounded">reviews</code> - Avis clients</li>
              <li><code className="bg-gray-100 px-2 py-1 rounded">contacts</code> - Messages de contact</li>
            </ul>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          À propos
        </h2>
        <div className="space-y-2 text-sm text-gray-600">
          <p><strong>Yaourt du Sahel Dashboard</strong></p>
          <p>Version 1.0.0</p>
          <p>© 2024 Yaourt du Sahel - Zinder, Niger</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
