---
mot: "HARD"
titre: "reset --hard"
niveau: 3
voir_aussi: [SOFT, MIXED]
docs:
  - titre: "Documentation Git – reset --hard"
    url: https://git-scm.com/docs/git-reset
defis:
  - affirmation: "`reset --hard` conserve les modifications locales."
    reponse: faux
    explication: "Il les écrase."
    phrase: "L'utiliser avec du travail non enregistré."
  - affirmation: "Remiser d'abord protège le travail."
    reponse: vrai
    explication: "Le travail non validé est perdu."
    phrase: "Le travail non validé est perdu."
---

## Définition

**`--hard`** déplace la branche et **écrase l'index et les fichiers**.

## Analogie

Repartir d'une photo en jetant le brouillon.

## En pratique

```bash
git stash
git reset --hard origin/main
```

## Pièges courants

- L'utiliser avec du travail non enregistré.
- Croire qu'il supprime les fichiers non suivis.

## À retenir

- Le travail non validé est perdu.
- Les commits restent dans le reflog.
