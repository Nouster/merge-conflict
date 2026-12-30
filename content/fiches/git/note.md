---
mot: "NOTE"
titre: "Note"
niveau: 2
voir_aussi: [ASSET, SEMVER]
docs:
  - titre: "Documentation Git – Note"
    url: https://git-scm.com/docs/git-notes
defis:
  - affirmation: "Ajouter une note Git change l'empreinte du commit."
    reponse: faux
    explication: "Le commit reste identique."
    phrase: "Compter sur des notes Git qui ne sont pas envoyées par défaut."
  - affirmation: "Une release a ses notes."
    reponse: vrai
    explication: "`git notes` ne change pas le commit."
    phrase: "`git notes` ne change pas le commit."
---

## Définition

Une **note** est un texte joint : message de release, encadré Markdown ou note Git attachée à un commit.

## Analogie

Le mot laissé à côté d'un dossier.

## En pratique

```bash
git notes add -m "testé en recette"
git notes show
```

## Pièges courants

- Compter sur des notes Git qui ne sont pas envoyées par défaut.
- Écrire des notes de version illisibles.

## À retenir

- `git notes` ne change pas le commit.
- Les notes de version décrivent les changements.
