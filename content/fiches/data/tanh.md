---
mot: TANH
titre: "tanh (tangente hyperbolique)"
niveau: 3
voir_aussi: [SILU, GAMMA, BACKPROP]
docs:
  - titre: "PyTorch – Tanh"
    url: https://pytorch.org/docs/stable/generated/torch.nn.Tanh.html
defis:
  - affirmation: "La tanh borne ses sorties entre -1 et 1."
    reponse: vrai
    explication: "Elle sature aux extrêmes."
    phrase: "La tanh **écrase tout réel entre -1 et 1, en restant centrée sur zéro**."
  - affirmation: "La pente de la tanh reste forte pour de grandes entrées."
    reponse: faux
    explication: "Elle tend vers zéro."
    phrase: "Nourrir la tanh de grandes valeurs : elle sature et le gradient disparaît, normalisez les entrées."
---

## Définition

La tanh **écrase tout réel entre -1 et 1, en restant centrée sur zéro**. On la trouve dans les cellules récurrentes et quelques têtes de modèles, moins comme activation de couches profondes.

## Analogie

Un limiteur de volume : fidèle près du silence, plafonné dès que ça hurle.

## En pratique

```python
import numpy as np

x = np.array([-10.0, 0.0, 1.0, 10.0])
y = np.tanh(x)
print(y.round(3))
print((1 - y**2).round(3))  # pente : nulle aux extrêmes
```

## Pièges courants

- Nourrir la tanh de grandes valeurs : elle sature et le gradient disparaît, normalisez les entrées.
- La confondre avec la sigmoïde : celle-ci sort entre 0 et 1, choisissez selon la plage voulue.

## À retenir

- De -1 à 1, centrée.
- Sature aux extrêmes.
