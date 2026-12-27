---
mot: CRITERIA
titre: "Criteria API"
niveau: 2
voir_aussi: ["JDBC", "FORM"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "La Criteria API construit les requêtes avec des appels Java."
    reponse: vrai
    explication: "Le compilateur vérifie la syntaxe des appels."
    phrase: "Une requête construite avec des objets Java."
  - affirmation: "La Criteria API remplace le SQL par du XML."
    reponse: faux
    explication: "Elle produit des requêtes JPA à partir d'objets Java."
    phrase: "Ce n'est pas plus rapide qu'une requête JPQL équivalente."
---

## Définition

API JPA qui construit une requête par **appels Java typés**, au lieu d'une chaîne JPQL écrite à la main.

## Analogie

Comme monter un meuble avec des pièces emboîtables, plutôt qu'à partir d'un plan dessiné à main levée.

## En Java

```java
CriteriaBuilder cb = em.getCriteriaBuilder();
CriteriaQuery<Produit> q = cb.createQuery(Produit.class); // requête typée
```

## Pièges courants

- Ce n'est pas plus rapide qu'une requête JPQL équivalente.
- Les champs sont souvent écrits en texte sans métamodèle.

## À retenir

- Une requête construite avec des objets Java.
- Plus verbeuse que JPQL, mais plus sûre à la compilation.
