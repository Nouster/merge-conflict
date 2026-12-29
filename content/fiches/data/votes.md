---
mot: VOTES
titre: "Votes des modèles"
niveau: 1
voir_aussi: [VOTING, FOREST]
docs:
  - titre: "scikit-learn – Ensembles"
    url: https://scikit-learn.org/stable/modules/ensemble.html
defis:
  - affirmation: "Un vote est plus utile quand les modèles sont variés."
    reponse: vrai
    explication: "Des erreurs différentes se compensent."
    phrase: "il faut des modèles variés, sinon ils se trompent ensemble"
  - affirmation: "La forêt aléatoire de scikit-learn se contente de compter des voix."
    reponse: faux
    explication: "Elle moyenne les probabilités."
    phrase: "elle moyenne les probabilités des arbres"
---

## Définition

Les votes sont les **réponses de plusieurs modèles que l'on combine** pour décider. La classe la plus choisie, ou la plus probable en moyenne, l'emporte.

## Analogie

Un jury : chacun donne son avis, et les erreurs isolées sont noyées.

## En pratique

```python
from collections import Counter

avis = ["chat", "chien", "chat"]      # une réponse par arbre
print(Counter(avis).most_common(1))  # la majorité gagne
```

## Pièges courants

- Faire voter des modèles identiques : il faut des modèles variés, sinon ils se trompent ensemble.
- Croire que la forêt de scikit-learn compte des voix : elle moyenne les probabilités des arbres.

## À retenir

- La diversité fait la force du vote.
- Vote « hard » : des classes ; « soft » : des probabilités.
