---
mot: CHECKOUT
titre: "Action checkout"
niveau: 2
voir_aussi: [SCHEDULE, USES, CACHE]
docs:
  - titre: "github.com – Action checkout"
    url: https://github.com/actions/checkout
defis:
  - affirmation: "Sans checkout, le runner n'a pas le code du dépôt."
    reponse: vrai
    explication: "Sans lui, le job n'a aucun fichier."
    phrase: "Récupère le code."
  - affirmation: "Le checkout récupère tout l'historique par défaut."
    reponse: faux
    explication: "L'historique complet est absent par défaut."
    phrase: "Le runner n'a pas le code tout seul : il faut le demander."
---

## Définition

**actions/checkout** place le code du dépôt sur le runner. Sans lui, le job n'a aucun fichier.

## Analogie

Sortir les pièces du magasin avant d'assembler.

## En pratique

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0   # tout l'historique
```

## Pièges courants

- Le runner n'a pas le code tout seul : il faut le demander.
- L'historique complet est absent par défaut.

## À retenir

- Récupère le code.
- Superficiel par défaut.
