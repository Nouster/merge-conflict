---
mot: CDN
titre: CDN
niveau: 3
voir_aussi: [CACHE, LATENCE, ETAG]
docs:
  - titre: MDN – CDN (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/CDN
defis:
  - affirmation: "Un CDN voit tout de suite qu'un fichier a changé sur le serveur d'origine."
    reponse: faux
    explication: "Il sert sa copie jusqu'à expiration, sauf si le nom du fichier change."
    phrase: "Changer un fichier sans changer son nom : le CDN continue de servir l'ancien jusqu'à expiration."
  - affirmation: "X-Cache: HIT signifie que le CDN a servi sa propre copie."
    reponse: vrai
    explication: "MISS : il a dû la demander à l'origine."
    phrase: "HIT : servi par le CDN ; MISS : demandé à l'origine."
---

## Définition

Un **CDN** (Content Delivery Network) est un réseau de serveurs répartis dans le monde qui gardent une **copie** des fichiers (images, scripts, vidéos, parfois des réponses d'API) **près des visiteurs**. Les requêtes vont au serveur le plus proche ; seuls les manques remontent jusqu'au serveur d'origine.

## Analogie

Des entrepôts régionaux : ton colis part de l'entrepôt de ta région, pas de l'usine à l'autre bout du pays.

## En pratique

```http
GET /images/couverture-42.jpg HTTP/1.1
Host: cdn.exemple.fr

HTTP/1.1 200 OK
Content-Type: image/jpeg
Cache-Control: public, max-age=31536000, immutable
Age: 5230
X-Cache: HIT
```

## Pièges courants

- Changer un fichier sans changer son nom : le CDN continue de servir l'ancien jusqu'à expiration.
- Mettre en cache une réponse personnalisée : un visiteur reçoit la page d'un autre.

## À retenir

- Des copies près des visiteurs.
- HIT : servi par le CDN ; MISS : demandé à l'origine.
- Un nouveau nom de fichier à chaque version.
