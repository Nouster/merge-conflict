---
mot: PRINT
titre: "Affichage"
niveau: 1
voir_aussi: [PRINTLN, CONSOLE, LOG, DEBUG]
docs:
  - titre: "pytest – Capturing output"
    url: https://docs.pytest.org/en/stable/how-to/capture-stdout-stderr.html
defis:
  - affirmation: "L'option `-s` de pytest affiche la sortie en direct."
    reponse: vrai
    explication: "Elle désactive la capture."
    phrase: "Avec pytest, l'option `-s` affiche la sortie en direct."
  - affirmation: "Un `print` peut faire échouer un test si la valeur est fausse."
    reponse: faux
    explication: "Seule une assertion le peut."
    phrase: "Croire qu'un affichage vérifie quelque chose : il ne fait jamais échouer un test."
---

## Définition

Afficher (**print**) écrit une valeur dans la console. C'est un moyen rapide de **voir ce que fait le code**, à retirer ensuite ou à remplacer par un journal.

## Analogie

Coller des post-it sur son trajet pour vérifier par où on passe.

## En pratique

```text
def total(prix):
    print("prix reçus :", prix)  # trace temporaire
    return sum(prix)
```

## Pièges courants

- Laisser des `print` de débogage dans le code livré.
- Croire qu'un affichage vérifie quelque chose : il ne fait jamais échouer un test.

## À retenir

- `print` montre une valeur, il ne la vérifie pas.
- Avec pytest, l'option `-s` affiche la sortie en direct.
