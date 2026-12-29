---
mot: BAR
titre: "Diagramme en barres"
niveau: 2
voir_aussi: [HIST, BARPLOT, PIE]
docs:
  - titre: "Matplotlib – pyplot.bar"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.bar.html
defis:
  - affirmation: "Un diagramme en barres compare des valeurs entre catégories séparées."
    reponse: vrai
    explication: "C'est son usage."
    phrase: "Les catégories sont séparées, à la différence de l'histogramme qui découpe une grandeur continue en intervalles."
  - affirmation: "On peut couper l'axe des valeurs sans changer la lecture des barres."
    reponse: faux
    explication: "La longueur ne serait plus proportionnelle à la valeur."
    phrase: "Couper l'axe des valeurs au-dessus de zéro : partir de zéro, car la longueur encode la valeur."
---

## Définition

Un bar chart dessine **un rectangle par catégorie, dont la longueur donne la valeur**. Les catégories sont séparées, à la différence de l'histogramme qui découpe une grandeur continue en intervalles.

## Analogie

Des piles de livres côte à côte, une par genre : la hauteur se compare d'un coup d'œil.

## En pratique

```python
import matplotlib.pyplot as plt

langages = ["Python", "Java", "Go"]
tickets = [12, 9, 4]
plt.bar(langages, tickets)  # une catégorie = un rectangle
plt.ylim(bottom=0)
plt.show()
```

## Pièges courants

- Couper l'axe des valeurs au-dessus de zéro : partir de zéro, car la longueur encode la valeur.
- Utiliser des barres pour répartir des âges bruts : prendre un histogramme, qui regroupe en intervalles.

## À retenir

- Catégories séparées, une valeur par catégorie.
- Axe des valeurs à partir de zéro.
