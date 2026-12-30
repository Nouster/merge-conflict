---
mot: CONTROLLER
titre: "Controller"
niveau: 2
voir_aussi: [SERVICE, INJECT]
docs:
  - titre: "Spring Framework"
    url: https://spring.io/projects/spring-framework
defis:
  - affirmation: "Mettre la logique métier dans le contrôleur la rend difficile à tester sans HTTP."
    reponse: vrai
    explication: "Une logique enfermée dans une route ne peut pas être testée sans passer par HTTP."
    phrase: "Mettre la logique métier dans le contrôleur la rend difficile à tester sans HTTP."
  - affirmation: "Renvoyer directement une entité JPA dans la réponse n'expose aucun champ interne."
    reponse: faux
    explication: "Tous les champs de l'entité sont alors sérialisés, y compris les internes."
    phrase: "Renvoyer directement une entité JPA expose tous ses champs à l'API."
---

## Définition

Un **contrôleur** Spring (@RestController) reçoit les requêtes HTTP, vérifie les paramètres et délègue la logique au service.

## Analogie

Le serveur d'un restaurant : il prend la commande et la transmet en cuisine, sans cuisiner lui-même.

## En pratique

```text
@RestController
@RequestMapping("/api/produits")
class ProduitController {
    @GetMapping("/{id}")
    Produit lire(@PathVariable long id) { return null; }
}
```

## Pièges courants

- Mettre la logique métier dans le contrôleur la rend difficile à tester sans HTTP.
- Renvoyer directement une entité JPA expose tous ses champs à l'API.

## À retenir

- Contrôleur = routes HTTP, pas de logique métier.
- Il délègue au service.
