---
mot: OUTCOME
titre: "Outcome, variable à expliquer"
niveau: 1
voir_aussi: [PREDICTOR, LABELED]
docs:
  - titre: "Wikipedia – Dependent and independent variables"
    url: https://en.wikipedia.org/wiki/Dependent_and_independent_variables
defis:
  - affirmation: "L'outcome est aussi appelé variable cible."
    reponse: vrai
    explication: "C'est ce que le modèle vise."
    phrase: "Outcome = la cible."
  - affirmation: "Une bonne prédiction prouve que les variables causent le résultat."
    reponse: faux
    explication: "Corrélation et causalité diffèrent."
    phrase: "Lire une association comme une cause : une bonne prédiction ne prouve pas la causalité."
---

## Définition

L'outcome est **le résultat observé que l'on cherche à expliquer ou à prédire**. On le nomme aussi cible ou variable dépendante.

## Analogie

La note finale d'un gâteau au concours : farine et cuisson sont les ingrédients, la note est ce qu'on veut comprendre.

## En pratique

```python
rows = [{"heures": 2, "reussi": 0}, {"heures": 9, "reussi": 1}]
X = [[r["heures"]] for r in rows]
y = [r["reussi"] for r in rows]  # le résultat à expliquer
print(X, y)
```

## Pièges courants

- Inclure parmi les entrées une information connue après le résultat : c'est une fuite de données.
- Lire une association comme une cause : une bonne prédiction ne prouve pas la causalité.

## À retenir

- Outcome = la cible.
- Les autres variables servent à l'expliquer.
