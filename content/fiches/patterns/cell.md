---
mot: "CELL"
titre: "Cellule"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une panne reste confinée à une cellule."
    reponse: vrai
    explication: "Les autres servent."
    phrase: "Isolation des pannes."
  - affirmation: "Toutes les cellules tombent ensemble par conception."
    reponse: faux
    explication: "Elles sont isolées."
    phrase: "Partager une base entre cellules."
---

## Définition

Une **architecture à cellules** **répète des unités isolées**, chacune servant une part des clients.

## Analogie

Les alvéoles d'une ruche.

## En Java

```java
record Cell(int id, java.util.List<Long> tenants) { }   // chaque cellule est autonome
```

## Pièges courants

- Partager une base entre cellules.
- Cellules géantes.

## À retenir

- Isolation des pannes.
- Routage par client.
