---
mot: INTO
titre: INTO
niveau: 1
voir_aussi: [INSERTION, VALUES, SELECT]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "En SQLite, SELECT ... INTO crée une table à partir du résultat."
    reponse: faux
    explication: "SQLite ne prend pas en charge SELECT INTO ; on utilise CREATE TABLE ... AS SELECT."
    phrase: "SQLite n'a pas SELECT INTO : il faut CREATE TABLE ... AS SELECT."
  - affirmation: "INSERT INTO indique la table qui reçoit les nouvelles lignes."
    reponse: vrai
    explication: "Le mot INTO désigne la cible de l'insertion."
    phrase: "INSERT INTO désigne la table cible."
---

## Définition

**`INTO`** est le mot-clé qui désigne la table recevant les lignes dans un `INSERT INTO`. Dans PostgreSQL, il peut aussi servir à `SELECT … INTO`, qui crée une table à partir d'un résultat.

## Analogie

L'adresse écrite sur une enveloppe : elle dit où le contenu doit arriver.

## En pratique

```sql
CREATE TABLE note (id INTEGER PRIMARY KEY, texte TEXT);
INSERT INTO note (texte) VALUES ('à relire');
SELECT texte FROM note;
```

## Pièges courants

- Oublier `INTO` : `INSERT note …` est refusé par la plupart des bases.
- Supposer que `SELECT … INTO` marche partout : c'est une particularité de certaines bases.

## À retenir

- SQLite n'a pas SELECT INTO : il faut CREATE TABLE ... AS SELECT.
- INSERT INTO désigne la table cible.
- Le sens de INTO dépend de la commande qui le suit.
