---
mot: HAM
titre: "Ham"
niveau: 3
voir_aussi: [SPAM, PRECISION, IMBALANCE, RECALL]
docs:
  - titre: "scikit-learn – Text feature extraction"
    url: https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction
defis:
  - affirmation: "Un message légitime classé comme spam est un faux positif."
    reponse: vrai
    explication: "Le spam est la classe positive : un bon message bloqué est une fausse alerte."
    phrase: "Si le spam est la classe positive, bloquer un ham est un faux positif."
  - affirmation: "Un filtre qui accepte tout est forcément bon s'il y a surtout du ham."
    reponse: faux
    explication: "Son exactitude est élevée, mais il n'arrête aucun spam."
    phrase: "Se fier à l'exactitude quand le ham domine : accepter tout donne un bon score, il faut suivre rappel et précision."
---

## Définition

Le **ham** désigne **les messages légitimes**, par opposition au spam. En classification, c'est souvent la classe majoritaire, et la perdre coûte cher.

## Analogie

Le tri du courrier : le ham, ce sont les lettres que vous attendiez au milieu des prospectus.

## En pratique

```python
from sklearn.metrics import confusion_matrix

y_true = ["ham", "ham", "spam", "ham"]
y_pred = ["ham", "spam", "spam", "ham"]
# la ligne "ham" montre les bons messages bloqués
print(confusion_matrix(y_true, y_pred, labels=["ham", "spam"]))
```

## Pièges courants

- Se fier à l'exactitude quand le ham domine : accepter tout donne un bon score, il faut suivre rappel et précision.
- Oublier que les erreurs n'ont pas le même coût : régler le seuil pour protéger les messages légitimes.

## À retenir

- Ham = message légitime.
- Si le spam est la classe positive, bloquer un ham est un faux positif.
