---
mot: DATAJPATEST
titre: DataJpaTest
niveau: 2
voir_aussi: [REPOSITORY, SLICE, TRANSACTION]
docs:
  - titre: Spring Boot – Auto-configured Data JPA Tests
    url: https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html#testing.spring-boot-applications.autoconfigured-spring-data-jpa
defis:
  - affirmation: "`@DataJpaTest` valide chaque test dans la base à la fin."
    reponse: faux
    explication: "Elle annule chaque test à sa fin."
    phrase: "Croire que les données sont conservées d'un test à l'autre : chacune est annulée."
  - affirmation: "`@DataJpaTest` utilise par défaut une base en mémoire."
    reponse: vrai
    explication: "Elle remplace la base réelle."
    phrase: "Entités et dépôts seulement."
---

## Définition

`@DataJpaTest` **charge seulement les entités et dépôts**, sur une base en mémoire. Chaque test est **annulé à sa fin**, la base reste propre.

## Analogie

Un brouillon qu'on jette à la fin de chaque essai, la copie propre reste intacte.

## En Java

```java
@DataJpaTest
class ChatRepoTest {
    @Autowired ChatRepo repo;
    @Test void sauve() { repo.save(new Chat("Felix")); }   // annulé ensuite
}
```

## Pièges courants

- Croire que les données sont conservées d'un test à l'autre : chacune est annulée.
- Tester avec une autre base qu'en production sans le savoir : des différences de SQL apparaissent.

## À retenir

- Entités et dépôts seulement.
- Annulation à la fin de chaque test.
