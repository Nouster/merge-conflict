---
mot: KMEDOIDS
titre: "k-medoids"
niveau: 1
voir_aussi: [MEDOID, CENTROID, OUTLIER]
docs:
  - titre: "scikit-learn-extra – KMedoids"
    url: https://scikit-learn-extra.readthedocs.io/en/stable/generated/sklearn_extra.cluster.KMedoids.html
defis:
  - affirmation: "Chaque représentant de k-medoids est un point du jeu de données."
    reponse: vrai
    explication: "On le choisit parmi les exemples."
    phrase: "Représentants choisis parmi les données."
  - affirmation: "Le représentant d'un groupe est la moyenne de ses points."
    reponse: faux
    explication: "C'est la règle de k-means."
    phrase: "Le confondre avec k-means : ici le représentant est un exemple existant, pas une moyenne calculée."
---

## Définition

**k-medoids forme k groupes dont chaque représentant est un point réel des données**. Cela le rend moins sensible aux valeurs extrêmes que k-means.

## Analogie

Élire un délégué par groupe parmi ses membres, plutôt qu'inventer un élève moyen.

## En pratique

```python
points = [1, 2, 3, 100]

def cout(m):
    return sum(abs(p - m) for p in points)

print(min(points, key=cout))  # un vrai point, peu tiré par 100
```

## Pièges courants

- Le confondre avec k-means : ici le représentant est un exemple existant, pas une moyenne calculée.
- L'appliquer tel quel à un jeu immense : comparer les paires coûte cher, il faut échantillonner.

## À retenir

- Représentants choisis parmi les données.
- N'importe quelle dissemblance convient.
