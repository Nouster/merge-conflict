---
mot: TRUTH
titre: "Ground truth (vérité terrain)"
niveau: 1
voir_aussi: [LABELED, PREDICTION]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "Des étiquettes posées par des humains sont forcément sans erreur."
    reponse: faux
    explication: "Les annotateurs se trompent aussi."
    phrase: "Croire les étiquettes infaillibles : en faire relire un échantillon."
  - affirmation: "La qualité d'une évaluation dépend de celle de la vérité terrain."
    reponse: vrai
    explication: "On mesure par rapport à elle."
    phrase: "Une référence fausse fausse le score."
---

## Définition

La **ground truth** est la **réponse réelle, observée ou vérifiée**, à laquelle on compare une prédiction. Sans elle, impossible de dire si le modèle a raison.

## Analogie

Le corrigé d'un quiz : utile seulement s'il est lui-même juste.

## En pratique

```python
y_true = [1, 0, 1, 1]   # la vérité terrain
y_pred = [1, 0, 0, 1]   # les réponses du modèle
bons = sum(t == p for t, p in zip(y_true, y_pred))
print(bons / len(y_true))  # 0.75
```

## Pièges courants

- Croire les étiquettes infaillibles : en faire relire un échantillon.
- Inverser réel et prédit dans une métrique : passer le réel en premier avec scikit-learn.

## À retenir

- Référence = ce qui s'est vraiment passé.
- Une référence fausse fausse le score.
