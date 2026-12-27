---
mot: END
titre: END
niveau: 2
voir_aussi: [CASE, THEN]
docs:
  - titre: Documentation PostgreSQL – expressions conditionnelles
    url: https://www.postgresql.org/docs/current/functions-conditional.html
defis:
  - affirmation: "Sans END, une expression CASE s'exécute quand même."
    reponse: faux
    explication: "Le END ferme le CASE : sans lui, la syntaxe est fausse et la requête échoue."
    phrase: "Oublier le `END` d'un `CASE` : la requête ne s'exécute pas."
  - affirmation: "CASE … END produit une seule valeur par ligne."
    reponse: vrai
    explication: "Toute l'expression CASE donne un seul résultat pour chaque ligne."
    phrase: "`CASE … END` produit une seule valeur par ligne."
---

## Définition

**`END`** referme une expression `CASE` : tout ce qui se trouve entre `CASE` et `END` forme une seule valeur calculée. Il ferme aussi les blocs des procédures, comme en PL/pgSQL.

## Analogie

Une consigne à choix : « si pluie, prendre un parapluie, sinon des lunettes de soleil », puis fin de la consigne.

## En pratique

```sql
CREATE TABLE note (eleve TEXT, points INTEGER);
INSERT INTO note VALUES ('Ada', 17), ('Alan', 9), ('Grace', 12);

SELECT eleve,
       CASE WHEN points >= 10 THEN 'reçu' ELSE 'refusé' END AS resultat
FROM note;
```

## Pièges courants

- Oublier le `END` d'un `CASE` : la requête ne s'exécute pas.
- Croire que `CASE` sans `ELSE` renvoie une erreur : la valeur est alors `NULL`.

## À retenir

- `CASE … END` produit une seule valeur par ligne.
- Sans `ELSE`, un `CASE` donne `NULL` quand aucun cas ne correspond.
- Un `CASE` se lit de haut en bas : le premier cas vrai gagne.
