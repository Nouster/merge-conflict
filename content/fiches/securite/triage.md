---
mot: TRIAGE
titre: "Triage"
niveau: 3
voir_aussi: [ALERT, PLAYBOOK, IMPACT, CONTAIN]
docs:
  - titre: "NIST SP 800-61 – Incident Response"
    url: https://csrc.nist.gov/pubs/sp/800/61/r3/final
defis:
  - affirmation: "Le triage consiste à corriger la faille."
    reponse: faux
    explication: "Il évalue et classe avant de traiter."
    phrase: "Le triage classe les alertes avant de les traiter."
  - affirmation: "Le triage écarte les faux positifs."
    reponse: vrai
    explication: "On vérifie d'abord que l'alerte est réelle."
    phrase: "Trier, c'est vérifier puis prioriser."
---

## Définition

Le **triage** est le **premier examen d'une alerte ou d'une faille** : est-elle réelle, quelle est sa gravité, qui doit agir ? Il permet de traiter **le plus urgent d'abord**.

## Analogie

L'accueil des urgences : on n'est pas pris dans l'ordre d'arrivée mais selon la gravité.

## En pratique

```yaml
ticket: SEC-142
alerte: connexion admin depuis un pays inhabituel
reel: true            # vérifié auprès de la personne
priorite: P1          # décidée au triage
responsable: astreinte
```

## Pièges courants

- Traiter les alertes dans l'ordre d'arrivée.
- Fermer une alerte sans noter pourquoi.

## À retenir

- Le triage classe les alertes avant de les traiter.
- Trier, c'est vérifier puis prioriser.
- Vérifier, évaluer, prioriser.
