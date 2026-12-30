---
mot: SIMPSON
titre: "Paradoxe de Simpson"
niveau: 2
voir_aussi: [MARGINAL, UPLIFT]
docs:
  - titre: "Wikipedia – Simpson's paradox"
    url: https://en.wikipedia.org/wiki/Simpson%27s_paradox
defis:
  - affirmation: "Une tendance peut s'inverser quand on réunit des groupes."
    reponse: vrai
    explication: "C'est le cœur du paradoxe."
    phrase: "Le paradoxe de **Simpson** survient quand **une tendance présente dans chaque sous-groupe s'inverse une fois les groupes réunis**."
  - affirmation: "Un total global suffit toujours à classer deux traitements."
    reponse: faux
    explication: "Les sous-groupes peuvent dire l'inverse."
    phrase: "Conclure à partir du seul total : vérifier les sous-groupes liés au contexte."
---

## Définition

Le paradoxe de **Simpson** survient quand **une tendance présente dans chaque sous-groupe s'inverse une fois les groupes réunis**. La cause est souvent une variable cachée répartie inégalement.

## Analogie

Un hôpital qui reçoit les cas graves paraît moins bon au total, tout en soignant mieux chaque type de cas.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({
    "traitement": ["A", "A", "B", "B"],
    "cas": ["leger", "grave", "leger", "grave"],
    "gueris": [9, 30, 80, 2], "total": [10, 100, 100, 10]})
for cols in (["traitement", "cas"], ["traitement"]):
    g = df.groupby(cols)[["gueris", "total"]].sum()
    print(g["gueris"] / g["total"])  # le classement s'inverse
```

## Pièges courants

- Conclure à partir du seul total : vérifier les sous-groupes liés au contexte.
- Découper jusqu'à trouver le résultat voulu : choisir les groupes d'après la cause, pas d'après la conclusion.

## À retenir

- Le total peut mentir sur les parties.
- Chercher la variable cachée.
