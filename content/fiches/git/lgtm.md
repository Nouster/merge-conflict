---
mot: "LGTM"
titre: "Looks good to me"
niveau: 2
voir_aussi: [NITPICK, APPROVER]
docs:
  - titre: "Documentation référence – Looks good to me"
    url: https://google.github.io/eng-practices/review/reviewer/
defis:
  - affirmation: "Un commentaire LGTM remplit la règle d'approbation."
    reponse: faux
    explication: "Il faut une relecture approuvée."
    phrase: "L'écrire sans avoir lu."
  - affirmation: "Une relecture utile dit ce qui a été vérifié."
    reponse: vrai
    explication: "C'est un avis favorable."
    phrase: "C'est un avis favorable."
---

## Définition

**LGTM** veut dire **« ça me paraît bon »** dans une relecture.

## Analogie

Le pouce levé.

## En pratique

```bash
gh pr review 12 --approve -b "LGTM"
```

## Pièges courants

- L'écrire sans avoir lu.
- Croire qu'un commentaire vaut approbation.

## À retenir

- C'est un avis favorable.
- L'approbation se fait par la relecture.
