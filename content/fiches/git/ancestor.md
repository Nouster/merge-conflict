---
mot: "ANCESTOR"
titre: "Ancêtre"
niveau: 2
voir_aussi: [CHILD, LINEAGE]
docs:
  - titre: "Documentation Git – Ancêtre"
    url: https://git-scm.com/docs/git-merge-base
defis:
  - affirmation: "Tout commit plus vieux est un ancêtre."
    reponse: faux
    explication: "Il faut un lien de parenté."
    phrase: "Confondre plus ancien en date et ancêtre."
  - affirmation: "`git merge-base` trouve l'ancêtre commun."
    reponse: vrai
    explication: "L'ancêtre commun sert à la fusion."
    phrase: "L'ancêtre commun sert à la fusion."
---

## Définition

Un **ancêtre** est un commit que l'on atteint **en remontant les parents**.

## Analogie

L'aïeul d'un arbre de famille.

## En pratique

```bash
git merge-base main idee
git merge-base --is-ancestor v1.0 main
```

## Pièges courants

- Confondre plus ancien en date et ancêtre.
- Oublier qu'un rebase change la lignée.

## À retenir

- L'ancêtre commun sert à la fusion.
- `--is-ancestor` répond par le code de sortie.
