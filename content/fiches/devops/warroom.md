---
mot: WARROOM
titre: War room (salle de crise)
niveau: 3
voir_aussi: [INCIDENT, ESCALADE, ANNONCE]
docs:
  - titre: Atlassian – Incident response roles
    url: https://www.atlassian.com/incident-management/incident-response/roles-responsibilities
defis:
  - affirmation: "Tout le monde doit rejoindre la war room pendant un incident."
    reponse: faux
    explication: "Seulement les rôles utiles."
    phrase: "Seuls les rôles utiles la rejoignent."
  - affirmation: "On y désigne une personne qui parle aux clients."
    reponse: vrai
    explication: "Les autres peuvent réparer."
    phrase: "On y désigne une personne qui parle aux clients."
---

## Définition

Une **war room** (salle de crise) est un **lieu**, souvent un **canal de discussion dédié**, où se réunissent ceux qui gèrent un gros incident. On y répartit les rôles : coordination, réparation, communication.

## Analogie

La salle de crise d'une mairie pendant une inondation.

## En pratique

```bash
# nommer le canal et y noter qui fait quoi
echo "#inc-2026-12-08-paiement · coord: lea · com: karim · tech: tom"
```

## Pièges courants

- Cinquante personnes dans le canal, qui posent toutes la même question.
- Personne ne prévient les clients.

## À retenir

- On y désigne une personne qui parle aux clients.
- Seuls les rôles utiles la rejoignent.
