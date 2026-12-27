---
mot: NOTNULL
titre: "@NotNull"
niveau: 2
voir_aussi: ["CONFLICT", "EMAIL"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "@NotNull accepte une chaîne vide."
    reponse: vrai
    explication: "Une chaîne vide n'est pas null."
    phrase: "Teste seulement null"
  - affirmation: "@NotNull refuse une chaîne vide."
    reponse: faux
    explication: "Pour cela, il faut @NotBlank."
    phrase: "@NotNull refuse les chaînes vides."
---

## Définition

**@NotNull** refuse la valeur null, sans regarder le contenu : une chaîne vide reste acceptée.

## Analogie

Comme un champ obligatoire sur un formulaire : il doit exister, même s'il est vide.

## En Java

```java
public class Inscription {
    @NotNull // refuse null, accepte la chaîne vide
    private String email;
}
```

## Pièges courants

- @NotNull refuse les chaînes vides.
- @NotNull vérifie la longueur du texte.

## À retenir

- Teste seulement null
- Pour un texte rempli, utiliser @NotBlank
