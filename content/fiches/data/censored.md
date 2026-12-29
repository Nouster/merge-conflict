---
mot: CENSORED
titre: "Censored data (données censurées)"
niveau: 2
voir_aussi: [MISSING, OUTCOME, BACKTEST]
docs:
  - titre: "scikit-survival – Introduction to Survival Analysis"
    url: https://scikit-survival.readthedocs.io/en/stable/user_guide/00-introduction.html
defis:
  - affirmation: "Une durée censurée apporte tout de même une information."
    reponse: vrai
    explication: "Elle donne une borne."
    phrase: "Elle n'est pas manquante : elle porte une information."
  - affirmation: "On peut supprimer les cas censurés sans biais."
    reponse: faux
    explication: "La durée serait sous-estimée."
    phrase: "Supprimer les cas censurés : la durée est alors sous-estimée, utiliser une méthode de survie."
---

## Définition

Une donnée censurée est une **observation dont on connaît seulement une borne**. Cas classique : à la fin de l'étude, le client est toujours là, donc sa durée d'abonnement dépasse la valeur notée. Elle n'est pas manquante : elle porte une information.

## Analogie

Un film mis en pause à la 40e minute : on sait qu'il dure au moins 40 minutes, pas combien.

## En pratique

```python
mois = [3, 24, 8, 24]
parti = [True, False, True, False]   # False : durée censurée

naive = [m for m, p in zip(mois, parti) if p]
print(sum(naive) / len(naive))       # 5.5 : bien trop pessimiste
```

## Pièges courants

- Supprimer les cas censurés : la durée est alors sous-estimée, utiliser une méthode de survie.
- Traiter la durée observée comme finale : elle n'est qu'un minimum pour ceux qui sont encore là.

## À retenir

- Censuré : partiellement connu, pas absent.
- Garder ces lignes avec leur indicateur d'événement.
