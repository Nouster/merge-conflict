---
mot: ANNOTATE
titre: "annotate"
niveau: 2
voir_aussi: [PYPLOT, BIPLOT]
docs:
  - titre: "Matplotlib – pyplot.annotate"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.annotate.html
defis:
  - affirmation: "Dans annotate, xy désigne le point visé."
    reponse: vrai
    explication: "xytext place le texte."
    phrase: "`xy` est le point visé, `xytext` la position du texte"
  - affirmation: "annotate dessine toujours une flèche, même sans option."
    reponse: faux
    explication: "Il faut la demander."
    phrase: "Attendre une flèche par défaut : fournir `arrowprops` pour qu'elle apparaisse."
---

## Définition

`annotate` **place un texte et le relie, si on veut par une flèche, à un point précis des données**. `text` se contente d'écrire à un endroit, sans point visé distinct.

## Analogie

Un post-it collé dans la marge avec un trait vers le passage commenté.

## En pratique

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3], [4, 9, 5])
ax.annotate("pic", xy=(2, 9), xytext=(2.4, 8),
            arrowprops={"arrowstyle": "->"})  # xy = point visé
plt.show()
```

## Pièges courants

- Confondre `xy` et `xytext` : `xy` est le point visé, `xytext` la position du texte.
- Attendre une flèche par défaut : fournir `arrowprops` pour qu'elle apparaisse.

## À retenir

- Texte relié à un point.
- `arrowprops` dessine la flèche.
