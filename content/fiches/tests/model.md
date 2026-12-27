---
mot: MODEL
titre: "Model (modèle MVC)"
niveau: 1
voir_aussi: [VIEW, RESPONSE, REQUEST]
docs:
  - titre: "Spring – MockMvc"
    url: https://docs.spring.io/spring-framework/reference/testing/mockmvc.html
defis:
  - affirmation: "`model()` donne accès aux assertions sur ces données."
    reponse: vrai
    explication: "C'est un des résultats vérifiables avec MockMvc."
    phrase: "`model()` donne accès aux assertions sur ces données."
  - affirmation: "En MVC, le modèle s'occupe de mettre la page en forme."
    reponse: faux
    explication: "La mise en forme est le rôle de la vue."
    phrase: "Confondre les données du modèle avec la vue qui les met en forme."
---

## Définition

Dans le patron MVC, le **model** porte les **données que la vue doit afficher**. Avec Spring, MockMvc permet de les vérifier sans lire le HTML.

## Analogie

Le plateau préparé en cuisine : le serveur le présente, mais le contenu vient d'avant.

## En pratique

```text
mockMvc.perform(get("/profil"))
    .andExpect(status().isOk())
    .andExpect(view().name("profil"))
    .andExpect(model().attributeExists("user")); // donnée transmise
```

## Pièges courants

- Confondre les données du modèle avec la vue qui les met en forme.
- Vérifier que l'attribut existe sans jamais vérifier sa valeur quand elle compte.

## À retenir

- Modèle = données, vue = présentation.
- `model()` donne accès aux assertions sur ces données.
