---
mot: "ABBREV"
titre: "Abréviation d'empreinte"
niveau: 3
voir_aussi: [OID, REVPARSE]
docs:
  - titre: "Documentation Git – Abréviation d'empreinte"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "Une empreinte abrégée fait toujours 4 caractères."
    reponse: faux
    explication: "Elle s'adapte."
    phrase: "Stocker une empreinte trop courte."
  - affirmation: "`core.abbrev` fixe le minimum."
    reponse: vrai
    explication: "Elle doit rester sans ambiguïté."
    phrase: "Elle doit rester sans ambiguïté."
---

## Définition

**`--abbrev`** règle la **longueur des empreintes courtes**.

## Analogie

Raccourcir un numéro de série sans le confondre.

## En pratique

```bash
git log --abbrev=12 --oneline
```

## Pièges courants

- Stocker une empreinte trop courte.
- Croire qu'elle restera unique à jamais.

## À retenir

- Elle doit rester sans ambiguïté.
- Sa longueur grandit avec le dépôt.
