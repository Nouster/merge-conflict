---
mot: SINK
titre: "Sink (Reactor)"
niveau: 3
voir_aussi: ["CRON", "TOPIC"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Un Sinks.Many permet d'émettre des valeurs dans un flux à la main."
    reponse: vrai
    explication: "C'est son rôle : pousser des éléments depuis du code impératif."
    phrase: "Émission manuelle des signaux"
  - affirmation: "Un sink recrée automatiquement les données d'une base."
    reponse: faux
    explication: "Il n'émet que ce que le code lui envoie."
    phrase: "Le confondre avec le flux : on émet dans le sink, on s'abonne à `asFlux()`."
---

## Définition

Objet Reactor qui permet d'**émettre des valeurs à la main** dans un flux.

## Analogie

Comme un robinet qu'on ouvre soi-même pour remplir un seau.

## En Java

```java
void demo() {
    var sink = Sinks.many().multicast().<String>onBackpressureBuffer();
    sink.tryEmitNext("commande-1"); // émission manuelle
}
```

## Pièges courants

- Le confondre avec le flux : on émet dans le sink, on s'abonne à `asFlux()`.
- Oublier d'émettre : rien ne sort tout seul.

## À retenir

- Émission manuelle des signaux
- Vérifier le résultat de tryEmitNext
