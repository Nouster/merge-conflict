---
mot: SPAN
titre: SPAN
niveau: 1
voir_aussi: []
docs:
- titre: docs.micrometer.io
  url: https://docs.micrometer.io/tracing/reference/
defis:
- affirmation: Étape d'une trace.
  reponse: vrai
  explication: Un span est une opération chronométrée d'une trace.
  phrase: Étape d'une trace.
- affirmation: 'Bonne idée : oublier de terminer le span.'
  reponse: faux
  explication: Sa durée n'est jamais envoyée.
  phrase: 'Oublier de terminer le span : sa durée n''est jamais envoyée.'
---

## Définition

Un **span** est une opération chronométrée d'une trace. Micrometer Tracing le crée et le propage.

## Analogie

Une étape d'un itinéraire chronométré.

## En Java

```java
Span s = tracer.nextSpan().name("pay").start(); // à terminer avec s.end()
```

## Pièges courants

- Oublier de terminer le span : sa durée n'est jamais envoyée.
- Créer des threads à la main : le contexte de trace se perd.

## À retenir

- Étape d'une trace.
- Toujours le terminer.
