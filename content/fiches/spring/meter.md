---
mot: METER
titre: "Meter (Micrometer)"
niveau: 3
voir_aussi: ["ENABLE", "PAGEABLE"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Un Counter ne fait qu'augmenter, il ne baisse pas."
    reponse: vrai
    explication: "C'est la définition d'un compteur."
    phrase: "Compteur, jauge, timer"
  - affirmation: "Un Counter peut diminuer à chaque appel."
    reponse: faux
    explication: "Pour cela on utilise une jauge (Gauge)."
    phrase: "Un compteur remet à zéro tout seul"
---

## Définition

Instrument de **mesure** qui compte, chronomètre ou suit une valeur.

## Analogie

Comme un compteur d'eau qui affiche la consommation sans jamais l'arrêter.

## En Java

```java
void demo(MeterRegistry registry) {
    Counter commandes = registry.counter("commandes.creees");
    commandes.increment(); // un de plus
}
```

## Pièges courants

- Un compteur remet à zéro tout seul
- Les métriques restent cachées sans configuration

## À retenir

- Compteur, jauge, timer
- Exposé via Actuator
