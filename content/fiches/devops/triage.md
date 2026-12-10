---
mot: TRIAGE
titre: Triage
niveau: 3
voir_aussi: [PRIORITE, INCIDENT, ESCALADE]
docs:
  - titre: Atlassian – Incident severity levels
    url: https://www.atlassian.com/incident-management/kpis/severity-levels
defis:
  - affirmation: "Le triage traite les problèmes dans l'ordre où ils arrivent."
    reponse: faux
    explication: "On les trie selon l'urgence et l'impact."
    phrase: "On trie selon l'urgence et l'impact."
  - affirmation: "Le triage commence par : qui est touché, depuis quand, à quel point ?"
    reponse: vrai
    explication: "Avant de chercher la cause."
    phrase: "Le triage commence par : qui est touché, depuis quand, à quel point ?"
---

## Définition

Le **triage** consiste à **trier** les problèmes selon leur **urgence** et leur **impact**, pour traiter d'abord le plus grave. Le mot vient de la médecine d'urgence.

## Analogie

Les urgences d'un hôpital : on soigne d'abord le plus grave, pas le premier arrivé.

## En pratique

```yaml
# grille de triage (exemple)
P1: paiement impossible pour tous les clients
P2: une fonction importante dégradée
P3: gêne mineure, contournement possible
```

## Pièges courants

- Traiter en premier ce qui est facile plutôt que ce qui est grave.
- Classer tout en P1 : plus rien n'est prioritaire.

## À retenir

- On trie selon l'urgence et l'impact.
- Le triage commence par : qui est touché, depuis quand, à quel point ?
