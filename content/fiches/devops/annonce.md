---
mot: ANNONCE
titre: Annonce de maintenance
niveau: 1
voir_aussi: [CRENEAU, COUPURE, CHECKLIST]
docs:
  - titre: Atlassian – Incident communication
    url: https://www.atlassian.com/incident-management/incident-communication
defis:
  - affirmation: "On annonce une maintenance une fois qu'elle est finie."
    reponse: faux
    explication: "On prévient avant, avec date et durée."
    phrase: "On prévient avant, avec date, durée et impact."
  - affirmation: "Une page de statut centralise ces messages."
    reponse: vrai
    explication: "Les clients savent où regarder."
    phrase: "Une page de statut centralise ces messages."
---

## Définition

Une **annonce** prévient les utilisateurs **avant** une intervention : date, durée, ce qui ne marchera pas. Elle se fait par bandeau sur le site, par e-mail ou sur une page de statut.

## Analogie

L'affiche dans le hall : « coupure d'eau jeudi de 9 h à 11 h ».

## En pratique

```json
{
  "titre": "Maintenance planifiée",
  "debut": "samedi 02:00",
  "duree_minutes": 120,
  "impact": "paiement indisponible"
}
```

## Pièges courants

- Annoncer trop tard : les clients ne peuvent pas s'organiser.
- Oublier de dire que c'est fini.

## À retenir

- On prévient avant, avec date, durée et impact.
- Une page de statut centralise ces messages.
