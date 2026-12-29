---
mot: THRESHOLD
titre: "Seuil de décision"
niveau: 1
voir_aussi: [RECALL, FPR, CONFUSION]
docs:
  - titre: "scikit-learn – Tuning the decision threshold"
    url: https://scikit-learn.org/stable/modules/classification_threshold.html
defis:
  - affirmation: "Baisser le seuil augmente le nombre de réponses positives."
    reponse: vrai
    explication: "Davantage de scores le dépassent."
    phrase: "Baisser le seuil ajoute des positifs."
  - affirmation: "La valeur 0,5 est toujours le meilleur seuil."
    reponse: faux
    explication: "Elle ignore le coût des erreurs."
    phrase: "Garder 0,5 par réflexe : choisir le seuil selon le coût de chaque type d'erreur."
---

## Définition

Le seuil est **la valeur à partir de laquelle un score devient une réponse positive**. Le déplacer échange des fausses alertes contre des oublis.

## Analogie

Un détecteur de fumée : trop sensible, il hurle pour une tartine ; trop sourd, il rate l'incendie.

## En pratique

```python
probas = [0.2, 0.4, 0.6, 0.9]
seuil = 0.3  # plus bas : plus d'alertes
print([p >= seuil for p in probas])
```

## Pièges courants

- Garder 0,5 par réflexe : choisir le seuil selon le coût de chaque type d'erreur.
- Régler le seuil sur le jeu de test : le faire sur un jeu de validation.

## À retenir

- Baisser le seuil ajoute des positifs.
- Le bon seuil dépend du coût des erreurs.
