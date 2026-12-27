---
mot: SLI
titre: "Indicateur de service"
niveau: 3
voir_aussi: [SLO, METRICS]
docs:
  - titre: "Google SRE – Service Level Objectives"
    url: https://sre.google/sre-book/service-level-objectives/
defis:
  - affirmation: "Un SLI est un objectif contractuel fixé avec le client."
    reponse: faux
    explication: "Le SLI mesure ; l'objectif fixé sur cette mesure est le SLO."
    phrase: "Croire qu'un SLI est un objectif : il mesure, l'objectif se fixe ensuite sur lui."
  - affirmation: "Un ratio de bonnes requêtes est un SLI courant."
    reponse: vrai
    explication: "C'est une mesure directe de la qualité perçue par les utilisateurs."
    phrase: "Un ratio de bonnes requêtes est un SLI courant."
---

## Définition

Un **SLI** (indicateur de niveau de service) est une mesure précise de la qualité du service, souvent un ratio de bonnes requêtes sur le total. Il sert de base à un objectif de fiabilité.

## Analogie

Le compteur d'un bus qui indique la part de trajets à l'heure, sans dire encore si c'est assez.

## En pratique

```javascript
const bonnes = 9950;
const total = 10000;
const sli = bonnes / total;
console.log(sli); // 0.995
```

## Pièges courants

- Croire qu'un SLI est un objectif : il mesure, l'objectif se fixe ensuite sur lui.
- Mesurer la moyenne seule : une moyenne cache souvent les pics de lenteur.

## À retenir

- Un SLI est une mesure, un SLO est un objectif sur cette mesure.
- Un ratio de bonnes requêtes est un SLI courant.
