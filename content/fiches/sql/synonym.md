---
mot: SYNONYM
titre: SYNONYM
niveau: 2
voir_aussi: [ALIAS, SCHEMA]
docs:
  - titre: Documentation Oracle – CREATE SYNONYM
    url: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-SYNONYM.html
defis:
  - affirmation: "Un synonyme est une copie des données de la table."
    reponse: faux
    explication: "Un synonyme ne stocke rien : c'est une redirection vers l'objet d'origine."
    phrase: "Croire qu'un synonyme est une copie des données : c'est une simple redirection vers l'objet d'origine."
  - affirmation: "Un synonyme est un nom de substitution qui pointe vers un objet existant."
    reponse: vrai
    explication: "Lire ou écrire par le synonyme revient à agir sur l'objet d'origine."
    phrase: "Un synonyme est un nom de substitution qui pointe vers un objet existant."
---

## Définition

**Un synonyme** (`SYNONYM`) est un autre nom donné à une table ou à un autre objet, qui pointe vers l'original : on lit ou écrit par le synonyme comme si c'était la table. Il existe chez Oracle et SQL Server ; PostgreSQL et SQLite n'ont pas ce mécanisme, et on utilise une vue à la place.

## Analogie

Un surnom : on appelle la même personne autrement, sans la dupliquer.

## En pratique

```text
-- Oracle
CREATE SYNONYM clients FOR schema_app.client;
SELECT nom FROM clients;
```

## Pièges courants

- Croire qu'un synonyme est une copie des données : c'est une simple redirection vers l'objet d'origine.
- Chercher `CREATE SYNONYM` dans PostgreSQL : la syntaxe n'existe pas, une vue joue ce rôle.

## À retenir

- Un synonyme est un nom de substitution qui pointe vers un objet existant.
- Il ne stocke aucune donnée.
- Dans PostgreSQL, on crée une vue pour obtenir le même effet.
