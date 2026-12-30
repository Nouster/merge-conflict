---
mot: EMBED
titre: "Vectorisation (embed)"
niveau: 3
voir_aussi: [EMBEDDING, RAG, COSINE, HNSW]
docs:
  - titre: "Sentence Transformers – Computing embeddings"
    url: https://sbert.net/examples/sentence_transformer/applications/computing-embeddings/README.html
defis:
  - affirmation: "Des textes de sens proche obtiennent des vecteurs proches."
    reponse: vrai
    explication: "C'est ce qui permet la recherche sémantique."
    phrase: "Deux textes de sens voisin donnent des vecteurs voisins."
  - affirmation: "On peut comparer des vecteurs issus de deux modèles différents."
    reponse: faux
    explication: "Leurs espaces n'ont rien de commun."
    phrase: "Mélanger deux modèles : leurs vecteurs ne se comparent pas, réindexez tout après un changement."
---

## Définition

**Embed**, c'est **transformer un texte ou une image en vecteur de nombres** qui en résume le sens. Deux textes de sens voisin donnent des vecteurs voisins.

## Analogie

Placer des livres dans une bibliothèque : les sujets proches finissent sur la même étagère.

## En pratique

```python
from sentence_transformers import SentenceTransformer

def vectoriser(nom_modele, textes):
    model = SentenceTransformer(nom_modele)
    return model.encode(textes, normalize_embeddings=True)  # un vecteur
```

## Pièges courants

- Mélanger deux modèles : leurs vecteurs ne se comparent pas, réindexez tout après un changement.
- Vectoriser un document entier d'un bloc : le sens se dilue et la fin peut être tronquée, découpez-le.

## À retenir

- Texte → vecteur.
- Un seul modèle par index.
