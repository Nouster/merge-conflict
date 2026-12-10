---
mot: BROTLI
titre: Brotli
niveau: 3
voir_aussi: [GZIP, POIDS, NEGOCIATION]
docs:
  - titre: MDN – Content-Encoding
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Content-Encoding
defis:
  - affirmation: "Brotli compresse aussi bien les images JPEG que le texte."
    reponse: faux
    explication: "Un JPEG est déjà compressé."
    phrase: "Brotli est efficace sur le texte, pas sur les images déjà compressées."
  - affirmation: "Le navigateur annonce Brotli avec `Accept-Encoding: br`."
    reponse: vrai
    explication: "Le serveur choisit ensuite."
    phrase: "Le navigateur l'annonce avec `Accept-Encoding: br`."
---

## Définition

**Brotli** est un algorithme de compression créé par Google, souvent **plus efficace que gzip** sur le texte (HTML, CSS, JavaScript, JSON). Le navigateur l'annonce dans `Accept-Encoding: br`, le serveur répond avec `Content-Encoding: br`.

## Analogie

Une valise sous vide : les vêtements tiennent dans moins de place, les objets durs non.

## En pratique

```http
GET /app.js HTTP/1.1
Accept-Encoding: gzip, br

HTTP/1.1 200 OK
Content-Encoding: br
Vary: Accept-Encoding
```

## Pièges courants

- Recompresser des images ou des vidéos déjà compressées.
- Compresser au niveau maximal à chaque requête au lieu de précompresser les fichiers fixes.

## À retenir

- Brotli est efficace sur le texte, pas sur les images déjà compressées.
- Le navigateur l'annonce avec `Accept-Encoding: br`.
