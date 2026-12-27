---
mot: DATE
titre: "Type date"
niveau: 2
voir_aussi: ["GZIP", "ZIP"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une colonne de type date ne stocke pas l'heure."
    reponse: vrai
    explication: "Elle ne garde que le jour du calendrier."
    phrase: "LocalDate pour un jour, Instant pour un moment précis."
  - affirmation: "Une colonne de type date garde l'heure et le fuseau."
    reponse: faux
    explication: "Pour cela, on utilise un horodatage."
    phrase: "Une date n'a pas de fuseau horaire, contrairement à un instant."
---

## Définition

Type qui stocke un **jour du calendrier**, sans **heure** ni **fuseau**. En Java moderne, il se représente par `LocalDate`.

## Analogie

Comme une date écrite sur un agenda papier : le jour, sans l'heure du rendez-vous.

## En Java

```java
@Column(name = "naissance")
private LocalDate naissance; // jour seul, sans heure
```

## Pièges courants

- Une date n'a pas de fuseau horaire, contrairement à un instant.
- Confondre le jour et l'instant produit des décalages.

## À retenir

- LocalDate pour un jour, Instant pour un moment précis.
- La colonne n'a pas de composante horaire.
