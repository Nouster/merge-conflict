---
mot: GIST
titre: GIST
niveau: 3
voir_aussi: [INDEX, RANGE, BTREE]
docs:
  - titre: PostgreSQL – GiST Indexes
    url: https://www.postgresql.org/docs/current/gist.html
defis:
  - affirmation: "Un index GiST accélère les requêtes de chevauchement de plages."
    reponse: vrai
    explication: "GiST indexe des types complexes, comme les plages, et leurs opérateurs."
    phrase: "GiST sert aux plages, aux géométries et aux types complexes."
  - affirmation: "GiST est le type d'index par défaut de toutes les colonnes en PostgreSQL."
    reponse: faux
    explication: "Le type par défaut est B-tree ; GiST est choisi explicitement."
    phrase: "GiST n'est pas le type par défaut : c'est B-tree."
---

## Définition

Un index **GiST** (Generalized Search Tree) indexe des données qui ne se trient pas simplement, comme les plages de dates, les géométries ou le texte intégral. Il répond à des opérateurs comme le chevauchement (`&&`).

## Analogie

Un plan de métro : on ne cherche pas une ligne par ordre alphabétique, on repère les zones qui se recoupent.

## En pratique

```text
-- PostgreSQL
CREATE INDEX idx_salle ON reservation USING GIST (plage);

-- accélère : plage && '[2026-05-01, 2026-05-03)'
```

## Pièges courants

- GiST n'est pas le type par défaut : c'est B-tree. Il faut écrire `USING GIST`.
- Pour une égalité ou un tri simple sur un nombre, un B-tree reste plus adapté.

## À retenir

- GiST indexe plages, géométries et textes complexes.
- Le chevauchement de plages (`&&`) en est l'usage typique.
- Le type est choisi avec `USING GIST`.
- GiST sert aux plages, aux géométries et aux types complexes.
