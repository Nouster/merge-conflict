---
mot: FBETA
titre: "Score F-bêta"
niveau: 1
voir_aussi: [MICRO, METRIC, BETA]
docs:
  - titre: "scikit-learn – fbeta_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.fbeta_score.html
defis:
  - affirmation: "Un bêta de 2 donne plus de poids à la précision."
    reponse: faux
    explication: "C'est le rappel."
    phrase: "Croire que `beta=2` favorise la précision : il favorise le rappel."
  - affirmation: "Avec bêta égal à 1, on retrouve le F1."
    reponse: vrai
    explication: "Précision et rappel pèsent autant."
    phrase: "F1 : bêta = 1."
---

## Définition

Le score **F-beta** **combine précision et rappel en donnant plus ou moins de poids au rappel**. Au-dessus de 1, bêta favorise le rappel ; en dessous, la précision.

## Analogie

Un détecteur de fumée : mieux vaut une fausse alerte qu'un incendie manqué.

## En pratique

```python
from sklearn.metrics import fbeta_score

vrai = [1, 1, 1, 0, 0]
pred = [1, 0, 0, 0, 0]                        # précis mais timide
print(fbeta_score(vrai, pred, beta=2))        # sévère : rappel faible
print(fbeta_score(vrai, pred, beta=0.5))      # indulgent : précision parfaite
```

## Pièges courants

- Croire que `beta=2` favorise la précision : il favorise le rappel.
- Choisir bêta après coup : le fixer selon le coût des oublis et des fausses alertes.

## À retenir

- F1 : bêta = 1.
- Bêta grand : le rappel d'abord.
