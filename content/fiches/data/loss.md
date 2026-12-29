---
mot: LOSS
titre: Fonction de perte (loss)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Fonction de perte (loss)
  url: https://keras.io/api/losses/
defis:
- affirmation: Une perte de validation qui remonte signale un surapprentissage.
  reponse: vrai
  explication: On minimise la perte.
  phrase: On minimise la perte
- affirmation: Une perte d'entraînement très basse garantit un bon modèle.
  reponse: faux
  explication: Il faut suivre aussi celle de validation.
  phrase: 'Se fier à la seule perte d''entraînement : il faut suivre aussi celle de validation.'
---

## Définition

La loss **chiffre l'erreur du modèle** sur les exemples. L'entraînement ajuste les poids pour la faire baisser.

## Analogie

La distance au centre de la cible, qu'on cherche à réduire à chaque tir.

## En pratique

```python
y = [3.0, 5.0]
pred = [2.0, 7.0]
# perte : erreur quadratique moyenne
loss = sum((a - b) ** 2 for a, b in zip(y, pred)) / len(y)
print(loss)
```

## Pièges courants

- Se fier à la seule perte d'entraînement : il faut suivre aussi celle de validation.
- Comparer des pertes de natures différentes : leurs échelles n'ont rien de commun.

## À retenir

- On minimise la perte
- La validation révèle le surapprentissage
