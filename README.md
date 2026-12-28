# Agiva Milk Protein Duo — Landing Page Meta Ads

Landing page e-commerce mobile-first optimisée pour la vente du **Duo Agiva Milk Protein** (Spray Bi-Phase Conditioner 400 mL + Lait Nourrissant Pro Care 200 mL) en **paiement à la livraison (COD)** via Meta Ads (Facebook & Instagram).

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
  metaPixelId: '',                // ID Meta Pixel (active PageView, ViewContent, InitiateCheckout, Contact, Purchase)
  orderEndpoint: '',              // URL webhook optionnelle (Google Sheets, Make, Zapier, API)
  packs: { ... }                  // Prix et libellés des 3 offres
};
```

Pensez également à :
1. Ajuster les prix affichés dans `index.html` s'ils changent dans `CONFIG.packs`.
2. Remplacer les avis d'exemple de la section `#avis` par vos témoignages clients réels.
3. Mettre à jour les balises `og:image` avec l'URL absolue de votre domaine une fois publié.

## Déploiement GitHub Pages

Le site est statique et peut être hébergé gratuitement via **GitHub Pages** depuis la branche `main` (dossier racine `/`).
