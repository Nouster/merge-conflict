---
mot: COOKIE
titre: "Cookie"
niveau: 2
voir_aussi: ["HTML", "EXPIRY"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "L'attribut HttpOnly empêche la lecture du cookie par JavaScript."
    reponse: vrai
    explication: "Seul le navigateur l'envoie au serveur."
    phrase: "HttpOnly protège contre la lecture par script."
  - affirmation: "Un cookie est toujours chiffré par le navigateur."
    reponse: faux
    explication: "Il est stocké en clair, la protection vient des attributs."
    phrase: "Un cookie n'est pas sécurisé par défaut : il faut HttpOnly et Secure."
---

## Définition

Petit élément de données stocké par le **navigateur** et renvoyé à chaque requête vers le site, souvent pour une **session**.

## Analogie

Comme un bracelet d'accès remis à l'entrée, montré à chaque porte.

## En Java

```java
Cookie cookie = new Cookie("session", "abc123");
cookie.setHttpOnly(true); // JavaScript ne peut pas le lire
```

## Pièges courants

- Un cookie n'est pas sécurisé par défaut : il faut HttpOnly et Secure.
- Un cookie volé permet de se faire passer pour l'utilisateur.

## À retenir

- HttpOnly protège contre la lecture par script.
- Secure limite l'envoi au HTTPS.
