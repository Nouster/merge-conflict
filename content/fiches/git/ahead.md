---
mot: "AHEAD"
titre: "ahead"
niveau: 1
voir_aussi: ["PUSH", "FETCH"]
docs:
  - titre: "Documentation Git – ahead"
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "« ahead » veut dire que le serveur a avancé."
    reponse: faux
    explication: "C'est ta branche qui a avancé."
    phrase: "Croire que « ahead » signale un problème."
  - affirmation: "`git status` affiche le nombre de commits d'avance."
    reponse: vrai
    explication: "Ahead : des commits restent à pousser."
    phrase: "Ahead : des commits restent à pousser."
---

## Définition

**Ahead** indique que ta branche a des **commits que le serveur n'a pas encore**.

## Analogie

Tu as écrit des pages que ton collègue n'a pas encore reçues.

## En pratique

```bash
git status -sb
git push
```

## Pièges courants

- Croire que « ahead » signale un problème.
- Forcer un push alors qu'un push simple suffit.

## À retenir

- Ahead : des commits restent à pousser.
- `git push` les envoie.
