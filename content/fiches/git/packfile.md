---
mot: "PACKFILE"
titre: "Packfile"
niveau: 3
voir_aussi: [LOOSE, GC]
docs:
  - titre: "Documentation Git – Packfile"
    url: https://git-scm.com/docs/pack-format
defis:
  - affirmation: "Un packfile contient un seul objet."
    reponse: faux
    explication: "Il en regroupe beaucoup."
    phrase: "Supprimer un `.idx` sans le reconstruire."
  - affirmation: "`index-pack` reconstruit l'index."
    reponse: vrai
    explication: "L'index permet la recherche."
    phrase: "L'index permet la recherche."
---

## Définition

Un **packfile** **regroupe des objets** compressés, avec un index.

## Analogie

La malle et son inventaire.

## En pratique

```bash
git count-objects -vH
git verify-pack -v .git/objects/pack/*.idx
```

## Pièges courants

- Supprimer un `.idx` sans le reconstruire.
- Accumuler une foule de petits paquets.

## À retenir

- L'index permet la recherche.
- Les deltas y sont stockés.
