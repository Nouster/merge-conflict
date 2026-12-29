---
mot: BAYESIAN
titre: "Approche bayésienne (Bayesian)"
niveau: 2
voir_aussi: [POSTERIOR, QDA]
docs:
  - titre: "scikit-learn – Bayesian Regression"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "Le résultat de l'inférence est une distribution."
    reponse: vrai
    explication: "On obtient un a posteriori, pas une seule valeur."
    phrase: "Le résultat porte une incertitude."
  - affirmation: "Le choix de l'a priori n'influence jamais le résultat."
    reponse: faux
    explication: "Avec peu de données il pèse lourd."
    phrase: "Avec peu de données, l'a priori pèse lourd."
---

## Définition

L'approche **Bayesian** traite l'inconnu comme une **distribution de probabilité** : une croyance **a priori** est mise à jour par les données pour donner un **a posteriori**.

## Analogie

Un médecin ajuste son diagnostic à chaque résultat d'examen, sans repartir de zéro.

## En pratique

```python
from scipy import stats

# a priori Beta(1, 1), puis 7 succès et 3 échecs
post = stats.beta(1 + 7, 1 + 3)   # a posteriori
post.mean()                       # environ 0.67
post.interval(0.95)               # intervalle crédible
```

## Pièges courants

- Choisir un a priori très affirmé sans le dire : le justifier et tester sa sensibilité.
- Confondre intervalle crédible et intervalle de confiance : leur interprétation diffère.

## À retenir

- A priori + données = a posteriori.
- Le résultat porte une incertitude.
- Avec peu de données, l'a priori pèse lourd.
