---
mot: GERRIT
titre: Gerrit
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Gerrit
  url: https://gerrit-review.googlesource.com/Documentation/
defis:
- affirmation: Dans Gerrit, on corrige un changement en amendant son commit.
  reponse: vrai
  explication: On pousse vers refs/for pour la revue.
  phrase: On pousse vers refs/for pour la revue
- affirmation: Dans Gerrit, chaque correction s'ajoute dans un nouveau commit au-dessus.
  reponse: faux
  explication: On amende le même pour garder le changement.
  phrase: 'Ajouter un commit pour corriger : on amende le même pour garder le changement.'
---

## Définition

Gerrit est un **serveur de revue de code construit sur Git**. Chaque commit est un changement à noter avant son entrée dans la branche.

## Analogie

Un sas où chaque colis est inspecté un par un avant d'entrer en stock.

## En pratique

```bash
# envoyer en revue, pas dans la branche
git push origin HEAD:refs/for/main
# après correction, même Change-Id
git commit --amend --no-edit
git push origin HEAD:refs/for/main
```

## Pièges courants

- Ajouter un commit pour corriger : on amende le même pour garder le changement.
- Retirer la ligne Change-Id : Gerrit ne peut plus relier la nouvelle version à l'ancienne.

## À retenir

- On pousse vers refs/for pour la revue
- Le Change-Id identifie le changement
