---
mot: "ZSTD"
titre: "Zstandard"
niveau: 3
voir_aussi: [WEBP, SRCSET]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Encoding
defis:
  - reponse: vrai
    affirmation: "Zstandard accepte des niveaux de compression négatifs, plus rapides mais moins serrés."
    explication: "Le niveau négatif privilégie la vitesse sur le poids."
    phrase: "Zstandard accepte des niveaux de compression négatifs, plus rapides mais moins serrés."
  - reponse: faux
    affirmation: "Zstandard n'accepte que des niveaux de compression positifs."
    explication: "Le client annonce les formats acceptés dans `Accept-Encoding`."
    phrase: "Le client annonce les formats acceptés dans `Accept-Encoding`."
---

## Définition

**Zstandard** (zstd) est un algorithme de compression qui vise un bon ratio à grande vitesse. Il s'annonce dans `Content-Encoding` et rivalise avec gzip et brotli.

## Analogie

Un emballage serré qui se défait vite : on gagne du temps à chaque envoi.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html
Content-Encoding: zstd
Vary: Accept-Encoding
```

## Pièges courants

- Le navigateur doit annoncer `zstd` dans `Accept-Encoding` pour le recevoir.
- Compresser déjà une image JPEG n'apporte presque rien.

## À retenir

- Zstandard accepte des niveaux de compression négatifs, plus rapides mais moins serrés.
- Le client annonce les formats acceptés dans `Accept-Encoding`.
