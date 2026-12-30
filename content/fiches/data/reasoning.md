---
mot: REASONING
titre: Reasoning (raisonnement du modèle)
niveau: 3
voir_aussi: [REACT, LLM, TOKEN]
docs:
  - titre: OpenAI – Reasoning models
    url: https://developers.openai.com/api/docs/guides/reasoning
defis:
  - affirmation: "Les jetons de raisonnement comptent dans le coût de sortie."
    reponse: vrai
    explication: "Même s'ils sont cachés."
    phrase: "Les jetons de réflexion coûtent, même invisibles."
  - affirmation: "Un effort de raisonnement maximal est toujours le meilleur choix."
    reponse: faux
    explication: "Il coûte du temps et de l'argent."
    phrase: "Mettre l'effort au maximum partout : latence et facture s'envolent, le régler selon la tâche."
---

## Définition

Le raisonnement est **la réflexion intermédiaire qu'un modèle produit avant de répondre**. Certaines API permettent d'en régler l'effort, au prix de jetons et de latence.

## Analogie

Le brouillon d'un examen : il aide, mais il prend du temps.

## En pratique

```python
usage = {"output_tokens": 1000,
         "output_tokens_details": {"reasoning_tokens": 812}}

pense = usage["output_tokens_details"]["reasoning_tokens"]
visible = usage["output_tokens"] - pense
print(pense, visible)     # 812 188
```

## Pièges courants

- Mettre l'effort au maximum partout : latence et facture s'envolent, le régler selon la tâche.
- Fixer une limite de sortie trop basse : la réflexion la consomme et la réponse est tronquée, prévoir de la marge.

## À retenir

- Les jetons de réflexion coûtent, même invisibles.
- Surveiller ces jetons en production.
