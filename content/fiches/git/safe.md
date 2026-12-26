---
mot: "SAFE"
titre: "safe.directory"
niveau: 3
voir_aussi: [PRERECEIVE, OWNER]
docs:
  - titre: "Documentation Git – safe.directory"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "`safe.directory` se règle dans le dépôt concerné."
    reponse: faux
    explication: "Il se règle hors du dépôt."
    phrase: "Mettre `*` pour tout autoriser."
  - affirmation: "Les conteneurs la rencontrent souvent."
    reponse: vrai
    explication: "La protection vise les hooks et la configuration."
    phrase: "La protection vise les hooks et la configuration."
---

## Définition

**`safe.directory`** déclare **sûr un dépôt** appartenant à un autre utilisateur.

## Analogie

La liste des maisons où l'on accepte d'entrer.

## En pratique

```bash
git config --global --add safe.directory /srv/app
```

## Pièges courants

- Mettre `*` pour tout autoriser.
- Ignorer pourquoi le propriétaire diffère.

## À retenir

- La protection vise les hooks et la configuration.
- On ajoute des chemins précis.
