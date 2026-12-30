---
mot: EMBEDDING
titre: "Embedding (plongement)"
niveau: 3
voir_aussi: [EMBED, COSINE, RAG]
docs:
  - titre: "Google – Machine Learning Crash Course, Embeddings"
    url: https://developers.google.com/machine-learning/crash-course/embeddings
defis:
  - affirmation: "Des textes de sens proche reçoivent des embeddings proches."
    reponse: vrai
    explication: "C'est ce qui permet la recherche sémantique."
    phrase: "Un embedding est **un vecteur dense appris qui représente un texte, une image ou un objet, de sorte que des sens proches donnent des vecteurs proches**."
  - affirmation: "On peut comparer directement les vecteurs de deux modèles différents."
    reponse: faux
    explication: "Les espaces diffèrent."
    phrase: "Mélanger deux modèles dans un même index : leurs espaces ne sont pas comparables, réindexez tout quand vous changez de modèle."
---

## Définition

Un embedding est **un vecteur dense appris qui représente un texte, une image ou un objet, de sorte que des sens proches donnent des vecteurs proches**. Il est la base de la recherche sémantique d'un RAG.

## Analogie

Une carte où les villes sont des idées : les voisines se ressemblent, mais les axes n'ont pas de nom.

## En pratique

```python
import numpy as np

vecteurs = {"chat": [0.9, 0.1], "félin": [0.8, 0.2], "impôt": [0.1, 0.9]}

def proche(a, b):
    a, b = np.array(a), np.array(b)
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

for mot in ("félin", "impôt"):  # vecteurs jouets
    print(mot, round(proche(vecteurs["chat"], vecteurs[mot]), 2))
```

## Pièges courants

- Mélanger deux modèles dans un même index : leurs espaces ne sont pas comparables, réindexez tout quand vous changez de modèle.
- Encoder des documents entiers d'un bloc : les détails se diluent, découpez-les en passages.

## À retenir

- Le sens devient géométrie.
- Même modèle pour les documents et les questions.
