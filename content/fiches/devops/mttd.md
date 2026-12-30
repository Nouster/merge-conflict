---
mot: MTTD
titre: MTTD
niveau: 1
voir_aussi: []
docs:
- titre: Documentation MTTD
  url: https://www.atlassian.com/incident-management/kpis/common-metrics
defis:
- affirmation: Le MTTD mesure le délai entre une panne et sa détection.
  reponse: vrai
  explication: Détecter avant les utilisateurs.
  phrase: Détecter avant les utilisateurs
- affirmation: Le MTTD mesure le temps qu'il faut pour réparer une panne.
  reponse: faux
  explication: Détecter n'est pas réparer.
  phrase: 'Confondre MTTD et MTTR : détecter n''est pas réparer.'
---

## Définition

Le MTTD est le **temps moyen de détection d'un incident**. Le réduire raccourcit d'autant la durée subie par les utilisateurs.

## Analogie

Le temps entre le départ d'une fuite et le moment où quelqu'un la remarque.

## En pratique

```text
Panne A : début 10 h 00, alerte 10 h 04
Panne B : début 15 h 00, alerte 15 h 10
MTTD = (4 + 10) / 2 = 7 min   <- détection moyenne
```

## Pièges courants

- Confondre MTTD et MTTR : détecter n'est pas réparer.
- Multiplier les alertes : le bruit finit par faire manquer les vraies.

## À retenir

- Détecter avant les utilisateurs
- Des alertes utiles plutôt que nombreuses
