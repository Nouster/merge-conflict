---
mot: OUTAGE
titre: "Panne (outage)"
niveau: 3
voir_aussi: ["CDS", "ENABLE"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Un disjoncteur évite de rappeler en boucle un service en panne."
    reponse: vrai
    explication: "Il coupe les appels pendant la panne."
    phrase: "Prévoir une réponse de repli"
  - affirmation: "Une panne ne peut jamais être détectée par l'application."
    reponse: faux
    explication: "Une exception ou un timeout la signale."
    phrase: "Croire qu'un timeout suffit : il faut aussi prévoir une réponse de secours."
---

## Définition

**Panne** complète d'un service ou d'une dépendance, que le système doit encaisser sans se figer.

## Analogie

Comme une coupure d'électricité de quartier : il faut fonctionner autrement le temps du retour.

## En pratique

```text
java.net.ConnectException: Connection refused
    at java.base/sun.nio.ch.Net.connect(Net.java:579)
```

## Pièges courants

- Compter seulement les arrêts complets : un service très lent est aussi inutilisable.
- Croire qu'un timeout suffit : il faut aussi prévoir une réponse de secours.

## À retenir

- Prévoir une réponse de repli
- Un disjoncteur coupe les appels vers un service en panne
