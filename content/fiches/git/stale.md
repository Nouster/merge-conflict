---
mot: "STALE"
titre: "Inactif ou périmé"
niveau: 2
voir_aussi: [DISMISS, LEASE]
docs:
  - titre: "Documentation Git – Inactif ou périmé"
    url: https://git-scm.com/docs/git-remote
defis:
  - affirmation: "`git remote prune` supprime tes branches locales."
    reponse: faux
    explication: "Il retire les références distantes disparues."
    phrase: "Fermer automatiquement sans laisser le temps de réagir."
  - affirmation: "Un push peut rendre une approbation caduque."
    reponse: vrai
    explication: "Une chose inactive se nettoie."
    phrase: "Une chose inactive se nettoie."
---

## Définition

**Stale** désigne ce qui est **resté sans mise à jour** : branche, ticket ou approbation.

## Analogie

Le pain de la veille.

## En pratique

```bash
git remote prune origin
git branch -vv
```

## Pièges courants

- Fermer automatiquement sans laisser le temps de réagir.
- Garder des dizaines de branches mortes.

## À retenir

- Une chose inactive se nettoie.
- Une approbation peut devenir caduque.
