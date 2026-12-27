---
mot: EXPECT
titre: "Expect (MockMvc)"
niveau: 2
voir_aussi: ["SPY", "METHOD"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Plusieurs vérifications peuvent se chaîner après un même perform."
    reponse: vrai
    explication: "Chacune s'applique à la même réponse."
    phrase: "perform envoie la requête, andExpect vérifie"
  - affirmation: "andExpect envoie la requête HTTP au contrôleur."
    reponse: faux
    explication: "C'est perform qui envoie la requête."
    phrase: "andExpect envoie la requête"
---

## Définition

Vérification chaînée après `perform()` dans un test web : elle contrôle **statut, en-têtes ou contenu** de la réponse. Elle s'écrit avec `andExpect`.

## Analogie

Le contrôle qualité à la sortie d'une chaîne de production.

## En Java

```java
@Test
void listeOk() throws Exception {
    mvc.perform(get("/clients"))
       .andExpect(status().isOk()); // vérifie le statut 200
}
```

## Pièges courants

- andExpect envoie la requête
- perform et andExpect sont interchangeables

## À retenir

- perform envoie la requête, andExpect vérifie
- Plusieurs vérifications peuvent se chaîner
