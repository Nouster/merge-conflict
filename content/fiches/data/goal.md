---
mot: GOAL
titre: "Objectif (goal)"
niveau: 1
voir_aussi: [TASK, METRIC, BASELINE]
docs:
  - titre: "Wikipedia – Goodhart's law"
    url: https://en.wikipedia.org/wiki/Goodhart's_law
defis:
  - affirmation: "Un bon score garantit que le but réel est atteint."
    reponse: faux
    explication: "La mesure peut être exploitée."
    phrase: "Oublier de vérifier le comportement : observer ce que fait l'agent, pas seulement son score."
  - affirmation: "Un agent optimise la récompense définie, même si elle trahit l'intention."
    reponse: vrai
    explication: "Il ne devine pas l'intention."
    phrase: "Une mauvaise traduction se paie."
---

## Définition

Le **goal** est **le résultat que l'on veut atteindre**. Le modèle, lui, ne suit que la note ou la récompense qu'on lui donne, pas l'intention.

## Analogie

Demander à un enfant de ranger sa chambre : tout sous le lit remplit la consigne, pas le but.

## En pratique

```python
def recompense(position, sortie):
    return 1 if position == sortie else 0   # le but, traduit en nombre

print(recompense((2, 3), (2, 3)))           # 1
```

## Pièges courants

- Oublier de vérifier le comportement : observer ce que fait l'agent, pas seulement son score.
- Récompenser un indicateur voisin du vrai but : le système exploite la faille.

## À retenir

- Le but se traduit en nombre.
- Une mauvaise traduction se paie.
