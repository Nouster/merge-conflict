---
mot: "REPORT"
titre: "Signalement"
niveau: 2
voir_aussi: [REPORTER, SECURITY]
docs:
  - titre: "Documentation GitHub – Signalement"
    url: https://docs.github.com/en/communities/maintaining-your-safety-on-github/reporting-abuse-or-spam
defis:
  - affirmation: "Un bon rapport tient en « ça casse »."
    reponse: faux
    explication: "Il faut des détails."
    phrase: "Signaler « ça ne marche pas » sans détail."
  - affirmation: "Une faille se signale en privé."
    reponse: vrai
    explication: "Il dit comment reproduire."
    phrase: "Il dit comment reproduire."
---

## Définition

Un **report** est un **signalement** : bug, abus ou compte rendu.

## Analogie

La déclaration déposée au guichet.

## En pratique

```bash
gh issue create --label bug
```

## Pièges courants

- Signaler « ça ne marche pas » sans détail.
- Publier des données sensibles dans le rapport.

## À retenir

- Il dit comment reproduire.
- Il précise l'attendu et l'obtenu.
