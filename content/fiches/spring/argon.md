---
mot: ARGON
titre: "Argon2"
niveau: 2
voir_aussi: ["BCRYPT", "HASH"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Argon2 consomme de la mémoire pour ralentir les attaques massives."
    reponse: vrai
    explication: "La mémoire requise rend le calcul coûteux pour l'attaquant."
    phrase: "Résiste aux attaques sur GPU grâce à la mémoire."
  - affirmation: "Argon2 est un algorithme de chiffrement réversible."
    reponse: faux
    explication: "C'est une fonction de hachage à sens unique."
    phrase: "Argon2 demande plus de mémoire, à calibrer selon le serveur."
---

## Définition

Algorithme de **hachage** de mots de passe qui consomme de la **mémoire** pour résister aux attaques massives sur GPU.

## Analogie

Comme une serrure qui demande beaucoup de place pour être forcée, impossible à multiplier.

## En Java

```java
PasswordEncoder encoder = Argon2PasswordEncoder.defaultsForSpringSecurity_v5_8(); // mémoire et coût
```

## Pièges courants

- Argon2 demande plus de mémoire, à calibrer selon le serveur.
- Il faut la bibliothèque externe pour que l'encodeur fonctionne.

## À retenir

- Résiste aux attaques sur GPU grâce à la mémoire.
- Un choix recommandé pour les nouveaux projets.
