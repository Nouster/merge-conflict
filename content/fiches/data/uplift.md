---
mot: UPLIFT
titre: "Uplift modeling"
niveau: 2
voir_aussi: [KPI, SIMPSON]
docs:
  - titre: "Wikipedia – Uplift modelling"
    url: https://en.wikipedia.org/wiki/Uplift_modelling
defis:
  - affirmation: "Mesurer un uplift demande un groupe non exposé à l'action."
    reponse: vrai
    explication: "C'est la référence de comparaison."
    phrase: "Il faut un groupe témoin."
  - affirmation: "Le meilleur client à relancer est toujours l'acheteur le plus probable."
    reponse: faux
    explication: "Il aurait peut-être acheté sans relance."
    phrase: "Cibler les acheteurs les plus probables : beaucoup auraient acheté sans rien ; cibler ceux que l'action fait changer."
---

## Définition

L'**uplift** modeling estime **l'effet qu'une action ajoute sur chaque individu** : sa réaction avec, moins sa réaction sans. Un modèle de propension prédit seulement qui achètera.

## Analogie

Offrir un parapluie à qui n'allait pas en prendre, pas à qui en avait déjà un dans son sac.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"promo": [1, 1, 1, 0, 0, 0],
                   "achat": [1, 1, 0, 1, 0, 0]})
taux = df.groupby("promo")["achat"].mean()
print(taux[1] - taux[0])  # gain moyen dû à la promo
```

## Pièges courants

- Cibler les acheteurs les plus probables : beaucoup auraient acheté sans rien ; cibler ceux que l'action fait changer.
- Se passer d'un groupe témoin : impossible d'isoler l'effet ; en tirer un au hasard.

## À retenir

- Effet ajouté, pas probabilité d'achat.
- Il faut un groupe témoin.
