---
mot: FDR
titre: "FDR (taux de fausses découvertes)"
niveau: 1
voir_aussi: [FPR, CONFUSION, THRESHOLD]
docs:
  - titre: "scikit-learn – SelectFdr"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.feature_selection.SelectFdr.html
defis:
  - affirmation: "Le FDR est le complément de la précision."
    reponse: vrai
    explication: "Les deux portent sur les alertes émises."
    phrase: "FDR = 1 - précision."
  - affirmation: "Le FDR et le FPR ont le même dénominateur."
    reponse: faux
    explication: "Le FPR divise par les négatifs réels."
    phrase: "Le confondre avec le taux de faux positifs : le FDR divise par les alertes, pas par les négatifs réels."
---

## Définition

Le **FDR est la part de fausses alertes parmi tout ce qui a été déclaré positif**. Le surveiller évite de crier à la découverte sur du hasard.

## Analogie

Sur dix sonneries d'alarme, combien étaient pour rien ?

## En pratique

```python
tp, fp = 8, 2
fdr = fp / (fp + tp)  # part des alertes qui sont fausses
precision = tp / (tp + fp)
print(fdr, precision)  # 0.2 et 0.8
```

## Pièges courants

- Le confondre avec le taux de faux positifs : le FDR divise par les alertes, pas par les négatifs réels.
- Tester des centaines d'hypothèses sans correction : des succès apparaissent par chance, il faut ajuster les seuils.

## À retenir

- FDR = FP / (FP + TP).
- FDR = 1 - précision.
