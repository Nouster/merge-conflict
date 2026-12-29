---
mot: MACRO
titre: "Moyenne macro"
niveau: 3
voir_aussi: [PRECISION, SCORER, PPV]
docs:
  - titre: "scikit-learn – f1_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html
defis:
  - affirmation: "La moyenne macro calcule le score de chaque classe puis en fait la moyenne simple."
    reponse: vrai
    explication: "La taille des classes ne compte pas."
    phrase: "La moyenne macro est **la moyenne simple des scores de chaque classe**."
  - affirmation: "Sur des classes déséquilibrées, le score micro suffit à voir les classes rares."
    reponse: faux
    explication: "La classe majoritaire le domine."
    phrase: "Annoncer un score micro sur des classes déséquilibrées : regarder aussi la moyenne macro."
---

## Définition

La moyenne macro est **la moyenne simple des scores de chaque classe**. Une classe rare y pèse autant qu'une classe fréquente.

## Analogie

Un conseil où chaque village a une voix, quelle que soit sa population.

## En pratique

```python
from sklearn.metrics import f1_score

y = [0] * 95 + [1] * 5
p = [0] * 100              # ignore la classe rare

print(f1_score(y, p, average="macro", zero_division=0))  # environ 0.49
print(f1_score(y, p, average="micro"))                   # 0.95
```

## Pièges courants

- Annoncer un score micro sur des classes déséquilibrées : regarder aussi la moyenne macro.
- Confondre `macro` et `weighted` : seul le second tient compte des effectifs.

## À retenir

- Une classe, une voix.
- Révèle les classes sacrifiées.
