---
mot: "TAGS"
titre: "Étiquettes de version"
niveau: 2
voir_aussi: [SEMVER, PATHS]
docs:
  - titre: "Documentation Git – Étiquettes de version"
    url: https://git-scm.com/docs/git-push
defis:
  - affirmation: "`git push` envoie toujours tous les tags."
    reponse: faux
    explication: "Il faut le demander."
    phrase: "Envoyer d'un coup des tags d'essai locaux."
  - affirmation: "Un workflow peut se lancer sur un tag."
    reponse: vrai
    explication: "Ils ne partent pas avec un simple push."
    phrase: "Ils ne partent pas avec un simple push."
---

## Définition

Les **tags** marquent des versions ; `--tags` les envoie et un filtre `tags` peut déclencher la CI.

## Analogie

Les dates gravées sur les médailles.

## En pratique

```bash
git push origin --tags
git tag --list
```

## Pièges courants

- Envoyer d'un coup des tags d'essai locaux.
- Déplacer un tag déjà publié.

## À retenir

- Ils ne partent pas avec un simple push.
- `--tags` les envoie.
