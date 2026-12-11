---
mot: LEAN
titre: Lean
niveau: 1
voir_aussi: [CALMS, CULTURE, MESURE]
docs:
  - titre: Lean Enterprise Institute – What is Lean?
    url: https://www.lean.org/explore-lean/what-is-lean/
defis:
  - affirmation: "Le Lean consiste à travailler plus vite en faisant des heures en plus."
    reponse: faux
    explication: "Il réduit le gaspillage et l'attente."
    phrase: "Le Lean réduit le gaspillage et l'attente."
  - affirmation: "Livrer par petits lots est une idée du Lean."
    reponse: vrai
    explication: "Moins de stock, moins de risque."
    phrase: "Livrer par petits lots est une idée du Lean."
---

## Définition

Le **Lean** vient du système de production de **Toyota** : chasser le **gaspillage** (attentes, stocks, travail inutile) et faire circuler le travail par **petits lots**.

## Analogie

Une boulangerie qui cuit au fil de la journée plutôt que tout le matin : moins de pain jeté.

## En pratique

```bash
# petits lots : une petite PR par jour plutôt qu'une énorme par mois
git log --since="1 week" --oneline | wc -l
```

## Pièges courants

- Garder des branches ouvertes des semaines : c'est du stock.
- Confondre Lean et réduction des effectifs.

## À retenir

- Le Lean réduit le gaspillage et l'attente.
- Livrer par petits lots est une idée du Lean.
