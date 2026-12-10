---
mot: CYCLE
titre: Cycle de dépendances
niveau: 3
voir_aussi: [INJECTION, CABLAGE, SPRING]
docs:
  - titre: Spring – Circular dependencies
    url: https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html#beans-dependency-resolution
defis:
  - affirmation: "Un cycle de dépendances est un problème propre à Spring."
    reponse: faux
    explication: "C'est un défaut de conception ; Spring le révèle."
    phrase: "Un cycle de dépendances est un défaut de conception."
  - affirmation: "Avec l'injection par constructeur, Spring refuse de démarrer s'il y a un cycle."
    reponse: vrai
    explication: "Il ne peut créer ni A ni B en premier."
    phrase: "Avec l'injection par constructeur, Spring refuse de démarrer s'il y a un cycle."
---

## Définition

Un **cycle** de dépendances : A a besoin de B, qui a besoin de A. Avec l'injection par constructeur, aucun ne peut être créé en premier : Spring **refuse de démarrer**. Le cycle signale un **défaut de conception** : on extrait la partie commune ou on revoit les responsabilités.

## Analogie

Deux personnes à une porte : « après vous », « non, après vous »… et personne ne passe.

## En Java

```java
// A et B partagent une responsabilité : on la sort dans C pour casser le cycle
class C { void regle() {} }

class A {
    private final C commun;
    A(C commun) { this.commun = commun; }
}
class B {
    private final C commun;
    B(C commun) { this.commun = commun; }
}
// Avant : A(B b) et B(A a) → impossible de créer l'un sans l'autre.
```

## Pièges courants

- Casser le cycle en passant à l'injection par champ : on cache le défaut au lieu de le corriger.
- Croire que c'est un bug de Spring.

## À retenir

- Un cycle de dépendances est un défaut de conception.
- Avec l'injection par constructeur, Spring refuse de démarrer s'il y a un cycle.
