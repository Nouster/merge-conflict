---
mot: DUPE
titre: "Dupe (doublon)"
niveau: 3
voir_aussi: [DEDUP, DUPLICATE, CORPUS]
docs:
  - titre: "pandas – DataFrame.duplicated"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.duplicated.html
defis:
  - affirmation: "Des doublons dans un index peuvent occuper plusieurs places du top k."
    reponse: vrai
    explication: "Ils évincent d'autres passages."
    phrase: "Un dupe est **une copie, exacte ou presque, d'un élément déjà présent**, qui gaspille de la place et fausse les mesures."
  - affirmation: "Une recherche de doublons exacts repère aussi les reformulations."
    reponse: faux
    explication: "Il faut une mesure de similarité."
    phrase: "Croire les doublons exacts suffisants : une virgule de différence les masque, normalisez puis comparez par similarité."
---

## Définition

Un dupe est **une copie, exacte ou presque, d'un élément déjà présent**, qui gaspille de la place et fausse les mesures. S'il se trouve à la fois dans l'entraînement et le test, le score est gonflé.

## Analogie

Le même tract glissé trois fois dans la boîte : plus de papier, pas plus d'information.

## En pratique

```python
import pandas as pd

textes = pd.Series(["Bonjour", "bonjour ", "Salut"])
print(textes.duplicated().sum())  # 0 : pas à l'identique

propres = textes.str.strip().str.lower()
print(propres.duplicated().sum())  # 1
```

## Pièges courants

- Croire les doublons exacts suffisants : une virgule de différence les masque, normalisez puis comparez par similarité.
- Dédupliquer après le découpage entraînement-test : des copies restent des deux côtés, nettoyez avant.

## À retenir

- Exact ou quasi identique.
- À traiter avant indexation et découpage.
