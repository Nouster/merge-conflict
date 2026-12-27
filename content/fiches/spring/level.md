---
mot: LEVEL
titre: "Niveau d'isolation"
niveau: 1
voir_aussi: ["SAVE", "CREATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "@Transactional accepte un niveau d'isolation."
    reponse: vrai
    explication: "Son attribut isolation le règle."
    phrase: "Plus strict = moins de concurrence"
  - affirmation: "Le niveau d'isolation ne concerne que les lectures seules."
    reponse: faux
    explication: "Il concerne aussi les écritures concurrentes."
    phrase: "Le niveau d'isolation change le SQL envoyé."
---

## Définition

Le **niveau d'isolation** d'une transaction fixe ce qu'elle voit des modifications faites en parallèle.

## Analogie

Comme une vitre plus ou moins opaque entre deux bureaux voisins.

## En Java

```java
public class Virement {
    @Transactional(isolation = Isolation.READ_COMMITTED) // lit seulement les données validées
    public void transfert() {}
}
```

## Pièges courants

- Le niveau d'isolation change le SQL envoyé.
- Le réglage le plus strict est toujours le meilleur.

## À retenir

- Plus strict = moins de concurrence
- Dépend de la base
