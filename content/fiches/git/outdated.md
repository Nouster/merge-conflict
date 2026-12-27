---
mot: "OUTDATED"
titre: "Commentaire périmé"
niveau: 2
voir_aussi: [SPLIT, FOLLOWUP]
docs:
  - titre: "Documentation GitHub – Commentaire périmé"
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/commenting-on-a-pull-request
defis:
  - affirmation: "Un commentaire périmé est supprimé."
    reponse: faux
    explication: "Il est seulement replié."
    phrase: "Croire la remarque réglée parce qu'elle est repliée."
  - affirmation: "Un nouveau push peut le rendre périmé."
    reponse: vrai
    explication: "La ligne visée a changé."
    phrase: "La ligne visée a changé."
---

## Définition

**Outdated** marque un commentaire dont **la ligne visée a changé**.

## Analogie

Une remarque sur un brouillon déjà réécrit.

## En pratique

```bash
gh pr view 12 --comments
```

## Pièges courants

- Croire la remarque réglée parce qu'elle est repliée.
- La supprimer au lieu d'y répondre.

## À retenir

- La ligne visée a changé.
- La remarque reste consultable.
