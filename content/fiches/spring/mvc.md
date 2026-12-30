---
mot: MVC
titre: "MVC"
niveau: 2
voir_aussi: ["DESIGN", "POJO"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Un @Controller désigne en général une vue à afficher."
    reponse: vrai
    explication: "Le nom renvoyé est résolu en page HTML."
    phrase: "Un @Controller renvoie généralement une vue"
  - affirmation: "Dans MVC, le modèle s'occupe de l'affichage."
    reponse: faux
    explication: "L'affichage relève de la vue."
    phrase: "Mettre la logique métier dans la vue : elle ne doit qu'afficher."
---

## Définition

Architecture qui sépare le **modèle** (données), la **vue** (affichage) et le **contrôleur** (traitement des requêtes). Spring l'implémente pour le web.

## Analogie

Un restaurant : la cuisine prépare, la salle présente, le serveur fait le lien.

## En Java

```java
@Controller
public class ClientController {
    @GetMapping("/clients") // répond à GET /clients
    public String liste() { return "clients"; }
}
```

## Pièges courants

- Croire qu'un contrôleur renvoie toujours du JSON : il peut renvoyer une vue HTML.
- Mettre la logique métier dans la vue : elle ne doit qu'afficher.

## À retenir

- Un @Controller renvoie généralement une vue
- Un @RestController renvoie directement les données
