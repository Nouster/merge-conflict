---
mot: "CADENCE"
titre: "Rythme de livraison"
niveau: 2
voir_aussi: [TRAIN, ITERATION]
docs:
  - titre: "Documentation GitLab – Rythme de livraison"
    url: https://docs.gitlab.com/user/group/iterations/
defis:
  - affirmation: "Une cadence courte produit de plus grosses versions."
    reponse: faux
    explication: "Elle produit de plus petites."
    phrase: "Tenir le rythme en sacrifiant les tests."
  - affirmation: "Un calendrier fixe est une cadence."
    reponse: vrai
    explication: "Un rythme régulier rend les livraisons prévisibles."
    phrase: "Un rythme régulier rend les livraisons prévisibles."
---

## Définition

La **cadence** est le **rythme régulier** auquel une équipe livre ou planifie.

## Analogie

Le métronome de l'équipe.

## En pratique

```bash
gh release list --limit 10
```

## Pièges courants

- Tenir le rythme en sacrifiant les tests.
- Changer de rythme à chaque version.

## À retenir

- Un rythme régulier rend les livraisons prévisibles.
- De petits lots réduisent le risque.
