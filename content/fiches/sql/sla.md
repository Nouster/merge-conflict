---
mot: SLA
titre: SLA
niveau: 3
voir_aussi: [RPO, SNAPSHOT, OUTAGE]
docs:
  - titre: Wikipédia – Accord de niveau de service
    url: https://en.wikipedia.org/wiki/Service-level_agreement
defis:
  - affirmation: "99,9 % de disponibilité autorise environ 43 minutes d'arrêt par mois."
    reponse: vrai
    explication: "0,1 % de 30 jours fait environ 43 minutes."
    phrase: "99,9 % de disponibilité autorise environ 43 minutes d'arrêt par mois."
  - affirmation: "Un SLA définit la perte de données maximale tolérée."
    reponse: faux
    explication: "La perte de données se mesure par le RPO ; le SLA engage la disponibilité."
    phrase: "Un SLA ne parle pas des données perdues : c'est le RPO."
---

## Définition

Un **SLA** (Service Level Agreement) est l'engagement chiffré d'un fournisseur envers son client : disponibilité, délai de réponse, support. La disponibilité se traduit en minutes d'arrêt autorisées.

## Analogie

Un contrat de transport qui promet un retard maximal par mois : on sait d'avance combien de retards sont tolérés.

## En pratique

```text
SLA : 99,9 % de disponibilité
=> 99,9 % de disponibilité autorise environ 43 minutes d'arrêt par mois
```

## Pièges courants

- Un SLA ne parle pas des données perdues : c'est le RPO.
- Chaque décimale compte : 99 % autorise environ 7 heures d'arrêt par mois, 99,9 % environ 43 minutes.

## À retenir

- SLA : l'engagement de disponibilité du fournisseur.
- 99,9 % = environ 43 minutes d'arrêt par mois.
- Le SLA se combine avec le RPO et le RTO.
- 99,9 % de disponibilité autorise environ 43 minutes d'arrêt par mois.
