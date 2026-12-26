---
mot: "SAVE"
titre: "Sauvegarder"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`save` peut renvoyer une instance différente de celle donnée."
    reponse: vrai
    explication: "Utiliser le retour."
    phrase: "Il insère ou met à jour."
  - affirmation: "`save` supprime l'entité."
    reponse: faux
    explication: "Il la persiste."
    phrase: "Ignorer la valeur renvoyée."
---

## Définition

`save` **persiste** un objet via un dépôt.

## Analogie

Classer un dossier à sa place.

## En Java

```java
interface Repository<T> { T save(T entity); }   // persiste
```

## Pièges courants

- Ignorer la valeur renvoyée.
- Appeler `save` sans transaction cohérente.

## À retenir

- Il insère ou met à jour.
- Il renvoie l'entité.
