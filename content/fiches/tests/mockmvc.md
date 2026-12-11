---
mot: MOCKMVC
titre: MockMvc
niveau: 3
voir_aussi: [TRANCHE, TEST, INTEGRATION]
docs:
  - titre: Spring Framework – MockMvc
    url: https://docs.spring.io/spring-framework/reference/testing/mockmvc.html
defis:
  - affirmation: "MockMvc démarre un vrai serveur HTTP sur un port."
    reponse: faux
    explication: "Il simule les requêtes, sans serveur."
    phrase: "MockMvc simule les requêtes, sans serveur."
  - affirmation: "MockMvc passe par les filtres, la conversion JSON et la validation."
    reponse: vrai
    explication: "Toute la chaîne Spring MVC."
    phrase: "MockMvc passe par toute la chaîne Spring MVC."
---

## Définition

**MockMvc** envoie de **fausses requêtes HTTP** aux contrôleurs Spring, **sans démarrer de serveur**. La requête traverse pourtant toute la chaîne Spring MVC : filtres, conversion JSON, validation, gestion des erreurs.

## Analogie

Tester un guichet en glissant des formulaires sous la vitre, sans ouvrir la porte au public.

## En pratique

```bash
# Dans un test @WebMvcTest :
#   mvc.perform(get("/clients/1"))
#      .andExpect(status().isOk())
#      .andExpect(jsonPath("$.nom").value("Ada"));
mvn test -Dtest=ControleurClientsTest
```

## Pièges courants

- Croire qu'un test MockMvc vérifie le serveur réel et son port.
- Ne vérifier que le statut 200, sans regarder le contenu renvoyé.

## À retenir

- MockMvc simule les requêtes, sans serveur.
- MockMvc passe par toute la chaîne Spring MVC.
