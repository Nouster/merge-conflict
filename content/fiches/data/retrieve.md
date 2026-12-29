---
mot: RETRIEVE
titre: "retrieve (récupérer des passages)"
niveau: 3
voir_aussi: [RAG, EMBEDDING, MRR]
docs:
  - titre: "LlamaIndex – Retriever"
    url: https://developers.llamaindex.ai/python/framework/module_guides/querying/retriever/
defis:
  - affirmation: "La recherche peut s'évaluer sans regarder la réponse générée."
    reponse: vrai
    explication: "On vérifie si le bon passage remonte."
    phrase: "Elle se mesure à part, par exemple avec le rappel parmi les k premiers résultats."
  - affirmation: "Les vecteurs de deux modèles d'embedding différents sont comparables."
    reponse: faux
    explication: "Leurs espaces ne coïncident pas."
    phrase: "Indexer et interroger avec deux modèles d'embedding différents : utiliser le même des deux côtés."
---

## Définition

L'étape **retrieve** **va chercher les passages les plus pertinents pour une requête**, avant toute génération. Elle se mesure à part, par exemple avec le rappel parmi les k premiers résultats.

## Analogie

Le bibliothécaire qui apporte les trois bons livres, sans encore répondre à la question.

## En pratique

```python
import numpy as np

docs = np.array([[1.0, 0.0], [0.6, 0.8], [0.0, 1.0]])
query = np.array([0.0, 1.0])

def retrieve(q, k=2):
    scores = docs @ q                  # similarité (norme 1)
    return np.argsort(scores)[::-1][:k]

print(retrieve(query))                 # [2 1]
```

## Pièges courants

- Augmenter `k` sans limite : trop de passages coûtent cher et noient l'information utile.
- Indexer et interroger avec deux modèles d'embedding différents : utiliser le même des deux côtés.

## À retenir

- Récupérer précède générer.
- `k` règle le nombre de passages.
- Mesurer le rappel sur des questions connues.
