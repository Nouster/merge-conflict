---
mot: TRAFFIC
titre: Traffic d'un dépôt
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Traffic d'un dépôt
  url: https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository
defis:
- affirmation: La page Traffic ne montre que les quatorze derniers jours.
  reponse: vrai
  explication: Les chiffres couvrent 14 jours.
  phrase: Les chiffres couvrent 14 jours
- affirmation: La page Traffic garde l'historique complet des visites depuis la création du dépôt.
  reponse: faux
  explication: GitHub ne conserve que les 14 derniers jours.
  phrase: 'Croire que l''historique est complet : GitHub ne conserve que les 14 derniers jours.'
---

## Définition

La page Traffic de GitHub **mesure les visites et les clones** d'un dépôt. Elle aide les mainteneurs à savoir d'où vient leur public.

## Analogie

Le compteur à l'entrée d'un magasin, remis à zéro au fil des jours.

## En pratique

```bash
# vues des 14 derniers jours
gh api repos/{owner}/{repo}/traffic/views
# clones
gh api repos/{owner}/{repo}/traffic/clones
```

## Pièges courants

- Croire que l'historique est complet : GitHub ne conserve que les 14 derniers jours.
- Penser que tout visiteur peut la voir : il faut un droit d'écriture sur le dépôt.

## À retenir

- Les chiffres couvrent 14 jours
- Accès réservé à ceux qui peuvent pousser
