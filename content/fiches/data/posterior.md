---
mot: POSTERIOR
titre: "Probabilité a posteriori"
niveau: 1
voir_aussi: [ODDS, PREDICTION]
docs:
  - titre: "scikit-learn – Naive Bayes"
    url: https://scikit-learn.org/stable/modules/naive_bayes.html
defis:
  - affirmation: "Le posterior met à jour une croyance initiale à partir des données."
    reponse: vrai
    explication: "C'est le rôle de la règle de Bayes."
    phrase: "Il part du prior et de la vraisemblance."
  - affirmation: "Un test positif fiable à 90 % donne forcément 90 % de risque d'être malade."
    reponse: faux
    explication: "La rareté de la maladie compte."
    phrase: "Oublier la probabilité de départ : pour une maladie rare, un test positif reste souvent faux."
---

## Définition

Le posterior est **la probabilité d'une hypothèse après avoir observé les données**. Il combine la croyance initiale et la vraisemblance, par la règle de Bayes.

## Analogie

Un détective : ses soupçons de départ se révisent à chaque nouvel indice.

## En pratique

```python
prior, p_pos_malade, p_pos_sain = 0.01, 0.9, 0.05
evidence = p_pos_malade * prior + p_pos_sain * (1 - prior)
posterior = p_pos_malade * prior / evidence  # après le test positif
print(round(posterior, 2))
```

## Pièges courants

- Oublier la probabilité de départ : pour une maladie rare, un test positif reste souvent faux.
- Confondre P(données | hypothèse) et l'inverse : la règle de Bayes relie les deux.

## À retenir

- Posterior : la croyance après les données.
- Il part du prior et de la vraisemblance.
