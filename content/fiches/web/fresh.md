---
mot: "FRESH"
titre: "Réponse fraîche"
niveau: 3
voir_aussi: [MAXAGE, MEMOIZE]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
defis:
  - reponse: vrai
    affirmation: "Une réponse fraîche est servie depuis le cache sans requête réseau."
    explication: "Le navigateur n'a pas besoin de vérifier auprès du serveur."
    phrase: "Une réponse fraîche est servie depuis le cache sans requête réseau."
  - reponse: faux
    affirmation: "Une réponse fraîche doit toujours être revalidée auprès du serveur."
    explication: "L'en-tête `Age` indique depuis combien de secondes la réponse est en cache."
    phrase: "L'en-tête `Age` indique depuis combien de secondes la réponse est en cache."
---

## Définition

Une réponse **fraîche** est une entrée de cache encore valable, que le navigateur réutilise sans demander au serveur. La durée de fraîcheur vient de `Cache-Control` ou d'`Expires`.

## Analogie

Un yaourt encore dans sa date : on le sert sans aller vérifier au magasin.

## En pratique

```http
HTTP/1.1 200 OK
Cache-Control: max-age=60
Age: 15
```

## Pièges courants

- Une réponse périmée doit être revalidée, même si elle est encore dans le cache.
- Un `max-age=0` rend la réponse périmée immédiatement.

## À retenir

- Une réponse fraîche est servie depuis le cache sans requête réseau.
- L'en-tête `Age` indique depuis combien de secondes la réponse est en cache.
