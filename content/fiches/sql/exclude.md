---
mot: EXCLUDE
titre: EXCLUDE
niveau: 2
voir_aussi: [CONSTRAINT, UNIQUE, CHECK]
docs:
  - titre: Documentation PostgreSQL – CREATE TABLE
    url: https://www.postgresql.org/docs/current/sql-createtable.html
defis:
  - affirmation: "`EXCLUDE` ne fonctionne qu'avec des nombres."
    reponse: faux
    explication: "Il sait comparer des plages de valeurs qui se chevauchent."
    phrase: "Contrainte PostgreSQL qui interdit deux lignes qui se chevauchent."
  - affirmation: "`UNIQUE` ne suffit pas pour interdire deux plages qui se chevauchent."
    reponse: vrai
    explication: "Il ne compare que l'égalité."
    phrase: "`UNIQUE` ne compare que l'égalité."
---

## Définition

La contrainte **`EXCLUDE`** de PostgreSQL interdit que deux lignes satisfassent une même comparaison, par exemple deux plages de dates qui se chevauchent. Elle s'appuie sur un index, et elle généralise la règle `UNIQUE`.

## Analogie

C'est un planning de salle : deux réunions ne peuvent pas occuper la même salle sur la même plage horaire. Le planning refuse la deuxième réservation qui chevauche la première.

## En pratique

```text
-- PostgreSQL : deux réservations de la même salle ne se chevauchent pas
-- (nécessite l'extension btree_gist pour comparer du texte avec =)
CREATE TABLE reservation (
  salle TEXT,
  periode TSRANGE,
  EXCLUDE USING gist (salle WITH =, periode WITH &&)
);
```

## Pièges courants

- Croire que `UNIQUE` suffit pour des plages : il ne compare que l'égalité.
- Oublier l'extension nécessaire pour mélanger `=` sur du texte et un index `gist`.

## À retenir

- `EXCLUDE` interdit un chevauchement, pas seulement un doublon.
- Surtout utile pour des plages horaires.
- Propre à PostgreSQL.
- Contrainte PostgreSQL qui interdit deux lignes qui se chevauchent.
- `UNIQUE` ne compare que l'égalité.
