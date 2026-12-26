---
mot: "CARD"
titre: "Carte de projet"
niveau: 3
voir_aussi: [BOARD, ASSIGN]
docs:
  - titre: "Documentation GitHub – Carte de projet"
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-items-in-your-project/adding-items-to-your-project
defis:
  - affirmation: "Supprimer une carte ferme le ticket."
    reponse: faux
    explication: "Le ticket reste."
    phrase: "Créer des cartes sans ticket derrière."
  - affirmation: "Un brouillon peut devenir ticket."
    reponse: vrai
    explication: "Elle suit un ticket ou une demande."
    phrase: "Elle suit un ticket ou une demande."
---

## Définition

Une **card** représente un **élément d'un tableau** de projet.

## Analogie

La fiche déplacée d'une colonne à l'autre.

## En pratique

```bash
gh project item-list 1 --owner "@me"
```

## Pièges courants

- Créer des cartes sans ticket derrière.
- Laisser des cartes immobiles.

## À retenir

- Elle suit un ticket ou une demande.
- Elle avance de colonne en colonne.
