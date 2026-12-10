---
mot: REECRITURE
titre: Réécriture d'historique
niveau: 3
voir_aussi: [REBASE, AMEND, FORCEPUSH, REFLOG]
docs:
  - titre: Pro Git – Réécrire l'historique
    url: https://git-scm.com/book/fr/v2/Utilitaires-Git-Réécrire-l-historique
defis:
  - affirmation: "Réécrire l'historique est sans danger tant qu'on utilise `git`."
    reponse: faux
    explication: "Chaque commit réécrit a un nouveau hash : sur une branche partagée, cela crée des conflits pour tout le monde."
    phrase: "Réécrire une branche partagée : les collègues se retrouvent avec des commits en double."
  - affirmation: "On peut réécrire librement ses commits locaux, pas encore poussés."
    reponse: vrai
    explication: "Personne d'autre n'en dépend."
    phrase: "Nouveau hash pour chaque commit touché."
---

## Définition

**Réécrire l'historique** consiste à **modifier des commits déjà faits** : leur message, leur contenu, leur ordre, leur auteur. Chaque commit modifié reçoit un **nouveau hash**, ainsi que tous ses descendants.

## Analogie

Réimprimer un livre déjà vendu : ceux qui ont l'ancienne édition ne peuvent plus suivre les mêmes numéros de page.

## En pratique

```bash
git commit --amend -m "Message corrigé"        # réécrit le dernier commit
git rebase -i HEAD~3                           # réécrit les trois derniers
git push --force-with-lease                    # nécessaire si déjà poussé
```

## Pièges courants

- Réécrire une branche partagée : les collègues se retrouvent avec des commits en double.
- Oublier que `reflog` garde l'ancienne version : utile pour revenir en arrière.

## À retenir

- Seulement sur ce qui n'est pas partagé.
- Nouveau hash pour chaque commit touché.
