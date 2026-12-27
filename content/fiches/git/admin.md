---
mot: "ADMIN"
titre: "Administrateur"
niveau: 3
voir_aussi: [BYPASS, WRITE]
docs:
  - titre: "Documentation GitHub – Administrateur"
    url: https://cli.github.com/manual/gh_pr_merge
defis:
  - affirmation: "Un admin est forcément bloqué comme les autres."
    reponse: faux
    explication: "Certains réglages le laissent passer."
    phrase: "Fusionner avec `--admin` par habitude."
  - affirmation: "Le moindre droit reste la règle."
    reponse: vrai
    explication: "Il règle le dépôt."
    phrase: "Il règle le dépôt."
---

## Définition

**Admin** est le **rôle le plus élevé** d'un dépôt.

## Analogie

Le détenteur de toutes les clés.

## En pratique

```bash
gh api repos/ada/projet/collaborators --jq ".[].permissions.admin"
```

## Pièges courants

- Fusionner avec `--admin` par habitude.
- Multiplier les administrateurs.

## À retenir

- Il règle le dépôt.
- Une règle peut aussi le viser.
