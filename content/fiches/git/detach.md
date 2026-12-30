---
mot: "DETACH"
titre: "Détacher HEAD"
niveau: 2
voir_aussi: [SKIP, ANCESTOR]
docs:
  - titre: "Documentation Git – Détacher HEAD"
    url: https://git-scm.com/docs/git-switch
defis:
  - affirmation: "En HEAD détaché, les nouveaux commits font avancer `main`."
    reponse: faux
    explication: "Aucune branche n'avance."
    phrase: "Faire des commits détachés puis partir sans créer de branche."
  - affirmation: "`git switch -` revient en arrière."
    reponse: vrai
    explication: "HEAD ne suit alors aucune branche."
    phrase: "HEAD ne suit alors aucune branche."
---

## Définition

**`--detach`** place **HEAD directement sur un commit**, hors de toute branche.

## Analogie

Visiter un étage sans y louer de bureau.

## En pratique

```bash
git switch --detach v1.0
git switch -
```

## Pièges courants

- Faire des commits détachés puis partir sans créer de branche.
- Paniquer devant le message « detached HEAD ».

## À retenir

- HEAD ne suit alors aucune branche.
- Créer une branche garde le travail.
