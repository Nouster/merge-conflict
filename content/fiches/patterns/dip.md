---
mot: DIP
titre: DIP (Dependency Inversion Principle)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation DIP (Dependency Inversion Principle)
  url: https://en.wikipedia.org/wiki/Dependency_inversion_principle
defis:
- affirmation: L'injection de dépendances est un moyen d'appliquer le DIP.
  reponse: vrai
  explication: Dépendre d'abstractions.
  phrase: Dépendre d'abstractions.
- affirmation: Le DIP et l'injection de dépendances sont la même chose.
  reponse: faux
  explication: Le DIP est le principe, l'injection un moyen.
  phrase: 'Confondre avec l''injection de dépendances : le DIP est le principe, l''injection un moyen.'
---

## Définition

Le principe d'inversion des dépendances veut que **le code de haut niveau et les détails dépendent d'abstractions**. Le métier n'a pas à changer quand la technique change.

## Analogie

Une prise normalisée relie la maison et l'appareil sans que l'un connaisse l'autre.

## En Java

```java
class Demo {
    interface OrderRepository { void save(String order); } // abstraction du métier
    static class OrderService {
        private final OrderRepository repo;
        OrderService(OrderRepository repo) { this.repo = repo; }
        void place(String o) { repo.save(o); }
    }
}
```

## Pièges courants

- Confondre avec l'injection de dépendances : le DIP est le principe, l'injection un moyen.
- Laisser l'interface dictée par la base : la définir selon les besoins du métier.

## À retenir

- Dépendre d'abstractions.
- Le métier ne dépend pas des détails techniques.
