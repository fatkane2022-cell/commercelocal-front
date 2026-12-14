# CommerceLocal+ - TP2 front-end

Projet du groupe 1 (ECE B2 Data & IA) : le site CommerceLocal+ codé en HTML, CSS et JavaScript à partir de nos maquettes Figma.

Dépôt : https://github.com/fatkane2022-cell/commercelocal-front

## Pages (16)

- Personne 1 : `connexion.html`, `inscription.html`, `mot-de-passe.html`, `creneau.html`, `paiement.html`
- Personne 2 : `dashboard-client.html`, `dashboard-commercant.html`, `dashboard-livreur.html`, `dashboard-admin.html`, `parametres.html`
- Personne 3 : `index.html` (accueil), `commerces.html`, `categories.html`, `fiche-commerce.html`, `panier.html`, `aide.html`

## Parcours d'un client

Accueil → Commerces → Fiche commerce → Panier → Créneau → Paiement → Tableau de bord client

## Lancer le site

Mettre le dossier dans `C:\wamp64\www`, lancer WAMP, puis ouvrir `http://localhost/commercelocal-front/index.html`.
On peut aussi ouvrir directement `index.html` dans le navigateur.

## Remarque

Il n'y a pas de base de données : les produits et les commandes sont de fausses données gardées dans le localStorage du navigateur, et le paiement est seulement simulé.
Pour afficher les logos PayPal et Apple Pay, il faut ajouter les fichiers officiels `images/logo-paypal.svg` et `images/logo-apple-pay.svg`.
