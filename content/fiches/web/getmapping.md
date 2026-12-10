---
mot: GETMAPPING
titre: "@GetMapping"
niveau: 2
voir_aussi: [GET, CONTROLEUR, ENDPOINT]
docs:
  - titre: Spring – Mapping Requests
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html
defis:
  - affirmation: "`@GetMapping` accepte toutes les méthodes HTTP."
    reponse: faux
    explication: "Seulement GET."
    phrase: "`@GetMapping` ne répond qu'aux requêtes GET."
  - affirmation: "`{id}` dans le chemin se récupère avec `@PathVariable`."
    reponse: vrai
    explication: "`@GetMapping(\"/livres/{id}\")`."
    phrase: "`{id}` dans le chemin se récupère avec `@PathVariable`."
---

## Définition

**@GetMapping** lie une méthode du contrôleur à une requête **GET** sur un chemin : `@GetMapping("/livres/{id}")`. Ses cousins `@PostMapping`, `@PutMapping`, `@DeleteMapping` font de même pour les autres méthodes. Une partie variable comme `{id}` se lit avec `@PathVariable`.

## Analogie

Une boîte aux lettres étiquetée « courrier seulement » : les colis vont ailleurs.

## En pratique

```http
GET /livres/42 HTTP/1.1

HTTP/1.1 200 OK
Content-Type: application/json

{"id": 42, "titre": "Dune"}
```

## Pièges courants

- Utiliser `@GetMapping` pour une action qui modifie des données.
- Oublier `@PathVariable` et recevoir `null` à la place de l'identifiant.

## À retenir

- `@GetMapping` ne répond qu'aux requêtes GET.
- `{id}` dans le chemin se récupère avec `@PathVariable`.
