---
mot: GZIP
titre: Compression gzip
niveau: 3
voir_aussi: [ACCEPT, CACHE, CDN]
docs:
  - titre: MDN – Compression en HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Compression
defis:
  - affirmation: "Compresser en gzip une image JPEG réduit beaucoup sa taille."
    reponse: faux
    explication: "Elle est déjà compressée : on gaspille du processeur pour presque rien."
    phrase: "Recompresser des images ou des vidéos : elles le sont déjà, on gaspille du processeur."
  - affirmation: "Content-Encoding indique comment le serveur a compressé la réponse."
    reponse: vrai
    explication: "Accept-Encoding, lui, dit ce que le client sait lire."
    phrase: "`Accept-Encoding` : ce que le client sait lire ; `Content-Encoding` : ce que le serveur a fait."
---

## Définition

**gzip** est un format de **compression** très utilisé sur le Web. Le client annonce ce qu'il sait décompresser (`Accept-Encoding: gzip, br`) ; le serveur compresse la réponse et l'indique dans `Content-Encoding`. Le texte (HTML, JSON, CSS) se compresse très bien, les images JPEG ou PNG presque pas.

## Analogie

Mettre un duvet sous vide pour l'expédier : même contenu, beaucoup moins de place pendant le transport.

## En pratique

```http
GET /livres HTTP/1.1
Host: api.exemple.fr
Accept-Encoding: gzip, br

HTTP/1.1 200 OK
Content-Type: application/json
Content-Encoding: gzip
Vary: Accept-Encoding
```

## Pièges courants

- Recompresser des images ou des vidéos : elles le sont déjà, on gaspille du processeur.
- Oublier `Vary: Accept-Encoding` : un cache peut servir la version compressée à un client qui ne sait pas la lire.

## À retenir

- `Accept-Encoding` : ce que le client sait lire ; `Content-Encoding` : ce que le serveur a fait.
- Le texte se compresse bien, les images déjà compressées non.
