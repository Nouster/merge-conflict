---
mot: "OID"
titre: "Object ID"
niveau: 3
voir_aussi: [ODB, ABBREV]
docs:
  - titre: "Documentation Git – Object ID"
    url: https://git-scm.com/docs/hash-function-transition
defis:
  - affirmation: "Deux contenus différents partagent normalement un OID."
    reponse: faux
    explication: "C'est quasiment impossible."
    phrase: "Supposer qu'un OID fera toujours 40 caractères."
  - affirmation: "Git LFS note aussi un oid."
    reponse: vrai
    explication: "Même contenu, même OID."
    phrase: "Même contenu, même OID."
---

## Définition

Un **OID** est l'**identifiant d'un objet**, calculé à partir de son contenu.

## Analogie

L'empreinte digitale d'un document.

## En pratique

```bash
git rev-parse HEAD
```

## Pièges courants

- Supposer qu'un OID fera toujours 40 caractères.
- Comparer des OID abrégés dans un script.

## À retenir

- Même contenu, même OID.
- Il dépend du format de hachage.
