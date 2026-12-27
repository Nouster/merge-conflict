---
mot: "DELETE"
titre: "Supprimer"
niveau: 2
voir_aussi: [REVOKE, DELETED]
docs:
  - titre: "Documentation Git – Supprimer"
    url: https://git-scm.com/docs/git-push
defis:
  - affirmation: "Supprimer la branche distante supprime aussi la locale."
    reponse: faux
    explication: "Il faut le faire des deux côtés."
    phrase: "Supprimer une branche non fusionnée avec `-D` sans regarder."
  - affirmation: "`-d` refuse une branche non fusionnée."
    reponse: vrai
    explication: "La suppression vise une référence."
    phrase: "La suppression vise une référence."
---

## Définition

**Delete** **supprime** une référence, par exemple une branche distante.

## Analogie

Retirer une plaque sur une porte.

## En pratique

```bash
git push origin --delete ancienne
git branch -d ancienne
```

## Pièges courants

- Supprimer une branche non fusionnée avec `-D` sans regarder.
- Croire que la branche locale disparaît avec la distante.

## À retenir

- La suppression vise une référence.
- Local et distant sont séparés.
