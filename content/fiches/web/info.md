---
mot: INFO
titre: Informationnel (1xx)
niveau: 1
voir_aussi: [CODE, LOG]
docs:
  - titre: MDN – 100 Continue
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/100
defis:
  - affirmation: "Un code 1xx n'est jamais la réponse finale d'une requête."
    reponse: vrai
    explication: "Il annonce la suite de l'échange, comme 100 Continue."
    phrase: "Un code 1xx n'est jamais la réponse finale."
  - affirmation: "Un message de niveau INFO signale forcément une erreur."
    reponse: faux
    explication: "INFO marque un message normal ; les erreurs ont leur propre niveau."
    phrase: "Confondre le niveau INFO d'un journal avec un code 1xx : ce sont deux sens du même mot."
---

## Définition

Les codes **1xx** sont dits « informationnels » : ils annoncent qu'une partie de l'échange se poursuit, sans être la réponse finale. Le plus connu est `100 Continue`, qui invite le client à envoyer la suite de sa requête.

## Analogie

Le « je suis en route » avant l'arrivée : ça prévient, sans livrer.

## En pratique

```http
POST /upload HTTP/1.1
Expect: 100-continue
```

## Pièges courants

- Prendre un 1xx pour la réponse finale : il faut attendre la suite de l'échange.
- Confondre le niveau INFO d'un journal avec un code 1xx : ce sont deux sens du même mot.

## À retenir

- Un code 1xx n'est jamais la réponse finale.
- INFO, dans un journal, marque un message normal.
