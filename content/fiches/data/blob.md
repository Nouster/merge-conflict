---
mot: BLOB
titre: "Blobs de points"
niveau: 1
voir_aussi: [CLUSTER, CENTROID]
docs:
  - titre: "scikit-learn – make_blobs"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.datasets.make_blobs.html
defis:
  - affirmation: "La fonction `make_blobs` renvoie aussi le groupe réel de chaque point."
    reponse: vrai
    explication: "C'est la valeur `y`."
    phrase: "`make_blobs` fournit aussi les groupes réels."
  - affirmation: "Réussir sur des amas ronds prouve qu'un algorithme réussira partout."
    reponse: faux
    explication: "Les vraies formes sont plus variées."
    phrase: "Juger un algorithme sur ces seuls amas ronds : essayer aussi des formes allongées ou emboîtées."
---

## Définition

Un blob est **un amas de points dispersés autour d'un centre**. On en génère pour essayer un algorithme de clustering dont on connaît la bonne réponse.

## Analogie

Des confettis tombés de quelques poignées : chaque tas entoure l'endroit où la main s'est ouverte.

## En pratique

```python
from sklearn.datasets import make_blobs

X, y = make_blobs(n_samples=90, centers=3, random_state=0)
print(X.shape)   # 90 points en 2 dimensions
print(set(y))    # les 3 amas d'origine
```

## Pièges courants

- Juger un algorithme sur ces seuls amas ronds : essayer aussi des formes allongées ou emboîtées.
- Oublier `random_state` : les points changent à chaque essai et les comparaisons aussi.

## À retenir

- Des amas artificiels pour tester.
- `make_blobs` fournit aussi les groupes réels.
