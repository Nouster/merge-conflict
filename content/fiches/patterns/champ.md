---
mot: CHAMP
titre: Injection par champ
niveau: 3
voir_aussi: [INJECTION, SPRING, FACTICE]
docs:
  - titre: Spring – Dependency Injection
    url: https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html
defis:
  - affirmation: "L'injection par champ est la méthode recommandée par Spring."
    reponse: faux
    explication: "Spring recommande l'injection par constructeur."
    phrase: "Spring recommande l'injection par constructeur."
  - affirmation: "Avec l'injection par constructeur, une dépendance manquante se voit à la création."
    reponse: vrai
    explication: "L'objet ne peut pas exister sans elle."
    phrase: "Par constructeur, une dépendance manquante se voit à la création."
---

## Définition

L'**injection par champ** (`@Autowired` sur un champ privé) est **pratique mais déconseillée** : les dépendances sont cachées, le champ ne peut pas être `final`, et un test doit passer par la réflexion. On préfère l'injection par **constructeur**.

## Analogie

Glisser un outil dans la boîte d'un collègue pendant son absence, au lieu de le lui donner en main propre.

## En Java

```java
interface Depot { void sauver(String s); }

// Déconseillé : avec Spring, @Autowired sur un champ privé
// class ServiceA { @Autowired private Depot depot; }

// Recommandé : par constructeur, champ final, facile à tester
class ServiceB {
    private final Depot depot;
    ServiceB(Depot depot) { this.depot = depot; }
}
```

## Pièges courants

- Injecter par champ : dépendances cachées, champ non `final`, test difficile.
- Croire que l'injection par constructeur demande plus de configuration : Spring la fait sans annotation.

## À retenir

- Spring recommande l'injection par constructeur.
- Par constructeur, une dépendance manquante se voit à la création.
