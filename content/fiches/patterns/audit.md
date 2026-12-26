---
mot: "AUDIT"
titre: "Audit"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une piste d'audit doit résister à la modification."
    reponse: vrai
    explication: "Preuve."
    phrase: "Immuable."
  - affirmation: "Un audit se vide à chaque déploiement."
    reponse: faux
    explication: "Non."
    phrase: "Modifier les traces."
---

## Définition

L'**audit** trace **qui a fait quoi et quand**.

## Analogie

La caméra de la caisse.

## En Java

```java
record AuditEntry(String user, String action, java.time.Instant at) { }
```

## Pièges courants

- Modifier les traces.
- Y mettre des secrets.

## À retenir

- Immuable.
- Horodaté.
