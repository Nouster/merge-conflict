---
mot: ENCODER
titre: PasswordEncoder
niveau: 2
voir_aussi: [TOKEN, VALUE, ROLE]
docs:
  - titre: Spring Security – Password Storage
    url: https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html
defis:
  - affirmation: "Un encodeur de mot de passe permet de retrouver le mot de passe d'origine."
    reponse: faux
    explication: "Il produit une empreinte à sens unique, impossible à inverser."
    phrase: "Stocker les mots de passe en clair ou chiffrés de façon réversible."
  - affirmation: "Deux utilisateurs avec le même mot de passe obtiennent des empreintes différentes."
    reponse: vrai
    explication: "Un sel est ajouté à chaque fois."
    phrase: "Empreinte à sens unique, avec sel."
---

## Définition

Un **encodeur de mot de passe** **transforme le mot de passe en empreinte à sens unique** avant stockage, avec un sel aléatoire. `BCryptPasswordEncoder` est le choix usuel.

## Analogie

Un broyeur à papier : on ne peut pas remettre la feuille en un morceau, mais on reconnaît qu'elle vient de là.

## En Java

```java
@Bean
PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
// stocké en base : encoder.encode("secret")
```

## Pièges courants

- Stocker les mots de passe en clair ou chiffrés de façon réversible.
- Utiliser un simple hachage sans sel (MD5, SHA-1) : trop rapide à attaquer.

## À retenir

- Empreinte à sens unique, avec sel.
- Jamais de mot de passe en clair.
