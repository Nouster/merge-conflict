---
mot: ZSCORE
titre: Z-score (score centré réduit)
niveau: 3
voir_aussi: [OUTLIER, STD, MAD]
docs:
  - titre: SciPy – zscore
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.zscore.html
defis:
  - affirmation: "Un z-score exprime un écart à la moyenne en nombre d'écarts-types."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "Le résultat se lit en nombre d'écarts-types."
  - affirmation: "La détection par z-score est insensible aux valeurs extrêmes."
    reponse: faux
    explication: "Elles déforment moyenne et écart-type."
    phrase: "Calculer la référence avec les anomalies dedans : elles se masquent, utiliser une période saine ou la médiane et le MAD."
---

## Définition

Le z-score mesure **à combien d'écarts-types une valeur se trouve de la moyenne**. Il permet de comparer des mesures d'unités différentes et de déclencher une alerte simple.

## Analogie

Dire qu'un élève est « très au-dessus de sa classe » plutôt que donner sa note brute.

## En pratique

```python
import numpy as np

reference = np.array([100, 102, 98, 101, 99])   # période saine
mu, sigma = reference.mean(), reference.std()

nouveaux = np.array([101, 130])
z = (nouveaux - mu) / sigma
print(nouveaux[np.abs(z) > 3])                  # [130]
```

## Pièges courants

- Calculer la référence avec les anomalies dedans : elles se masquent, utiliser une période saine ou la médiane et le MAD.
- Appliquer un seuil de 3 à des latences très asymétriques : les fausses alertes se multiplient, transformer en log ou utiliser des quantiles.

## À retenir

- Le résultat se lit en nombre d'écarts-types.
- Moyenne et écart-type sont sensibles aux extrêmes.
