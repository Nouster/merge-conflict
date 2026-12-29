---
mot: EXAMPLE
titre: "Exemple d'entraînement"
niveau: 1
voir_aussi: [LABELED, DATASET, INSTANCE]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "Dans un tableau de données, un exemple correspond à une ligne."
    reponse: vrai
    explication: "Les colonnes décrivent ses caractéristiques."
    phrase: "Un exemple = une ligne."
  - affirmation: "Un exemple désigne une colonne du tableau."
    reponse: faux
    explication: "Une colonne est une caractéristique."
    phrase: "Confondre exemple et caractéristique : l'exemple est la ligne, la caractéristique la colonne."
---

## Définition

Un exemple est **une ligne de données : des caractéristiques, et souvent la réponse attendue**. Le modèle apprend à partir d'un grand nombre d'entre eux.

## Analogie

Un cas clinique étudié par un interne : un seul ne prouve rien, des centaines forment le jugement.

## En pratique

```python
example = {"surface": 45, "pieces": 2, "prix": 180_000}
x = [example["surface"], example["pieces"]]  # les entrées
y = example["prix"]                          # la réponse
print(x, y)
```

## Pièges courants

- Confondre exemple et caractéristique : l'exemple est la ligne, la caractéristique la colonne.
- Garder des doublons à cheval entre train et test : dédoublonner avant de découper.

## À retenir

- Un exemple = une ligne.
- La variété compte autant que la quantité.
