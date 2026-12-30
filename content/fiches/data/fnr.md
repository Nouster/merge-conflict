---
mot: FNR
titre: "FNR (taux de faux négatifs)"
niveau: 1
voir_aussi: [TPR, FPR, THRESHOLD]
docs:
  - titre: "scikit-learn – confusion_matrix"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html
defis:
  - affirmation: "FNR et TPR font toujours 1 à eux deux."
    reponse: vrai
    explication: "Ils partagent les positifs réels."
    phrase: "FNR = 1 - TPR."
  - affirmation: "Baisser le seuil pour réduire le FNR n'a aucun coût."
    reponse: faux
    explication: "Les fausses alarmes augmentent."
    phrase: "Vouloir le réduire sans regarder le reste : baisser le seuil augmente les fausses alarmes."
---

## Définition

Le **FNR est la part des positifs réels que le modèle manque**. Il vaut 1 moins le rappel et mesure ce qui passe entre les mailles.

## Analogie

Un détecteur de fumée : la part des vrais départs de feu devant lesquels il reste muet.

## En pratique

```python
reel = [1, 1, 1, 1, 0]
prevu = [1, 1, 1, 0, 0]
fn = sum(r == 1 and p == 0 for r, p in zip(reel, prevu))
fnr = fn / sum(reel)  # 1 raté sur 4 positifs réels
print(fnr)
```

## Pièges courants

- Le diviser par toutes les prédictions négatives : le dénominateur est le nombre de positifs réels.
- Vouloir le réduire sans regarder le reste : baisser le seuil augmente les fausses alarmes.

## À retenir

- FNR = FN / (FN + TP).
- FNR = 1 - TPR.
