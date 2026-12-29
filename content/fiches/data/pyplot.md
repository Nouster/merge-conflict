---
mot: PYPLOT
titre: "pyplot"
niveau: 2
voir_aussi: [SEABORN, ANNOTATE]
docs:
  - titre: "Matplotlib – Pyplot tutorial"
    url: https://matplotlib.org/stable/tutorials/pyplot.html
defis:
  - affirmation: "pyplot garde en mémoire la figure sur laquelle il dessine."
    reponse: vrai
    explication: "C'est son interface à état."
    phrase: "elle retient la figure et les axes courants et y ajoute chaque commande"
  - affirmation: "Avec pyplot, chaque commande exige de désigner la figure cible."
    reponse: faux
    explication: "La cible est implicite."
    phrase: "`matplotlib.pyplot` est l'interface **à état** de Matplotlib : **elle retient la figure et les axes courants et y ajoute chaque commande**."
---

## Définition

`matplotlib.pyplot` est l'interface **à état** de Matplotlib : **elle retient la figure et les axes courants et y ajoute chaque commande**. L'interface objet, elle, manipule explicitement `fig` et `ax`.

## Analogie

Un peintre qui travaille toujours sur la dernière toile posée devant lui, sans qu'on la désigne.

## En pratique

```python
import matplotlib.pyplot as plt

plt.figure()
plt.plot([1, 2, 3], [2, 4, 3])  # va sur la figure courante
plt.title("Style à état")

fig, ax = plt.subplots()
ax.plot([1, 2, 3], [3, 1, 2])  # style objet : la cible est nommée
plt.show()
```

## Pièges courants

- Enchaîner des `plt.` avec plusieurs sous-graphiques : appeler les méthodes de chaque `ax` pour viser le bon.
- Oublier `plt.show()` dans un script : l'appeler à la fin pour afficher la fenêtre.

## À retenir

- Figure courante implicite.
- Préférer `ax` dès qu'il y a plusieurs graphiques.
