---
mot: PPV
titre: "PPV (valeur prédictive positive)"
niveau: 3
voir_aussi: [PRECISION, MACRO]
docs:
  - titre: "Google – ML Glossary"
    url: https://developers.google.com/machine-learning/glossary
  - titre: "scikit-learn – Model evaluation"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
defis:
  - affirmation: "La PPV est la probabilité qu'un cas signalé positif le soit vraiment."
    reponse: vrai
    explication: "C'est la précision sous un autre nom."
    phrase: "La PPV est **la part des résultats positifs qui sont vrais, soit la précision des statisticiens et des médecins**."
  - affirmation: "La PPV mesurée sur un jeu rééquilibré vaut aussi en situation réelle."
    reponse: faux
    explication: "Elle dépend de la fréquence."
    phrase: "Mesurer la PPV sur un jeu rééquilibré : la calculer avec la fréquence réelle."
---

## Définition

La PPV est **la part des résultats positifs qui sont vrais, soit la précision des statisticiens et des médecins**. Elle dépend de la fréquence réelle du phénomène.

## Analogie

Une alarme très sensible dans un quartier calme : la plupart des alertes sont fausses.

## En pratique

```python
def ppv(sensibilite, specificite, prevalence):
    vrais = sensibilite * prevalence
    faux = (1 - specificite) * (1 - prevalence)
    return vrais / (vrais + faux)   # théorème de Bayes

for p in (0.5, 0.01, 0.001):
    print(p, round(ppv(0.99, 0.95, p), 3))
```

## Pièges courants

- Mesurer la PPV sur un jeu rééquilibré : la calculer avec la fréquence réelle.
- Confondre avec la sensibilité : la PPV part des alertes, pas des cas réels.

## À retenir

- PPV = précision.
- Cas rares : beaucoup de fausses alertes.
