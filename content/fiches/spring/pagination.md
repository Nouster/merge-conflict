---
mot: PAGINATION
titre: Pagination
niveau: 2
voir_aussi: [DTO, ENDPOINT, JSON]
docs:
  - titre: Spring Data – Paging and Sorting
    url: https://docs.spring.io/spring-data/commons/reference/repositories/query-methods-details.html
defis:
  - affirmation: "La pagination charge toute la liste, puis la découpe côté client."
    reponse: faux
    explication: "Elle ne lit qu'une tranche à la fois."
    phrase: "Renvoyer toute la table : la mémoire et le réseau saturent."
  - affirmation: "`GET /chats?page=2&size=20` demande la troisième page de 20 éléments."
    reponse: vrai
    explication: "Les pages comptent à partir de 0."
    phrase: "Une tranche à la fois."
---

## Définition

La **pagination** consiste à **renvoyer une longue liste par tranches** : le client demande la page et la taille, le serveur ne lit que ces lignes.

## Analogie

Un livre : on n'imprime pas toutes les pages à la fois, on tourne une page à la fois.

## En Java

```java
@GetMapping("/chats")
Page<Chat> liste(Pageable pageable) {         // ?page=0&size=20
    return repo.findAll(pageable);
}
```

## Pièges courants

- Renvoyer toute la table : la mémoire et le réseau saturent.
- Compter les pages à partir de 1 : Spring commence à 0.

## À retenir

- Une tranche à la fois.
- `page` et `size` dans l'URL.
