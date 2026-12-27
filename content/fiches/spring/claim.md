---
mot: CLAIM
titre: "Claim JWT"
niveau: 3
voir_aussi: ["SIGNATURE", "CONSENT"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un claim est une information transportée dans le payload du JWT."
    reponse: vrai
    explication: "Il fait partie du contenu du jeton."
    phrase: "Info portée par le jeton"
  - affirmation: "Un claim est chiffré et invisible sans clé."
    reponse: faux
    explication: "Le payload se lit, il est seulement signé."
    phrase: "Un claim se modifie librement côté client"
---

## Définition

Information **contenue dans un jeton** JWT, comme le nom de l'utilisateur ou ses rôles.

## Analogie

Comme une ligne d'une carte d'identité : une info précise sur le porteur.

## En Java

```java
void demo(Jwt jwt) {
    List<String> roles = jwt.getClaim("roles"); // une information du jeton
}
```

## Pièges courants

- Un claim se modifie librement côté client
- Un claim est le même que la signature

## À retenir

- Info portée par le jeton
- Lu après vérification
