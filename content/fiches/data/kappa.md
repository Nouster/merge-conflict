---
mot: KAPPA
titre: "Kappa de Cohen"
niveau: 1
voir_aussi: [CONFUSION, MCC]
docs:
  - titre: "scikit-learn – Cohen's kappa"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html#cohen-s-kappa
defis:
  - affirmation: "Un kappa nul signifie un accord au niveau du hasard."
    reponse: vrai
    explication: "La chance est retirée."
    phrase: "0 pour un accord dû à la chance"
  - affirmation: "Le kappa ne peut jamais être négatif."
    reponse: faux
    explication: "Il peut l'être."
    phrase: "il devient négatif si l'accord est pire que le hasard"
---

## Définition

Le kappa mesure l'**accord entre deux jugements en retirant la part attendue par hasard**. Il vaut 1 pour un accord parfait et 0 pour un accord dû à la chance.

## Analogie

Deux élèves qui cochent au hasard ont parfois la même case : cela ne prouve pas qu'ils s'entendent.

## En pratique

```python
from sklearn.metrics import cohen_kappa_score

a = [1, 0, 1, 1, 0]
b = [1, 0, 0, 1, 0]
print(cohen_kappa_score(a, b))  # hasard retiré
```

## Pièges courants

- Se contenter du pourcentage d'accord : il flatte quand une classe domine.
- Croire le kappa toujours positif : il devient négatif si l'accord est pire que le hasard.

## À retenir

- Accord corrigé du hasard.
- 1 parfait, 0 hasard.
