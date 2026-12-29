---
mot: LLM
titre: "LLM (grand modèle de langage)"
niveau: 3
voir_aussi: [ATTENTION, RAG, TOKEN]
docs:
  - titre: "Google – Introduction to Large Language Models"
    url: https://developers.google.com/machine-learning/resources/intro-llms
defis:
  - affirmation: "Un LLM génère son texte token après token."
    reponse: vrai
    explication: "Chaque choix dépend de ce qui précède."
    phrase: "Un LLM est **un réseau entraîné sur d'immenses corpus à prédire le prochain token**, qui génère du texte en répétant cette prédiction."
  - affirmation: "Une réponse fluide d'un LLM est forcément exacte."
    reponse: faux
    explication: "La fluidité ne prouve rien."
    phrase: "Prendre l'aisance pour de l'exactitude : un LLM peut inventer avec assurance, vérifiez les faits contre une source."
---

## Définition

Un LLM est **un réseau entraîné sur d'immenses corpus à prédire le prochain token**, qui génère du texte en répétant cette prédiction. Instructions, résumés ou code en découlent, sans base de faits consultée par défaut.

## Analogie

L'autocomplétion du téléphone, poussée à une échelle démesurée. L'image s'arrête là : il suit des consignes et de longs contextes.

## En pratique

```python
import numpy as np

vocabulaire = ["chat", "chien", "code"]
logits = np.array([2.0, 1.0, 0.1])  # scores du prochain token

probas = np.exp(logits) / np.exp(logits).sum()
rng = np.random.default_rng(0)
print(rng.choice(vocabulaire, p=probas))  # tirage, pas vérité
```

## Pièges courants

- Prendre l'aisance pour de l'exactitude : un LLM peut inventer avec assurance, vérifiez les faits contre une source.
- Exécuter sa sortie telle quelle : traitez-la comme une entrée non fiable, validez-la avant d'agir.

## À retenir

- Il prédit des tokens.
- Plausible n'est pas vrai.
