---
mot: STORE
titre: "Magasin de données (store)"
niveau: 1
voir_aussi: ["SAVE", "UPDATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Redis peut servir de magasin clé-valeur."
    reponse: vrai
    explication: "Il conserve des données sous forme de clés et de valeurs."
    phrase: "Conserve les données"
  - affirmation: "Un store est forcément une table SQL."
    reponse: faux
    explication: "Il peut aussi être un cache ou un fichier."
    phrase: "Un store ne peut être qu'une base SQL."
---

## Définition

Un **store** est un espace où l'on conserve des données pour les relire, comme une base, un cache ou un fichier.

## Analogie

Comme un entrepôt où l'on range les marchandises avant de les livrer.

## En pratique

```properties
# Redis sert de magasin de données
spring.data.redis.host=localhost
```

## Pièges courants

- Un store ne peut être qu'une base SQL.
- Les données d'un store restent après tout arrêt, sans exception.

## À retenir

- Conserve les données
- Peut être une base, un cache ou un fichier
