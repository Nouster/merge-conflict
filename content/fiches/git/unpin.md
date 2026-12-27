---
mot: "UNPIN"
titre: "Désépingler"
niveau: 3
voir_aussi: [PIN, BOARD]
docs:
  - titre: "Documentation GitHub – Désépingler"
    url: https://cli.github.com/manual/gh_issue_unpin
defis:
  - affirmation: "Désépingler ferme le ticket."
    reponse: faux
    explication: "Il reste ouvert."
    phrase: "Confondre désépingler et fermer."
  - affirmation: "Le nombre d'épingles est limité."
    reponse: vrai
    explication: "L'élément reste en place."
    phrase: "L'élément reste en place."
---

## Définition

**Unpin** **retire l'épingle** d'un ticket, d'un dépôt ou d'un commentaire.

## Analogie

Ôter une punaise du tableau.

## En pratique

```bash
gh issue unpin 12
```

## Pièges courants

- Confondre désépingler et fermer.
- Laisser des annonces périmées épinglées.

## À retenir

- L'élément reste en place.
- Il quitte seulement la mise en avant.
