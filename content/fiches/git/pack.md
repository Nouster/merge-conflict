---
mot: "PACK"
titre: "Fichier pack"
niveau: 1
voir_aussi: ["BLOB", "REF"]
docs:
  - titre: "Documentation Git – Fichier pack"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Un pack est un dépôt distant."
    reponse: faux
    explication: "C'est un fichier dans `.git`."
    phrase: "Supprimer des fichiers dans `.git` à la main."
  - affirmation: "`git gc` crée des packs."
    reponse: vrai
    explication: "Les packs économisent la place."
    phrase: "Les packs économisent la place."
---

## Définition

Un **pack** est un **fichier compressé** qui regroupe de nombreux objets Git.

## Analogie

Un carton d'archives bien tassé.

## En pratique

```bash
git count-objects -vH
git gc
```

## Pièges courants

- Supprimer des fichiers dans `.git` à la main.
- Croire que les packs perdent de l'historique.

## À retenir

- Les packs économisent la place.
- Git les gère tout seul.
