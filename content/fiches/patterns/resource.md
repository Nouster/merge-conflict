---
mot: "RESOURCE"
titre: "Ressource"
niveau: 2
voir_aussi: ["RELEASE", "TOOLKIT", "REUSING"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "`AutoCloseable` permet la fermeture automatique."
    reponse: vrai
    explication: "En fin de bloc."
    phrase: "`try-with-resources`."
  - affirmation: "Le ramasse-miettes ferme à temps les fichiers."
    reponse: faux
    explication: "Il ne le garantit pas."
    phrase: "Ne pas fermer."
---

## Définition

Une **ressource** est limitée : on l'**ouvre puis la ferme**.

## Analogie

Une salle de réunion à libérer.

## En Java

```java
class Res {
    void run() throws Exception {
        try (var in = new java.io.ByteArrayInputStream(new byte[0])) { in.read(); }   // fermée
    }
}
```

## Pièges courants

- Ne pas fermer.
- Compter sur le ramasse-miettes.

## À retenir

- `try-with-resources`.
- `AutoCloseable`.
