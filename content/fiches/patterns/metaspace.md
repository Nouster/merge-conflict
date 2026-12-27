---
mot: "METASPACE"
titre: "Metaspace"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une fuite de class loaders peut remplir le Metaspace."
    reponse: vrai
    explication: "Redéploiements."
    phrase: "Hors tas."
  - affirmation: "Le Metaspace stocke les objets applicatifs."
    reponse: faux
    explication: "Ils sont dans le tas."
    phrase: "Charger des classes sans fin."
---

## Définition

Le **Metaspace** stocke les **métadonnées des classes** en mémoire native.

## Analogie

Le classeur des plans des machines.

## En Java

```java
class Meta { /* chaque classe chargée occupe du Metaspace */ }
```

## Pièges courants

- Charger des classes sans fin.
- Chercher ces erreurs dans le tas.

## À retenir

- Hors tas.
- Limite `-XX:MaxMetaspaceSize`.
