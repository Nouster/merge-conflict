---
mot: COUNTER
titre: "Counter (Micrometer)"
niveau: 3
voir_aussi: ["SCRAPE", "ALERT"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Un counter Micrometer ne fait qu'augmenter."
    reponse: vrai
    explication: "Il compte des événements depuis le démarrage."
    phrase: "Un counter ne fait qu'augmenter"
  - affirmation: "Un counter peut diminuer quand la charge baisse."
    reponse: faux
    explication: "C'est un gauge qui varie dans les deux sens."
    phrase: "S'en servir pour une valeur qui baisse : un compteur ne fait que monter, il faut une jauge."
---

## Définition

Métrique qui ne fait que **croître** : elle compte des événements, comme les requêtes servies. Elle se remet à zéro seulement au redémarrage.

## Analogie

Le compteur kilométrique d'une voiture, qui ne revient jamais en arrière.

## En Java

```java
public void commander(MeterRegistry registry) {
    registry.counter("commandes.total").increment(); // +1 à chaque commande
}
```

## Pièges courants

- S'en servir pour une valeur qui baisse : un compteur ne fait que monter, il faut une jauge.
- Lire sa valeur brute : c'est sa vitesse d'augmentation qui est utile.

## À retenir

- Un counter ne fait qu'augmenter
- rate() dans Prometheus donne son débit
