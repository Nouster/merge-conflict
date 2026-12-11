---
mot: CODEBASE
titre: Codebase (facteur I)
niveau: 2
voir_aussi: [VERSION, RELEASE, DOUZE]
docs:
  - titre: The Twelve-Factor App – I. Base de code
    url: https://12factor.net/fr/codebase
defis:
  - affirmation: "Chaque environnement doit avoir son propre dépôt."
    reponse: faux
    explication: "Un seul dépôt, plusieurs déploiements."
    phrase: "Un seul dépôt, plusieurs déploiements."
  - affirmation: "Deux applis qui partagent du code en font une bibliothèque."
    reponse: vrai
    explication: "Elles ne partagent pas un dépôt."
    phrase: "Deux applis qui partagent du code en font une bibliothèque."
---

## Définition

Le premier des douze facteurs : **une seule base de code** suivie dans Git, **déployée plusieurs fois** (dev, recette, prod). Les déploiements diffèrent par leur version et leur configuration, pas par leur code.

## Analogie

Une seule recette de gâteau, cuite dans plusieurs fours.

## En pratique

```bash
git clone git@github.com:acme/boutique.git
./deploy.sh recette "$(git rev-parse --short HEAD)"
```

## Pièges courants

- Copier le dépôt pour chaque client et le laisser diverger.
- Mettre deux applis distinctes dans le même dépôt sans raison.

## À retenir

- Un seul dépôt, plusieurs déploiements.
- Deux applis qui partagent du code en font une bibliothèque.
