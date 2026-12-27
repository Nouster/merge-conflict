---
mot: "REFACTOR"
titre: "Refactor"
niveau: 3
voir_aussi: ["FIX", "CHANGESET"]
docs:
  - titre: "Conventional Commits – refactor"
    url: https://www.conventionalcommits.org/fr/v1.0.0/
defis:
  - affirmation: "Un `refactor` ajoute une fonctionnalité visible."
    reponse: faux
    explication: "Il réorganise le code sans changer son comportement."
    phrase: "Mélanger un refactor et une correction dans le même commit."
  - affirmation: "Des tests aident à refactorer sans casser."
    reponse: vrai
    explication: "Le comportement reste le même."
    phrase: "Le comportement reste le même."
---

## Définition

Un **refactor** **réorganise le code** sans changer ce qu'il fait.

## Analogie

Ranger un atelier sans changer ce qu'on y fabrique.

## En pratique

```bash
git commit -m "refactor: extraire le calcul du total"
```

## Pièges courants

- Mélanger un refactor et une correction dans le même commit.
- Refactorer sans aucun test.

## À retenir

- Le comportement reste le même.
- Des commits petits se relisent mieux.
