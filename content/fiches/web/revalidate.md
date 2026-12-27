---
mot: REVALIDATE
titre: "Revalidation de cache"
niveau: 3
voir_aussi: [STALE, PURGE]
docs:
  - titre: "MDN – Mise en cache HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
defis:
  - affirmation: "Revalider supprime la copie du cache."
    reponse: faux
    explication: "Revalider interroge le serveur ; purger supprime la copie."
    phrase: "Confondre revalider et purger : revalider interroge le serveur, purger supprime la copie."
  - affirmation: "Un `304 Not Modified` confirme que la copie est encore valable."
    reponse: vrai
    explication: "Le navigateur réutilise alors sa copie sans télécharger le corps."
    phrase: "Un `304 Not Modified` confirme que la copie est encore valable."
---

## Définition

**Revalider**, c'est demander au serveur si une copie en cache est toujours à jour, avec `If-None-Match` ou `If-Modified-Since`. Si rien n'a changé, le serveur répond `304 Not Modified` sans renvoyer le corps.

## Analogie

Demander au libraire si l'édition a changé avant de racheter le même livre.

## En pratique

```http
GET /style.css HTTP/1.1
Host: example.com
If-None-Match: "v7"
```

## Pièges courants

- Croire que revalider renvoie toujours le fichier complet : un `304` n'a pas de corps.
- Confondre revalider et purger : revalider interroge le serveur, purger supprime la copie.

## À retenir

- Un `304 Not Modified` confirme que la copie est encore valable.
- `If-None-Match` envoie l'ETag de la copie.
