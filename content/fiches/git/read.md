---
mot: "READ"
titre: "Rôle de lecture"
niveau: 2
voir_aussi: [ROLE, REPORTER]
docs:
  - titre: "Documentation GitHub – Rôle de lecture"
    url: https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization
defis:
  - affirmation: "Avec le rôle Read, on peut pousser sur main."
    reponse: faux
    explication: "Il n'autorise pas l'écriture."
    phrase: "Donner l'écriture à qui doit seulement lire."
  - affirmation: "Il suffit pour ouvrir un ticket."
    reponse: vrai
    explication: "Lire ne permet pas de pousser."
    phrase: "Lire ne permet pas de pousser."
---

## Définition

**Read** permet de **consulter et discuter**, sans pousser de code.

## Analogie

La carte de lecteur d'une bibliothèque.

## En pratique

```bash
gh api repos/ada/projet/collaborators/bob/permission
```

## Pièges courants

- Donner l'écriture à qui doit seulement lire.
- Croire que lire interdit de commenter.

## À retenir

- Lire ne permet pas de pousser.
- C'est le droit le plus limité.
