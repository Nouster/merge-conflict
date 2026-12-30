---
mot: STREAM
titre: "Streaming"
niveau: 3
voir_aussi: [SERVE, TEMPERATURE]
docs:
  - titre: "HTTPX – Streaming responses"
    url: https://www.python-httpx.org/quickstart/
  - titre: "Hugging Face – Stream"
    url: https://huggingface.co/docs/datasets/stream
defis:
  - affirmation: "Le streaming livre le résultat par morceaux, au fur et à mesure."
    reponse: vrai
    explication: "Le client n'attend pas la fin."
    phrase: "Le streaming consiste à **traiter ou envoyer les données par morceaux, sans attendre ni charger le tout**."
  - affirmation: "Une réponse diffusée peut être utilisée sans vérifier qu'elle est complète."
    reponse: faux
    explication: "Elle peut être tronquée."
    phrase: "Ignorer une coupure en cours de route : vérifier le signal de fin avant d'utiliser la réponse."
---

## Définition

Le streaming consiste à **traiter ou envoyer les données par morceaux, sans attendre ni charger le tout**. Il sert aux réponses de LLM comme aux jeux de données géants.

## Analogie

Des plats servis dès qu'ils sont prêts, au lieu d'attendre tout le repas.

## En pratique

```python
def generer():
    for mot in ["Le", "modèle", "répond"]:
        yield mot             # un morceau à la fois

for morceau in generer():
    print(morceau, end=" ", flush=True)
```

## Pièges courants

- Ignorer une coupure en cours de route : vérifier le signal de fin avant d'utiliser la réponse.
- Valider la sortie morceau par morceau comme un tout : contrôler aussi le texte complet.

## À retenir

- Premier morceau tôt.
- Même calcul, moins d'attente.
