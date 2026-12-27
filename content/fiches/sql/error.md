---
mot: ERROR
titre: ERROR
niveau: 1
voir_aussi: [TRANSACTION, ROLLBACK, CONTRAINTE]
docs:
  - titre: Documentation SQLite – Codes de résultat
    url: https://www.sqlite.org/rescode.html
defis:
  - affirmation: "Une requête en erreur modifie quand même les lignes qu'elle a touchées."
    reponse: faux
    explication: "Une instruction en échec est annulée : la base reste dans son état précédent."
    phrase: "Une instruction en échec ne modifie en général rien."
  - affirmation: "Le message d'erreur indique souvent la cause du problème."
    reponse: vrai
    explication: "Il nomme la faute de syntaxe, la table absente ou la contrainte violée."
    phrase: "Une erreur veut dire que la requête a été refusée."
---

## Définition

Une **erreur** signale qu'une requête a échoué : la base refuse l'instruction. Le message indique généralement la cause, comme une faute de syntaxe, une table absente ou une contrainte violée.

## Analogie

C'est un voyant sur le tableau de bord : il ne répare rien, mais il dit où regarder.

## En pratique

```text
Erreur : near "FORM": syntax error
Erreur : UNIQUE constraint failed: client.id
```

## Pièges courants

- Ignorer le message : la requête n'a pas fonctionné, même si l'outil reste ouvert.
- Relancer la même instruction sans la lire : elle échouera encore.

## À retenir

- Une erreur veut dire que la requête a été refusée.
- Lire le message pour trouver la cause.
- Une instruction en échec ne modifie en général rien.
