---
mot: MAPPER
titre: Data Mapper
niveau: 3
voir_aussi: [REPOSITORY, DTO, POJO]
docs:
  - titre: Martin Fowler – Data Mapper
    url: https://martinfowler.com/eaaCatalog/dataMapper.html
defis:
  - affirmation: "Avec un Data Mapper, chaque objet métier sait se sauver lui-même en base."
    reponse: faux
    explication: "C'est l'Active Record ; le mapper s'en charge à part."
    phrase: "Avec un Data Mapper, l'objet métier ne contient aucun SQL."
  - affirmation: "JPA et Hibernate fonctionnent comme des Data Mappers."
    reponse: vrai
    explication: "Les entités ne contiennent pas de SQL."
    phrase: "JPA et Hibernate fonctionnent comme des Data Mappers."
---

## Définition

Un **Data Mapper** est une **couche à part** qui transfère les données entre les **objets** et la **base**, sans qu'ils se connaissent : l'objet métier ne contient aucun SQL, la table ne connaît pas l'objet. JPA/Hibernate suivent ce principe.

## Analogie

Un déménageur : il porte les meubles de l'ancienne maison à la nouvelle ; les meubles n'ont pas à savoir comment.

## En Java

```java
import java.util.Map;

record Eleve(long id, String nom) {}   // aucun SQL dedans

class EleveMapper {
    Object[] versLigne(Eleve e) {
        return new Object[] { e.id(), e.nom() };   // pour INSERT INTO eleve(id, nom) VALUES (?, ?)
    }
    Eleve depuisLigne(Map<String, Object> ligne) {
        return new Eleve((Long) ligne.get("id"), (String) ligne.get("nom"));
    }
}
```

## Pièges courants

- Confondre Data Mapper et Active Record, où l'objet se sauve lui-même.
- Laisser le schéma de la table dicter la forme des objets métier.

## À retenir

- Avec un Data Mapper, l'objet métier ne contient aucun SQL.
- JPA et Hibernate fonctionnent comme des Data Mappers.
