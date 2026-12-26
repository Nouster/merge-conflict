---
mot: "CONTAINER"
titre: "Conteneur"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le conteneur gère la création et le câblage des objets."
    reponse: vrai
    explication: "C'est son travail."
    phrase: "Le conteneur assemble."
  - affirmation: "Il faut appeler `new` sur chaque composant géré."
    reponse: faux
    explication: "Il les crée."
    phrase: "Le consulter partout comme un annuaire."
---

## Définition

Un **conteneur** **crée les objets et les relie** à votre place.

## Analogie

Un régisseur qui installe la scène.

## En Java

```java
class Container {
    java.util.Map<String, Object> beans = new java.util.HashMap<>();
    Object get(String name) { return beans.get(name); }   // fournit les objets
}
```

## Pièges courants

- Le consulter partout comme un annuaire.
- Cacher les dépendances.

## À retenir

- Le conteneur assemble.
- Les classes restent simples.
