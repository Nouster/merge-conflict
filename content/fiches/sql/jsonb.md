---
mot: JSONB
titre: JSONB (PostgreSQL)
niveau: 3
voir_aussi: [BTREE, VIEW]
docs:
  - titre: Documentation PostgreSQL – Types JSON
    url: https://www.postgresql.org/docs/current/datatype-json.html
defis:
  - affirmation: "`JSONB` conserve l'ordre des clés et les espaces du texte d'origine."
    reponse: faux
    explication: "Il stocke une version binaire normalisée : c'est `JSON` qui garde le texte tel quel."
    phrase: "Croire que `JSONB` garde l'ordre des clés et les espaces : il les normalise."
  - affirmation: "On peut indexer une colonne `JSONB` avec GIN pour chercher dans le document."
    reponse: vrai
    explication: "C'est l'intérêt principal de `JSONB` face à `JSON`."
    phrase: "`JSONB` : binaire, interrogeable, indexable (GIN)."
---

## Définition

**`JSONB`** est un type PostgreSQL qui stocke un document JSON sous forme binaire, déjà analysé. On l'interroge avec des opérateurs (`->>`, `@>`) et on l'indexe avec GIN. Les doublons de clés sont supprimés (la dernière valeur gagne).

## Analogie

Un formulaire rangé dans un classeur : on ouvre directement la rubrique voulue sans relire toute la feuille. Limite : le classeur reclasse les rubriques à l'entrée, l'ordre d'origine est perdu.

## En pratique

```text
CREATE TABLE evenement (id SERIAL PRIMARY KEY, donnees JSONB);
INSERT INTO evenement (donnees) VALUES ('{"type": "achat", "montant": 42}');

-- l'opérateur @> cherche un sous-document
SELECT donnees->>'type' FROM evenement WHERE donnees @> '{"type": "achat"}';
```

## Pièges courants

- Croire que `JSONB` garde l'ordre des clés et les espaces : il les normalise.
- Tout stocker en `JSONB` alors que des colonnes typées seraient plus sûres.
- Filtrer sur une clé mal orthographiée : PostgreSQL ne signale pas d'erreur, la requête renvoie simplement rien.

## À retenir

- `JSONB` : binaire, interrogeable, indexable (GIN).
- Préférer `JSONB` à `JSON` dès qu'on cherche dans le document.
- Les colonnes typées restent le choix par défaut.
