---
mot: "SPY"
titre: "Espion"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un spy exécute les méthodes réelles sauf celles qu'on remplace."
    reponse: vrai
    explication: "Contrairement au mock."
    phrase: "Vrai code exécuté."
  - affirmation: "Un spy ne lance jamais de code réel."
    reponse: faux
    explication: "Si."
    phrase: "Espionner au lieu de refactorer."
---

## Définition

Un **spy** **enveloppe un vrai objet** et enregistre les appels.

## Analogie

Un observateur discret.

## En Java

```java
class SpyList extends java.util.ArrayList<String> { int adds; @Override public boolean add(String s) { adds++; return super.add(s); } }
```

## Pièges courants

- Espionner au lieu de refactorer.
- Stubber avec effets réels.

## À retenir

- Vrai code exécuté.
- Vérifications.
