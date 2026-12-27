---
mot: "FETCHSPEC"
titre: "Refspec de fetch"
niveau: 3
voir_aussi: [REFS, HAVE]
docs:
  - titre: "Documentation Git – Refspec de fetch"
    url: https://git-scm.com/docs/git-fetch
defis:
  - affirmation: "Un refspec de fetch envoie des branches."
    reponse: faux
    explication: "Il les rapporte."
    phrase: "Supprimer le `+` sans comprendre."
  - affirmation: "On peut récupérer les demandes de fusion."
    reponse: vrai
    explication: "Il a une source et une destination."
    phrase: "Il a une source et une destination."
---

## Définition

Le **refspec de fetch** dit **quoi télécharger et où le ranger**.

## Analogie

Un bon de transfert avec départ et arrivée.

## En pratique

```bash
git config --get-all remote.origin.fetch
```

## Pièges courants

- Supprimer le `+` sans comprendre.
- Écraser des branches locales avec un refspec trop large.

## À retenir

- Il a une source et une destination.
- Il s'ajoute à la configuration.
