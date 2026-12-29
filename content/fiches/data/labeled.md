---
mot: LABELED
titre: "Données étiquetées"
niveau: 1
voir_aussi: [EXAMPLE, UNSUPERVISED]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "Sans réponses connues, on parle d'apprentissage non supervisé."
    reponse: vrai
    explication: "Le modèle cherche alors une structure seul."
    phrase: "Sans étiquettes, on parle de non supervisé."
  - affirmation: "Les étiquettes d'un jeu annoté sont forcément exactes."
    reponse: faux
    explication: "L'annotation humaine comporte des erreurs."
    phrase: "Croire les étiquettes toujours justes : des humains se trompent, il faut en contrôler un échantillon."
---

## Définition

Des données étiquetées sont **des exemples accompagnés de la réponse attendue**. L'apprentissage supervisé s'en sert pour relier les entrées à cette réponse.

## Analogie

Des fiches de révision avec la solution au dos : on peut vérifier chaque essai.

## En pratique

```python
X = [[120, 1], [300, 3]]     # surface, pièces
y = [150_000, 320_000]       # l'étiquette : le prix connu
for features, label in zip(X, y):
    print(features, "->", label)
```

## Pièges courants

- Croire les étiquettes toujours justes : des humains se trompent, il faut en contrôler un échantillon.
- Glisser l'étiquette parmi les variables d'entrée : le score serait parfait et le modèle inutile.

## À retenir

- Étiquette = réponse connue.
- Sans étiquettes, on parle de non supervisé.
