---
mot: "WRITE"
titre: "Droit d'écriture"
niveau: 3
voir_aussi: [GUEST, ADMIN]
docs:
  - titre: "Documentation GitHub – Droit d'écriture"
    url: https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication
defis:
  - affirmation: "`contents: write` est nécessaire pour faire un checkout."
    reponse: faux
    explication: "La lecture suffit."
    phrase: "Donner `write-all` à un workflow."
  - affirmation: "Créer une release demande l'écriture."
    reponse: vrai
    explication: "Accorder droit par droit."
    phrase: "Accorder droit par droit."
---

## Définition

Le droit **write** permet de **modifier** : pousser, commenter, publier.

## Analogie

La clé de la réserve, pas seulement la vue par la vitre.

## En pratique

```bash
gh api repos/ada/projet/actions/permissions/workflow
```

## Pièges courants

- Donner `write-all` à un workflow.
- Oublier que les forks reçoivent un jeton en lecture.

## À retenir

- Accorder droit par droit.
- La lecture suffit souvent.
