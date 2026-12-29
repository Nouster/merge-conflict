---
mot: ENCODING
titre: Encodage
niveau: 2
voir_aussi: [ONEHOT, ORDINAL, CATEGORY]
docs:
  - titre: scikit-learn – Encoding categorical features
    url: https://scikit-learn.org/stable/modules/preprocessing.html
defis:
  - affirmation: "L'encodeur appris sur le train doit servir aussi au test."
    reponse: vrai
    explication: "Les colonnes restent alignées."
    phrase: "Ajuster un encodeur séparé sur le test : les colonnes divergent, réutiliser celui du train."
  - affirmation: "Numéroter des villes est sans effet sur un modèle linéaire."
    reponse: faux
    explication: "Il y lirait un classement."
    phrase: "Numéroter des catégories sans ordre : le modèle y voit un classement, préférer le one-hot."
---

## Définition

L'encodage **transforme des catégories en nombres exploitables par un modèle**. Le choix dépend de la variable : rangs si elle est classée, colonnes binaires sinon.

## Analogie

Le vestiaire : chaque manteau reçoit un ticket, et la forme du ticket dit ce qu'on peut en déduire.

## En pratique

```python
import pandas as pd
from sklearn.preprocessing import OneHotEncoder

df = pd.DataFrame({"ville": ["Lyon", "Brest", "Lyon"]})
enc = OneHotEncoder(handle_unknown="ignore")  # tolère l'inconnu
X = enc.fit_transform(df)
print(enc.get_feature_names_out())
print(X.toarray())
```

## Pièges courants

- Numéroter des catégories sans ordre : le modèle y voit un classement, préférer le one-hot.
- Ajuster un encodeur séparé sur le test : les colonnes divergent, réutiliser celui du train.

## À retenir

- Des catégories aux nombres.
- Appris sur le train, réutilisé partout.
