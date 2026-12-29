---
mot: SAMPLE
titre: "Échantillonnage"
niveau: 2
voir_aussi: [CONFIDENCE, OVERSAMPLE]
docs:
  - titre: "pandas – DataFrame.sample"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sample.html
defis:
  - affirmation: "La façon de tirer un échantillon compte autant que sa taille."
    reponse: vrai
    explication: "Un tirage biaisé reste trompeur."
    phrase: "Sa valeur dépend de la façon dont il est tiré, plus que de sa seule taille."
  - affirmation: "Les cent premières lignes d'un fichier trié représentent bien l'ensemble."
    reponse: faux
    explication: "Elles ne montrent que le début du tri."
    phrase: "Prendre les premières lignes d'un fichier trié : elles ne représentent que le début ; tirer au hasard."
---

## Définition

Un **sample** est **une partie tirée d'une population** pour l'étudier à moindre coût. Sa valeur dépend de la façon dont il est tiré, plus que de sa seule taille.

## Analogie

Goûter une cuillère de soupe : valable seulement si la marmite a été remuée.

## En pratique

```python
import pandas as pd

population = pd.DataFrame({"id": range(1000), "age": [20 + i % 40 for i in range(1000)]})
extrait = population.sample(n=100, random_state=42)  # tirage aléatoire
print(extrait["age"].mean(), population["age"].mean())
```

## Pièges courants

- Prendre les premières lignes d'un fichier trié : elles ne représentent que le début ; tirer au hasard.
- Compenser un mauvais tirage par le volume : le biais demeure ; corriger la méthode de collecte.

## À retenir

- Une partie pour juger le tout.
- Le hasard protège du biais.
