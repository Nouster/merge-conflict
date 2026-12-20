---
mot: CIRCULAIRE
titre: Dépendance circulaire
niveau: 2
voir_aussi: [INJECTION, BEAN, LAZY]
docs:
  - titre: Spring Framework – Circular dependencies
    url: https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html#beans-factory-collaborators-circular
defis:
  - affirmation: "Spring Boot accepte par défaut les dépendances circulaires entre beans."
    reponse: faux
    explication: "Depuis Boot 2.6, elles sont interdites par défaut et font échouer le démarrage."
    phrase: "Autoriser les cycles avec une option pour faire taire l'erreur : la conception reste fautive."
  - affirmation: "Si A a besoin de B et B de A, le conteneur ne sait pas lequel construire en premier."
    reponse: vrai
    explication: "C'est le cycle qui bloque."
    phrase: "A dépend de B, B dépend de A."
---

## Définition

Une dépendance **circulaire** : **A a besoin de B et B a besoin de A**. Avec l'injection par constructeur, le conteneur ne peut construire ni l'un ni l'autre et le démarrage échoue.

## Analogie

Deux personnes qui disent chacune « je parle après toi » : personne ne commence jamais.

## En Java

```java
@Service class A { A(B b) { } }
@Service class B { B(A a) { } }   // BeanCurrentlyInCreationException
```

## Pièges courants

- Autoriser les cycles avec une option pour faire taire l'erreur : la conception reste fautive.
- Les contourner avec `@Lazy` sans se demander si les classes ne devraient pas être découpées autrement.

## À retenir

- A dépend de B, B dépend de A.
- Casser le cycle en extrayant une troisième classe.
