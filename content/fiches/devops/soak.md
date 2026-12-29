---
mot: SOAK
titre: Soak test
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Soak test
  url: https://grafana.com/docs/k6/latest/testing-guides/test-types/soak-testing/
defis:
- affirmation: Un soak test tient la charge longtemps pour débusquer les fuites.
  reponse: vrai
  explication: La durée révèle les fuites.
  phrase: La durée révèle les fuites
- affirmation: Un soak test envoie un pic très bref pour débusquer les fuites.
  reponse: faux
  explication: Ici c'est la durée qui compte, pas le volume.
  phrase: 'Confondre avec le pic de charge : ici c''est la durée qui compte, pas le volume.'
---

## Définition

Un soak test **maintient une charge normale pendant des heures**. Il révèle les défauts qui n'apparaissent qu'avec le temps, comme les fuites.

## Analogie

Laisser tremper une casserole toute la nuit pour voir si elle fuit.

## En pratique

```javascript
// script k6
export const options = {
  vus: 50,
  duration: '8h',   // longue durée
};
export default function () {}
```

## Pièges courants

- Confondre avec le pic de charge : ici c'est la durée qui compte, pas le volume.
- Ne regarder que les erreurs : la mémoire et les connexions qui montent comptent aussi.

## À retenir

- La durée révèle les fuites
- Surveiller les tendances, pas seulement les erreurs
