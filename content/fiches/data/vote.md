---
mot: VOTE
titre: "Vote"
niveau: 1
voir_aussi: [KNN, ALGORITHM, MICRO]
docs:
  - titre: "scikit-learn – Méthodes d'ensemble"
    url: https://scikit-learn.org/stable/modules/ensemble.html
defis:
  - affirmation: "Des modèles identiques qui votent corrigent leurs erreurs."
    reponse: faux
    explication: "Ils répètent la même."
    phrase: "Réunir des modèles qui font les mêmes erreurs : le vote n'aide que s'ils sont variés."
  - affirmation: "Un vote aide surtout quand les modèles se trompent différemment."
    reponse: vrai
    explication: "Les erreurs se compensent."
    phrase: "La diversité fait la force."
---

## Définition

Un **vote** combine les réponses de plusieurs modèles : **la classe la plus choisie l'emporte**. Les erreurs isolées sont ainsi noyées.

## Analogie

Un jury : un juré distrait ne fait pas basculer le verdict.

## En pratique

```python
from collections import Counter

votes = ["chat", "chien", "chat"]           # trois modèles
gagnant = Counter(votes).most_common(1)     # le plus choisi
print(gagnant[0][0])                        # chat
```

## Pièges courants

- Réunir des modèles qui font les mêmes erreurs : le vote n'aide que s'ils sont variés.
- Ignorer les égalités : avec deux classes, prendre un nombre impair de votants.

## À retenir

- La majorité décide.
- La diversité fait la force.
