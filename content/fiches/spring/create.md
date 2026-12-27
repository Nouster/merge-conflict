---
mot: CREATE
titre: "Création (create)"
niveau: 1
voir_aussi: ["SAVE", "UPDATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "persist en JPA insère une nouvelle entité."
    reponse: vrai
    explication: "C'est l'opération de création."
    phrase: "Insertion"
  - affirmation: "Create supprime un enregistrement."
    reponse: faux
    explication: "C'est l'opération Delete."
    phrase: "Create modifie une ligne existante."
---

## Définition

**Create** ajoute un nouvel enregistrement en base ; en JPA, `persist` ou `save` le font.

## Analogie

Comme ajouter une nouvelle fiche dans un classeur.

## En Java

```java
public class ClientDao {
    public void ajouter(EntityManager em, Client c) {
        em.persist(c); // insertion d'une nouvelle ligne
    }
}
```

## Pièges courants

- Create modifie une ligne existante.
- Create ne se fait qu'en SQL brut.

## À retenir

- Insertion
- Première lettre de CRUD
