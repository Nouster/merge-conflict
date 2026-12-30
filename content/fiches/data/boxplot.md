---
mot: BOXPLOT
titre: "Box plot (boîte à moustaches)"
niveau: 2
voir_aussi: [WHISKER, SCATTERPLOT, BAND]
docs:
  - titre: "pandas – DataFrame.boxplot"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.boxplot.html
defis:
  - affirmation: "La boîte d'un box plot contient la moitié centrale des valeurs."
    reponse: vrai
    explication: "Elle va du premier au troisième quartile."
    phrase: "Un box plot **résume une distribution par ses quartiles** : la boîte va du premier au troisième, un trait marque la médiane, les points éloignés sont dessinés à part."
  - affirmation: "Un box plot montre si la distribution a deux bosses."
    reponse: faux
    explication: "La forme est perdue dans le résumé."
    phrase: "Lire la forme de la distribution dans la boîte : deux bosses y sont invisibles, un violon ou un histogramme les montre."
---

## Définition

Un box plot **résume une distribution par ses quartiles** : la boîte va du premier au troisième, un trait marque la médiane, les points éloignés sont dessinés à part. Il sert à comparer des groupes d'un coup d'œil, au prix de la forme.

## Analogie

Le résumé d'une course : le temps médian, le peloton central et les échappés. Il ne dit pas si le peloton était coupé en deux.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

nord = [12, 13, 14, 15, 16, 40]
sud = [10, 11, 18, 19, 26, 27]
plt.boxplot([nord, sud])   # une boîte par groupe
plt.savefig("boites.png")
```

## Pièges courants

- Lire la forme de la distribution dans la boîte : deux bosses y sont invisibles, un violon ou un histogramme les montre.
- Supprimer les points dessinés à part comme des erreurs : ils sont seulement loin de la boîte, il faut les vérifier.

## À retenir

- Boîte : du quartile 1 au quartile 3.
- Idéal pour comparer des groupes, aveugle à la forme.
