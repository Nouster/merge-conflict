---
mot: EXCLUDED
titre: EXCLUDED
niveau: 2
voir_aussi: [UPSERT, CONFLICT]
docs:
  - titre: Documentation SQLite – UPSERT
    url: https://www.sqlite.org/lang_upsert.html
defis:
  - affirmation: "Dans `DO UPDATE`, `excluded` désigne la ligne déjà présente dans la table."
    reponse: faux
    explication: "C'est le nom de la table qui désigne la ligne présente ; `excluded` désigne la ligne proposée."
    phrase: "Écrire `quantite` seul dans le `SET` : c'est la valeur existante qui est lue, pas la nouvelle."
  - affirmation: "`excluded` désigne la ligne qu'on voulait insérer."
    reponse: vrai
    explication: "C'est le rôle de ce mot-clé dans un upsert."
    phrase: "`excluded` = la ligne qu'on voulait insérer."
---

## Définition

Dans un **upsert** (`ON CONFLICT … DO UPDATE`), **`excluded`** désigne la ligne qu'on tentait d'insérer. Le nom de la table désigne au contraire la ligne déjà présente.

## Analogie

Une livraison arrive en double : on compare le colis qui arrive (`excluded`) au stock déjà rangé (la table).

## En pratique

```sql
CREATE TABLE stock (produit TEXT PRIMARY KEY, quantite INTEGER);
INSERT INTO stock VALUES ('Stylo', 10);

INSERT INTO stock VALUES ('Stylo', 5)
ON CONFLICT (produit) DO UPDATE
SET quantite = stock.quantite + excluded.quantite;

SELECT * FROM stock;  -- Stylo, 15
```

## Pièges courants

- Écrire `quantite` seul dans le `SET` : c'est la valeur existante qui est lue, pas la nouvelle.
- Oublier la contrainte d'unicité sur la colonne du conflit : sans elle, `ON CONFLICT` échoue.

## À retenir

- `excluded` = la ligne qu'on voulait insérer.
- Le nom de la table désigne la ligne déjà présente.
