---
mot: ORM
titre: ORM
niveau: 3
voir_aussi: [NPLUSUN, JDBC, ENTITE]
docs:
  - titre: Documentation Hibernate – Guide utilisateur
    url: https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html
defis:
  - affirmation: "Avec un ORM, on n'a plus besoin de connaître SQL."
    reponse: faux
    explication: "Il faut lire le SQL qu'il génère pour éviter les pièges."
    phrase: "Il faut lire le SQL qu'un ORM génère."
  - affirmation: "Un ORM fait correspondre une classe à une table et un objet à une ligne."
    reponse: vrai
    explication: "`Client` ↔ `client`."
    phrase: "Un ORM fait correspondre classes et tables."
---

## Définition

Un **ORM** (*object-relational mapping*) fait correspondre **classes** et **tables**, **objets** et **lignes**. Hibernate, JPA en Java : on manipule des objets, l'ORM écrit le SQL.

## Analogie

Un interprète entre deux langues : pratique, mais il faut parfois vérifier ce qu'il a traduit.

## En pratique

```sql
-- Ce qu'un ORM génère pour client.getCommandes() sur 3 clients, sans précaution :
CREATE TABLE commande (id INTEGER, client_id INTEGER);
SELECT * FROM commande WHERE client_id = 1;
SELECT * FROM commande WHERE client_id = 2;
SELECT * FROM commande WHERE client_id = 3;   -- le problème N+1
```

## Pièges courants

- Ne jamais regarder le SQL généré : le problème N+1 passe inaperçu.
- Tout faire avec l'ORM, même les gros traitements : une requête SQL écrite à la main est parfois bien meilleure.

## À retenir

- Un ORM fait correspondre classes et tables.
- Il faut lire le SQL qu'un ORM génère.
