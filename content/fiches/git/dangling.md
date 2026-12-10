---
mot: DANGLING
titre: Objet orphelin
niveau: 3
voir_aussi: [REFLOG, FSCK, BRANCHE, HEAD]
docs:
  - titre: Documentation Git – git fsck
    url: https://git-scm.com/docs/git-fsck
defis:
  - affirmation: "Un commit « dangling » est supprimé immédiatement."
    reponse: faux
    explication: "Il reste dans la base jusqu'au prochain nettoyage, souvent des semaines après."
    phrase: "Attendre trop longtemps : `gc` finit par les supprimer."
  - affirmation: "`git fsck --lost-found` retrouve les objets orphelins."
    reponse: vrai
    explication: "Il les liste pour qu'on puisse les récupérer."
    phrase: "`gc` les efface un jour."
---

## Définition

Un objet **dangling** (orphelin) est un objet **que plus aucune branche, aucun tag ni `reflog` n'atteint**. Il reste en base un temps, jusqu'à ce que `git gc` le supprime, ce qui permet encore de le **récupérer**.

## Analogie

Un document tombé de la corbeille : il est toujours sur le disque, jusqu'à ce qu'on vide tout.

## En pratique

```bash
git fsck --lost-found                 # liste les commits orphelins
git show 9fa3c21                      # regarde le contenu
git branch rescue 9fa3c21             # le rattache à une branche pour le sauver
```

## Pièges courants

- Attendre trop longtemps : `gc` finit par les supprimer.
- Croire que `reflog` est la seule piste : `fsck` en trouve d'autres.

## À retenir

- Rattacher à une branche pour le sauver.
- `gc` les efface un jour.
