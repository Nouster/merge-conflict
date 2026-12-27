---
mot: MODEL
titre: "Model (Spring MVC)"
niveau: 2
voir_aussi: ["HANDLER", "DETAIL"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Model sert à transmettre des données au moteur de vue."
    reponse: vrai
    explication: "Thymeleaf et les autres moteurs lisent ces attributs."
    phrase: "Model transporte les données vers la vue."
  - affirmation: "Model est le nom d'une annotation JPA."
    reponse: faux
    explication: "C'est une interface Spring MVC, sans lien avec JPA."
    phrase: "Model n'est pas le corps de la requête."
---

## Définition

Interface où le contrôleur **dépose les données** destinées à la vue. La vue les lit pour générer le HTML.

## Analogie

Comme une enveloppe de données posée sur le bureau du graphiste avant l'impression.

## En Java

```java
@GetMapping("/accueil")
public String accueil(Model model) {
    model.addAttribute("nom", "Alice"); // donnée lue par la vue
    return "accueil";
}
```

## Pièges courants

- Model n'est pas le corps de la requête.
- Renvoyer une String désigne une vue, pas une donnée, sauf avec @ResponseBody.

## À retenir

- Model transporte les données vers la vue.
- Avec @RestController, on renvoie directement les objets.
