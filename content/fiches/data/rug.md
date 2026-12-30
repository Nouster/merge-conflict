---
mot: RUG
titre: Rug plot
niveau: 2
voir_aussi: [DENSITY, HIST, SWARM]
docs:
  - titre: seaborn – rugplot
    url: https://seaborn.pydata.org/generated/seaborn.rugplot.html
defis:
  - affirmation: "Des valeurs identiques ne se distinguent pas sur un rug plot."
    reponse: vrai
    explication: "Leurs traits se recouvrent."
    phrase: "Croire qu'un trait vaut toujours une seule valeur : les doublons se superposent, les compter à part."
  - affirmation: "Un rug plot regroupe les valeurs en classes."
    reponse: faux
    explication: "Il montre chaque observation."
    phrase: "Un rug plot marque **chaque observation d'un petit trait posé sur un axe**."
---

## Définition

Un rug plot marque **chaque observation d'un petit trait posé sur un axe**. Il montre les données brutes qu'un histogramme regroupe et qu'une courbe de densité lisse.

## Analogie

Des coches au crayon sur une règle : une par mesure.

## En pratique

```python
import seaborn as sns
import matplotlib.pyplot as plt

temps = [2.1, 2.2, 2.3, 5.8, 6.0]
sns.kdeplot(x=temps)
sns.rugplot(x=temps, height=0.08)  # un trait par valeur
plt.show()
```

## Pièges courants

- L'utiliser seul sur des milliers de points : les traits se fondent, ajouter de la transparence ou un histogramme.
- Croire qu'un trait vaut toujours une seule valeur : les doublons se superposent, les compter à part.

## À retenir

- Un trait par observation.
- Complément d'une courbe de densité.
