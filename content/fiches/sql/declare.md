---
mot: DECLARE
titre: Curseur (DECLARE)
niveau: 3
voir_aussi: [FETCH, COMMIT]
docs:
  - titre: Documentation PostgreSQL – DECLARE
    url: https://www.postgresql.org/docs/current/sql-declare.html
defis:
  - affirmation: "DECLARE CURSOR fonctionne hors de tout BEGIN dans PostgreSQL."
    reponse: faux
    explication: "PostgreSQL refuse DECLARE CURSOR en dehors d'un bloc de transaction."
    phrase: "DECLARE ne marche que dans une transaction (BEGIN) : sinon PostgreSQL refuse."
  - affirmation: "Un curseur lit le résultat d'une requête par morceaux, avec FETCH."
    reponse: vrai
    explication: "On ne charge pas tout le résultat en mémoire d'un seul coup."
    phrase: "Un curseur lit un résultat par morceaux."
---

## Définition

**`DECLARE`** crée un **curseur** : un pointeur qui parcourt le résultat d'une requête morceau par morceau, avec `FETCH`, au lieu de tout charger d'un coup. Il vit dans une transaction.

## Analogie

Lire un livre page par page avec un marque-page, plutôt que de photocopier tout le livre. Le marque-page ne bouge pas tout seul : on le fait avancer avec `FETCH`.

## En pratique

```text
BEGIN;
DECLARE c CURSOR FOR SELECT id, nom FROM client;
FETCH 100 FROM c;   -- 100 lignes à la fois
CLOSE c;
COMMIT;
```

## Pièges courants

- DECLARE ne marche que dans une transaction (BEGIN) : sinon PostgreSQL refuse.
- Oublier de fermer le curseur avec CLOSE et garder la ressource ouverte.

## À retenir

- Un curseur lit un résultat par morceaux.
- Il vit dans une transaction (BEGIN … COMMIT).
- Pour de gros volumes, on lit avec FETCH par lots.
