---
mot: INVALID
titre: "Donnée invalide"
niveau: 1
voir_aussi: [VALID, ERROR, EDGE, EMPTY]
docs:
  - titre: "pytest – Assertions"
    url: https://docs.pytest.org/en/stable/how-to/assert.html
defis:
  - affirmation: "Accepter en silence une donnée fausse est un défaut."
    reponse: vrai
    explication: "Le programme doit signaler l'erreur."
    phrase: "Accepter en silence une donnée fausse au lieu de signaler l'erreur."
  - affirmation: "Un test complet n'a besoin que de données correctes."
    reponse: faux
    explication: "Il faut aussi vérifier les refus."
    phrase: "Ne tester que les bonnes données, le chemin prévu."
---

## Définition

Une donnée invalide est une **entrée que le programme doit refuser**. La tester vérifie que le refus est net, avec une erreur claire, au lieu d'un résultat faux.

## Analogie

Un distributeur à qui on donne un bouton à la place d'une pièce : il doit le rendre.

## En pratique

```text
Règle : un âge va de 0 à 130
  30    accepté
  -5    refusé
  200   refusé
  "dix" refusé
```

## Pièges courants

- Ne tester que les bonnes données, le chemin prévu.
- Accepter en silence une donnée fausse au lieu de signaler l'erreur.

## À retenir

- Invalide = à refuser.
- Tester aussi les refus.
