---
mot: BEFORE
titre: "Conseil avant (AOP)"
niveau: 2
voir_aussi: ["AROUND", "SORT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Un conseil de ce type ne modifie pas la valeur de retour."
    reponse: vrai
    explication: "Il s'exécute avant, sans accès à ce que la méthode renvoie."
    phrase: "Il s'exécute avant la méthode ciblée."
  - affirmation: "Il peut remplacer complètement la méthode ciblée."
    reponse: faux
    explication: "Il ne fait que précéder l'appel, c'est @Around qui englobe."
    phrase: "Ce conseil ne peut pas remplacer la valeur de retour."
---

## Définition

Conseil AOP qui s'exécute **avant** la méthode ciblée, posé par une annotation sur un aspect.

## Analogie

Comme un vigile qui vérifie le badge avant que la personne n'entre.

## En Java

```java
@Aspect
public class JournalAspect {
    @Before("execution(* com.app.service.*.*(..))") // avant chaque méthode du service
    public void journaliser() {
    }
}
```

## Pièges courants

- Ce conseil ne peut pas remplacer la valeur de retour.
- Il ne s'applique qu'aux appels passant par le proxy Spring.

## À retenir

- Il s'exécute avant la méthode ciblée.
- Une exception levée ici empêche l'appel.
