---
mot: SSE
titre: "SSE (somme des carrés des erreurs)"
niveau: 1
voir_aussi: [OLS, SSW]
docs:
  - titre: "Wikipedia – Residual sum of squares"
    url: https://en.wikipedia.org/wiki/Residual_sum_of_squares
defis:
  - affirmation: "Une grosse erreur pèse lourd dans la SSE."
    reponse: vrai
    explication: "Elle est mise au carré."
    phrase: "Les grosses erreurs y pèsent beaucoup"
  - affirmation: "La SSE est exprimée dans la même unité que la cible."
    reponse: faux
    explication: "Elle est au carré."
    phrase: "elle est au carré, la racine de la MSE y revient"
---

## Définition

La SSE est la **somme des erreurs élevées au carré**. Les grosses erreurs y pèsent beaucoup, et un ajustement par moindres carrés la minimise.

## Analogie

Une amende qui grimpe bien plus vite que l'excès de vitesse.

## En pratique

```python
y_true = [3, 5, 7]
y_pred = [2, 5, 9]

sse = sum((t - p) ** 2 for t, p in zip(y_true, y_pred))  # carrés
print(sse)
```

## Pièges courants

- Comparer des SSE sur des tailles différentes : passer à la moyenne (MSE).
- L'interpréter dans l'unité d'origine : elle est au carré, la racine de la MSE y revient.

## À retenir

- Total des carrés, sans moyenne.
- Sensible aux grosses erreurs.
