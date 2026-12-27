---
mot: "RANGE"
titre: "Intervalle de commits"
niveau: 2
voir_aussi: [TILDE, SINCE]
docs:
  - titre: "Documentation Git – Intervalle de commits"
    url: https://git-scm.com/docs/git-range-diff
defis:
  - affirmation: "`main..idee` montre les commits communs."
    reponse: faux
    explication: "Il montre ceux propres à `idee`."
    phrase: "Confondre deux et trois points."
  - affirmation: "`git range-diff` compare deux séries."
    reponse: vrai
    explication: "`A..B` : ce que B a et pas A."
    phrase: "`A..B` : ce que B a et pas A."
---

## Définition

Un **range** désigne un **ensemble de commits** entre deux bornes.

## Analogie

Les pages « de telle à telle ».

## En pratique

```bash
git log main..idee
git log main...idee
```

## Pièges courants

- Confondre deux et trois points.
- Inverser les bornes.

## À retenir

- `A..B` : ce que B a et pas A.
- `A...B` : ce que chacun a en propre.
