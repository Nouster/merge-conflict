---
mot: RBF
titre: "Noyau RBF"
niveau: 1
voir_aussi: [SVM, SVC, GAMMA]
docs:
  - titre: "scikit-learn – Support Vector Machines"
    url: https://scikit-learn.org/stable/modules/svm.html
defis:
  - affirmation: "Le réglage `gamma` contrôle la portée de l'influence de chaque point."
    reponse: vrai
    explication: "Grand, il la resserre."
    phrase: "`gamma` règle la portée de chaque point."
  - affirmation: "Ce noyau ne dépend pas de l'échelle des variables."
    reponse: faux
    explication: "Il repose sur des distances."
    phrase: "Oublier la mise à l'échelle : les distances sont dominées par les grandes valeurs."
---

## Définition

Le noyau RBF **mesure une similarité qui décroît avec la distance entre deux points**. Il permet à un SVM de tracer des frontières courbes.

## Analogie

L'influence d'un réverbère : forte à son pied, presque nulle quelques rues plus loin.

## En pratique

```python
from sklearn.svm import SVC

X = [[0, 0], [1, 1], [0, 1], [1, 0]]
model = SVC(kernel="rbf", gamma=2).fit(X, [0, 0, 1, 1])  # frontière courbe
print(model.predict(X))
```

## Pièges courants

- Oublier la mise à l'échelle : les distances sont dominées par les grandes valeurs.
- Monter `gamma` sans limite : chaque point ne voit que lui-même et le modèle surapprend.

## À retenir

- Similarité gaussienne fondée sur la distance.
- `gamma` règle la portée de chaque point.
