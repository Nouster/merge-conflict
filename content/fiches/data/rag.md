---
mot: RAG
titre: "RAG (génération augmentée par recherche)"
niveau: 3
voir_aussi: [RETRIEVE, LLM, EMBEDDING]
docs:
  - titre: "Transformers – RAG"
    url: https://huggingface.co/docs/transformers/model_doc/rag
defis:
  - affirmation: "Avec le RAG, on peut actualiser les connaissances sans réentraîner."
    reponse: vrai
    explication: "Il suffit de changer les documents indexés."
    phrase: "On met à jour les connaissances en changeant les documents, sans réentraîner."
  - affirmation: "Le RAG garantit une réponse sans invention."
    reponse: faux
    explication: "Le modèle peut ignorer ou déformer les passages."
    phrase: "Croire que le RAG supprime les hallucinations : vérifier que la réponse s'appuie sur les passages fournis."
---

## Définition

Le **RAG** **cherche des passages pertinents puis les donne au modèle de langage pour rédiger sa réponse**. On met à jour les connaissances en changeant les documents, sans réentraîner.

## Analogie

Un examen à livre ouvert : on va chercher la page utile avant de répondre.

## En pratique

```python
docs = {"retour": "Retour possible sous 30 jours.",
        "port": "Livraison offerte dès 50 euros."}
question = "Quel délai pour un retour ?"

def chercher(q):                      # recherche simplifiée
    mots = set(q.lower().split())
    return [d for k, d in docs.items() if k in mots]

contexte = " ".join(chercher(question))
prompt = f"Contexte: {contexte}\nQuestion: {question}"
print(prompt)                         # envoyé ensuite au LLM
```

## Pièges courants

- Croire que le RAG supprime les hallucinations : vérifier que la réponse s'appuie sur les passages fournis.
- N'évaluer que la réponse finale : mesurer aussi la recherche, souvent responsable des échecs.

## À retenir

- Chercher, puis générer.
- La qualité dépend des passages trouvés.
- Les sources peuvent être citées.
