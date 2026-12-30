---
mot: USER
titre: "Utilisateur (user)"
niveau: 1
voir_aussi: ["API", "SAVE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Un utilisateur est identifié avant que ses droits soient vérifiés."
    reponse: vrai
    explication: "Authentification d'abord, autorisation ensuite."
    phrase: "Identifié à la connexion"
  - affirmation: "Un utilisateur n'a jamais de rôle."
    reponse: faux
    explication: "Les rôles servent justement à fixer ses droits."
    phrase: "Donner tous les droits à chacun : un compte ne doit avoir que l'utile."
---

## Définition

Un **utilisateur** est une personne qui se connecte à l'application ; on vérifie son identité puis ses droits.

## Analogie

Comme un badge qui n'ouvre que certaines portes d'un immeuble.

## En Java

```java
public class Utilisateur {
    private String login; // identifiant de connexion
    private String role; // par exemple ADMIN
}
```

## Pièges courants

- Donner tous les droits à chacun : un compte ne doit avoir que l'utile.
- Garder son mot de passe en clair : il faut le hacher.

## À retenir

- Identifié à la connexion
- Ses droits sont vérifiés ensuite
