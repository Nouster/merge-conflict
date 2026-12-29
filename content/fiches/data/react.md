---
mot: REACT
titre: ReAct (raisonner et agir)
niveau: 3
voir_aussi: [AGENT, TOOL, REASONING]
docs:
  - titre: ReAct – article d'origine
    url: https://arxiv.org/abs/2210.03629
defis:
  - affirmation: "ReAct alterne réflexion, action et observation."
    reponse: vrai
    explication: "C'est le cycle de base."
    phrase: "Pensée, action, observation, puis on recommence."
  - affirmation: "Une boucle ReAct s'arrête forcément d'elle-même."
    reponse: faux
    explication: "Elle peut tourner en rond."
    phrase: "Laisser la boucle sans plafond : l'agent tourne en rond et la facture monte, borner les étapes."
---

## Définition

ReAct est un schéma d'agent où le modèle **alterne raisonnement et appel d'outils**, en tenant compte de chaque observation avant de décider de la suite.

## Analogie

Un dépanneur : il réfléchit, essaie, regarde le résultat, puis ajuste.

## En pratique

```python
outils = {"sla": lambda: "99.9 %"}
plan = [("Il me faut le SLA", "sla")]   # simule le modèle

MAX_ETAPES = 5
for pensee, action in plan[:MAX_ETAPES]:
    observation = outils[action]()       # agir, puis observer
    print(pensee, "->", action, "->", observation)
```

## Pièges courants

- Laisser la boucle sans plafond : l'agent tourne en rond et la facture monte, borner les étapes.
- Croire une observation venue du web sans filtre : elle peut contenir des instructions piégées, la traiter comme une donnée.

## À retenir

- Pensée, action, observation, puis on recommence.
- Journaliser chaque étape pour déboguer.
