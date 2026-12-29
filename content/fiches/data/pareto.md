---
mot: PARETO
titre: Pareto
niveau: 2
voir_aussi: [TRADEOFF, BENCHMARK, OPTUNA]
docs:
  - titre: Optuna – plot_pareto_front
    url: https://optuna.readthedocs.io/en/stable/reference/visualization/generated/optuna.visualization.plot_pareto_front.html
defis:
  - affirmation: "La règle des 80/20 n'est qu'un ordre de grandeur."
    reponse: vrai
    explication: "Les proportions varient."
    phrase: "Prendre la règle des 80/20 pour une loi exacte : c'est un ordre de grandeur, mesurer ses propres données."
  - affirmation: "Un front de Pareto désigne toujours un seul gagnant."
    reponse: faux
    explication: "Il regroupe des compromis."
    phrase: "L'ensemble de ces solutions forme le front, sans désigner un vainqueur unique."
---

## Définition

Une solution est Pareto-optimale si **aucune autre ne fait aussi bien partout et mieux quelque part**. L'ensemble de ces solutions forme le front, sans désigner un vainqueur unique.

## Analogie

Choisir un billet : on écarte les vols à la fois plus chers et plus longs, puis on arbitre.

## En pratique

```python
modeles = {"A": (0.90, 50), "B": (0.88, 10), "C": (0.85, 40)}  # (score, ms)

def domine(a, b):
    return a != b and a[0] >= b[0] and a[1] <= b[1]

front = [n for n, m in modeles.items()
         if not any(domine(o, m) for o in modeles.values())]
print(front)  # ['A', 'B'] : C est dominé par B
```

## Pièges courants

- Chercher le meilleur point du front sans préférence : ils sont incomparables, fixer d'abord les priorités.
- Prendre la règle des 80/20 pour une loi exacte : c'est un ordre de grandeur, mesurer ses propres données.

## À retenir

- Front = compromis non dominés.
- 80/20 : peu de causes, beaucoup d'effets.
