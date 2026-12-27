---
mot: VALID
titre: "@Valid"
niveau: 2
voir_aussi: ["AWARE", "NOCONTENT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "@Valid sur un @RequestBody déclenche les contraintes du DTO."
    reponse: vrai
    explication: "Spring vérifie l'objet avant d'appeler la méthode."
    phrase: "Les contraintes se posent sur le DTO, via jakarta.validation."
  - affirmation: "@Valid ajoute automatiquement une contrainte @NotNull."
    reponse: faux
    explication: "Il déclenche seulement celles déjà présentes sur le DTO."
    phrase: "Sans @Valid, les contraintes du DTO sont ignorées."
---

## Définition

Annotation qui déclenche la **validation** des contraintes (Bean Validation) d'un argument, par exemple un `@RequestBody`.

## Analogie

Comme un douanier qui contrôle les papiers avant de laisser entrer.

## En Java

```java
public ResponseEntity<Void> creer(@Valid @RequestBody CreationDto dto) {
    return ResponseEntity.ok().build(); // dto déjà contrôlé
}
```

## Pièges courants

- Sans @Valid, les contraintes du DTO sont ignorées.
- Une erreur de validation renvoie 400 par défaut, pas 500.

## À retenir

- Les contraintes se posent sur le DTO, via jakarta.validation.
- Le détail de l'erreur se lit via MethodArgumentNotValidException.
