---
mot: CLEAN
titre: Clean Architecture
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Clean Architecture
  url: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html
defis:
- affirmation: Dans cette architecture, le métier déclare des interfaces que l'infrastructure implémente.
  reponse: vrai
  explication: Les dépendances de code vont vers l'intérieur.
  phrase: Les dépendances de code vont vers l'intérieur.
- affirmation: Dans cette architecture, le domaine importe directement les classes SQL.
  reponse: faux
  explication: Déclarer une interface que l'infrastructure implémente.
  phrase: 'Importer des classes SQL dans le domaine : déclarer une interface que l''infrastructure implémente.'
---

## Définition

La Clean Architecture place **le métier au centre, et toutes les dépendances pointent vers lui**. La base, le web ou le framework peuvent ainsi changer sans toucher aux règles métier.

## Analogie

Une recette de cuisine reste la même, que l'on cuisine au gaz ou à l'induction.

## En Java

```java
interface Orders { void save(String id); } // port défini par le métier

class PlaceOrder {
    private final Orders orders;
    PlaceOrder(Orders orders) { this.orders = orders; }
    void run(String id) { orders.save(id); }
}
```

## Pièges courants

- Importer des classes SQL dans le domaine : déclarer une interface que l'infrastructure implémente.
- Multiplier les couches pour un petit CRUD : adapter le découpage à la taille du projet.

## À retenir

- Les dépendances de code vont vers l'intérieur.
- Le métier ignore le framework et la base.
