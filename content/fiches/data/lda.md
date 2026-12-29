---
mot: LDA
titre: "LDA, analyse discriminante linéaire"
niveau: 1
voir_aussi: [PCA, CLASSIFIER]
docs:
  - titre: "scikit-learn – Linear and Quadratic Discriminant Analysis"
    url: https://scikit-learn.org/stable/modules/lda_qda.html
defis:
  - affirmation: "La LDA a besoin de connaître la classe de chaque exemple."
    reponse: vrai
    explication: "Elle est supervisée."
    phrase: "Méthode supervisée."
  - affirmation: "La LDA et la PCA sont la même méthode."
    reponse: faux
    explication: "Seule la première utilise les classes."
    phrase: "La confondre avec la PCA : la LDA se sert des étiquettes, la PCA non."
---

## Définition

La LDA **cherche les directions qui séparent au mieux des classes connues**. Elle sert à classer et à réduire le nombre de dimensions.

## Analogie

Placer des invités pour une photo de sorte que les deux familles se distinguent au premier coup d'œil.

## En pratique

```python
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis

X = [[1, 2], [2, 1], [6, 7], [7, 6]]
lda = LinearDiscriminantAnalysis().fit(X, [0, 0, 1, 1])  # utilise les classes
print(lda.transform(X))
```

## Pièges courants

- La confondre avec la PCA : la LDA se sert des étiquettes, la PCA non.
- La confondre avec le modèle de thèmes Latent Dirichlet Allocation : même sigle, autre méthode.

## À retenir

- Méthode supervisée.
- Au plus une dimension de moins que le nombre de classes.
