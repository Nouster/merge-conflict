---
mot: "SCOPE"
titre: "Portée d'un jeton"
niveau: 2
voir_aussi: [PAT, REVOKE]
docs:
  - titre: "Documentation GitHub – Portée d'un jeton"
    url: https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps
defis:
  - affirmation: "Un jeton a toujours tous les droits du compte."
    reponse: faux
    explication: "Ses portées le limitent."
    phrase: "Cocher toutes les portées par facilité."
  - affirmation: "`gh auth refresh` peut en ajouter."
    reponse: vrai
    explication: "Moindre droit : le strict nécessaire."
    phrase: "Moindre droit : le strict nécessaire."
---

## Définition

La **portée** liste ce qu'un jeton **a le droit de faire**.

## Analogie

Les étages autorisés d'un badge.

## En pratique

```bash
gh auth status
gh auth refresh -s workflow
```

## Pièges courants

- Cocher toutes les portées par facilité.
- Oublier la portée nécessaire et chercher un bug.

## À retenir

- Moindre droit : le strict nécessaire.
- Une portée manquante donne un refus.
