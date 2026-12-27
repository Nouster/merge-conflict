---
mot: "NETWORK"
titre: "Graphe du réseau"
niveau: 2
voir_aussi: [FORK, PULSE]
docs:
  - titre: "Documentation GitHub – Graphe du réseau"
    url: https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/understanding-connections-between-repositories
defis:
  - affirmation: "Ce graphe montre aussi les commits non envoyés."
    reponse: faux
    explication: "Seulement ce qui est sur le serveur."
    phrase: "Le prendre pour l'historique local."
  - affirmation: "Il aide à repérer un fork actif."
    reponse: vrai
    explication: "Il montre les forks."
    phrase: "Il montre les forks."
---

## Définition

Le **network graph** dessine les branches d'un dépôt **et de ses forks**.

## Analogie

La carte des lignes qui partent d'une même gare.

## En pratique

```bash
gh api repos/git/git/forks --jq ".[].full_name"
```

## Pièges courants

- Le prendre pour l'historique local.
- S'y perdre sans filtrer la période.

## À retenir

- Il montre les forks.
- Il se trouve dans Insights.
