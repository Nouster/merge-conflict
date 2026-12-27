---
mot: ONETOMANY
titre: "@OneToMany"
niveau: 2
voir_aussi: ["ETAG", "SIZE"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Avec mappedBy, la clé étrangère est dans la table du côté « plusieurs »."
    reponse: vrai
    explication: "Le côté inverse est seulement lu, le propriétaire porte la colonne."
    phrase: "Le côté « plusieurs » porte la clé étrangère avec mappedBy."
  - affirmation: "@OneToMany crée toujours une table de jointure."
    reponse: faux
    explication: "Sans mappedBy côté unidirectionnel seulement, elle n'est pas forcée."
    phrase: "Oublier mappedBy crée une table de jointure inutile."
---

## Définition

Association JPA où **une entité** possède **plusieurs** entités liées, via une collection.

## Analogie

Comme un professeur qui a plusieurs élèves inscrits dans sa classe.

## En Java

```java
@OneToMany(mappedBy = "auteur") // côté inverse : la clé est côté Livre
private List<Livre> livres = new ArrayList<>();
```

## Pièges courants

- Oublier mappedBy crée une table de jointure inutile.
- Charger la collection sans précaution peut produire des requêtes en rafale.

## À retenir

- Le côté « plusieurs » porte la clé étrangère avec mappedBy.
- La collection se charge en lazy par défaut.
