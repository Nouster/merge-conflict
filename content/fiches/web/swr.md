---
mot: SWR
titre: "Stale-while-revalidate"
niveau: 3
voir_aussi: [SSR]
docs:
  - titre: "MDN – Cache-Control"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
defis:
  - affirmation: "Stale-while-revalidate sert une copie périmée tout de suite, puis la rafraîchit en arrière-plan."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Stale-while-revalidate sert une copie périmée tout de suite, puis la rafraîchit en arrière-plan."
    phrase: "Stale-while-revalidate sert une copie périmée tout de suite, puis la rafraîchit en arrière-plan."
  - affirmation: "Avec SWR, le navigateur attend toujours la version à jour avant d'afficher quoi que ce soit."
    reponse: faux
    explication: "C'est le contraire : il affiche la copie périmée puis rafraîchit en arrière-plan."
    phrase: "Croire que la donnée servie est toujours à jour : pendant la révalidation, elle peut être périmée."
---

## Définition

**SWR** (stale-while-revalidate) désigne une stratégie de cache : le navigateur ou l'appli sert tout de suite une copie périmée, puis la rafraîchit en arrière-plan. L'utilisateur voit une réponse immédiate, et la version à jour arrive ensuite.

## Analogie

Un journal de la veille affiché au kiosque pendant qu'on imprime la nouvelle édition.

## En pratique

```http
HTTP/1.1 200 OK
Cache-Control: max-age=60, stale-while-revalidate=300
Content-Type: application/json
```

## Pièges courants

- Croire que la donnée servie est toujours à jour : pendant la révalidation, elle peut être périmée.
- Confondre SWR et no-cache : no-cache force une validation avant usage, SWR accepte de servir une copie périmée tout de suite.

## À retenir

- Stale-while-revalidate sert une copie périmée tout de suite, puis la rafraîchit en arrière-plan.
- La directive `stale-while-revalidate` se place dans `Cache-Control`.
