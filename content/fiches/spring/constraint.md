---
mot: CONSTRAINT
titre: "@Constraint"
niveau: 3
voir_aussi: ["BOUND", "ORIGINS"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Une annotation de contrainte personnalisée se déclare avec @Constraint."
    reponse: vrai
    explication: "Elle indique le validateur à appeler."
    phrase: "Elle sert à créer une annotation personnalisée"
  - affirmation: "@Constraint valide les champs sans classe de validateur."
    reponse: faux
    explication: "Il faut toujours fournir un validateur via validatedBy."
    phrase: "@Constraint est une annotation de validation prête à l'emploi"
---

## Définition

Méta-annotation de Bean Validation : elle relie une **annotation de contrainte** (comme `@NotNull`) à la classe qui la vérifie, le **validateur**.

## Analogie

Un tampon officiel qui renvoie à l'agent chargé de le contrôler.

## En Java

```java
@Constraint(validatedBy = CodeValidator.class) // le validateur à appeler
@Retention(RetentionPolicy.RUNTIME)
public @interface CodeValide {
}
```

## Pièges courants

- @Constraint est une annotation de validation prête à l'emploi
- Elle fonctionne sans annotation de contrainte

## À retenir

- Elle sert à créer une annotation personnalisée
- validatedBy indique la classe de vérification
