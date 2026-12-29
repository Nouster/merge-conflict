---
mot: APPEND
titre: Append (ajouter à la fin)
niveau: 3
voir_aussi: [CONCAT, DATAFRAME]
docs:
  - titre: Python – More on Lists
    url: https://docs.python.org/3/tutorial/datastructures.html
defis:
  - affirmation: "`a.append([2, 3])` ajoute un seul élément à la liste."
    reponse: vrai
    explication: "La liste passée devient un élément."
    phrase: "`append` ajoute un élément, `extend` en ajoute plusieurs."
  - affirmation: "Concaténer un tableau pandas à chaque tour de boucle est efficace."
    reponse: faux
    explication: "Chaque tour recopie tout."
    phrase: "Concaténer dans la boucle : chaque tour recopie tout, accumuler dans une liste puis appeler `pd.concat` une fois."
---

## Définition

Ajouter à la fin, c'est **écrire de nouvelles données sans toucher à l'existant**. Sur une liste Python, `append` ajoute un élément ; en base ou en fichier, le mode du même nom s'oppose au remplacement.

## Analogie

Une nouvelle ligne à la suite d'un journal de bord, sans arracher de page.

## En pratique

```python
import pandas as pd

morceaux = []
for jour in range(3):
    morceaux.append(pd.DataFrame({"jour": [jour]}))  # liste
table = pd.concat(morceaux, ignore_index=True)       # une fois
print(len(table))
```

## Pièges courants

- Concaténer dans la boucle : chaque tour recopie tout, accumuler dans une liste puis appeler `pd.concat` une fois.
- Relancer un job en mode ajout sans précaution : les lignes sont dupliquées, rendre l'écriture idempotente.

## À retenir

- `append` ajoute un élément, `extend` en ajoute plusieurs.
- Penser aux doublons lors d'une reprise.
