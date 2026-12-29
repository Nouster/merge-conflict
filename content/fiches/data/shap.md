---
mot: SHAP
titre: "SHAP"
niveau: 2
voir_aussi: [LIME, VIF, PDP]
docs:
  - titre: "SHAP – documentation"
    url: https://shap.readthedocs.io/en/latest/
defis:
  - affirmation: "Les contributions SHAP et la valeur de base redonnent la prédiction."
    reponse: vrai
    explication: "C'est la propriété d'additivité."
    phrase: "La valeur de base plus toutes les contributions redonne la sortie du modèle."
  - affirmation: "Une valeur SHAP prouve qu'une variable cause le résultat."
    reponse: faux
    explication: "Elle décrit le modèle."
    phrase: "Lire une contribution comme une cause : elle explique le modèle, pas la réalité."
---

## Définition

SHAP (*SHapley Additive exPlanations*) **attribue à chaque variable sa contribution à une prédiction**, selon un partage équitable issu de la théorie des jeux. La valeur de base plus toutes les contributions redonne la sortie du modèle.

## Analogie

Partager l'addition d'un repas en regardant ce que chaque convive ajoute, quel que soit l'ordre d'arrivée.

## En pratique

```python
from itertools import permutations

def modele(vars_):            # sortie selon les variables connues
    s = 100
    if "surface" in vars_: s += 50
    if "balcon" in vars_: s += 10
    if {"surface", "balcon"} <= vars_: s += 20
    return s

parts = {"surface": 0, "balcon": 0}
for ordre in permutations(parts):
    vus = set()
    for v in ordre:           # apport marginal de v
        parts[v] += (modele(vus | {v}) - modele(vus)) / 2
        vus.add(v)
print(parts)                  # 100 + 60 + 20 = 180
```

## Pièges courants

- Lire une contribution comme une cause : elle explique le modèle, pas la réalité.
- Croire qu'une explication vaut pour tous : elle est locale, il faut agréger pour une vue globale.

## À retenir

- Base + contributions = prédiction.
- Explique le modèle, pas le monde.
