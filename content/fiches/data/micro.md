---
mot: MICRO
titre: "Moyenne micro"
niveau: 1
voir_aussi: [FBETA, METRIC, VOTE]
docs:
  - titre: "scikit-learn – f1_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html
defis:
  - affirmation: "La moyenne micro met en valeur les classes rares."
    reponse: faux
    explication: "Elles sont noyées."
    phrase: "Utiliser la moyenne micro pour surveiller les classes rares : la moyenne macro les rend visibles."
  - affirmation: "La moyenne micro donne le même poids à chaque exemple."
    reponse: vrai
    explication: "Les comptes sont cumulés."
    phrase: "Micro : un exemple, une voix."
---

## Définition

La moyenne **micro** **additionne les vrais et faux positifs de toutes les classes** avant de calculer le score. Chaque exemple pèse autant, donc les grandes classes dominent.

## Analogie

Une élection à la majorité des voix, et non par région.

## En pratique

```python
from sklearn.metrics import f1_score

vrai = [0] * 8 + [1, 2]
pred = [0] * 10                                  # oublie les classes rares
print(f1_score(vrai, pred, average="micro"))     # 0.8
print(f1_score(vrai, pred, average="macro"))     # bien plus bas
```

## Pièges courants

- Utiliser la moyenne micro pour surveiller les classes rares : la moyenne macro les rend visibles.
- Annoncer un F1 sans préciser la moyenne : indiquer micro, macro ou pondérée.

## À retenir

- Micro : un exemple, une voix.
- Macro : une classe, une voix.
