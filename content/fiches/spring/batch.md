---
mot: BATCH
titre: Batch
niveau: 3
voir_aussi: [PAGINATION, TRANSACTION, FETCH]
docs:
  - titre: Hibernate – Batching
    url: https://docs.jboss.org/hibernate/orm/6.4/userguide/html_single/Hibernate_User_Guide.html#batch
defis:
  - affirmation: "Avec une clé auto-incrémentée, Hibernate groupe toujours les insertions."
    reponse: faux
    explication: "Il désactive ce groupement pour récupérer les clés."
    phrase: "Une clé `IDENTITY` désactive le groupement des insertions."
  - affirmation: "`saveAll` avec une taille de lot réglée envoie moins de requêtes."
    reponse: vrai
    explication: "Les insertions partent par paquets."
    phrase: "Un aller-retour pour plusieurs opérations."
---

## Définition

Le **batch** **regroupe plusieurs opérations en un seul aller-retour** vers la base : 50 insertions d'un coup plutôt qu'une par une. Il se règle avec `hibernate.jdbc.batch_size`.

## Analogie

Un facteur qui prend toute la tournée en un seul voyage plutôt qu'un voyage par lettre.

## En pratique

```properties
spring.jpa.properties.hibernate.jdbc.batch_size=50
spring.jpa.properties.hibernate.order_inserts=true
```

## Pièges courants

- Une clé `IDENTITY` désactive le groupement des insertions.
- Insérer des millions de lignes dans une seule transaction : la mémoire gonfle.

## À retenir

- Un aller-retour pour plusieurs opérations.
- Clés `IDENTITY` : pas de groupement.
