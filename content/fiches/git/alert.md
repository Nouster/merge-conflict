---
mot: "ALERT"
titre: "Alerte de sécurité"
niveau: 3
voir_aussi: [SCAN, ECOSYSTEM]
docs:
  - titre: "Documentation GitHub – Alerte de sécurité"
    url: https://docs.github.com/en/code-security/code-scanning/managing-code-scanning-alerts/about-code-scanning-alerts
defis:
  - affirmation: "Fermer une alerte corrige la faille."
    reponse: faux
    explication: "Il faut corriger le code."
    phrase: "Rejeter sans motif."
  - affirmation: "Dependabot peut proposer le correctif."
    reponse: vrai
    explication: "On la corrige ou on la rejette avec un motif."
    phrase: "On la corrige ou on la rejette avec un motif."
---

## Définition

Une **alerte** signale un **problème détecté** : faille, secret ou dépendance.

## Analogie

Le voyant qui s'allume au tableau de bord.

## En pratique

```bash
gh api repos/ada/projet/dependabot/alerts
```

## Pièges courants

- Rejeter sans motif.
- Laisser s'accumuler des centaines d'alertes.

## À retenir

- On la corrige ou on la rejette avec un motif.
- La gravité aide à trier.
