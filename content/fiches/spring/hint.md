---
mot: HINT
titre: "Query hint"
niveau: 3
voir_aussi: ["TAKE", "ONNEXT"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Un hint de requête peut être ignoré par le fournisseur JPA."
    reponse: vrai
    explication: "Il s'agit d'un conseil adressé à Hibernate."
    phrase: "Un conseil, pas un ordre"
  - affirmation: "Un hint de requête force la base à créer un index."
    reponse: faux
    explication: "Un hint ne crée aucun index : il oriente seulement."
    phrase: "Le confondre avec un index : il ne change rien dans la base."
---

## Définition

Indice donné au fournisseur JPA pour **guider une requête**, sans garantie qu'il soit suivi.

## Analogie

Comme une suggestion de trajet au GPS : il peut prendre un autre chemin.

## En Java

```java
interface Depot {
    @QueryHints(@QueryHint(name = "org.hibernate.readOnly", value = "true"))
    List<User> findAll();
}
```

## Pièges courants

- Compter dessus comme sur un ordre : le fournisseur JPA peut l'ignorer.
- Le confondre avec un index : il ne change rien dans la base.

## À retenir

- Un conseil, pas un ordre
- Vérifier l'effet dans les logs SQL
