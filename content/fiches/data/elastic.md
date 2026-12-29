---
mot: ELASTIC
titre: "Elastic Net"
niveau: 1
voir_aussi: [SHRINKAGE, BETA, OVERFIT]
docs:
  - titre: "scikit-learn – ElasticNet"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.ElasticNet.html
defis:
  - affirmation: "`l1_ratio` règle la force totale de la pénalité."
    reponse: faux
    explication: "Il règle le mélange."
    phrase: "Confondre `alpha` et `l1_ratio` : le premier règle la force, le second le mélange."
  - affirmation: "Elastic Net combine les pénalités de Lasso et de Ridge."
    reponse: vrai
    explication: "C'est son principe."
    phrase: "L1 + L2."
---

## Définition

**Elastic** Net est une régression qui **mélange les pénalités L1 et L2**. L1 annule des coefficients, L2 les rétrécit en douceur.

## Analogie

Faire ses valises avec une limite de poids : on laisse des objets et on allège les autres.

## En pratique

```python
from sklearn.linear_model import ElasticNet

X = [[1, 1], [2, 2], [3, 3]]           # deux variables jumelles
y = [2, 4, 6]
m = ElasticNet(alpha=0.1, l1_ratio=0.5).fit(X, y)   # moitié L1, moitié L2
print(m.coef_)
```

## Pièges courants

- Confondre `alpha` et `l1_ratio` : le premier règle la force, le second le mélange.
- Oublier de standardiser : la pénalité frappe les variables selon leur unité.

## À retenir

- L1 + L2.
- Utile quand des variables sont corrélées.
