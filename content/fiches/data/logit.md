---
mot: LOGIT
titre: "Logit"
niveau: 1
voir_aussi: [ODDS]
docs:
  - titre: "scikit-learn – Linear Models"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "Une probabilité de 0,5 correspond à un logit égal à zéro."
    reponse: vrai
    explication: "La cote vaut 1, de logarithme nul."
    phrase: "Une probabilité de 0,5 donne un logit nul."
  - affirmation: "Un logit est toujours compris entre 0 et 1."
    reponse: faux
    explication: "Il n'a aucune borne."
    phrase: "Lire un logit comme une probabilité : passer par la sigmoïde pour revenir entre 0 et 1."
---

## Définition

Le logit est **le logarithme de la cote p / (1 - p)**. Il transforme une probabilité en un nombre sans bornes, qu'une équation linéaire peut prédire.

## Analogie

Une règle élastique : elle étire l'intervalle de zéro à un jusqu'à couvrir tous les nombres.

## En pratique

```python
import math

p = 0.8
logit = math.log(p / (1 - p))     # probabilité vers score
print(1 / (1 + math.exp(-logit))) # la sigmoïde ramène à 0.8
```

## Pièges courants

- Lire un logit comme une probabilité : passer par la sigmoïde pour revenir entre 0 et 1.
- Calculer le logit de 0 ou 1 : il part à l'infini, on borne la probabilité.

## À retenir

- Logit = logarithme de la cote.
- Une probabilité de 0,5 donne un logit nul.
