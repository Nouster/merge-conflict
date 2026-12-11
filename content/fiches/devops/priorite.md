---
mot: PRIORITE
titre: Priorité d'incident
niveau: 3
voir_aussi: [TRIAGE, ESCALADE, INCIDENT]
docs:
  - titre: Atlassian – Incident severity levels
    url: https://www.atlassian.com/incident-management/kpis/severity-levels
defis:
  - affirmation: "La priorité dépend de la difficulté technique du problème."
    reponse: faux
    explication: "Elle dépend de l'impact client."
    phrase: "La priorité dépend de l'impact client."
  - affirmation: "Un P1 justifie de réveiller quelqu'un la nuit."
    reponse: vrai
    explication: "Un P3 attend le jour ouvré."
    phrase: "Un P1 justifie de réveiller quelqu'un la nuit."
---

## Définition

La **priorité** (P1, P2, P3…) dit **quoi traiter d'abord** et à quelle vitesse. On la fixe selon l'**impact pour les clients** : combien sont touchés, et à quel point.

## Analogie

Le code couleur aux urgences : rouge passe avant vert, quel que soit l'ordre d'arrivée.

## En pratique

```json
{ "P1": "réveil immédiat", "P2": "dans l'heure, heures ouvrées", "P3": "prochain sprint" }
```

## Pièges courants

- Fixer la priorité selon qui se plaint le plus fort.
- Ne jamais revoir une priorité quand l'impact change.

## À retenir

- La priorité dépend de l'impact client.
- Un P1 justifie de réveiller quelqu'un la nuit.
