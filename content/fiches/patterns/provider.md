---
mot: "PROVIDER"
titre: "Fournisseur"
niveau: 3
voir_aussi: ["METHOD", "PRODUCER", "SHALLOW"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "`ServiceLoader` découvre les implémentations au démarrage."
    reponse: vrai
    explication: "Sans les nommer dans le code."
    phrase: "`ServiceLoader`."
  - affirmation: "Le code appelant doit nommer chaque fournisseur."
    reponse: faux
    explication: "Non."
    phrase: "Déclarer mal le service."
---

## Définition

Un **fournisseur** **donne des implémentations** à la demande.

## Analogie

Un grossiste.

## En Java

```java
interface Codec2 { String name(); }
class Services { Iterable<Codec2> all = java.util.ServiceLoader.load(Codec2.class); }
```

## Pièges courants

- Déclarer mal le service.
- Coupler à l'implémentation.

## À retenir

- `ServiceLoader`.
- Contrat SPI.
