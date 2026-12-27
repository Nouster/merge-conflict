---
mot: CONFIG
titre: "Config"
niveau: 2
voir_aussi: [PROFILE, BEAN]
docs:
  - titre: "Spring Boot"
    url: https://spring.io/projects/spring-boot
defis:
  - affirmation: "Une variable d'environnement peut remplacer une valeur écrite dans application.yml."
    reponse: vrai
    explication: "Spring Boot donne en général la priorité aux variables d'environnement sur les fichiers."
    phrase: "Un réglage présent dans un fichier et dans une variable d'environnement : la variable l'emporte en général."
  - affirmation: "Modifier le fichier de réglages suffit toujours à changer le comportement sans redémarrer."
    reponse: faux
    explication: "Par défaut, l'application lit ses réglages au démarrage et garde les anciennes valeurs."
    phrase: "Modifier le fichier sans redémarrer : l'application garde souvent les anciennes valeurs."
---

## Définition

Une **configuration** regroupe les réglages externes d'une application (ports, adresses, options) afin de ne pas les écrire en dur dans le code.

## Analogie

Les réglages d'une télévision : le même appareil, une image différente selon la prise et le mode choisis.

## En pratique

```yaml
server:
  port: 8080
spring:
  datasource:
    url: jdbc:postgresql://localhost/app
```

## Pièges courants

- Un réglage présent dans un fichier et dans une variable d'environnement : la variable l'emporte en général.
- Modifier le fichier sans redémarrer : l'application garde souvent les anciennes valeurs.

## À retenir

- Réglages hors du code, selon l'environnement.
- Ne jamais écrire un secret en clair dans le dépôt.
