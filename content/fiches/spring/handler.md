---
mot: HANDLER
titre: "Handler (gestionnaire)"
niveau: 2
voir_aussi: ["NOCONTENT", "MODEL"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un gestionnaire de contrôleur est souvent une méthode annotée."
    reponse: vrai
    explication: "@GetMapping, @PostMapping... marquent ces méthodes."
    phrase: "Le DispatcherServlet choisit le bon gestionnaire."
  - affirmation: "Le gestionnaire est toujours un objet JPA."
    reponse: faux
    explication: "C'est une méthode de contrôleur ou un composant web."
    phrase: "Un handler n'est pas forcément une classe : c'est souvent une méthode."
---

## Définition

Méthode d'un contrôleur qui **traite une requête** HTTP précise, choisie par le `DispatcherServlet` selon l'URL et le verbe.

## Analogie

Comme le guichet adapté à chaque type de demande à la poste.

## En Java

```java
@GetMapping("/produits/{id}")
public Produit lire(@PathVariable long id) {
    return null; // cette méthode traite la requête
}
```

## Pièges courants

- Un handler n'est pas forcément une classe : c'est souvent une méthode.
- Le verbe HTTP compte : GET et POST ont des méthodes distinctes.

## À retenir

- Le DispatcherServlet choisit le bon gestionnaire.
- Les mappings décrivent quelle méthode répond à quelle URL.
