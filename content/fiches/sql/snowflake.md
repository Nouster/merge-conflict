---
mot: SNOWFLAKE
titre: Schéma en flocon (Snowflake)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Schéma en flocon (Snowflake)
  url: https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
defis:
- affirmation: Un schéma en flocon normalise les dimensions d'une étoile.
  reponse: vrai
  explication: Les dimensions sont normalisées.
  phrase: Les dimensions sont normalisées.
- affirmation: Un schéma en flocon demande moins de jointures qu'un schéma en étoile.
  reponse: faux
  explication: Les jointures supplémentaires ont un coût.
  phrase: 'Croire qu''il accélère les requêtes : les jointures supplémentaires ont un coût.'
---

## Définition

Modèle décisionnel en étoile où **les dimensions sont découpées en sous-tables**. On réduit les répétitions au prix de jointures en plus.

## Analogie

Un classeur où la fiche produit renvoie à une autre fiche pour sa catégorie.

## En pratique

```sql
CREATE TABLE categorie (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE produit (
  id INTEGER PRIMARY KEY,
  categorie_id INTEGER REFERENCES categorie(id) -- dimension découpée
);
CREATE TABLE vente (produit_id INTEGER REFERENCES produit(id), montant REAL);
```

## Pièges courants

- Croire qu'il accélère les requêtes : les jointures supplémentaires ont un coût.
- Le confondre avec l'entrepôt Snowflake : ce nom désigne aussi un produit commercial.

## À retenir

- Les dimensions sont normalisées.
- Il se compare au schéma en étoile.
