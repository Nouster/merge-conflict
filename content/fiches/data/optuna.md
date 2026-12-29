---
mot: OPTUNA
titre: "Optuna"
niveau: 2
voir_aussi: [TUNING, BAYESIAN, VALIDATION]
docs:
  - titre: "Optuna – documentation"
    url: https://optuna.readthedocs.io/en/stable/
defis:
  - affirmation: "Optuna peut arrêter un essai avant la fin."
    reponse: vrai
    explication: "Cela économise du calcul."
    phrase: "Elle peut aussi interrompre tôt un essai peu prometteur."
  - affirmation: "Optuna teste forcément toutes les combinaisons possibles."
    reponse: faux
    explication: "Il choisit ses essais."
    phrase: "Optuna est une bibliothèque qui **cherche de bons hyperparamètres par essais successifs**, en orientant les suivants d'après les résultats déjà obtenus."
---

## Définition

Optuna est une bibliothèque qui **cherche de bons hyperparamètres par essais successifs**, en orientant les suivants d'après les résultats déjà obtenus. Elle peut aussi interrompre tôt un essai peu prometteur. Une recherche en grille, elle, essaie toutes les combinaisons prévues.

## Analogie

Chercher la bonne cuisson d'un gâteau : après chaque essai, on ajuste au lieu de tester chaque minute possible.

## En pratique

```python
import optuna

def objectif(essai):
    x = essai.suggest_float("x", -10, 10)   # l'espace de recherche
    return (x - 2) ** 2

etude = optuna.create_study(direction="minimize")
etude.optimize(objectif, n_trials=30)
print(etude.best_params)
```

## Pièges courants

- Optimiser le score sur le jeu de test : mesurer chaque essai en validation.
- Donner des bornes trop étroites : si le meilleur essai touche un bord, élargir la plage.

## À retenir

- Une fonction objectif, des essais, une étude.
- Les essais passés guident les suivants.
