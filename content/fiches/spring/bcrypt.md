---
mot: BCRYPT
titre: "BCrypt"
niveau: 2
voir_aussi: ["ARGON", "HASH"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "BCrypt intègre un sel dans le hash qu'il produit."
    reponse: vrai
    explication: "Le sel est stocké avec le résultat du hachage."
    phrase: "Un sel est généré automatiquement."
  - affirmation: "Un hash BCrypt peut être inversé pour retrouver le mot de passe."
    reponse: faux
    explication: "Un hachage est à sens unique."
    phrase: "Un hash BCrypt ne se déchiffre pas : on compare en le recalculant."
---

## Définition

Algorithme de **hachage** de mots de passe qui intègre un **sel** et un **coût** réglable pour ralentir les attaques.

## Analogie

Comme un coffre-fort dont la combinaison met plus de temps à essayer, exprès.

## En Java

```java
PasswordEncoder encoder = new BCryptPasswordEncoder(); // hachage lent et salé
```

## Pièges courants

- Un hash BCrypt ne se déchiffre pas : on compare en le recalculant.
- Un coût trop bas affaiblit la protection.

## À retenir

- Un sel est généré automatiquement.
- Le coût se règle selon la puissance des machines.
