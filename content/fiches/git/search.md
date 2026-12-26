---
mot: "SEARCH"
titre: "Recherche"
niveau: 1
voir_aussi: ["ISSUE", "REPO"]
docs:
  - titre: "Documentation GitHub – Recherche"
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests
defis:
  - affirmation: "La recherche modifie les résultats trouvés."
    reponse: faux
    explication: "Elle ne fait que lire."
    phrase: "Créer un ticket en double sans avoir cherché."
  - affirmation: "`is:open` filtre les tickets ouverts."
    reponse: vrai
    explication: "Chercher avant d'ouvrir un ticket."
    phrase: "Chercher avant d'ouvrir un ticket."
---

## Définition

La **recherche** retrouve **code, tickets et dépôts** grâce à des filtres.

## Analogie

Le catalogue d'une bibliothèque.

## En pratique

```bash
gh search repos grid
gh search issues "is:open bug"
```

## Pièges courants

- Créer un ticket en double sans avoir cherché.
- Chercher sans filtres dans un grand dépôt.

## À retenir

- Chercher avant d'ouvrir un ticket.
- Les filtres précisent la recherche.
