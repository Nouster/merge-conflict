---
mot: VARS
titre: "Variables d'environnement"
niveau: 3
voir_aussi: ["HOST", "MOUNT"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Une variable d'environnement permet de changer la config sans recompiler."
    reponse: vrai
    explication: "La valeur se fournit au lancement du conteneur."
    phrase: "Config hors du code"
  - affirmation: "Il faut recompiler l'image pour changer une variable d'environnement."
    reponse: faux
    explication: "Elle se passe au moment du lancement."
    phrase: "Les écrire dans l'image Docker : on les donne au lancement du conteneur."
---

## Définition

Valeurs nommées **injectées dans l'environnement** du conteneur ou de l'application.

## Analogie

Comme les réglages d'une télé : on les change sans toucher à l'appareil.

## En pratique

```yaml
env:
  - name: DB_URL
    value: jdbc:postgresql://db:5432/app
```

## Pièges courants

- Les écrire dans l'image Docker : on les donne au lancement du conteneur.
- Y laisser un secret visible dans les logs.

## À retenir

- Config hors du code
- Ex. DB_URL, SPRING_PROFILES_ACTIVE
