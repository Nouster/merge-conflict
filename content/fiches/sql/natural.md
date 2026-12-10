---
mot: NATURAL
titre: NATURAL JOIN
niveau: 2
voir_aussi: [USING, JOINTURE]
docs:
  - titre: Documentation SQLite – SELECT (jointures)
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`NATURAL JOIN` utilise seulement les clés étrangères déclarées."
    reponse: faux
    explication: "Il utilise toutes les colonnes de même nom, clés ou non."
    phrase: "`NATURAL JOIN` joint sur toutes les colonnes de même nom."
  - affirmation: "Ajouter une colonne `nom` aux deux tables peut changer un `NATURAL JOIN` sans prévenir."
    reponse: vrai
    explication: "Elle entre dans la condition."
    phrase: "Une colonne ajoutée des deux côtés change la jointure en silence."
---

## Définition

**`NATURAL JOIN`** joint deux tables sur **toutes les colonnes qui portent le même nom**, sans les écrire. Pratique en démonstration, risqué en vrai.

## Analogie

Un mariage arrangé par homonymie : tous ceux qui portent le même prénom sont associés, qu'ils le veuillent ou non.

## En pratique

```sql
CREATE TABLE client (client_id INTEGER, nom TEXT);
CREATE TABLE commande (id INTEGER, client_id INTEGER);
INSERT INTO client VALUES (1, 'Ada');
INSERT INTO commande VALUES (10, 1);
SELECT * FROM commande NATURAL JOIN client;   -- jointure sur client_id
```

## Pièges courants

- Une colonne ajoutée des deux côtés change la jointure en silence.
- Ne pas voir sur quoi on joint : la requête ne le dit pas.

## À retenir

- `NATURAL JOIN` joint sur toutes les colonnes de même nom.
- On lui préfère `ON` ou `USING`, plus explicites.
