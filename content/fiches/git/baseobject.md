---
mot: "BASEOBJECT"
titre: "Objet de base"
niveau: 3
voir_aussi: [DELTA, PACKFILE]
docs:
  - titre: "Documentation Git – Objet de base"
    url: https://git-scm.com/docs/pack-format
defis:
  - affirmation: "Un delta se lit sans son objet de base."
    reponse: faux
    explication: "Il en a besoin."
    phrase: "Croire que la base est toujours la version la plus ancienne."
  - affirmation: "`verify-pack` montre les chaînes."
    reponse: vrai
    explication: "Un delta s'applique à une base."
    phrase: "Un delta s'applique à une base."
---

## Définition

L'**objet de base** est celui à partir duquel un **delta** reconstruit un autre objet.

## Analogie

L'original sur lequel on note les retouches.

## En pratique

```bash
git verify-pack -v .git/objects/pack/*.idx
```

## Pièges courants

- Croire que la base est toujours la version la plus ancienne.
- Allonger les chaînes sans limite.

## À retenir

- Un delta s'applique à une base.
- La base est souvent la version récente.
