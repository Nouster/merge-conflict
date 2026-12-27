---
mot: "SCAN"
titre: "Analyse"
niveau: 3
voir_aussi: [SAST, ALERT]
docs:
  - titre: "Documentation GitHub – Analyse"
    url: https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning
defis:
  - affirmation: "Supprimer la ligne suffit après une détection."
    reponse: faux
    explication: "Le secret reste dans l'historique."
    phrase: "Ne scanner que la dernière version."
  - affirmation: "La protection au push arrête les secrets avant l'envoi."
    reponse: vrai
    explication: "L'historique compte aussi."
    phrase: "L'historique compte aussi."
---

## Définition

Un **scan** **parcourt le code et l'historique** à la recherche de failles ou de secrets.

## Analogie

Le portique de sécurité.

## En pratique

```bash
gh api repos/ada/projet/secret-scanning/alerts
```

## Pièges courants

- Ne scanner que la dernière version.
- Ignorer les alertes par habitude.

## À retenir

- L'historique compte aussi.
- Un secret trouvé se révoque.
