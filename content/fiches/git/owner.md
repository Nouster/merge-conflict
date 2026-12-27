---
mot: "OWNER"
titre: "Propriétaire"
niveau: 3
voir_aussi: [CODE, ADMIN]
docs:
  - titre: "Documentation GitHub – Propriétaire"
    url: https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories
defis:
  - affirmation: "L'owner d'un dépôt est toujours une personne."
    reponse: faux
    explication: "Ce peut être une organisation."
    phrase: "Laisser un dépôt d'équipe sur un compte personnel."
  - affirmation: "`{owner}` est un repère de `gh api`."
    reponse: vrai
    explication: "Il précède le nom du dépôt."
    phrase: "Il précède le nom du dépôt."
---

## Définition

Le **owner** est le **compte qui possède** le dépôt.

## Analogie

Le nom sur le titre de propriété.

## En pratique

```bash
gh repo view --json owner
```

## Pièges courants

- Laisser un dépôt d'équipe sur un compte personnel.
- N'avoir qu'un seul owner d'organisation.

## À retenir

- Il précède le nom du dépôt.
- Il peut transférer le dépôt.
