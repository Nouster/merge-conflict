---
mot: "QUERY"
titre: "Requête de lecture"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une query peut être répétée sans changer les données."
    reponse: vrai
    explication: "Elle ne fait que lire."
    phrase: "Lire ne change rien."
  - affirmation: "Une query supprime des données."
    reponse: faux
    explication: "C'est une commande."
    phrase: "Modifier l'état dans une lecture."
---

## Définition

Dans CQRS, une **query** **lit des données** sans rien modifier.

## Analogie

Consulter un solde sans retirer d'argent.

## En Java

```java
record FindUser(long id) { }              // query : lit
record RenameUser(long id, String name) { } // command : modifie
```

## Pièges courants

- Modifier l'état dans une lecture.
- Renvoyer plus que demandé.

## À retenir

- Lire ne change rien.
- Elle renvoie une réponse.
