---
mot: SALT
titre: "Sel (salt)"
niveau: 2
voir_aussi: ["LOCK", "STUB"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Deux utilisateurs au même mot de passe ont des hash différents."
    reponse: vrai
    explication: "Chaque mot de passe reçoit son propre sel aléatoire."
    phrase: "Un sel par mot de passe, généré aléatoirement."
  - affirmation: "Le sel doit rester secret et séparé du hash."
    reponse: faux
    explication: "Il est stocké avec le hash ; sa fonction est d'être unique."
    phrase: "Le sel n'est pas secret : il est stocké avec le hash."
---

## Définition

Valeur aléatoire **unique** ajoutée au mot de passe **avant** le hachage, pour que deux mots de passe identiques ne donnent pas le même hash.

## Analogie

Comme une épice différente dans chaque plat : même recette, goût distinct.

## En Java

```java
PasswordEncoder encoder = new BCryptPasswordEncoder(); // génère un sel par hash
String hash = encoder.encode("motdepasse");
```

## Pièges courants

- Le sel n'est pas secret : il est stocké avec le hash.
- Un sel fixe pour tous les utilisateurs n'apporte presque rien.

## À retenir

- Un sel par mot de passe, généré aléatoirement.
- BCrypt l'intègre dans la chaîne produite.
