---
mot: TRANCHE
titre: Test de tranche
niveau: 3
voir_aussi: [TEST, MOCKMVC, INTEGRATION]
docs:
  - titre: Spring Boot – Test slices
    url: https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html#testing.spring-boot-applications.autoconfigured-tests
defis:
  - affirmation: "Un test de tranche démarre toute l'application."
    reponse: faux
    explication: "Il ne démarre qu'une couche."
    phrase: "Un test de tranche ne démarre qu'une couche."
  - affirmation: "`@WebMvcTest` charge les contrôleurs, sans les services ni la base."
    reponse: vrai
    explication: "Les services sont simulés."
    phrase: "`@WebMvcTest` charge les contrôleurs, sans les services ni la base."
---

## Définition

Un **test de tranche** (*slice*) ne démarre **qu'une couche** de l'application : `@WebMvcTest` pour les contrôleurs, `@DataJpaTest` pour l'accès aux données. Il est plus rapide que le contexte complet, et plus réaliste qu'un test unitaire.

## Analogie

Tester seulement le circuit de freinage d'une voiture, sur un banc, sans le moteur.

## En pratique

```bash
# Deux tranches courantes en Spring Boot :
#   @WebMvcTest(ControleurClients.class)   → contrôleurs + JSON, services simulés
#   @DataJpaTest                           → dépôts JPA + base de test
mvn test -Dtest='*ControleurTest,*DepotTest'
```

## Pièges courants

- Attendre d'une tranche web qu'elle charge les services : ils sont absents ou simulés.
- Utiliser le contexte complet quand une tranche suffit.

## À retenir

- Un test de tranche ne démarre qu'une couche.
- `@WebMvcTest` charge les contrôleurs, sans les services ni la base.
