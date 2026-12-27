---
mot: MAP
titre: "Map"
niveau: 2
voir_aussi: ["DIRTY", "JSONPATH"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une Map ne garde qu'une valeur par clé."
    reponse: vrai
    explication: "Ajouter la même clé écrase la valeur précédente."
    phrase: "Une clé ne peut apparaître qu'une fois."
  - affirmation: "Une Map peut contenir deux fois la même clé."
    reponse: faux
    explication: "Une clé est unique ; la valeur est remplacée."
    phrase: "Une Map n'est pas une liste : l'ordre n'est pas garanti avec HashMap."
---

## Définition

Structure Java qui associe chaque **clé unique** à une **valeur**. Elle sert à retrouver une valeur par sa clé.

## Analogie

Comme un annuaire : on cherche un nom pour trouver le numéro.

## En Java

```java
Map<String, Integer> stock = new HashMap<>();
stock.put("stylo", 12); // associe la clé à sa valeur
```

## Pièges courants

- Une Map n'est pas une liste : l'ordre n'est pas garanti avec HashMap.
- La clé doit avoir un equals et un hashCode cohérents.

## À retenir

- Une clé ne peut apparaître qu'une fois.
- put ajoute ou remplace la valeur.
