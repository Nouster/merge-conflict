---
mot: CONFUSION
titre: "Matrice de confusion"
niveau: 1
voir_aussi: [THRESHOLD, RECALL, FPR]
docs:
  - titre: "scikit-learn – Metrics and scoring"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
defis:
  - affirmation: "La diagonale du tableau compte les bonnes réponses."
    reponse: vrai
    explication: "Réel et prédit y coïncident."
    phrase: "La diagonale compte les bonnes réponses."
  - affirmation: "Une exactitude élevée suffit à prouver qu'un modèle est utile."
    reponse: faux
    explication: "Une classe rare peut être ignorée."
    phrase: "Se contenter de l'exactitude : avec des classes rares, elle peut être haute pour un modèle inutile."
---

## Définition

La matrice de confusion est **un tableau qui croise classes réelles et classes prédites**. Elle montre quelles erreurs le modèle commet, pas seulement combien.

## Analogie

Le tri du courrier : on note non seulement les lettres mal rangées, mais dans quelle mauvaise case elles ont fini.

## En pratique

```python
from sklearn.metrics import confusion_matrix

y_true = ["chat", "chat", "chien"]
y_pred = ["chat", "chien", "chien"]
print(confusion_matrix(y_true, y_pred))  # lignes : réel, colonnes : prédit
```

## Pièges courants

- Lire les lignes comme les prédictions : dans scikit-learn, les lignes sont les classes réelles.
- Se contenter de l'exactitude : avec des classes rares, elle peut être haute pour un modèle inutile.

## À retenir

- La diagonale compte les bonnes réponses.
- Hors diagonale : les erreurs, classées par type.
