---
mot: "CHECK"
titre: "Option --check"
niveau: 3
voir_aussi: [APPLY, EOL]
docs:
  - titre: "Documentation Git – Option --check"
    url: https://git-scm.com/docs/git-diff
defis:
  - affirmation: "`git diff --check` supprime les espaces en trop."
    reponse: faux
    explication: "Il les signale."
    phrase: "Valider sans regarder les marqueurs restants."
  - affirmation: "La CI peut le lancer."
    reponse: vrai
    explication: "Il signale sans modifier."
    phrase: "Il signale sans modifier."
---

## Définition

**`--check`** **vérifie sans appliquer** et signale les problèmes.

## Analogie

La relecture avant envoi.

## En pratique

```bash
git diff --check
git apply --check fix.patch
```

## Pièges courants

- Valider sans regarder les marqueurs restants.
- Croire qu'il corrige les erreurs.

## À retenir

- Il signale sans modifier.
- Son code de sortie sert aux scripts.
