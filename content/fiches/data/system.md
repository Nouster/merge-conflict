---
mot: SYSTEM
titre: "Message système"
niveau: 3
voir_aussi: [AGENT, TOOL, RAG, LLM]
docs:
  - titre: "Hugging Face – Chat templates"
    url: https://huggingface.co/docs/transformers/chat_templating
defis:
  - affirmation: "Le message système fixe le cadre de toute la conversation."
    reponse: vrai
    explication: "Il précise rôle, ton et règles avant les messages de l'utilisateur."
    phrase: "Il fixe le rôle, le ton et les règles avant tout échange."
  - affirmation: "Un message système suffit à protéger un secret."
    reponse: faux
    explication: "L'utilisateur peut souvent le faire révéler ou contourner."
    phrase: "Y mettre un secret : le modèle peut le répéter, gardez les secrets côté serveur."
---

## Définition

Le message **system** est **la consigne de cadrage** placée en tête d'une conversation avec un modèle de langage. Il fixe le rôle, le ton et les règles avant tout échange.

## Analogie

Le briefing donné à un intérimaire avant son premier client ; il peut tout de même se laisser embobiner.

## En pratique

```python
messages = [
    {"role": "system", "content": "Tu réponds en SQL."},  # cadre global
    {"role": "user", "content": "Les 10 meilleurs clients ?"},
]
print(messages[0]["content"])
```

## Pièges courants

- Y mettre un secret : le modèle peut le répéter, gardez les secrets côté serveur.
- Modifier la consigne sans test : versionnez-la et rejouez un jeu d'évaluation.

## À retenir

- Cadre posé avant la conversation.
- Pas une frontière de sécurité.
- Se versionne comme du code.
