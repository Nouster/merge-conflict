---
mot: PIE
titre: "Camembert (pie chart)"
niveau: 2
voir_aussi: [BAR, RADAR]
docs:
  - titre: "Matplotlib – pyplot.pie"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.pie.html
defis:
  - affirmation: "L'œil compare les longueurs plus facilement que les angles."
    reponse: vrai
    explication: "D'où la préférence fréquente pour les barres."
    phrase: "L'œil compare moins bien des angles voisins que des longueurs."
  - affirmation: "Un camembert convient à des valeurs qui ne forment pas un tout."
    reponse: faux
    explication: "Il montre uniquement des parts d'un total."
    phrase: "il n'a de sens que pour des parts d'un même total"
---

## Définition

Un pie chart découpe un disque en secteurs dont **l'angle représente la part de chaque catégorie dans un tout**. Contrairement à un diagramme en barres, il n'a de sens que pour des parts d'un même total.

## Analogie

Une tarte partagée entre amis : la largeur de la part dit qui en a le plus. Entre deux parts presque égales, on hésite.

## En pratique

```python
import matplotlib.pyplot as plt

parts = [60, 30, 10]
noms = ["web", "mobile", "autre"]
plt.pie(parts, labels=noms, autopct="%1.0f%%")  # angle = part du total
plt.show()
```

## Pièges courants

- Afficher douze catégories : regrouper les petites ou passer à des barres.
- Mettre des moyennes en secteurs : des moyennes ne forment pas un total, tracez des barres.

## À retenir

- Des parts d'un même total, peu nombreuses.
- L'œil compare moins bien des angles voisins que des longueurs.
