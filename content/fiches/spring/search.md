---
mot: SEARCH
titre: "Recherche"
niveau: 1
voir_aussi: ["JOIN", "COUNT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "findByNomContaining est dérivé de son nom par Spring Data."
    reponse: vrai
    explication: "Spring Data lit le nom pour construire la requête."
    phrase: "Filtre selon des critères"
  - affirmation: "Une recherche ne peut pas filtrer les résultats."
    reponse: faux
    explication: "Les critères servent justement à filtrer."
    phrase: "Filtre selon des critères"
---

## Définition

Une **recherche** retrouve les données qui correspondent à des critères, par exemple un nom qui contient un texte.

## Analogie

Comme chercher un livre en tapant un mot-clé dans le catalogue.

## En Java

```java
public interface ClientRepository extends JpaRepository<Client, Long> {
    // filtre par nom, sans écrire de SQL
    List<Client> findByNomContaining(String nom);
}
```

## Pièges courants

- Tout charger puis chercher en Java : mieux vaut laisser la base filtrer.
- Chercher dans une colonne sans index : c'est lent sur une grande table.

## À retenir

- Filtre selon des critères
- Spring Data la dérive du nom de méthode
