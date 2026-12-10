---
mot: LOCAL
titre: Local
niveau: 1
voir_aussi: [DISTANT, PUSH, PULL, DEPOT]
docs:
  - titre: Pro Git – Dépôts distants
    url: https://git-scm.com/book/fr/v2/Les-bases-de-Git-Travailler-avec-des-dépôts-distants
defis:
  - affirmation: "Un commit local est automatiquement sauvegardé sur le serveur."
    reponse: faux
    explication: "Il reste sur ta machine tant qu'on n'a pas fait `git push`."
    phrase: "Croire que le serveur a le dernier commit : tant que `push` n'a pas eu lieu, non."
  - affirmation: "Un dépôt local est une copie complète : on peut commiter sans réseau."
    reponse: vrai
    explication: "C'est l'avantage de Git distribué."
    phrase: "Sur ta machine."
---

## Définition

**Local** désigne ce qui se trouve **sur ta machine** : ton dépôt, tes branches, tes commits. Il s'oppose au dépôt **distant** hébergé ailleurs. Rien n'est partagé avant `git push`.

## Analogie

Ton carnet de notes personnel, avant de le recopier au tableau de la classe.

## En pratique

```bash
git commit -m "Corrige le titre"   # enregistré en local seulement
git status                          # « ahead of origin/main by 1 commit »
git push                            # partagé avec le dépôt distant
```

## Pièges courants

- Croire que le serveur a le dernier commit : tant que `push` n'a pas eu lieu, non.
- Supprimer le dossier : l'historique disparaît si rien n'a été poussé.

## À retenir

- Sur ta machine.
- `git push` envoie vers le distant.
