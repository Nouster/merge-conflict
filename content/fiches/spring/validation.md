---
mot: VALIDATION
titre: Validation
niveau: 2
voir_aussi: [DTO, CORPS, STATUT]
docs:
  - titre: Spring Framework – Validation
    url: https://docs.spring.io/spring-framework/reference/core/validation/beanvalidation.html
defis:
  - affirmation: "La validation d'une requête se fait automatiquement sans annotation."
    reponse: faux
    explication: "Il faut déclarer des contraintes et demander la vérification avec `@Valid`."
    phrase: "Oublier `@Valid` : les contraintes sont posées mais personne ne les vérifie."
  - affirmation: "Une donnée invalide peut produire une réponse 400 avant que le service soit appelé."
    reponse: vrai
    explication: "La vérification se fait en amont."
    phrase: "Contraintes sur les champs, `@Valid` pour déclencher."
---

## Définition

La **validation** consiste à **vérifier les données reçues** avec des contraintes (`@NotBlank`, `@Size`, `@Min`…). Si une contrainte est violée, Spring répond 400 sans entrer dans la logique métier.

## Analogie

Le contrôle des billets à l'entrée du stade : on refuse à la porte, pas au milieu du match.

## En Java

```java
record NouveauChat(@NotBlank String nom, @Min(0) int age) { }

class ChatApi {
    @PostMapping("/chats")
    void cree(@Valid @RequestBody NouveauChat chat) { }
}
```

## Pièges courants

- Oublier `@Valid` : les contraintes sont posées mais personne ne les vérifie.
- Ne valider qu'en JavaScript côté navigateur : un appel direct à l'API les contourne.

## À retenir

- Contraintes sur les champs, `@Valid` pour déclencher.
- Toujours valider côté serveur.
