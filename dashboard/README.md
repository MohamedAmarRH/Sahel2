# 📊 Dashboard Yaourt du Sahel

Dashboard administrateur pour gérer les commandes et avis clients de Yaourt du Sahel.

---

## 🚀 Déploiement Rapide

### Option 1: Vercel (Recommandé)

1. Créez un compte sur [vercel.com](https://vercel.com)
2. Importez ce dossier `dashboard`
3. Déployez !

### Option 2: Netlify

1. Créez un compte sur [netlify.com](https://netlify.com)
2. Glissez-déposez le dossier `dist` après build

### Option 3: Build local

```bash
# Installer les dépendances
npm install

# Build
npm run build

# Le dossier dist/ est prêt à déployer
```

---

## 📋 Fonctionnalités

### 🔐 Authentification
- Mot de passe simple (par défaut: `yaourt2024`)
- Stockage dans localStorage
- Déconnexion

### 📊 Tableau de bord
- Statistiques en temps réel
- Commandes récentes
- Avis récents
- Actions rapides

### 📦 Gestion des commandes
- Liste complète des commandes
- Recherche par nom/téléphone
- Filtrage par statut
- Pagination
- Détails complets
- Changement de statut (en attente → confirmée → livrée)
- Suppression

### ⭐ Gestion des avis
- Liste des avis clients
- Note moyenne
- Total des likes
- Recherche
- Suppression

### ⚙️ Paramètres
- Changement de mot de passe
- Informations API
- Informations base de données

---

## 🔗 Connexion au Backend

Le dashboard se connecte automatiquement au backend Railway :

```
https://sahel-production.up.railway.app
```

**API Endpoints utilisés :**
- `GET /api/stats` - Statistiques
- `GET /api/orders` - Liste des commandes
- `GET /api/orders/:id` - Détail d'une commande
- `PUT /api/orders/:id/status` - Modifier le statut
- `DELETE /api/orders/:id` - Supprimer une commande
- `GET /api/reviews` - Liste des avis
- `DELETE /api/reviews/:id` - Supprimer un avis

---

## 🛠️ Technologies

- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS
- React Router DOM
- Lucide React (icônes)
- date-fns (formatage des dates)

---

## 📱 Responsive

Le dashboard est optimisé pour :
- 💻 Desktop (1280px+)
- 💻 Laptop (1024px+)
- 📱 Tablette (768px+)
- 📱 Mobile (320px+)

---

## 🔒 Sécurité

**Note importante :** Ce dashboard utilise une authentification simple avec mot de passe en dur. Pour une utilisation en production, il est recommandé de :

1. Implémenter une vraie authentification (JWT, sessions)
2. Hasher les mots de passe
3. Utiliser HTTPS
4. Ajouter du rate limiting

---

## 📝 Changer le mot de passe par défaut

Modifiez le fichier `src/App.tsx` :

```typescript
const ADMIN_PASSWORD = 'votre-nouveau-mot-de-passe';
```

---

## 🆘 Support

En cas de problème :
1. Vérifiez que le backend est accessible
2. Vérifiez la console du navigateur (F12)
3. Testez l'API : `curl https://sahel-production.up.railway.app/api/health`

---

**Dashboard Yaourt du Sahel - Gérez votre business en toute simplicité ! 📊**
