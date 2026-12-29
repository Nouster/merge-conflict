---
mot: MCNEMAR
titre: Test de McNemar
niveau: 2
voir_aussi: [PVALUE, CLASSIFIER, CONFUSION]
docs:
  - titre: statsmodels – mcnemar
    url: https://www.statsmodels.org/stable/generated/statsmodels.stats.contingency_tables.mcnemar.html
defis:
  - affirmation: "Les exemples réussis par les deux modèles ne les départagent pas."
    reponse: vrai
    explication: "Seuls les désaccords informent."
    phrase: "Le test de McNemar **compare deux classifieurs évalués sur les mêmes exemples en ne regardant que leurs désaccords**."
  - affirmation: "McNemar s'applique à la matrice de confusion d'un seul modèle."
    reponse: faux
    explication: "Il croise deux modèles."
    phrase: "Lui donner la matrice de confusion d'un modèle : il faut le tableau juste/faux croisant les deux."
---

## Définition

Le test de McNemar **compare deux classifieurs évalués sur les mêmes exemples en ne regardant que leurs désaccords**. Un test pour échantillons indépendants ignorerait cet appariement.

## Analogie

Deux goûteurs sur les mêmes plats : seuls les plats où ils divergent les départagent.

## En pratique

```python
from statsmodels.stats.contingency_tables import mcnemar

#          B juste  B faux
table = [[80,       15],   # A juste
         [4,        11]]   # A faux
res = mcnemar(table, exact=True)  # utilise 15 contre 4
print(res.pvalue)
```

## Pièges courants

- Comparer deux taux de réussite comme venant d'échantillons séparés : les exemples sont les mêmes, apparier.
- Lui donner la matrice de confusion d'un modèle : il faut le tableau juste/faux croisant les deux.

## À retenir

- Données appariées.
- Seuls les désaccords comptent.
