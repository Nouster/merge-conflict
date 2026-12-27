---
mot: SAMPLING
titre: Échantillonnage
niveau: 3
voir_aussi: [PROFILE, TRACING, SAMPLE, METRIC]
docs:
  - titre: OpenTelemetry – Sampling
    url: https://opentelemetry.io/docs/concepts/sampling/
defis:
  - affirmation: "Un évènement bref peut être manqué par un échantillonnage."
    reponse: vrai
    explication: "Il peut tomber entre deux relevés."
    phrase: "Ce qui est rare ou bref peut être manqué."
  - affirmation: "Un profil échantillonné compte exactement chaque appel."
    reponse: faux
    explication: "Il ne fait qu'estimer."
    phrase: "Croire qu'un profil échantillonné compte chaque appel."
---

## Définition

L'échantillonnage **n'observe qu'une partie des évènements pour limiter le coût**. Un profileur relève la pile à intervalles réguliers, un traceur ne garde qu'une part des traces.

## Analogie

Goûter une cuillère de soupe au lieu de vider la marmite.

## En pratique

```javascript
const { TraceIdRatioBasedSampler, ParentBasedSampler } =
  require('@opentelemetry/sdk-trace-base');

const echantillonneur = new ParentBasedSampler({
  root: new TraceIdRatioBasedSampler(0.1), // garde 10 % des traces
});
```

## Pièges courants

- Croire qu'un profil échantillonné compte chaque appel.
- Garder 1 % des traces puis chercher une erreur rare.

## À retenir

- On observe une partie pour estimer le tout.
- Ce qui est rare ou bref peut être manqué.
