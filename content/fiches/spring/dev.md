---
mot: DEV
titre: "Profil dev"
niveau: 1
voir_aussi: ["ACTIVE", "ROOT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Le profil dev se choisit avec spring.profiles.active."
    reponse: vrai
    explication: "C'est la propriété standard pour activer des profils."
    phrase: "Un profil = un jeu de réglages selon l'environnement."
  - affirmation: "Le profil dev doit être écrit dans le code Java."
    reponse: faux
    explication: "Il se règle dans les fichiers de configuration ou en ligne de commande."
    phrase: "Croire que `dev` s'active tout seul : il faut `spring.profiles.active=dev`."
---

## Définition

Profil Spring nommé **dev** qui regroupe la configuration du poste de développement. Il s'active avec `spring.profiles.active`.

## Analogie

Comme un jeu de réglages pour l'atelier, différent de celui du magasin.

## En pratique

```properties
# profil actif au démarrage
spring.profiles.active=dev
```

## Pièges courants

- Croire que `dev` s'active tout seul : il faut `spring.profiles.active=dev`.
- Y laisser un réglage utile à tous : il manquera en production.

## À retenir

- Un profil = un jeu de réglages selon l'environnement.
- On le choisit au démarrage, pas dans le code.
