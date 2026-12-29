---
mot: IOU
titre: "Intersection over Union (IoU)"
niveau: 1
voir_aussi: [METRIC, SILHOUETTE, EUCLIDEAN]
docs:
  - titre: "scikit-learn – jaccard_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.jaccard_score.html
defis:
  - affirmation: "Une boîte immense obtient forcément un bon IoU."
    reponse: faux
    explication: "L'union grossit."
    phrase: "Croire qu'une grande boîte est sûre : elle agrandit l'union et fait chuter la note."
  - affirmation: "Deux boîtes sans recouvrement ont un IoU de 0."
    reponse: vrai
    explication: "L'intersection est vide."
    phrase: "Intersection divisée par union."
---

## Définition

L'**IoU** divise **l'aire commune de deux zones par l'aire de leur union**. Il note de 0 à 1 à quel point une boîte détectée recouvre la vraie.

## Analogie

Deux tapis posés au sol : la part qui se chevauche sur toute la surface couverte.

## En pratique

```python
def iou(a, b):   # intervalles (début, fin)
    commun = max(0, min(a[1], b[1]) - max(a[0], b[0]))
    total = (a[1] - a[0]) + (b[1] - b[0]) - commun
    return commun / total

print(iou((0, 10), (5, 15)))   # 0.333...
```

## Pièges courants

- Croire qu'une grande boîte est sûre : elle agrandit l'union et fait chuter la note.
- Compter deux fois la zone commune dans l'union : la soustraire une fois.

## À retenir

- Intersection divisée par union.
- 1 : superposition parfaite.
