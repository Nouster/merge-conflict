---
mot: ROLLING
titre: "rolling (fenêtre glissante)"
niveau: 2
voir_aussi: [MISSING, EXTRACTION]
docs:
  - titre: "pandas – DataFrame.rolling"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.rolling.html
defis:
  - affirmation: "En prévision, la fenêtre peut faire fuiter la valeur à prédire."
    reponse: vrai
    explication: "Sans décalage, la ligne courante est incluse."
    phrase: "Inclure la valeur à prédire dans la fenêtre : décaler avec `shift(1)` pour éviter la fuite."
  - affirmation: "La taille de la fenêtre grandit à chaque ligne."
    reponse: faux
    explication: "Elle reste fixe."
    phrase: "La taille de la fenêtre reste la même d'une ligne à l'autre."
---

## Définition

**rolling** applique un calcul à une **fenêtre glissante de taille fixe** sur des données ordonnées. On lisse le bruit ou l'on construit des variables résumant le passé récent.

## Analogie

Regarder par la vitre d'un train : on voit toujours la même largeur de paysage, mais elle défile.

## En pratique

```python
import pandas as pd

ventes = pd.Series([10, 12, 30, 11, 13])
ventes.rolling(3).mean()           # les 2 premières valeurs sont NaN
passe = ventes.shift(1).rolling(3).mean()  # uniquement le passé
```

## Pièges courants

- Inclure la valeur à prédire dans la fenêtre : décaler avec `shift(1)` pour éviter la fuite.
- Appliquer la fenêtre à des dates mélangées : trier chronologiquement avant.

## À retenir

- Fenêtre fixe qui glisse.
- Attention à la fuite de données en prévision.
- La taille de la fenêtre reste la même d'une ligne à l'autre.
