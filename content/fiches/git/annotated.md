---
mot: "ANNOTATED"
titre: "Tag annoté"
niveau: 3
voir_aussi: [SIGNOFF, NAME]
docs:
  - titre: "Documentation Git – Tag annoté"
    url: https://git-scm.com/docs/git-tag
defis:
  - affirmation: "Un tag annoté est un simple pointeur sans donnée."
    reponse: faux
    explication: "Il a son propre objet."
    phrase: "Publier une version avec un tag léger."
  - affirmation: "Il peut être signé."
    reponse: vrai
    explication: "Il porte des métadonnées."
    phrase: "Il porte des métadonnées."
---

## Définition

Un tag **annoté** est un **objet à part** avec auteur, date et message.

## Analogie

Une plaque gravée plutôt qu'un post-it.

## En pratique

```bash
git tag -a v1.0 -m "1.0"
git describe
```

## Pièges courants

- Publier une version avec un tag léger.
- Déplacer un tag déjà diffusé.

## À retenir

- Il porte des métadonnées.
- `describe` le préfère.
