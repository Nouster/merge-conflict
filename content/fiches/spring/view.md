---
mot: VIEW
titre: "Vue (MVC)"
niveau: 3
voir_aussi: ["MATCH", "CONSENT"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un contrôleur MVC renvoie le nom d'une vue à rendre."
    reponse: vrai
    explication: "Le moteur de template produit le HTML."
    phrase: "Un nom, un rendu HTML"
  - affirmation: "La vue renvoyée est toujours un JSON brut."
    reponse: faux
    explication: "Le JSON passe par @ResponseBody ou @RestController."
    phrase: "Ajouter `@ResponseBody` : le nom est renvoyé tel quel, sans page."
---

## Définition

Rendu HTML renvoyé au navigateur, **désigné par son nom** retourné par le contrôleur.

## Analogie

Comme la commande d'un plat par son nom : la cuisine sait quelle recette préparer.

## En Java

```java
@GetMapping("/users")
String users(Model model) {
    return "users"; // nom de la vue
}
```

## Pièges courants

- La confondre avec une adresse : `accueil` désigne un fichier de template.
- Ajouter `@ResponseBody` : le nom est renvoyé tel quel, sans page.

## À retenir

- Un nom, un rendu HTML
- Le contrôleur renvoie le nom
