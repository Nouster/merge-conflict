---
mot: "REVISION"
titre: "Révision"
niveau: 2
voir_aussi: [CARET, TILDE]
docs:
  - titre: "Documentation Git – Révision"
    url: https://git-scm.com/docs/gitrevisions
defis:
  - affirmation: "Seule l'empreinte de 40 caractères désigne un commit."
    reponse: faux
    explication: "Bien d'autres écritures marchent."
    phrase: "Croire qu'il faut toujours l'empreinte complète."
  - affirmation: "`HEAD~3` est une révision."
    reponse: vrai
    explication: "Branche, tag ou empreinte conviennent."
    phrase: "Branche, tag ou empreinte conviennent."
---

## Définition

Une **révision** est toute écriture qui **désigne un commit**.

## Analogie

Plusieurs façons d'appeler la même personne.

## En pratique

```bash
git rev-parse HEAD
git show main~3
```

## Pièges courants

- Croire qu'il faut toujours l'empreinte complète.
- Utiliser une empreinte trop courte dans un script.

## À retenir

- Branche, tag ou empreinte conviennent.
- `git rev-parse` la traduit.
