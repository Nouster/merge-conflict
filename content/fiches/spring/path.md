---
mot: PATH
titre: "Path variable"
niveau: 1
voir_aussi: ["NAME", "URL"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Une variable de chemin peut être récupérée avec @PathVariable."
    reponse: vrai
    explication: "L'annotation relie la partie d'adresse à un paramètre."
    phrase: "Le path peut être variable"
  - affirmation: "@PathVariable lit une valeur dans le corps de la requête."
    reponse: faux
    explication: "Elle lit une partie de l'adresse."
    phrase: "Le path est une variable du POM"
---

## Définition

Partie **variable** de l'adresse, lue par une annotation Spring et liée à un paramètre Java.

## Analogie

Comme le numéro de rue dans une adresse, qui change d'un destinataire à l'autre.

## En Java

```java
@GetMapping("/chats/{id}") // partie variable
public String lire(@PathVariable long id) {
    return "chat"; // id reçu dans l'adresse
}
```

## Pièges courants

- Le path est une variable du POM
- Le path ne peut pas contenir de valeur

## À retenir

- Le path peut être variable
- @PathVariable le lit
