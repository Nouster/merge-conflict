---
mot: CONCAT
titre: "Concaténation"
niveau: 3
voir_aussi: [VECTOR, APPEND]
docs:
  - titre: "pandas – concat"
    url: https://pandas.pydata.org/docs/reference/api/pandas.concat.html
  - titre: "PyTorch – cat"
    url: https://pytorch.org/docs/stable/generated/torch.cat.html
defis:
  - affirmation: "Concaténer met des tableaux bout à bout le long d'un axe existant."
    reponse: vrai
    explication: "Aucun nouvel axe n'apparaît."
    phrase: "La concaténation **met des tableaux bout à bout le long d'un axe qui existe déjà**."
  - affirmation: "pd.concat renumérote toujours les lignes de 0 à n - 1."
    reponse: faux
    explication: "L'index d'origine est conservé."
    phrase: "Oublier que l'index d'origine est conservé : les étiquettes se répètent, passez `ignore_index=True`."
---

## Définition

La concaténation **met des tableaux bout à bout le long d'un axe qui existe déjà**. Elle sert à réunir des lots de données ou à coller plusieurs vecteurs de caractéristiques.

## Analogie

Abouter des wagons : le train s'allonge, il ne devient pas plus large.

## En pratique

```python
import pandas as pd

a = pd.DataFrame({"texte": ["a", "b"]})
b = pd.DataFrame({"texte": ["c"]})

print(pd.concat([a, b]).index.tolist())  # [0, 1, 0]
print(pd.concat([a, b], ignore_index=True).index.tolist())
```

## Pièges courants

- Oublier que l'index d'origine est conservé : les étiquettes se répètent, passez `ignore_index=True`.
- Concaténer à chaque tour de boucle : tout est recopié à chaque fois, accumulez une liste puis concaténez une fois.

## À retenir

- Même axe, plus long.
- Les autres dimensions doivent concorder.
