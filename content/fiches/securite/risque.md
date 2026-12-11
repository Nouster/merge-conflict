---
mot: RISQUE
titre: Risque
niveau: 3
voir_aussi: [IMPACT, RESIDUEL, ACTIF]
docs:
  - titre: ANSSI – Méthode EBIOS Risk Manager
    url: https://cyber.gouv.fr/la-methode-ebios-risk-manager
defis:
  - affirmation: "Un risque se traite toujours en le supprimant."
    reponse: faux
    explication: "On peut aussi le réduire, transférer ou accepter."
    phrase: "On peut le réduire, le transférer, l'éviter ou l'accepter."
  - affirmation: "Un risque combine une vraisemblance et un impact."
    reponse: vrai
    explication: "Les deux axes."
    phrase: "Un risque combine vraisemblance et impact."
---

## Définition

Un **risque** combine la **vraisemblance** d'une menace et son **impact**. On le classe pour décider quoi traiter en premier. On peut le **réduire** (une parade), le **transférer** (une assurance), l'**éviter** (renoncer à la fonction) ou l'**accepter** en l'écrivant.

## Analogie

La météo : la probabilité de pluie et la gravité de se faire mouiller décident du parapluie.

## En pratique

```yaml
risques:
  - menace: vol de session
    vraisemblance: moyenne
    impact: fort
    decision: reduire     # cookie HttpOnly, sessions courtes
  - menace: panne du prestataire SMS
    vraisemblance: faible
    impact: moyen
    decision: accepter
```

## Pièges courants

- Traiter tous les risques avec la même urgence.
- Accepter un risque sans l'écrire ni le faire valider.

## À retenir

- Un risque combine vraisemblance et impact.
- On peut le réduire, le transférer, l'éviter ou l'accepter.
