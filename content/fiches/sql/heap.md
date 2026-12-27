---
mot: HEAP
titre: HEAP
niveau: 3
voir_aussi: [BITMAP, TUPLE, VACUUM]
docs:
  - titre: PostgreSQL – Layout des pages
    url: https://www.postgresql.org/docs/current/storage-page-layout.html
defis:
  - affirmation: "Dans PostgreSQL, une table est un heap : ses lignes ne sont pas triées."
    reponse: vrai
    explication: "Les lignes sont rangées au fil des insertions, sans ordre imposé."
    phrase: "Une table est un heap : ses lignes ne sont pas triées."
  - affirmation: "Le heap est un index qui trie les lignes par clé primaire."
    reponse: faux
    explication: "Le heap est le stockage brut de la table, sans index ni tri."
    phrase: "Le heap n'est pas un index : c'est le stockage de la table."
---

## Définition

Le **heap** est le stockage d'une table sans ordre : les lignes (tuples) sont rangées dans des pages au fil des insertions. Pour retrouver une ligne, un index pointe vers sa page, puis le moteur lit cette page.

## Analogie

Une pile de cartons non rangés dans un garage : on y met les affaires là où il reste de la place, et seul l'inventaire (l'index) dit où chercher.

## En pratique

```text
-- EXPLAIN (PostgreSQL)
Bitmap Heap Scan on client
  Recheck Cond: (ville = 'Lyon')
```

## Pièges courants

- Le heap n'est pas un index : c'est le stockage de la table.
- Une table sans index est lue entièrement (Seq Scan) ; le tri n'existe que si on le demande.

## À retenir

- Une table PostgreSQL est un heap, sans ordre.
- L'index pointe vers les pages du heap.
- `VACUUM` nettoie les anciennes versions de lignes dans le heap.
- Une table est un heap : ses lignes ne sont pas triées.
