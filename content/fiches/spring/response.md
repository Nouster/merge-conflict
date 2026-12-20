---
mot: RESPONSE
titre: ResponseEntity
niveau: 2
voir_aussi: [STATUT, CORPS, HEADER]
docs:
  - titre: Spring Framework – ResponseEntity
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/responseentity.html
defis:
  - affirmation: "`ResponseEntity` ne permet de choisir que le corps de la réponse."
    reponse: faux
    explication: "Il fixe aussi le statut et les en-têtes."
    phrase: "Renvoyer toujours 200, même pour une création ou une erreur : le client ne peut plus réagir."
  - affirmation: "Renvoyer `ResponseEntity.created(uri)` donne un statut 201 avec l'adresse de la ressource."
    reponse: vrai
    explication: "Le statut fait partie de l'objet."
    phrase: "Statut, en-têtes, corps dans un seul objet."
---

## Définition

`ResponseEntity` est l'objet qui représente **toute la réponse HTTP** : le statut, les en-têtes et le corps. On l'utilise quand le simple renvoi d'un objet ne suffit pas.

## Analogie

Un colis complet : l'étiquette (statut), les notes de transport (en-têtes) et le contenu (corps).

## En Java

```java
@PostMapping("/chats")
ResponseEntity<Chat> cree(@RequestBody Chat c) {
    return ResponseEntity.status(201).body(service.cree(c));
}
```

## Pièges courants

- Renvoyer toujours 200, même pour une création ou une erreur : le client ne peut plus réagir.
- Oublier le type générique : le corps perd son sens.

## À retenir

- Statut, en-têtes, corps dans un seul objet.
- À utiliser quand le statut compte.
