---
mot: CASCADE
titre: Cascade
niveau: 2
voir_aussi: [RELATION, ENTITY, TRANSACTION]
docs:
  - titre: Jakarta Persistence – CascadeType
    url: https://jakarta.ee/specifications/persistence/3.1/apidocs/jakarta.persistence/jakarta/persistence/cascadetype
defis:
  - affirmation: "Sans cascade, enregistrer un parent enregistre toujours ses enfants."
    reponse: faux
    explication: "Il faut le demander avec `cascade`."
    phrase: "Mettre `CascadeType.ALL` partout : une suppression emporte bien plus que prévu."
  - affirmation: "`CascadeType.REMOVE` supprime aussi les entités liées."
    reponse: vrai
    explication: "C'est la propagation de la suppression."
    phrase: "La cascade se règle sur la relation."
---

## Définition

La **cascade** **propage une opération de l'entité parent à ses entités liées** : enregistrer, supprimer, rafraîchir. On la règle sur la relation avec `cascade = ...`.

## Analogie

Un effet domino : la première pièce tombe, les voisines suivent.

## En Java

```java
@OneToMany(cascade = CascadeType.PERSIST)    // sauver le parent sauve ses enfants
List<Chaton> chatons;
```

## Pièges courants

- Mettre `CascadeType.ALL` partout : une suppression emporte bien plus que prévu.
- Oublier de cascader : enregistrer le parent échoue car l'enfant n'existe pas.

## À retenir

- La cascade se règle sur la relation.
- `ALL` est rarement le bon choix.
