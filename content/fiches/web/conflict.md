---
mot: CONFLICT
titre: Conflit (409)
niveau: 1
voir_aussi: [VALID, CREATED]
docs:
  - titre: MDN – 409 Conflict
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409
defis:
  - affirmation: "Un 409 signifie que la requête contredit l'état actuel de la ressource."
    reponse: vrai
    explication: "La requête est valide en soi, mais elle ne correspond plus à l'état du serveur."
    phrase: "409 = la requête contredit l'état actuel."
  - affirmation: "Un 409 signale une requête mal formée."
    reponse: faux
    explication: "Une requête mal formée donne un 400 ; le 409 concerne l'état de la ressource."
    phrase: "Renvoyer 400 pour un conflit d'état : la requête est bien formée, c'est l'état qui ne convient pas."
---

## Définition

Le statut **409 Conflict** signale que la requête contredit l'état actuel de la ressource, par exemple une modification faite sur une version déjà périmée. Le client doit relire la ressource avant de réessayer.

## Analogie

Deux personnes qui écrivent sur le même document papier : la seconde doit relire avant de corriger.

## En pratique

```http
PUT /articles/42 HTTP/1.1
If-Match: "v3"

HTTP/1.1 409 Conflict
```

## Pièges courants

- Renvoyer 400 pour un conflit d'état : la requête est bien formée, c'est l'état qui ne convient pas.
- Écraser la version du serveur sans relire : on perd les changements d'un autre.

## À retenir

- 409 = la requête contredit l'état actuel.
- Relire la ressource avant de réessayer.
