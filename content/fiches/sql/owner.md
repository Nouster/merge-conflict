---
mot: OWNER
titre: OWNER
niveau: 2
voir_aussi: [GRANT, ADMIN]
docs:
  - titre: Documentation PostgreSQL – rôles de base de données
    url: https://www.postgresql.org/docs/current/user-manag.html
defis:
  - affirmation: "Le propriétaire d'une table n'a aucun droit particulier sur elle."
    reponse: faux
    explication: "Le propriétaire a tous les droits sur l'objet, y compris celui de le supprimer."
    phrase: "en a tous les droits, y compris celui de le supprimer"
  - affirmation: "Le propriétaire d'un objet peut le modifier et accorder des droits."
    reponse: vrai
    explication: "Ces droits viennent avec la propriété, sans autorisation supplémentaire."
    phrase: "Le propriétaire d'un objet peut le modifier et accorder des droits."
---

## Définition

**Le propriétaire** (`OWNER`) d'un objet, comme une table ou une base, en a tous les droits, y compris celui de le supprimer et d'accorder des droits à d'autres. Dans PostgreSQL, c'est le rôle qui a créé l'objet, ou celui à qui on l'a transféré.

## Analogie

Le propriétaire d'un appartement : il peut le rénover, le louer ou le vendre, ce qu'un locataire ne peut pas faire.

## En pratique

```text
-- PostgreSQL
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
ALTER TABLE client OWNER TO app_admin;
```

## Pièges courants

- Croire que le propriétaire est forcément un administrateur : c'est juste le rôle qui possède l'objet.
- Penser qu'un propriétaire ne peut pas être changé : PostgreSQL permet `ALTER ... OWNER TO`.

## À retenir

- Le propriétaire d'un objet peut le modifier et accorder des droits.
- La propriété se transfère avec `ALTER ... OWNER TO` dans PostgreSQL.
- Les droits d'un rôle se gèrent avec `GRANT`.
