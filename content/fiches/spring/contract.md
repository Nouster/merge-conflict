---
mot: CONTRACT
titre: "Contract testing"
niveau: 3
voir_aussi: ["WAR", "ONERROR"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un test de contrat vérifie que le fournisseur respecte les attentes du consommateur."
    reponse: vrai
    explication: "Il valide les requêtes et réponses convenues."
    phrase: "Vérifie les attentes entre services"
  - affirmation: "Un contrat concerne uniquement le schéma de la base."
    reponse: faux
    explication: "Il décrit les échanges entre services."
    phrase: "Un contrat remplace les tests d'intégration"
---

## Définition

Tests qui vérifient que deux services respectent un **contrat** d'échange commun.

## Analogie

Comme un cahier des charges signé : chaque partie s'engage sur ce qui est attendu.

## En pratique

```text
testImplementation 'org.springframework.cloud:spring-cloud-starter-contract-verifier'
```

## Pièges courants

- Un contrat remplace les tests d'intégration
- Le contrat ne concerne que la base de données

## À retenir

- Vérifie les attentes entre services
- Empêche une rupture silencieuse
