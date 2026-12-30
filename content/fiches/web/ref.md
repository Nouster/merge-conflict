---
mot: REF
titre: "Référence Git (ref)"
niveau: 2
voir_aussi: [SPEC]
docs:
  - titre: "Pro Git – Références Git"
    url: https://git-scm.com/book/en/v2/Git-Internals-Git-References
defis:
  - affirmation: "`HEAD` est une référence symbolique vers la branche courante."
    reponse: vrai
    explication: "HEAD pointe vers une branche, qui pointe vers un commit."
    phrase: "`HEAD` est une référence symbolique vers la branche courante."
  - affirmation: "Une branche est une référence figée qui ne se déplace jamais."
    reponse: faux
    explication: "Une branche suit son dernier commit."
    phrase: "Une branche n'est pas figée : son nom suit le dernier commit à chaque nouveau commit."
---

## Définition

Une **référence Git** est un nom lisible qui pointe vers un commit : une branche, un tag ou `HEAD`. Une branche se déplace à chaque nouveau commit ; un tag reste fixe.

## Analogie

Un marque-page : il désigne une page précise du livre, et on peut le déplacer sans toucher au texte.

## En pratique

```text
$ git show-ref
9fceb02 refs/heads/main
5c1e7a4 refs/tags/v1.2.0
```

## Pièges courants

- Une branche n'est pas figée : son nom suit le dernier commit à chaque nouveau commit.
- Un tag est une référence fixe : il ne suit pas les nouveaux commits.

## À retenir

- `refs/heads/` contient les branches, `refs/tags/` les tags.
- `HEAD` est une référence symbolique vers la branche courante.
