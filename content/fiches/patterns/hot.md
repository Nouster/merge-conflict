---
mot: "HOT"
titre: "À chaud"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un abonné tardif à un flux chaud manque les valeurs passées."
    reponse: vrai
    explication: "Elles sont parties."
    phrase: "Chaud : en direct."
  - affirmation: "Un flux chaud rejoue toujours tout au nouvel abonné."
    reponse: faux
    explication: "Pas par défaut."
    phrase: "S'abonner tard et attendre le début."
---

## Définition

Un flux **chaud** émet **que quelqu'un écoute ou non**.

## Analogie

La radio en direct.

## En Java

```java
class Hot {
    java.util.concurrent.SubmissionPublisher<String> live = new java.util.concurrent.SubmissionPublisher<>();
    void send() { live.submit("x"); }   // perdu si personne n'écoute
}
```

## Pièges courants

- S'abonner tard et attendre le début.
- Oublier la contre-pression.

## À retenir

- Chaud : en direct.
- Froid : à la demande.
