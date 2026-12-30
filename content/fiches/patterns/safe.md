---
mot: "SAFE"
titre: "Sûr"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un GET ne doit pas modifier l'état."
    reponse: vrai
    explication: "Caches et robots le rejouent."
    phrase: "GET est sûr."
  - affirmation: "DELETE est une méthode sûre."
    reponse: faux
    explication: "Elle modifie."
    phrase: "Modifier des données dans un GET."
---

## Définition

Une méthode HTTP **sûre** (safe) **ne modifie rien**.

## Analogie

Lire un panneau.

## En Java

```java
class Http {
    boolean safe(String m) { return m.equals("GET") || m.equals("HEAD"); }
}
```

## Pièges courants

- Modifier des données dans un GET.
- Confondre sûr et idempotent.

## À retenir

- GET est sûr.
- PUT est idempotent mais pas sûr.
