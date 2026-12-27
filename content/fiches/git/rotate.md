---
mot: "ROTATE"
titre: "Renouveler un secret"
niveau: 2
voir_aussi: [REVOKE, EXPIRY]
docs:
  - titre: "Documentation GitHub – Renouveler un secret"
    url: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
defis:
  - affirmation: "Effacer le fichier suffit après une fuite."
    reponse: faux
    explication: "Il faut changer le secret."
    phrase: "Supprimer le commit et croire le secret sauvé."
  - affirmation: "Un renouvellement régulier limite les dégâts."
    reponse: vrai
    explication: "Un secret publié se remplace."
    phrase: "Un secret publié se remplace."
---

## Définition

**Faire tourner** un secret, c'est le **remplacer** par un neuf et désactiver l'ancien.

## Analogie

Changer la serrure après avoir perdu ses clés.

## En pratique

```bash
gh secret set API_TOKEN
```

## Pièges courants

- Supprimer le commit et croire le secret sauvé.
- Garder l'ancien secret actif.

## À retenir

- Un secret publié se remplace.
- L'ancien doit être désactivé.
