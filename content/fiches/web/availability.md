---
mot: AVAILABILITY
titre: "Disponibilité"
niveau: 3
voir_aussi: [SLO, ROLLBACK]
docs:
  - titre: "Google SRE – Service Level Objectives"
    url: https://sre.google/sre-book/service-level-objectives/
defis:
  - affirmation: "Un service qui répond très lentement est forcément disponible."
    reponse: faux
    explication: "Selon la mesure, une réponse trop lente peut compter comme une panne."
    phrase: "Croire qu'un service répondant lentement reste disponible : une réponse trop lente peut être comptée comme une panne."
  - affirmation: "La disponibilité est la part du temps où le service répond."
    reponse: vrai
    explication: "Elle se calcule sur une période donnée."
    phrase: "La disponibilité est la part du temps où le service répond."
---

## Définition

La **disponibilité** (availability) est la part du temps où un service répond correctement. Elle s'exprime en pourcentage, souvent mesuré sur un mois ou un an.

## Analogie

Un magasin ouvert 364 jours sur 365 : la disponibilité est très haute, mais pas parfaite.

## En pratique

```javascript
const minutesParMois = 30 * 24 * 60;
const disponibilite = 0.9995;
console.log(minutesParMois * (1 - disponibilite)); // 21.6
```

## Pièges courants

- Croire qu'un service répondant lentement reste disponible : une réponse trop lente peut être comptée comme une panne.
- Confondre disponibilité et fiabilité : la première compte le temps, la seconde la justesse.

## À retenir

- La disponibilité est la part du temps où le service répond.
- 99,9 % laisse environ 43 minutes d'arrêt par mois.
