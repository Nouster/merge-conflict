---
mot: VOTING
titre: "Voting"
niveau: 1
voir_aussi: [VOTES, ENSEMBLE]
docs:
  - titre: "scikit-learn – Voting Classifier"
    url: https://scikit-learn.org/stable/modules/ensemble.html
defis:
  - affirmation: "Ajouter des copies du même modèle améliore toujours le vote."
    reponse: faux
    explication: "Des copies votent pareil."
    phrase: "Réunir trois modèles presque identiques : choisir des familles qui se trompent différemment."
  - affirmation: "Le voting profite surtout de modèles qui font des erreurs différentes."
    reponse: vrai
    explication: "Des erreurs identiques ne se compensent pas."
    phrase: "La diversité fait la force."
---

## Définition

Le **voting** réunit des modèles différents et **retient la réponse majoritaire**, ou la moyenne de leurs probabilités. Les faiblesses de l'un peuvent être rattrapées par les autres.

## Analogie

Un jury de trois personnes aux compétences différentes.

## En pratique

```python
from collections import Counter

reponses = ["chat", "chien", "chat"]  # trois modèles
gagnant = Counter(reponses).most_common(1)[0][0]
print(gagnant)  # la majorité l'emporte : chat
```

## Pièges courants

- Réunir trois modèles presque identiques : choisir des familles qui se trompent différemment.
- Activer le vote « soft » avec des probabilités fantaisistes : les calibrer d'abord.

## À retenir

- Hard : majorité des classes ; soft : moyenne des probabilités.
- La diversité fait la force.
