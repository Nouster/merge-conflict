---
mot: HASH
titre: Hash
niveau: 1
voir_aussi: [COMMIT, LOG, PARENT, SNAPSHOT]
docs:
  - titre: Pro Git – Les objets Git
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Les-objets-de-Git
defis:
  - affirmation: "Deux commits peuvent avoir le même hash."
    reponse: faux
    explication: "Il dépend du contenu : deux commits différents ont presque certainement des hashs différents."
    phrase: "Copier un hash entier à la main : les premiers caractères suffisent."
  - affirmation: "On peut désigner un commit avec seulement les premiers caractères de son hash."
    reponse: vrai
    explication: "Sept suffisent en général."
    phrase: "Sept caractères suffisent pour la plupart des projets."
---

## Définition

Le **hash** est l'**empreinte** de 40 caractères calculée à partir du contenu d'un commit. Elle l'**identifie** de façon unique et change dès qu'un caractère change.

## Analogie

Un numéro de série : il identifie une pièce, et une pièce modifiée n'a plus le même.

## En pratique

```bash
git log --oneline         # a1b2c3d Ajoute la page d'accueil
git show a1b2c3d          # désigne le commit par son début de hash
```

## Pièges courants

- Copier un hash entier à la main : les premiers caractères suffisent.
- Croire qu'un commit modifié garde son hash : il en reçoit un nouveau.

## À retenir

- Empreinte du contenu, unique.
- Sept caractères suffisent pour la plupart des projets.
