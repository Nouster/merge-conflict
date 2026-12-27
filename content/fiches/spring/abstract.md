---
mot: ABSTRACT
titre: "Abstract"
niveau: 1
voir_aussi: ["FINAL", "CREATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une classe abstraite ne peut pas être instanciée directement."
    reponse: vrai
    explication: "Le compilateur refuse new sur elle."
    phrase: "Pas d'instance directe"
  - affirmation: "Une classe abstraite se crée avec new."
    reponse: faux
    explication: "Il faut une sous-classe concrète."
    phrase: "Une classe abstraite ne peut contenir aucune méthode concrète."
---

## Définition

**abstract** interdit d'instancier une classe et oblige les sous-classes à implémenter ses méthodes abstraites.

## Analogie

Comme un modèle de formulaire qu'on ne peut pas envoyer tel quel : il faut le remplir.

## En Java

```java
public abstract class Animal {
    public abstract void crier(); // chaque sous-classe doit l'implémenter
}
```

## Pièges courants

- Une classe abstraite ne peut contenir aucune méthode concrète.
- On peut faire new sur une classe abstraite.

## À retenir

- Pas d'instance directe
- Sert de base à l'héritage
