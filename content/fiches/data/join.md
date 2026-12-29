---
mot: JOIN
titre: "Jointure"
niveau: 2
voir_aussi: [WRANGLING, PROFILING]
docs:
  - titre: "pandas – Merge, join, concatenate"
    url: https://pandas.pydata.org/docs/user_guide/merging.html
defis:
  - affirmation: "Par défaut, `merge` de pandas fait une jointure interne."
    reponse: vrai
    explication: "Les lignes sans correspondance disparaissent."
    phrase: "Oublier que le mode par défaut de `merge` est `inner` : des lignes disparaissent ; préciser `how`."
  - affirmation: "Une jointure ne peut jamais augmenter le nombre de lignes."
    reponse: faux
    explication: "Des clés en double les multiplient."
    phrase: "Joindre sur une clé en double des deux côtés : les lignes se multiplient ; contrôler avec `validate=`."
---

## Définition

Un **join** assemble deux tables **en faisant correspondre les lignes par une clé**. Une concaténation, elle, les empile ou les colle sans chercher de correspondance.

## Analogie

Associer chaque colis à son destinataire grâce au numéro inscrit sur les deux fiches.

## En pratique

```python
import pandas as pd

clients = pd.DataFrame({"id": [1, 2], "nom": ["Ana", "Bo"]})
achats = pd.DataFrame({"id": [1, 1], "total": [30, 12]})
res = clients.merge(achats, on="id", how="left")  # Bo est conservé
print(res)
```

## Pièges courants

- Joindre sur une clé en double des deux côtés : les lignes se multiplient ; contrôler avec `validate=`.
- Oublier que le mode par défaut de `merge` est `inner` : des lignes disparaissent ; préciser `how`.

## À retenir

- Correspondance par clé.
- Compter les lignes avant et après.
