---
mot: "ACCESS"
titre: "Droit d'accès"
niveau: 1
voir_aussi: []
docs:
  - titre: "Documentation GitHub – Droit d'accès"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "Un dépôt privé est ouvert à tous."
    reponse: faux
    explication: "Il faut un droit d'accès."
    phrase: "Donner le droit d'administration quand l'écriture suffit."
  - affirmation: "Les équipes simplifient la gestion des accès."
    reponse: vrai
    explication: "L'accès se donne par rôle."
    phrase: "L'accès se donne par rôle."
---

## Définition

L'**accès** est le **droit d'entrer** dans un dépôt et d'y agir, réglé par un rôle.

## Analogie

Un badge qui ouvre certaines portes du bâtiment.

## En pratique

```bash
gh repo view
gh api repos/ada/projet/collaborators
```

## Pièges courants

- Donner le droit d'administration quand l'écriture suffit.
- Oublier de retirer un accès devenu inutile.

## À retenir

- L'accès se donne par rôle.
- On retire les accès devenus inutiles.
