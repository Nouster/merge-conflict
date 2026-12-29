---
mot: IMBALANCE
titre: "Déséquilibre des classes"
niveau: 3
voir_aussi: [UNDERSAMPLE, OVERSAMPLE, SMOTE]
docs:
  - titre: "imbalanced-learn – User guide"
    url: https://imbalanced-learn.org/stable/user_guide.html
  - titre: "scikit-learn – Precision-recall"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-f-measure-metrics
defis:
  - affirmation: "Avec un fort déséquilibre, l'exactitude peut être élevée et le modèle inutile."
    reponse: vrai
    explication: "Prédire toujours la majorité suffit."
    phrase: "Une classe rare peut être entièrement ratée tout en gardant une exactitude flatteuse."
  - affirmation: "Il faut rééchantillonner le jeu de test pour l'équilibrer."
    reponse: faux
    explication: "Le test doit refléter la réalité."
    phrase: "Rééquilibrer le test : le score ne reflète plus la production, ne touchez qu'à l'entraînement."
---

## Définition

Le **déséquilibre** (imbalance) désigne **des classes présentes en proportions très différentes**. Une classe rare peut être entièrement ratée tout en gardant une exactitude flatteuse.

## Analogie

Chercher une aiguille dans une botte de foin : répondre « foin » a presque toujours raison.

## En pratique

```python
from sklearn.linear_model import LogisticRegression

# pondère la classe rare sans créer de données
model = LogisticRegression(class_weight="balanced")
```

## Pièges courants

- Rééquilibrer le test : le score ne reflète plus la production, ne touchez qu'à l'entraînement.
- Suivre la seule exactitude : regardez rappel, précision et courbe précision-rappel.

## À retenir

- La classe rare compte.
- Adapter métrique et seuil.
