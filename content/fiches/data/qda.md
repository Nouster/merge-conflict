---
mot: QDA
titre: "QDA (analyse discriminante quadratique)"
niveau: 2
voir_aussi: [LDA, BAYESIAN]
docs:
  - titre: "scikit-learn – Linear and Quadratic Discriminant Analysis"
    url: https://scikit-learn.org/stable/modules/lda_qda.html
defis:
  - affirmation: "La LDA suppose une covariance commune aux classes."
    reponse: vrai
    explication: "C'est ce qui la rend linéaire."
    phrase: "La règle de Bayes produit alors une **frontière quadratique**, là où la LDA partage la covariance et trace une frontière linéaire."
  - affirmation: "Elle convient mieux que la LDA avec très peu d'exemples."
    reponse: faux
    explication: "Elle a davantage de paramètres à estimer."
    phrase: "L'employer avec très peu d'exemples par classe : préférer la LDA ou régulariser."
---

## Définition

La **QDA** suppose que chaque classe suit une **loi gaussienne avec sa propre covariance**. La règle de Bayes produit alors une **frontière quadratique**, là où la LDA partage la covariance et trace une frontière linéaire.

## Analogie

Reconnaître deux troupeaux par leur étalement : l'un est rond, l'autre allongé, la limite entre eux se courbe.

## En pratique

```python
from sklearn.datasets import make_blobs
from sklearn.discriminant_analysis import QuadraticDiscriminantAnalysis

X, y = make_blobs(n_samples=200, centers=2, cluster_std=[0.5, 3.0], random_state=0)
q = QuadraticDiscriminantAnalysis().fit(X, y)  # une covariance par classe
q.predict_proba(X[:3])
```

## Pièges courants

- L'employer avec très peu d'exemples par classe : préférer la LDA ou régulariser.
- Oublier l'hypothèse gaussienne : inspecter la forme de chaque classe.

## À retenir

- Covariance propre à chaque classe.
- Frontière courbe.
