---
mot: TRAILER
titre: "En-tête Trailer"
niveau: 2
voir_aussi: [EXPECT, VARY]
docs:
  - titre: "MDN – En-tête Trailer"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Trailer
defis:
  - affirmation: "Les champs de fin arrivent après le bloc de taille 0."
    reponse: vrai
    explication: "Le bloc de taille 0 marque la fin du transfert."
    phrase: "Les champs de fin arrivent après le bloc de taille 0."
  - affirmation: "`Trailer` envoie des champs avant le corps de la réponse."
    reponse: faux
    explication: "Les champs de fin viennent après le corps."
    phrase: "Les champs de fin ne sont pas fiables : un intermédiaire peut les retirer."
---

## Définition

L'en-tête **`Trailer`** annonce les champs qui arriveront après le corps d'un message envoyé en morceaux (`Transfer-Encoding: chunked`). Ces champs de fin sont envoyés après le dernier morceau.

## Analogie

Le post-scriptum d'une lettre : il arrive après la signature, donc après le corps du message.

## En pratique

```http
HTTP/1.1 200 OK
Transfer-Encoding: chunked
Trailer: Server-Timing
```

## Pièges courants

- Les champs de fin ne sont pas fiables : un intermédiaire peut les retirer.
- Sans `Transfer-Encoding: chunked`, HTTP/1.1 ne propose pas de champs de fin.

## À retenir

- `Trailer` annonce les champs qui arriveront après le dernier morceau.
- Les champs de fin arrivent après le bloc de taille 0.
