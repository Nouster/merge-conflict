---
mot: FORMATAGE
titre: Formatage automatique
niveau: 3
voir_aussi: [SPOTLESS, STYLE, REVUE]
docs:
  - titre: google-java-format
    url: https://github.com/google/google-java-format
defis:
  - affirmation: "Le formatage se discute en revue de code."
    reponse: faux
    explication: "Un outil l'applique, la revue parle du fond."
    phrase: "Un outil applique le formatage, la revue parle du fond."
  - affirmation: "Un formatage automatique rend les diffs plus courts."
    reponse: vrai
    explication: "Plus de changements d'espaces mélangés au vrai code."
    phrase: "Un formatage automatique rend les diffs plus courts."
---

## Définition

Le **formatage** (indentation, espaces, retours à la ligne) se confie à un **outil** qui l'applique tout seul. Toute l'équipe a le même format, les revues parlent du **fond**, et les diffs ne mélangent plus espaces et vrai changement.

## Analogie

La mise en page automatique d'un traitement de texte : on écrit, il aligne.

## En pratique

```bash
# Reformater tout le code Java avec google-java-format
java -jar google-java-format.jar --replace $(git ls-files '*.java')
```

## Pièges courants

- Débattre des espaces en revue de code au lieu de laisser un outil trancher.
- Reformater tout le projet dans la même PR qu'un vrai changement : le diff devient illisible.

## À retenir

- Un outil applique le formatage, la revue parle du fond.
- Un formatage automatique rend les diffs plus courts.
