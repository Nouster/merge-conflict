---
mot: OPTICS
titre: OPTICS
niveau: 2
voir_aussi: [DBSCAN, HDBSCAN, EPS]
docs:
  - titre: scikit-learn – OPTICS
    url: https://scikit-learn.org/stable/modules/generated/sklearn.cluster.OPTICS.html
defis:
  - affirmation: "L'étiquette -1 désigne du bruit et non un groupe."
    reponse: vrai
    explication: "Ces points ne sont rattachés à rien."
    phrase: "Traiter l'étiquette -1 comme un groupe : ce sont les points jugés bruit, les compter à part."
  - affirmation: "OPTICS impose un rayon unique à tout le jeu, comme DBSCAN."
    reponse: faux
    explication: "C'est la limite qu'il lève."
    phrase: "DBSCAN, lui, impose un seul rayon à tout le jeu."
---

## Définition

OPTICS **ordonne les points selon leur distance d'accessibilité pour révéler des groupes de densités différentes**. DBSCAN, lui, impose un seul rayon à tout le jeu.

## Analogie

Un relief : chaque vallée est un groupe, qu'elle soit profonde ou douce.

## En pratique

```python
from sklearn.cluster import OPTICS
from sklearn.datasets import make_blobs

X, _ = make_blobs(n_samples=300, centers=[[0, 0], [8, 8]],
                  cluster_std=[0.5, 2.0], random_state=0)
m = OPTICS(min_samples=10).fit(X)
print(set(m.labels_))                      # -1 = bruit
print(m.reachability_[m.ordering_][:5])    # profil d'accessibilité
```

## Pièges courants

- Croire qu'il n'a aucun réglage : `min_samples` et la méthode d'extraction changent les groupes.
- Traiter l'étiquette -1 comme un groupe : ce sont les points jugés bruit, les compter à part.

## À retenir

- Densités variables.
- Lire le diagramme d'accessibilité.
