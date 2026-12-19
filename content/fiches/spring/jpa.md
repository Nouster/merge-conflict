---
mot: JPA
titre: JPA
niveau: 1
voir_aussi: [ENTITY, REPOSITORY, ORM]
docs:
  - titre: Spring – Accessing Data with JPA
    url: https://spring.io/guides/gs/accessing-data-jpa/
defis:
  - affirmation: "JPA est une base de données."
    reponse: faux
    explication: "C'est une spécification Java d'accès aux bases."
    phrase: "Croire que JPA est un programme : c'est un ensemble d'interfaces à implémenter."
  - affirmation: "Hibernate est une implémentation de JPA."
    reponse: vrai
    explication: "Celle que Boot utilise par défaut."
    phrase: "Hibernate est le fournisseur le plus courant."
---

## Définition

**JPA** est la **spécification Java** qui décrit comment ranger des objets dans une base relationnelle. Elle est mise en œuvre par un fournisseur, le plus courant étant Hibernate.

## Analogie

Un règlement de jeu : il fixe les règles, plusieurs arbitres peuvent l'appliquer.

## En Java

```java
@Entity
class Chat {
    @Id @GeneratedValue Long id;     // JPA gère la clé
    String nom;
}
```

## Pièges courants

- Croire que JPA est un programme : c'est un ensemble d'interfaces à implémenter.
- Importer `javax.persistence` avec Boot 3 : le paquet est `jakarta.persistence`.

## À retenir

- Une norme, des fournisseurs.
- Hibernate est le fournisseur le plus courant.
