---
mot: UPSERT
titre: UPSERT
niveau: 2
voir_aussi: [INSERT, UPDATE, UNIQUE]
docs:
  - titre: Documentation SQLite – UPSERT
    url: https://www.sqlite.org/lang_upsert.html
defis:
  - affirmation: "Un upsert marche sans contrainte `UNIQUE` ni clé primaire."
    reponse: faux
    explication: "Il a besoin d'un conflit à détecter."
    phrase: "L'upsert a besoin d'une contrainte `UNIQUE` ou d'une clé primaire."
  - affirmation: "`excluded.colonne` désigne la valeur qu'on voulait insérer."
    reponse: vrai
    explication: "On s'en sert dans le `DO UPDATE`."
    phrase: "`excluded.colonne` désigne la valeur qu'on voulait insérer."
---

## Définition

Un **upsert** insère une ligne **ou** la met à jour si elle existe déjà, en une seule instruction : `INSERT ... ON CONFLICT (...) DO UPDATE SET ...`.

## Analogie

Le carnet de fidélité : nouveau client, on crée sa carte ; déjà client, on ajoute un tampon.

## En pratique

```sql
CREATE TABLE stock (produit TEXT PRIMARY KEY, qte INTEGER);
INSERT INTO stock VALUES ('stylo', 5);
INSERT INTO stock VALUES ('stylo', 3)
  ON CONFLICT (produit) DO UPDATE SET qte = qte + excluded.qte;
SELECT qte FROM stock;   -- 8
```

## Pièges courants

- Faire « je cherche, puis j'insère » en deux requêtes : deux appels simultanés créent un doublon.
- Oublier la contrainte qui déclenche le conflit.

## À retenir

- `excluded.colonne` désigne la valeur qu'on voulait insérer.
- L'upsert a besoin d'une contrainte `UNIQUE` ou d'une clé primaire.
