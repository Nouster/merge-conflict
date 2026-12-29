---
mot: MNAR
titre: MNAR (manquant non au hasard)
niveau: 2
voir_aussi: [MAR, MISSING, IMPUTE]
docs:
  - titre: Flexible Imputation of Missing Data – MCAR, MAR, MNAR
    url: https://stefvanbuuren.name/fimd/sec-MCAR.html
defis:
  - affirmation: "Imputer par la moyenne ne corrige pas un manque MNAR."
    reponse: vrai
    explication: "Les valeurs connues sont déjà biaisées."
    phrase: "Croire qu'une imputation par la moyenne répare le biais : elle le recopie, modéliser le mécanisme ou tester des scénarios."
  - affirmation: "En MNAR, les colonnes observées suffisent à expliquer le manque."
    reponse: faux
    explication: "C'est la définition du MAR."
    phrase: "En MAR, les colonnes observées suffisent à expliquer le manque."
---

## Définition

En MNAR, **la probabilité qu'une valeur manque dépend d'une information non observée, souvent cette valeur même**. En MAR, les colonnes observées suffisent à expliquer le manque.

## Analogie

Un sondage sur les notes où les mauvais élèves préfèrent ne pas répondre.

## En pratique

```python
import pandas as pd

revenus = pd.Series([1500, 2000, 2500, 9000, 12000])
declares = revenus.mask(revenus > 5000)  # les hauts revenus se taisent
print(revenus.mean(), declares.mean())   # la moyenne est biaisée
```

## Pièges courants

- Croire qu'une imputation par la moyenne répare le biais : elle le recopie, modéliser le mécanisme ou tester des scénarios.
- Déclarer les données MAR sans réfléchir : interroger la façon dont elles ont été collectées.

## À retenir

- Le manque dépend de ce qu'on ne voit pas.
- Aucune imputation simple ne suffit.
