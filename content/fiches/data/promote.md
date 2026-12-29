---
mot: PROMOTE
titre: Promote (promotion)
niveau: 3
voir_aussi: [DTYPE, CAST, ROLLOUT]
docs:
  - titre: NumPy – numpy.promote_types
    url: https://numpy.org/doc/stable/reference/generated/numpy.promote_types.html
defis:
  - affirmation: "Promouvoir `int32` et `float32` donne `float64` en NumPy."
    reponse: vrai
    explication: "`float32` ne contient pas tous les `int32`."
    phrase: "NumPy choisit un type capable de représenter les deux."
  - affirmation: "En déploiement canari, promouvoir signifie revenir à l'ancienne version."
    reponse: faux
    explication: "C'est avancer vers la nouvelle."
    phrase: "Promouvoir sans regarder les métriques du canari : la panne touche tout le monde, fixer des critères avant."
---

## Définition

Promouvoir, c'est **faire passer à un niveau supérieur**. En NumPy, deux types sont élevés vers un type commun ; en déploiement, une version validée passe à l'étape suivante puis en production.

## Analogie

Un joueur qui monte de division : seulement s'il a fait ses preuves.

## En pratique

```python
import numpy as np

print(np.promote_types("int32", "float32"))   # float64
print(np.promote_types("int64", "uint64"))    # float64 : perte possible

canari = {"erreurs": 0.001}
print("promote" if canari["erreurs"] < 0.01 else "abort")
```

## Pièges courants

- Promouvoir sans regarder les métriques du canari : la panne touche tout le monde, fixer des critères avant.
- Mêler des identifiants `int64` et `uint64` : le passage en flottant perd de la précision, unifier le type avant.

## À retenir

- NumPy choisit un type capable de représenter les deux.
- Une promotion de version doit reposer sur des mesures.
