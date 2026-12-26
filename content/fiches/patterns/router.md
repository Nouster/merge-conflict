---
mot: "ROUTER"
titre: "Routeur"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un message non routable doit être traité."
    reponse: vrai
    explication: "DLQ ou défaut."
    phrase: "Basé sur le contenu."
  - affirmation: "Le routeur transforme le métier."
    reponse: faux
    explication: "Il dirige."
    phrase: "Y mettre le métier."
---

## Définition

Un **routeur** choisit la **destination** d'un message.

## Analogie

Un aiguilleur.

## En Java

```java
class Route2 { String to(String type) { return type.equals("order") ? "orders" : "others"; } }
```

## Pièges courants

- Y mettre le métier.
- Oublier le cas inconnu.

## À retenir

- Basé sur le contenu.
- File par défaut.
