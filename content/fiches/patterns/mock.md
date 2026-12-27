---
mot: "MOCK"
titre: "Simulacre"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un mock échoue si l'appel attendu n'a pas lieu."
    reponse: vrai
    explication: "Avec vérification."
    phrase: "Vérifie des appels."
  - affirmation: "Un mock sert surtout à stocker des données."
    reponse: faux
    explication: "Il vérifie."
    phrase: "Tout simuler."
---

## Définition

Un **simulacre** **vérifie les interactions** attendues.

## Analogie

Un figurant qui note ce qu'on lui dit.

## En Java

```java
interface Mail { void send(String s); }
class MailSpy implements Mail { int calls; public void send(String s) { calls++; } }
```

## Pièges courants

- Tout simuler.
- Vérifier des détails internes.

## À retenir

- Vérifie des appels.
- Un stub répond.
