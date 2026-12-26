---
mot: "URL"
titre: "URL"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une URL indique aussi comment accéder à la ressource."
    reponse: vrai
    explication: "Par son schéma."
    phrase: "Schéma, hôte, chemin."
  - affirmation: "Une URL n'a pas d'hôte."
    reponse: faux
    explication: "Le plus souvent si."
    phrase: "Y mettre des secrets."
---

## Définition

Une **URL** **localise** une ressource sur le web.

## Analogie

Une adresse postale.

## En Java

```java
class Link {
    java.net.URI page = java.net.URI.create("https://exemple.fr/a");   // URL
}
```

## Pièges courants

- Y mettre des secrets.
- La construire par concaténation sans encodage.

## À retenir

- Schéma, hôte, chemin.
- Encoder les paramètres.
