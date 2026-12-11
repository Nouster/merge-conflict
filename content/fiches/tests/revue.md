---
mot: REVUE
titre: Revue de code
niveau: 3
voir_aussi: [FORMATAGE, SONAR, GATE]
docs:
  - titre: Google – Code Review Developer Guide
    url: https://google.github.io/eng-practices/review/
defis:
  - affirmation: "Une revue de code sert surtout à corriger les espaces et l'indentation."
    reponse: faux
    explication: "Les outils s'en chargent ; elle vise le fond."
    phrase: "La revue de code vise le fond ; les outils gèrent la forme."
  - affirmation: "Une petite pull request se relit mieux qu'une grosse."
    reponse: vrai
    explication: "Le relecteur reste attentif."
    phrase: "Une petite pull request se relit mieux qu'une grosse."
---

## Définition

La **revue de code** est la **relecture** d'une modification par un collègue avant sa fusion. Elle porte sur le **fond** (conception, lisibilité, cas oubliés), les outils automatiques s'occupant de la forme. Elle partage aussi la connaissance dans l'équipe.

## Analogie

La relecture d'un article par un collègue avant publication : il voit ce que l'auteur ne voit plus.

## En pratique

```bash
# Préparer une petite PR, facile à relire
git diff --stat main...ma-branche
# 3 files changed, 42 insertions(+), 8 deletions(-)
```

## Pièges courants

- Passer la revue à commenter la forme que les outils vérifient déjà.
- Envoyer une PR de 2 000 lignes : personne ne la relit vraiment.

## À retenir

- La revue de code vise le fond ; les outils gèrent la forme.
- Une petite pull request se relit mieux qu'une grosse.
