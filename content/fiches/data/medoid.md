---
mot: MEDOID
titre: "Medoid"
niveau: 1
voir_aussi: [KMEDOIDS, CENTROID]
docs:
  - titre: "Wikipedia – Medoid"
    url: https://en.wikipedia.org/wiki/Medoid
defis:
  - affirmation: "Un medoid est toujours un point présent dans les données."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "le medoid est toujours un exemple existant"
  - affirmation: "Le medoid est la moyenne des coordonnées du groupe."
    reponse: faux
    explication: "C'est le centroïde."
    phrase: "Contrairement au centroïde, il appartient aux données."
---

## Définition

Le medoid est le **point réel d'un groupe dont la distance moyenne aux autres est la plus faible**. Contrairement au centroïde, il appartient aux données.

## Analogie

Choisir comme lieu de rendez-vous la maison de l'ami le mieux placé, pas un point au milieu d'un champ.

## En pratique

```python
points = [1, 2, 3, 20]

# le point existant le plus proche de tous
medoid = min(points, key=lambda p: sum(abs(p - q) for q in points))
print(medoid)
```

## Pièges courants

- Le confondre avec la moyenne : le medoid est toujours un exemple existant.
- Le calculer sans réfléchir sur des millions de points : comparer toutes les paires coûte cher.

## À retenir

- Un vrai point, représentant du groupe.
- Moins sensible aux extrêmes que la moyenne.
