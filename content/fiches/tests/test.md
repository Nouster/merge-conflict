---
mot: TEST
titre: "@SpringBootTest"
niveau: 3
voir_aussi: [INTEGRATION, TRANCHE, DEMARRAGE]
docs:
  - titre: Spring Boot – Testing
    url: https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html
defis:
  - affirmation: "`@SpringBootTest` démarre seulement la couche testée."
    reponse: faux
    explication: "Il démarre toute l'application."
    phrase: "`@SpringBootTest` démarre toute l'application."
  - affirmation: "Spring met en cache le contexte démarré et le réutilise entre classes de même configuration."
    reponse: vrai
    explication: "Le deuxième démarrage est gratuit."
    phrase: "Spring met en cache le contexte et le réutilise entre classes de même configuration."
---

## Définition

`@SpringBootTest` démarre **toute l'application Spring** (contexte, beans, configuration) avant les tests de la classe. C'est l'outil du test d'intégration complet, puissant mais **lent** : on le réserve aux parcours qui en ont besoin.

## Analogie

Allumer toute l'usine pour vérifier une chaîne de montage : réaliste, mais long à démarrer.

## En pratique

```bash
# Classe de test typique (Spring Boot) :
#   @SpringBootTest
#   class CommandeIntegrationTest {
#       @Autowired ServiceCommande service;   // un vrai bean du contexte
#       @Test void passer() { … }
#   }
mvn test -Dtest=CommandeIntegrationTest
```

## Pièges courants

- Utiliser `@SpringBootTest` pour tout : la suite devient très lente.
- Changer la configuration d'une classe à l'autre : le cache du contexte ne sert plus.

## À retenir

- `@SpringBootTest` démarre toute l'application.
- Spring met en cache le contexte et le réutilise entre classes de même configuration.
