---
mot: RECORD
titre: "Record (Java)"
niveau: 1
voir_aussi: ["CLASS", "INDENT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Un record génère son constructeur et ses accesseurs."
    reponse: vrai
    explication: "Le compilateur les crée à partir de ses composants."
    phrase: "Données immuables"
  - affirmation: "Les champs d'un record sont modifiables par défaut."
    reponse: faux
    explication: "Ils sont final."
    phrase: "Un record peut modifier ses champs après création."
---

## Définition

Un **record** est un type Java qui transporte des données figées, avec accesseurs et `equals` générés.

## Analogie

Comme une fiche d'identité imprimée : on lit les infos, on ne les modifie pas.

## En Java

```java
// Client est immuable : id et nom n'ont que des accesseurs
public record Client(Long id, String nom) {}
```

## Pièges courants

- Un record peut modifier ses champs après création.
- Un record remplace toutes les classes.

## À retenir

- Données immuables
- Idéal pour les DTO
