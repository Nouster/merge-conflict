---
mot: STOPWORD
titre: "Mot vide (stop word)"
niveau: 2
voir_aussi: [TOKEN, ONEHOT]
docs:
  - titre: "scikit-learn – Text feature extraction"
    url: https://scikit-learn.org/stable/modules/feature_extraction.html
defis:
  - affirmation: "La liste des mots à retirer dépend de la tâche."
    reponse: vrai
    explication: "Un mot banal ici peut compter ailleurs."
    phrase: "La liste dépend de la langue et surtout de la tâche."
  - affirmation: "Retirer les négations est sans risque pour analyser des avis."
    reponse: faux
    explication: "Le sens peut s'inverser."
    phrase: "Appliquer une liste toute faite à l'analyse de sentiment : garder les négations comme « not »."
---

## Définition

Un stop word est **un mot très fréquent qui distingue peu les textes**, comme « le », « de » ou « the », et qu'on retire avant de compter. La liste dépend de la langue et surtout de la tâche.

## Analogie

Les « euh » d'une réunion : on les enlève du compte rendu, sauf quand l'hésitation est justement le sujet.

## En pratique

```python
from sklearn.feature_extraction.text import CountVectorizer

textes = ["the build is not green", "the build is green"]
vec = CountVectorizer(stop_words=["the", "is"])  # « not » est conservé
X = vec.fit_transform(textes)
print(vec.get_feature_names_out())
```

## Pièges courants

- Appliquer une liste toute faite à l'analyse de sentiment : garder les négations comme « not ».
- Appliquer une liste anglaise à un corpus français : choisir la liste de la bonne langue.

## À retenir

- Fréquent et peu discriminant.
- La bonne liste dépend de la tâche.
