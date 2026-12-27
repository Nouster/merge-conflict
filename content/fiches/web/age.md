---
mot: "AGE"
titre: "En-tête Age"
niveau: 2
voir_aussi: [SINCE, TOTAL]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Age
defis:
  - reponse: vrai
    affirmation: "C'est le cache intermédiaire qui ajoute l'en-tête Age à la réponse."
    explication: "Age compte les secondes passées en cache depuis la récupération."
    phrase: "C'est le cache intermédiaire qui ajoute l'en-tête Age à la réponse."
  - reponse: faux
    affirmation: "L'en-tête Age indique la date de création de la ressource sur le serveur."
    explication: "Age mesure le temps écoulé en cache, pas une date de création."
    phrase: "Ne pas confondre Age et max-age : Age dit combien de temps la réponse a déjà passé en cache, max-age combien elle peut y rester."
---

## Définition

L'en-tête HTTP **Age** indique depuis combien de secondes une réponse est stockée dans un cache. Le client le compare à la durée `max-age` de `Cache-Control` pour savoir si la réponse est encore fraîche.

## Analogie

C'est le temps passé en cuisine par un plat qui attend au passe avant d'être servi.

## En pratique

```http
HTTP/1.1 200 OK
Cache-Control: max-age=600
Age: 135
```

## Pièges courants

- Ne pas confondre Age et max-age : Age dit combien de temps la réponse a déjà passé en cache, max-age combien elle peut y rester.
- Un Age supérieur au max-age signifie que la réponse n'est plus fraîche pour ce cache.

## À retenir

- L'en-tête Age est exprimé en secondes.
- C'est le cache intermédiaire qui ajoute l'en-tête Age à la réponse.
