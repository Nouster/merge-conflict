---
mot: STALE
titre: "Réponse périmée"
niveau: 3
voir_aussi: [REVALIDATE, PURGE]
docs:
  - titre: "MDN – Cache-Control"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
defis:
  - affirmation: "Une réponse périmée est toujours interdite par le cache."
    reponse: faux
    explication: "Certaines directives autorisent de l'afficher pendant un rafraîchissement."
    phrase: "Croire qu'une réponse périmée est toujours interdite : certaines directives l'autorisent."
  - affirmation: "`stale-while-revalidate` sert une copie périmée pendant le rafraîchissement."
    reponse: vrai
    explication: "L'utilisateur voit la page tout de suite, la nouvelle arrive ensuite."
    phrase: "`stale-while-revalidate` sert une copie périmée pendant le rafraîchissement."
---

## Définition

Une réponse **stale** a dépassé sa durée de fraîcheur mais reste utilisable dans certains cas. La directive `stale-while-revalidate` permet de l'afficher pendant que le cache la remplace en arrière-plan.

## Analogie

Un journal de la veille affiché à l'accueil pendant que la rédaction imprime celui du jour.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html
Cache-Control: max-age=60, stale-while-revalidate=30
```

## Pièges courants

- Croire qu'une réponse périmée est toujours interdite : certaines directives l'autorisent.
- Confondre stale et no-store : no-store interdit toute conservation.

## À retenir

- `stale-while-revalidate` sert une copie périmée pendant le rafraîchissement.
- Une réponse périmée n'est pas forcément fausse.
