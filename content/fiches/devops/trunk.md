---
mot: TRUNK
titre: Trunk
niveau: 1
voir_aussi: []
docs:
- titre: trunkbaseddevelopment.com
  url: https://trunkbaseddevelopment.com/
defis:
- affirmation: Branches courtes.
  reponse: vrai
  explication: Le trunk est la branche principale sur laquelle tous fusionnent souvent.
  phrase: Branches courtes.
- affirmation: 'Bonne idée : garder une branche des semaines.'
  reponse: faux
  explication: La fusion devient un gros conflit.
  phrase: 'Garder une branche des semaines : la fusion devient un gros conflit.'
---

## Définition

Le **trunk** est la branche principale sur laquelle tous fusionnent souvent. Les branches vivent peu de temps.

## Analogie

Une autoroute rejointe par de courtes bretelles.

## En pratique

```bash
git switch main && git pull # partir du tronc à jour
```

## Pièges courants

- Garder une branche des semaines : la fusion devient un gros conflit.
- Fusionner sans tests automatiques : le tronc casse pour toute l'équipe.

## À retenir

- Branches courtes.
- Fusion fréquente.
