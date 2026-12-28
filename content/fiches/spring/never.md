---
mot: NEVER
titre: "Propagation.NEVER"
niveau: 3
voir_aussi: ["PHANTOM", "VAULT"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Propagation.NEVER lève une exception si une transaction est déjà active."
    reponse: vrai
    explication: "Son but est d'interdire la transaction."
    phrase: "Erreur si une transaction est active"
  - affirmation: "Propagation.NEVER crée toujours une nouvelle transaction."
    reponse: faux
    explication: "C'est REQUIRES_NEW qui fait cela."
    phrase: "Croire qu'il ouvre une transaction : la méthode s'exécute sans."
---

## Définition

Propagation transactionnelle qui exécute **sans transaction**, et lève une erreur si une transaction existe.

## Analogie

Comme une salle où l'on refuse l'entrée à quiconque a déjà un téléphone allumé.

## En Java

```java
@Transactional(propagation = Propagation.NEVER)
public void rapport() { }
```

## Pièges courants

- Croire qu'il ouvre une transaction : la méthode s'exécute sans.
- L'appeler depuis une transaction : une exception est levée.

## À retenir

- Erreur si une transaction est active
- Pour du code qui ne doit jamais être transactionnel
