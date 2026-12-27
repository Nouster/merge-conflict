---
mot: SYNTAX
titre: "Syntaxe"
niveau: 1
voir_aussi: [SETUP, ACTION, DOWNLOAD]
docs:
  - titre: "Manuel GNU – Syntaxe"
    url: https://www.gnu.org/software/bash/manual/
defis:
  - affirmation: "`bash -n` vérifie un script sans l'exécuter."
    reponse: vrai
    explication: "Une erreur empêche même de démarrer."
    phrase: "Règles d'écriture."
  - affirmation: "Une syntaxe correcte garantit un résultat correct."
    reponse: faux
    explication: "Modifier un workflow sans le valider casse la CI de tous."
    phrase: "Une syntaxe juste ne garantit pas un résultat juste."
---

## Définition

La **syntaxe** est l'ensemble des règles d'écriture. Une erreur empêche même de démarrer.

## Analogie

La grammaire d'une phrase.

## En pratique

```bash
bash -n deploy.sh   # vérifie sans exécuter
```

## Pièges courants

- Une syntaxe juste ne garantit pas un résultat juste.
- Modifier un workflow sans le valider casse la CI de tous.

## À retenir

- Règles d'écriture.
- Vérifiable sans exécuter.
