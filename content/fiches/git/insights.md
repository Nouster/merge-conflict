---
mot: INSIGHTS
titre: Onglet Insights
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Onglet Insights
  url: https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository
defis:
- affirmation: La vue Pulse résume l'activité récente d'un dépôt.
  reponse: vrai
  explication: Pulse résume l'activité récente.
  phrase: Pulse résume l'activité récente
- affirmation: Le nombre de commits affiché suffit à mesurer la valeur d'un contributeur.
  reponse: faux
  explication: La revue et la conception n'y apparaissent pas.
  phrase: 'Juger une personne à son nombre de commits : la revue et la conception n''y apparaissent pas.'
---

## Définition

Insights regroupe **les statistiques d'un dépôt GitHub**, comme l'activité, les contributeurs et les dépendances. Il aide à juger si un projet est vivant.

## Analogie

Le carnet d'entretien d'une voiture d'occasion, qui dit si on s'en occupe.

## En pratique

```text
Dépôt > Insights
  Pulse          <- résumé de la période récente
  Contributors   <- commits par personne
  Network        <- branches et forks
  Forks
```

## Pièges courants

- Juger une personne à son nombre de commits : la revue et la conception n'y apparaissent pas.
- Croire que le graphe compte tout : il ignore par défaut les commits de fusion.

## À retenir

- Pulse résume l'activité récente
- Les chiffres ne mesurent pas la qualité
