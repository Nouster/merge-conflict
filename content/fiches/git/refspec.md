---
mot: REFSPEC
titre: Refspec
niveau: 2
voir_aussi: [FETCH, REMOTE, TRACKING, REFS]
docs:
  - titre: Pro Git – La refspec
    url: https://git-scm.com/book/fr/v2/Git-Interne-La-refspec
defis:
  - affirmation: "Une refspec est un nom de branche."
    reponse: faux
    explication: "C'est une règle `source:destination` qui dit quoi échanger et où le ranger."
    phrase: "Oublier le `+` : le fetch refuse les mises à jour qui ne sont pas des avances rapides."
  - affirmation: "La refspec par défaut de `origin` copie toutes les branches distantes vers `origin/*`."
    reponse: vrai
    explication: "C'est ce que fait `fetch` sans rien préciser."
    phrase: "`fetch` et `push` l'utilisent."
---

## Définition

Une **refspec** est une règle de la forme **`source:destination`** qui précise **quelles références échanger** avec un dépôt distant et **où les ranger**. `fetch` et `push` s'en servent.

## Analogie

Un bon de livraison : de quel rayon on prend la marchandise et dans quelle case on la range.

## En pratique

```bash
git config --get-all remote.origin.fetch
# +refs/heads/*:refs/remotes/origin/*
git fetch origin main:refs/remotes/origin/main
git push origin idee:refs/heads/essai    # envoie idee sous le nom essai
```

## Pièges courants

- Oublier le `+` : le fetch refuse les mises à jour qui ne sont pas des avances rapides.
- Se tromper de côté du `:` : on pousse ce qu'on voulait récupérer.

## À retenir

- `source:destination`.
- `fetch` et `push` l'utilisent.
