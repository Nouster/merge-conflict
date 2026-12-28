---
mot: WIRING
titre: "Câblage"
niveau: 1
voir_aussi: ["COUPLING", "SETTER"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Avec @Autowired, Spring injecte automatiquement le composant demandé."
    reponse: vrai
    explication: "Le conteneur fournit le bean correspondant."
    phrase: "Spring câble les beans"
  - affirmation: "@Autowired crée une copie du composant à chaque appel."
    reponse: faux
    explication: "Il injecte une référence au bean du conteneur."
    phrase: "Autowired demande l'injection"
---

## Définition

Mise en relation des composants, faite par le conteneur Spring à partir des **annotations**.

## Analogie

Comme un électricien qui relie les prises au tableau sans tout refaire à la main.

## En Java

```java
@Autowired // Spring relie ce composant
private ChatService service;
```

## Pièges courants

- Tout relier à la main avec `new` : le conteneur s'en charge.
- Croire qu'il faut du XML : les annotations suffisent.

## À retenir

- Spring câble les beans
- Autowired demande l'injection
