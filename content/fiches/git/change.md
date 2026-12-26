---
mot: "CHANGE"
titre: "Modification"
niveau: 1
voir_aussi: ["DIFF", "COMMIT"]
docs:
  - titre: "Documentation Git – Modification"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Git ignore les changements non validés."
    reponse: faux
    explication: "Il les montre avec `git status`."
    phrase: "Mélanger plusieurs sujets dans un même lot de modifications."
  - affirmation: "L'onglet « Files changed » les affiche."
    reponse: vrai
    explication: "`git diff` montre les changements."
    phrase: "`git diff` montre les changements."
---

## Définition

Une **modification** (*change*) est ce qui **diffère** entre deux états d'un fichier.

## Analogie

Des ratures et ajouts sur un brouillon.

## En pratique

```bash
git diff
git status
```

## Pièges courants

- Mélanger plusieurs sujets dans un même lot de modifications.
- Valider sans relire ses changements.

## À retenir

- `git diff` montre les changements.
- De petits changements se relisent mieux.
