---
mot: INCIDENT
titre: Incident
niveau: 3
voir_aussi: [POSTMORTEM, ASTREINTE, TRIAGE]
docs:
  - titre: Atlassian – Incident management
    url: https://www.atlassian.com/incident-management
defis:
  - affirmation: "Un incident se termine quand on a trouvé la cause racine."
    reponse: faux
    explication: "Il se termine quand le service est rétabli."
    phrase: "Il se termine quand le service est rétabli ; la cause se cherche après."
  - affirmation: "Un responsable d'incident coordonne sans réparer lui-même."
    reponse: vrai
    explication: "Il garde la vue d'ensemble."
    phrase: "Un responsable d'incident coordonne sans réparer lui-même."
---

## Définition

Un **incident** est un **événement imprévu** qui dégrade ou coupe le service. On le **détecte**, on rétablit le service le plus vite possible, puis on en **tire des leçons** dans un postmortem.

## Analogie

Un feu dans une cuisine : on l'éteint d'abord, on cherche pourquoi ensuite.

## En pratique

```bash
# ouvrir un canal dédié et noter l'heure de début
echo "$(date -u +%FT%TZ) incident ouvert : paiements en échec" >> incident.log
```

## Pièges courants

- Chercher la cause racine pendant que les clients ne peuvent plus payer.
- Tout le monde répare en même temps, sans coordination.

## À retenir

- Il se termine quand le service est rétabli ; la cause se cherche après.
- Un responsable d'incident coordonne sans réparer lui-même.
