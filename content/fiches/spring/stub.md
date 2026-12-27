---
mot: STUB
titre: "Stub"
niveau: 2
voir_aussi: ["UNIT", "SIZE"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un stub renvoie une réponse préparée à l'avance."
    reponse: vrai
    explication: "C'est sa fonction principale dans un test."
    phrase: "Un stub répond ; un mock vérifie les appels."
  - affirmation: "Un stub vérifie que la méthode a bien été appelée."
    reponse: faux
    explication: "C'est la responsabilité d'un mock, pas d'un stub."
    phrase: "Un stub ne vérifie rien : le mock, lui, vérifie les appels."
---

## Définition

Double de test qui renvoie des **réponses prédéfinies** à des appels, **sans vérifier** comment il a été appelé.

## Analogie

Comme un figurant qui dit toujours la même réplique, quelle que soit la scène.

## En Java

```java
when(depot.trouver(42)).thenReturn(new Produit("stylo")); // réponse fixe
```

## Pièges courants

- Un stub ne vérifie rien : le mock, lui, vérifie les appels.
- Un stub ne remplace pas un test d'intégration sur une vraie base.

## À retenir

- Un stub répond ; un mock vérifie les appels.
- Mockito permet de créer les deux.
