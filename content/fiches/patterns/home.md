---
mot: "HOME"
titre: "Accueil"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le dossier personnel dépend de l'utilisateur et du système."
    reponse: vrai
    explication: "Ne pas le coder."
    phrase: "Propriété `user.home`."
  - affirmation: "Il est identique partout."
    reponse: faux
    explication: "Non."
    phrase: "Écrire en dur un chemin."
---

## Définition

**Home** désigne le **répertoire personnel** ou la page d'accueil.

## Analogie

Chez soi.

## En Java

```java
class Home {
    String dir = System.getProperty("user.home");   // dossier personnel
}
```

## Pièges courants

- Écrire en dur un chemin.
- Supposer un système donné.

## À retenir

- Propriété `user.home`.
- Variable `HOME`.
