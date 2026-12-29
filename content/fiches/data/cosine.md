---
mot: COSINE
titre: "Similarité cosinus (cosine)"
niveau: 2
voir_aussi: [NGRAM, DISTANCE]
docs:
  - titre: "scikit-learn – cosine_similarity"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html
defis:
  - affirmation: "Multiplier un vecteur par 10 ne change pas sa similarité avec un autre."
    reponse: vrai
    explication: "Seule la direction compte."
    phrase: "Angle, pas longueur."
  - affirmation: "La similarité et la distance associée sont la même valeur."
    reponse: faux
    explication: "La distance vaut 1 moins la similarité."
    phrase: "Confondre similarité et distance : la distance associée vaut 1 moins la similarité."
---

## Définition

La similarité **cosine** mesure le **cosinus de l'angle entre deux vecteurs**. Elle compare leur **orientation, pas leur taille**, ce qui convient aux textes de longueurs différentes.

## Analogie

Deux recettes aux mêmes proportions, l'une pour 2 personnes, l'autre pour 20 : elles ont le même goût.

## En pratique

```python
from sklearn.metrics.pairwise import cosine_similarity

a = [[1, 2, 0]]
b = [[10, 20, 0]]
c = [[0, 0, 5]]
cosine_similarity(a, b)   # 1 : même direction
cosine_similarity(a, c)   # 0 : orthogonaux
```

## Pièges courants

- Confondre similarité et distance : la distance associée vaut 1 moins la similarité.
- L'utiliser quand l'ampleur compte : choisir alors une distance euclidienne.

## À retenir

- Angle, pas longueur.
- Très courante pour textes et embeddings.
