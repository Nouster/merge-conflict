---
mot: OHE
titre: "OHE (one-hot encoding)"
niveau: 2
voir_aussi: [ENCODING, ONEHOT, CATEGORY]
docs:
  - titre: "scikit-learn – OneHotEncoder"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html
defis:
  - affirmation: "OHE évite d'imposer un ordre aux catégories."
    reponse: vrai
    explication: "Chaque modalité a sa colonne."
    phrase: "Contrairement à un numéro par catégorie, il ne fait pas croire au modèle que « bleu » est plus grand que « rouge »."
  - affirmation: "OHE remplace chaque catégorie par un seul numéro."
    reponse: faux
    explication: "Il crée une colonne par modalité."
    phrase: "OHE, pour *one-hot encoding*, **remplace une variable catégorielle par une colonne 0/1 par modalité**."
---

## Définition

OHE, pour *one-hot encoding*, **remplace une variable catégorielle par une colonne 0/1 par modalité**. Contrairement à un numéro par catégorie, il ne fait pas croire au modèle que « bleu » est plus grand que « rouge ».

## Analogie

Un formulaire à cases à cocher : une case par couleur, une seule cochée.

## En pratique

```python
from sklearn.preprocessing import OneHotEncoder

X = [["rouge"], ["vert"], ["rouge"]]
encodeur = OneHotEncoder(handle_unknown="ignore")
print(encodeur.fit_transform(X).toarray())   # une colonne par couleur
print(encodeur.transform([["bleu"]]).toarray())  # inconnue : des zéros
```

## Pièges courants

- Numéroter des catégories sans ordre (1, 2, 3) pour un modèle linéaire : préférer une colonne par modalité.
- Encoder séparément l'entraînement et le test : les colonnes ne correspondent plus, il faut réutiliser l'encodeur ajusté.

## À retenir

- Une modalité, une colonne.
- Beaucoup de modalités : beaucoup de colonnes.
