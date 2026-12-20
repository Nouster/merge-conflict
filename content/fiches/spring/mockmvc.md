---
mot: MOCKMVC
titre: MockMvc
niveau: 2
voir_aussi: [WEBMVCTEST, CONTROLLER, STATUT]
docs:
  - titre: Spring Framework – MockMvc
    url: https://docs.spring.io/spring-framework/reference/testing/mockmvc.html
defis:
  - affirmation: "MockMvc a besoin d'un vrai serveur lancé pour envoyer des requêtes."
    reponse: faux
    explication: "Il simule les requêtes sans serveur réel."
    phrase: "Le croire équivalent à un test complet : le vrai serveur et les filtres peuvent s'en distinguer."
  - affirmation: "MockMvc permet de vérifier le statut et le corps renvoyés par un contrôleur."
    reponse: vrai
    explication: "C'est son usage."
    phrase: "Requêtes simulées, sans serveur."
---

## Définition

**MockMvc** est un outil qui **simule des requêtes HTTP vers tes contrôleurs sans lancer de serveur**. On vérifie le statut, les en-têtes et le corps de la réponse.

## Analogie

Un banc d'essai : on actionne la machine sans la mettre dans la rue.

## En Java

```java
mvc.perform(get("/chats/3"))
   .andExpect(status().isOk())
   .andExpect(jsonPath("$.nom").value("Felix"));
```

## Pièges courants

- Le croire équivalent à un test complet : le vrai serveur et les filtres peuvent s'en distinguer.
- Oublier d'injecter `MockMvc` avec `@WebMvcTest` : il vaut `null`.

## À retenir

- Requêtes simulées, sans serveur.
- On vérifie statut, en-têtes et corps.
