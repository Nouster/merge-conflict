---
mot: AUTOINCREMENT
titre: AUTOINCREMENT
niveau: 2
voir_aussi: [ROWID, SUBSTITUT, PRIMAIRE]
docs:
  - titre: Documentation SQLite – AUTOINCREMENT
    url: https://www.sqlite.org/autoinc.html
defis:
  - affirmation: "En SQLite, il faut `AUTOINCREMENT` pour que la base numérote les lignes."
    reponse: faux
    explication: "`INTEGER PRIMARY KEY` numérote déjà."
    phrase: "`INTEGER PRIMARY KEY` numérote déjà."
  - affirmation: "Avec `AUTOINCREMENT`, un numéro supprimé n'est jamais réutilisé."
    reponse: vrai
    explication: "C'est sa seule différence."
    phrase: "Avec `AUTOINCREMENT`, un numéro supprimé n'est jamais réutilisé."
---

## Définition

**`AUTOINCREMENT`** fait générer l'identifiant par la base. En SQLite, `INTEGER PRIMARY KEY` numérote déjà ; le mot-clé ajoute une garantie : **ne jamais réutiliser** un ancien numéro.

## Analogie

Les tickets d'une file d'attente : même si le 41 est parti, le suivant sera le 43, jamais un nouveau 41.

## En pratique

```sql
CREATE TABLE facture (id INTEGER PRIMARY KEY AUTOINCREMENT, montant REAL);
INSERT INTO facture (montant) VALUES (10), (20);
DELETE FROM facture WHERE id = 2;
INSERT INTO facture (montant) VALUES (30);
SELECT id FROM facture;   -- 1 et 3 : le 2 n'est pas repris
```

## Pièges courants

- L'ajouter partout par habitude : en SQLite, il coûte un peu et ne sert que si le réemploi gêne.
- Croire que les numéros se suivent sans trou : un `ROLLBACK` peut en sauter.

## À retenir

- `INTEGER PRIMARY KEY` numérote déjà.
- Avec `AUTOINCREMENT`, un numéro supprimé n'est jamais réutilisé.
