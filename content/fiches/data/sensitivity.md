---
mot: SENSITIVITY
titre: "Sensitivity (sensibilité)"
niveau: 2
voir_aussi: [RECALL, NPV, TPR]
docs:
  - titre: "scikit-learn – recall_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.recall_score.html
defis:
  - affirmation: "La sensibilité et le rappel sont le même calcul."
    reponse: vrai
    explication: "Deux vocabulaires pour une mesure."
    phrase: "C'est le même calcul que le rappel."
  - affirmation: "La sensibilité donne la probabilité d'être malade si le test est positif."
    reponse: faux
    explication: "C'est la précision."
    phrase: "La lire comme la probabilité d'être malade après un test positif : c'est la précision qui répond à cela."
---

## Définition

La sensibilité est la **part des cas réellement positifs que le test détecte** : VP / (VP + FN). C'est le même calcul que le rappel. La spécificité fait la même chose pour les négatifs.

## Analogie

Un détecteur de métaux à l'aéroport : quelle part des objets en métal déclenche l'alarme ?

## En pratique

```python
from sklearn.metrics import recall_score

y_true = [1, 1, 1, 0, 0]
y_pred = [1, 1, 0, 1, 0]
print(recall_score(y_true, y_pred))               # sensibilité
print(recall_score(y_true, y_pred, pos_label=0))  # spécificité
```

## Pièges courants

- La maximiser seule : tout déclarer positif suffit, surveiller aussi la spécificité.
- La lire comme la probabilité d'être malade après un test positif : c'est la précision qui répond à cela.

## À retenir

- Sensibilité = rappel = TPR.
- Se lit avec la spécificité.
