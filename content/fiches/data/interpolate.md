---
mot: INTERPOLATE
titre: "Interpoler"
niveau: 1
voir_aussi: [SPLINE, DEGREE, PREDICTION]
docs:
  - titre: "pandas – Series.interpolate"
    url: https://pandas.pydata.org/docs/reference/api/pandas.Series.interpolate.html
defis:
  - affirmation: "Interpoler estime entre des points connus."
    reponse: vrai
    explication: "Au-delà, on extrapole."
    phrase: "Entre les points, pas au-delà."
  - affirmation: "Une valeur interpolée vaut une vraie mesure."
    reponse: faux
    explication: "C'est une estimation à signaler."
    phrase: "Combler un long trou sans le signaler : les valeurs inventées passent pour des mesures, il faut les marquer."
---

## Définition

**Interpoler consiste à estimer une valeur située entre deux points connus**. C'est un moyen courant de combler des trous dans une série de mesures.

## Analogie

Vous lisez 10 °C à midi et 14 °C à 14 h : à 13 h, vous pariez sur 12 °C.

## En pratique

```python
import pandas as pd

temp = pd.Series([10.0, None, 14.0])
print(temp.interpolate())  # le trou devient 12
```

## Pièges courants

- Confondre avec extrapoler : au-delà du dernier point, rien ne garantit la tendance.
- Combler un long trou sans le signaler : les valeurs inventées passent pour des mesures, il faut les marquer.

## À retenir

- Entre les points, pas au-delà.
- Le résultat reste une estimation.
