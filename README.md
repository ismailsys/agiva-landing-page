# AGIVA Milk Protein — Landing Page Meta Ads

Landing page e-commerce mobile-first pour l’offre AGIVA Milk Protein (Spray Bi-Phase 400 mL + Lait capillaire 200 mL), proposée à **140 DH au lieu de 190 DH**, avec paiement à la livraison.

## Contenu du dépôt

- `index.html` — Structure sémantique, SEO & balises Open Graph
- `styles.css` — Design system responsive (mobile-first, champagne / soie / travertin / or / obsidienne)
- `script.js` — Logique interactive : sélecteur de packs, calcul automatique, validation COD, bouton WhatsApp dynamique, galerie interactive, accordéon FAQ et hooks Meta Pixel
- `assets/` — Visuels studio, résultats cheveux, texture protéines de lait et visuel officiel de l'offre
- `agiva-standalone.html` — Version autonome tout-en-un (images intégrées en base64)

## Personnalisation rapide avant lancement

Ouvrez l'objet `CONFIG` en haut de [`script.js`](./script.js) :

```js
const CONFIG = {
  currency: 'DH',
  whatsappNumber: '212600000000', // Format international sans '+'
  metaPixelId: '',                // ID du pixel Meta dédié à AGIVA
  orderEndpoint: '',              // URL webhook optionnelle (Google Sheets, Make, Zapier, API)
  product: { ... }                // Offre unique à 140 DH
};
```

Avant lancement, configurez le numéro WhatsApp, le pixel AGIVA et l’URL du webhook pour recevoir réellement les commandes. Pensez également à :
1. Ajuster les prix affichés dans `index.html` s'ils changent dans `CONFIG.packs`.
2. Vérifier les conditions de livraison affichées et ajouter uniquement des témoignages clients authentiques.
3. Mettre à jour les balises `og:image` avec l'URL absolue de votre domaine une fois publié.

## Déploiement GitHub Pages

Le site est statique et peut être hébergé gratuitement via **GitHub Pages** depuis la branche `main` (dossier racine `/`).
