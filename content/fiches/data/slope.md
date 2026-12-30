---
mot: SLOPE
titre: "Slope (pente)"
niveau: 1
voir_aussi: [INTERCEPT, OLS, MLR]
docs:
  - titre: "scikit-learn – Linear Models"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "Une pente négative signifie que y diminue quand x augmente."
    reponse: vrai
    explication: "Le signe donne le sens de la relation."
    phrase: "Son signe dit si y monte ou descend."
  - affirmation: "La taille d'une pente suffit à dire quelle variable compte le plus."
    reponse: faux
    explication: "Changer d'unité change la pente."
    phrase: "Comparer des pentes brutes pour juger l'importance : elles dépendent des unités, il faut mettre les variables à la même échelle."
---

## Définition

La **slope est la variation de y quand x augmente d'une unité**. C'est le coefficient qui donne son inclinaison à la droite d'une régression.

## Analogie

Le prix au kilo sur un étal : chaque kilo de plus ajoute le même montant à la note.

## En pratique

```python
import numpy as np

x = np.array([1, 2, 3])
y = np.array([3, 5, 7])
pente, ordonnee = np.polyfit(x, y, 1)  # pente = 2 : y gagne 2 quand x gagne 1
print(pente, ordonnee)
```

## Pièges courants

- Comparer des pentes brutes pour juger l'importance : elles dépendent des unités, il faut mettre les variables à la même échelle.
- Lire une pente comme une cause : elle décrit une association, il faut une étude conçue pour établir l'effet.

## À retenir

- La pente se lit en unités de y par unité de x.
- Son signe dit si y monte ou descend.
