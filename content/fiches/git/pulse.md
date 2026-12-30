---
mot: "PULSE"
titre: "Pouls du dépôt"
niveau: 2
voir_aussi: [NETWORK, COVERAGE]
docs:
  - titre: "Documentation GitHub – Pouls du dépôt"
    url: https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/using-pulse-to-view-a-summary-of-repository-activity
defis:
  - affirmation: "Pulse affiche tout l'historique depuis la création."
    reponse: faux
    explication: "Il porte sur une période récente."
    phrase: "Mesurer les personnes au volume d'activité."
  - affirmation: "Pulse compte les demandes fusionnées."
    reponse: vrai
    explication: "La période se choisit."
    phrase: "La période se choisit."
---

## Définition

**Pulse** résume l'**activité récente** d'un dépôt : demandes, tickets et commits.

## Analogie

Le bulletin de santé hebdomadaire.

## En pratique

```bash
gh pr list --state merged --limit 20
```

## Pièges courants

- Mesurer les personnes au volume d'activité.
- Oublier de choisir la bonne période.

## À retenir

- La période se choisit.
- Le résumé se trouve dans Insights.
